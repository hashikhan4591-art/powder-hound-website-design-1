import { useEffect, useRef, useState } from 'react';
import { ArrowRightIcon, PauseIcon, PlayIcon } from './BrandMark';

interface HeroSkierExperienceProps {
  onExploreCollection: () => void;
}

const IMG_WIDTH = 1672;
const IMG_HEIGHT = 941;
const IMG_ASPECT = IMG_WIDTH / IMG_HEIGHT;

/**
 * Terrain control points [u, v] in normalized [0..1] image coordinates,
 * calibrated directly to the sunlit snow ridge and natural wind-lip kicker
 * in public/images/hero-alpine-ridge.jpg.
 */
const APPROACH_POINTS: [number, number][] = [
  [-0.02, 0.352],
  [0.05, 0.396],
  [0.12, 0.44],
  [0.2, 0.488],
  [0.28, 0.536],
  [0.345, 0.573],
  [0.37, 0.582],
  [0.425, 0.57],
  [0.475, 0.548],
  [0.514, 0.534],
  [0.538, 0.53],
];

const LANDING_POINTS: [number, number][] = [
  [0.542, 0.538],
  [0.568, 0.582],
  [0.62, 0.632],
  [0.68, 0.68],
  [0.735, 0.714],
  [0.798, 0.746],
  [0.868, 0.778],
  [0.94, 0.812],
  [1.018, 0.846],
  [1.09, 0.88],
];

function clamp(v: number, min: number, max: number) {
  return Math.max(min, Math.min(max, v));
}

function lerp(a: number, b: number, t: number) {
  return a + (b - a) * t;
}

function smoothstep(edge0: number, edge1: number, x: number) {
  const t = clamp((x - edge0) / (edge1 - edge0), 0, 1);
  return t * t * (3 - 2 * t);
}

/**
 * Smooth Catmull-Rom interpolation across [u, v] terrain polyline queried by u.
 */
function samplePolyline(pts: [number, number][], u: number): number {
  if (u <= pts[0][0]) return pts[0][1];
  const last = pts.length - 1;
  if (u >= pts[last][0]) return pts[last][1];

  let i = 0;
  while (i < last - 1 && u > pts[i + 1][0]) i++;

  const p0 = pts[Math.max(0, i - 1)];
  const p1 = pts[i];
  const p2 = pts[i + 1];
  const p3 = pts[Math.min(last, i + 2)];

  const span = p2[0] - p1[0] || 0.0001;
  const t = (u - p1[0]) / span;
  const t2 = t * t;
  const t3 = t2 * t;

  return (
    0.5 *
    (2 * p1[1] +
      (-p0[1] + p2[1]) * t +
      (2 * p0[1] - 5 * p1[1] + 4 * p2[1] - p3[1]) * t2 +
      (-p0[1] + 3 * p1[1] - 3 * p2[1] + p3[1]) * t3)
  );
}

function sampleTerrain(u: number): { v: number; slopeRad: number } {
  const eps = 0.006;
  const getV = (x: number) =>
    x <= 0.538
      ? samplePolyline(APPROACH_POINTS, x)
      : samplePolyline(LANDING_POINTS, x);

  const v = getV(u);
  const vPrev = getV(u - eps);
  const vNext = getV(u + eps);
  // Convert normalized dv/du into aspect-true angle (width/height = 1.777)
  const dx = 2 * eps * IMG_ASPECT;
  const dy = vNext - vPrev;
  return { v, slopeRad: Math.atan2(dy, dx) };
}

interface SkierPose {
  u: number;
  v: number;
  groundV: number;
  altitudeNorm: number; // height above snow in normalized image-height units
  bodyAngle: number; // radians, negative = counter-clockwise (backflip)
  crouch: number; // 0..1 athletic knee compression
  tuck: number; // 0..1 aerial knee-to-chest tuck
  torsoLean: number; // -1 laid back .. +1 aggressive forward
  headArch: number; // -1 looking back .. +1 looking down/forward
  armPitch: number; // -1 back aero .. +1 lifted/spread balance
  skiFlex: number; // -1 decambered .. +1 flexed under load
  airborne: boolean;
  airT: number;
  phase: 0 | 1 | 2 | 3;
}

const P_TAKEOFF = 0.44;
const P_LAND = 0.77;
const U_START = 0.145;
const U_LIP = 0.538;
const U_LAND = 0.735;
const U_EXIT = 1.055;

function evaluateSkier(pRaw: number, idleTime: number): SkierPose {
  const p = clamp(pRaw, 0, 1);
  const breath = Math.sin(idleTime * 1.9) * 0.025;

  if (p < P_TAKEOFF) {
    const t = p / P_TAKEOFF;
    // Smooth acceleration dropping into the natural ridge
    const eased = t < 0.72 ? Math.pow(t / 0.72, 1.14) * 0.72 : t;
    const u = lerp(U_START, U_LIP, eased);
    const { v, slopeRad } = sampleTerrain(u);

    // Subtle rhythmic carving/pumping on the descent
    const carveWave = Math.sin(t * Math.PI * 3.0) * 0.08 * smoothstep(0.0, 0.25, t);
    // Deep compression through the trough right before the wind-lip ramp
    const compWindow =
      smoothstep(0.55, 0.8, t) * (1 - smoothstep(0.86, 1.0, t));
    // Explosive upward extension right at the kicker crest
    const pop = smoothstep(0.88, 1.0, t);

    const crouch = clamp(0.38 + carveWave + compWindow * 0.42 - pop * 0.36 + breath, 0.05, 0.92);
    const torsoLean = clamp(0.45 + compWindow * 0.25 - pop * 0.72, -0.5, 0.85);
    const headArch = clamp(0.2 - pop * 0.65, -0.8, 0.5);
    const armPitch = clamp(-0.22 + carveWave * 0.7 - compWindow * 0.2 + pop * 0.92, -0.6, 1.0);
    const skiFlex = compWindow * 0.65 - pop * 0.3;

    // Slight backward lift right on the lip
    const bodyAngle = slopeRad - pop * 0.14;

    return {
      u,
      v,
      groundV: v,
      altitudeNorm: 0,
      bodyAngle,
      crouch,
      tuck: 0,
      torsoLean,
      headArch,
      armPitch,
      skiFlex,
      airborne: false,
      airT: 0,
      phase: t < 0.7 ? 0 : 1,
    };
  }

  if (p <= P_LAND) {
    const airT = (p - P_TAKEOFF) / (P_LAND - P_TAKEOFF);
    const u = lerp(U_LIP, U_LAND, airT);

    const lip = sampleTerrain(U_LIP);
    const land = sampleTerrain(U_LAND);
    const baseLine = lerp(lip.v, land.v, airT);
    // True parabolic ballistic arc soaring cleanly into the dark alpine sky above the peaks
    const arcHeight = 4 * airT * (1 - airT) * 0.285;
    const v = baseLine - arcHeight;
    const ground = sampleTerrain(u);

    // Authentic backflip angular velocity: faster while tucked through the inverted apex
    const spinCurve =
      airT +
      Math.sin(airT * Math.PI * 2) * -0.055; // gently accelerates at mid-air tuck, slows on spot
    const startAngle = lip.slopeRad - 0.14;
    const endAngle = land.slopeRad - Math.PI * 2; // full 360° counter-clockwise backflip into landing slope
    const bodyAngle = lerp(startAngle, endAngle, clamp(spinCurve, 0, 1));

    // Tuck-and-open dynamics (layout initiation -> athletic tuck at apex -> open & spot landing)
    const tuck =
      smoothstep(0.12, 0.42, airT) * (1 - smoothstep(0.62, 0.92, airT));
    const layoutInit = 1 - smoothstep(0.0, 0.32, airT);
    const spotOpen = smoothstep(0.66, 0.96, airT);

    const crouch = clamp(0.14 + tuck * 0.56 + spotOpen * 0.14, 0.08, 0.85);
    const torsoLean = clamp(-0.35 * layoutInit + tuck * 0.55 + spotOpen * 0.25, -0.55, 0.7);
    const headArch = clamp(-0.78 * (1 - spotOpen) + 0.58 * spotOpen, -0.9, 0.7);
    const armPitch = clamp(0.75 * layoutInit - tuck * 0.35 + spotOpen * 0.55, -0.4, 1.0);

    return {
      u,
      v,
      groundV: ground.v,
      altitudeNorm: Math.max(0, ground.v - v),
      bodyAngle,
      crouch,
      tuck,
      torsoLean,
      headArch,
      armPitch,
      skiFlex: -0.18,
      airborne: true,
      airT,
      phase: 2,
    };
  }

  // Landing absorption & sweeping carve exit
  const t = (p - P_LAND) / (1 - P_LAND);
  const eased = Math.pow(t, 0.94);
  const u = lerp(U_LAND, U_EXIT, eased);
  const { v, slopeRad } = sampleTerrain(u);

  const stomp = (1 - smoothstep(0.0, 0.42, t)) * Math.sin(clamp(t / 0.16, 0, 1) * Math.PI * 0.5);
  const exitCarve = Math.sin(t * Math.PI * 2.2) * 0.09 * smoothstep(0.25, 0.6, t);

  const crouch = clamp(0.32 + stomp * 0.58 + exitCarve + breath, 0.18, 0.95);
  const torsoLean = clamp(0.38 + stomp * 0.36, 0.15, 0.85);
  const headArch = clamp(0.32 * stomp + 0.12, 0, 0.55);
  const armPitch = clamp(0.45 * stomp - 0.18 * (1 - stomp), -0.4, 0.75);
  const skiFlex = stomp * 0.82;

  return {
    u,
    v,
    groundV: v,
    altitudeNorm: 0,
    bodyAngle: slopeRad,
    crouch,
    tuck: 0,
    torsoLean,
    headArch,
    armPitch,
    skiFlex,
    airborne: false,
    airT: 0,
    phase: 3,
  };
}

interface SnowParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  grow: number;
  alpha: number;
  life: number;
  maxLife: number;
  kind: 'puff' | 'fleck' | 'spindrift';
  shade: number; // 0 sunlit icy white .. 1 cool alpine-blue shadow
}

interface ViewportTransform {
  vw: number;
  vh: number;
  drawW: number;
  drawH: number;
  offsetX: number;
  offsetY: number;
  toScreen: (u: number, v: number) => { x: number; y: number };
}

function computeTransform(
  vw: number,
  vh: number,
  skierU: number,
  progress: number
): ViewportTransform {
  const viewAspect = vw / Math.max(1, vh);
  // Subtle cinematic push-in synced gently to scroll
  const zoom = 1.015 + smoothstep(0, 1, progress) * 0.055;

  let baseW: number;
  let baseH: number;
  if (viewAspect > IMG_ASPECT) {
    baseW = vw;
    baseH = vw / IMG_ASPECT;
  } else {
    baseH = vh;
    baseW = vh * IMG_ASPECT;
  }

  const drawW = baseW * zoom;
  const drawH = baseH * zoom;

  // On narrower screens, track the skier horizontally while keeping natural framing
  const excessX = Math.max(0, drawW - vw);
  const targetFocalU = clamp(lerp(0.24, 0.78, smoothstep(0.05, 0.92, skierU)), 0.12, 0.88);
  const desktopBlend = clamp((viewAspect - 1.0) / 0.7, 0, 1);
  const focalX = lerp(targetFocalU, 0.5, desktopBlend);
  const offsetX = -excessX * focalX;

  // Slight vertical bias keeping both dark upper sky (headline) and ridge/landing in view
  const excessY = Math.max(0, drawH - vh);
  const focalY = lerp(0.56, 0.46, smoothstep(0.35, 0.65, progress));
  const offsetY = -excessY * focalY;

  return {
    vw,
    vh,
    drawW,
    drawH,
    offsetX,
    offsetY,
    toScreen: (u: number, v: number) => ({
      x: offsetX + u * drawW,
      y: offsetY + v * drawH,
    }),
  };
}

/**
 * Draws a tapered, anatomically proportioned garment limb segment with
 * directional backlit alpine rim lighting (no cartoonish outlines).
 */
function drawTaperedSegment(
  ctx: CanvasRenderingContext2D,
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  r1: number,
  r2: number,
  fill: string,
  rimColor?: string,
  rimSide: 1 | -1 = -1
) {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len = Math.hypot(dx, dy) || 0.001;
  const nx = -dy / len;
  const ny = dx / len;

  ctx.beginPath();
  ctx.moveTo(x1 + nx * r1, y1 + ny * r1);
  ctx.lineTo(x2 + nx * r2, y2 + ny * r2);
  ctx.arc(x2, y2, r2, Math.atan2(ny, nx), Math.atan2(-ny, -nx));
  ctx.lineTo(x1 - nx * r1, y1 - ny * r1);
  ctx.arc(x1, y1, r1, Math.atan2(-ny, -nx), Math.atan2(ny, nx));
  ctx.closePath();
  ctx.fillStyle = fill;
  ctx.fill();

  if (rimColor) {
    ctx.beginPath();
    ctx.moveTo(x1 + nx * r1 * rimSide, y1 + ny * r1 * rimSide);
    ctx.lineTo(x2 + nx * r2 * rimSide, y2 + ny * r2 * rimSide);
    ctx.strokeStyle = rimColor;
    ctx.lineWidth = 1.15;
    ctx.lineCap = 'round';
    ctx.stroke();
  }
}

function drawSki(
  ctx: CanvasRenderingContext2D,
  offsetX: number,
  offsetY: number,
  flex: number,
  isNear: boolean
) {
  ctx.save();
  ctx.translate(offsetX, offsetY);

  const bend = flex * 4.5;
  ctx.beginPath();
  // Tail rocker (left) -> flat/flexed waist -> turned-up freeride tip (right)
  ctx.moveTo(-58, -5.5 - bend * 0.7);
  ctx.quadraticCurveTo(-45, 0.5 - bend * 0.25, -26, 0.6);
  ctx.quadraticCurveTo(0, 1.4 + bend * 0.45, 28, 0.4);
  ctx.quadraticCurveTo(49, -0.2 - bend * 0.3, 64, -7.8 - bend * 0.8);
  ctx.lineWidth = isNear ? 3.2 : 2.5;
  ctx.strokeStyle = isNear ? '#09111D' : '#050A12';
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.stroke();

  if (isNear) {
    // Crisp sunlit top-sheet / steel edge glint catching dawn light
    ctx.beginPath();
    ctx.moveTo(-54, -5.8 - bend * 0.7);
    ctx.quadraticCurveTo(-24, -1.0, 26, -1.1);
    ctx.quadraticCurveTo(48, -1.6 - bend * 0.3, 62.5, -8.5 - bend * 0.8);
    ctx.lineWidth = 0.95;
    ctx.strokeStyle = 'rgba(224, 238, 252, 0.78)';
    ctx.stroke();

    // Subtle binding housing
    ctx.fillStyle = '#172334';
    ctx.fillRect(-13, -3.4, 25, 3.2);
    ctx.fillStyle = 'rgba(29, 123, 255, 0.72)';
    ctx.fillRect(-2, -3.1, 5, 1.4);
  }

  ctx.restore();
}

function drawBoot(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  shinAngle: number,
  isNear: boolean
) {
  ctx.save();
  ctx.translate(x, y);

  // Lower alpine boot shell
  ctx.beginPath();
  ctx.moveTo(-8.5, 4);
  ctx.lineTo(12.5, 4);
  ctx.lineTo(13.2, 0.8);
  ctx.lineTo(6.5, -2.5);
  ctx.lineTo(-7.5, -2.5);
  ctx.closePath();
  ctx.fillStyle = isNear ? '#111923' : '#070C14';
  ctx.fill();

  // Cuff angled with shin
  ctx.save();
  ctx.rotate(shinAngle + Math.PI / 2);
  ctx.fillStyle = isNear ? '#1B2D47' : '#0A1320';
  ctx.fillRect(-4.6, -11.5, 9.2, 10.5);
  if (isNear) {
    // Subtle sunlit right cuff edge & micro power-strap accent
    ctx.fillStyle = 'rgba(218, 234, 250, 0.62)';
    ctx.fillRect(3.6, -11, 1.1, 9.5);
  }
  ctx.restore();

  ctx.restore();
}

function drawPole(
  ctx: CanvasRenderingContext2D,
  hx: number,
  hy: number,
  angle: number,
  isNear: boolean
) {
  const len = 54;
  const tx = hx + Math.cos(angle) * len;
  const ty = hy + Math.sin(angle) * len;

  ctx.beginPath();
  ctx.moveTo(hx - Math.cos(angle) * 3, hy - Math.sin(angle) * 3);
  ctx.lineTo(tx, ty);
  ctx.strokeStyle = isNear ? '#141D28' : 'rgba(10, 17, 27, 0.75)';
  ctx.lineWidth = isNear ? 1.55 : 1.2;
  ctx.lineCap = 'round';
  ctx.stroke();

  if (isNear) {
    ctx.beginPath();
    ctx.moveTo(hx, hy);
    ctx.lineTo(tx, ty);
    ctx.strokeStyle = 'rgba(210, 228, 248, 0.32)';
    ctx.lineWidth = 0.6;
    ctx.stroke();
  }

  // Powder basket near tip
  const bx = hx + Math.cos(angle) * (len - 4.5);
  const by = hy + Math.sin(angle) * (len - 4.5);
  const px = -Math.sin(angle) * 3.8;
  const py = Math.cos(angle) * 3.8;
  ctx.beginPath();
  ctx.moveTo(bx - px, by - py);
  ctx.lineTo(bx + px, by + py);
  ctx.strokeStyle = isNear ? '#0D1521' : '#070C13';
  ctx.lineWidth = 1.9;
  ctx.stroke();
}

function drawSkierFigure(
  ctx: CanvasRenderingContext2D,
  sx: number,
  sy: number,
  scale: number,
  pose: SkierPose
) {
  ctx.save();
  ctx.translate(sx, sy);
  ctx.scale(scale, scale);

  // Rotate around pelvis center-of-mass while airborne for true natural backflip rotation;
  // pivot smoothly at bindings when riding on the snow surface.
  const pivotBlend = pose.airborne
    ? smoothstep(0.0, 0.14, pose.airT) * (1 - smoothstep(0.86, 1.0, pose.airT))
    : 0;
  const pivotY = -42 * pivotBlend;

  ctx.translate(0, pivotY);
  ctx.rotate(pose.bodyAngle);
  ctx.translate(0, -pivotY);

  // Sun in hero photo shines from upper-right; adapt rim visibility cleanly during rotation
  const sunLocalX = Math.cos(-pose.bodyAngle) * 0.78 - Math.sin(-pose.bodyAngle) * -0.58;
  const frontRimAlpha = clamp(0.42 + sunLocalX * 0.36, 0.18, 0.85);
  const rimStrong = `rgba(232, 243, 255, ${frontRimAlpha.toFixed(2)})`;
  const rimSoft = `rgba(198, 222, 248, ${(frontRimAlpha * 0.62).toFixed(2)})`;

  // Joint kinematics in local skier coordinates (origin = binding contact, -y = up)
  const L_SHIN = 23;
  const L_FEMUR = 24;
  const L_TORSO = 27;

  // Ankle pulls slightly up-and-back toward pelvis during tight mid-air tuck
  const tuckLiftY = -pose.tuck * 10;
  const ankleX = 0;
  const ankleY = -5 + tuckLiftY;

  const shinAngle = lerp(-1.26, -0.68, pose.crouch) + pose.tuck * 0.18;
  const kneeX = ankleX + Math.cos(shinAngle) * L_SHIN;
  const kneeY = ankleY + Math.sin(shinAngle) * L_SHIN;

  const femurAngle = lerp(-1.72, -2.56, pose.crouch) - pose.tuck * 0.16;
  const hipX = kneeX + Math.cos(femurAngle) * L_FEMUR;
  const hipY = kneeY + Math.sin(femurAngle) * L_FEMUR;

  const torsoAngle = -Math.PI / 2 + lerp(-0.34, 0.72, (pose.torsoLean + 1) * 0.5);
  const shX = hipX + Math.cos(torsoAngle) * L_TORSO;
  const shY = hipY + Math.sin(torsoAngle) * L_TORSO;

  const neckAngle = torsoAngle + pose.headArch * 0.42;
  const headX = shX + Math.cos(neckAngle) * 10.5;
  const headY = shY + Math.sin(neckAngle) * 10.5;

  // Near & far arm articulation
  const upperArmAngle =
    torsoAngle + Math.PI * 0.82 - lerp(-0.55, 1.32, (pose.armPitch + 1) * 0.5);
  const elbowX = shX + Math.cos(upperArmAngle) * 15;
  const elbowY = shY + Math.sin(upperArmAngle) * 15;
  const forearmAngle = upperArmAngle - lerp(0.55, 1.05, pose.crouch * 0.5 + pose.tuck * 0.5);
  const handX = elbowX + Math.cos(forearmAngle) * 14.5;
  const handY = elbowY + Math.sin(forearmAngle) * 14.5;

  const poleAngle = pose.airborne
    ? forearmAngle + 1.55 - pose.tuck * 0.45
    : lerp(2.5, 2.28, pose.crouch);

  // Far-side subtle offset for genuine athletic depth separation
  const fOffX = 4.5;
  const fOffY = -2.2;

  // 1. FAR SKI
  drawSki(ctx, fOffX * 0.7, fOffY + tuckLiftY, pose.skiFlex, false);

  // 2. FAR ARM & POLE
  const fHandX = handX + 7;
  const fHandY = handY - 3.5;
  drawPole(ctx, fHandX, fHandY, poleAngle + 0.18, false);
  drawTaperedSegment(ctx, shX + 3, shY - 1, elbowX + 5, elbowY - 2, 4.4, 3.6, '#070E1A');
  drawTaperedSegment(ctx, elbowX + 5, elbowY - 2, fHandX, fHandY, 3.5, 2.7, '#060B14');

  // 3. FAR LEG & BOOT
  drawTaperedSegment(
    ctx,
    hipX + 2,
    hipY - 1,
    kneeX + fOffX * 0.8,
    kneeY + fOffY,
    6.4,
    5.1,
    '#080E18'
  );
  drawTaperedSegment(
    ctx,
    kneeX + fOffX * 0.8,
    kneeY + fOffY,
    ankleX + fOffX * 0.7,
    ankleY + fOffY,
    4.9,
    4.0,
    '#070C15'
  );
  drawBoot(ctx, ankleX + fOffX * 0.7, ankleY + fOffY, shinAngle, false);

  // 4. TECHNICAL TOURING BACKPACK (Traverse 30L silhouette on back)
  ctx.save();
  ctx.translate(hipX + (shX - hipX) * 0.52, hipY + (shY - hipY) * 0.52);
  ctx.rotate(torsoAngle + Math.PI / 2);
  ctx.beginPath();
  ctx.moveTo(-5, -13);
  ctx.quadraticCurveTo(-13.5, -11, -13.2, 2);
  ctx.quadraticCurveTo(-12.5, 11, -5, 11);
  ctx.closePath();
  ctx.fillStyle = '#182230';
  ctx.fill();
  // Subtle granite-stone top panel accent
  ctx.beginPath();
  ctx.moveTo(-6, -12.5);
  ctx.quadraticCurveTo(-12.2, -10.5, -12.4, -2);
  ctx.lineTo(-6, -1.5);
  ctx.closePath();
  ctx.fillStyle = '#2F3B4A';
  ctx.fill();
  ctx.restore();

  // 5. TORSO — Aiguille 3L Pro Shell (Midnight Navy with sculpted rim highlight)
  ctx.save();
  ctx.translate(hipX, hipY);
  ctx.rotate(torsoAngle + Math.PI / 2);
  const torsoGrad = ctx.createLinearGradient(-8, -14, 10, -14);
  torsoGrad.addColorStop(0, '#0D192C');
  torsoGrad.addColorStop(0.58, '#1B3456');
  torsoGrad.addColorStop(1, '#3B6699');
  ctx.beginPath();
  ctx.moveTo(-7.2, 3);
  ctx.lineTo(-8.2, -23);
  ctx.quadraticCurveTo(-5, -29, 2.5, -28.5);
  ctx.lineTo(8.8, -22.5);
  ctx.quadraticCurveTo(9.4, -8, 6.8, 3.5);
  ctx.closePath();
  ctx.fillStyle = torsoGrad;
  ctx.fill();

  // Subtle dark reinforced shoulder yoke
  ctx.beginPath();
  ctx.moveTo(-7.5, -21);
  ctx.quadraticCurveTo(-1, -29.5, 7.6, -22.5);
  ctx.lineTo(5.8, -17.5);
  ctx.lineTo(-7.4, -17.5);
  ctx.closePath();
  ctx.fillStyle = '#191E26';
  ctx.fill();

  // Crisp backlit icy-white chest rim highlight
  ctx.beginPath();
  ctx.moveTo(7.4, -22.5);
  ctx.quadraticCurveTo(9.4, -8, 6.8, 3.0);
  ctx.strokeStyle = rimStrong;
  ctx.lineWidth = 1.25;
  ctx.stroke();
  ctx.restore();

  // 6. NEAR LEG — Couloir 3L Bib Pant (Charcoal Graphite)
  drawTaperedSegment(ctx, hipX, hipY, kneeX, kneeY, 7.1, 5.6, '#1B2027', rimSoft, -1);
  drawTaperedSegment(ctx, kneeX, kneeY, ankleX, ankleY - 2, 5.4, 4.7, '#151A20', rimStrong, -1);

  // 7. NEAR SKI & BOOT
  drawSki(ctx, 0, tuckLiftY, pose.skiFlex, true);
  drawBoot(ctx, ankleX, ankleY, shinAngle, true);

  // 8. HELMET & COBALT TORIC GOGGLES (Kestrel + Optic S3)
  ctx.save();
  ctx.translate(headX, headY);
  ctx.rotate(neckAngle + Math.PI / 2);

  // High storm collar / neck gaiter
  ctx.fillStyle = '#0B1320';
  ctx.fillRect(-4.5, 1.5, 9, 6);

  // Sculpted matte midnight-navy helmet dome
  const helmGrad = ctx.createRadialGradient(2.5, -3.5, 1, 0, -1, 9);
  helmGrad.addColorStop(0, '#2B4260');
  helmGrad.addColorStop(0.55, '#132033');
  helmGrad.addColorStop(1, '#08101B');
  ctx.beginPath();
  ctx.arc(0, -1.5, 7.4, Math.PI * 0.86, Math.PI * 2.08);
  ctx.lineTo(5.8, 3.2);
  ctx.lineTo(-5.8, 4.4);
  ctx.closePath();
  ctx.fillStyle = helmGrad;
  ctx.fill();

  // Crisp sunlit front-top helmet rim
  ctx.beginPath();
  ctx.arc(0, -1.5, 7.4, -Math.PI * 0.52, Math.PI * 0.04);
  ctx.strokeStyle = rimStrong;
  ctx.lineWidth = 1.15;
  ctx.stroke();

  // Reflective toric goggle lens (signature electric-alpine glint)
  const gogGrad = ctx.createLinearGradient(2.2, -3.2, 8.2, 1.8);
  gogGrad.addColorStop(0, '#4FA3FF');
  gogGrad.addColorStop(0.45, '#0D5BD9');
  gogGrad.addColorStop(1, '#08214F');
  ctx.beginPath();
  ctx.moveTo(2.4, -3.2);
  ctx.quadraticCurveTo(8.3, -2.5, 8.0, 0.8);
  ctx.quadraticCurveTo(6.6, 2.2, 2.5, 1.6);
  ctx.closePath();
  ctx.fillStyle = gogGrad;
  ctx.fill();

  // Minimal sharp lens reflection glint
  ctx.beginPath();
  ctx.moveTo(4.1, -2.2);
  ctx.lineTo(6.4, -1.5);
  ctx.strokeStyle = 'rgba(235, 246, 255, 0.9)';
  ctx.lineWidth = 0.85;
  ctx.stroke();
  ctx.restore();

  // 9. NEAR ARM, GLOVE & POLE
  drawPole(ctx, handX, handY, poleAngle, true);
  drawTaperedSegment(ctx, shX - 0.5, shY + 1, elbowX, elbowY, 4.8, 3.9, '#122238', rimSoft, -1);
  drawTaperedSegment(ctx, elbowX, elbowY, handX, handY, 3.8, 2.9, '#0E1B2D', rimStrong, -1);

  // Leather ski glove
  ctx.beginPath();
  ctx.arc(handX, handY, 3.1, 0, Math.PI * 2);
  ctx.fillStyle = '#0B0F15';
  ctx.fill();

  ctx.restore();
}

const PHASE_META = [
  { code: '01', label: 'APPROACH', alt: '3,842 M' },
  { code: '02', label: 'TAKEOFF', alt: '3,796 M' },
  { code: '03', label: 'BACKFLIP · 360°', alt: '3,814 M' },
  { code: '04', label: 'LANDING', alt: '3,748 M' },
] as const;

export function HeroSkierExperience({
  onExploreCollection,
}: HeroSkierExperienceProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const bgImgRef = useRef<HTMLImageElement | null>(null);
  const progressBarRef = useRef<HTMLDivElement | null>(null);
  const headlineRef = useRef<HTMLDivElement | null>(null);
  const scrollPromptRef = useRef<HTMLDivElement | null>(null);

  const [activePhase, setActivePhase] = useState<0 | 1 | 2 | 3>(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(false);

  const phaseRef = useRef<0 | 1 | 2 | 3>(0);
  const autoPlayRef = useRef<{
    active: boolean;
    rafId: number;
    startTime: number;
    startScroll: number;
    targetScroll: number;
  }>({ active: false, rafId: 0, startTime: 0, startScroll: 0, targetScroll: 0 });

  const stopAutoPlay = () => {
    if (!autoPlayRef.current.active) return;
    autoPlayRef.current.active = false;
    cancelAnimationFrame(autoPlayRef.current.rafId);
    setIsAutoPlaying(false);
  };

  const toggleAutoPlay = () => {
    const section = sectionRef.current;
    if (!section) return;

    if (autoPlayRef.current.active) {
      stopAutoPlay();
      return;
    }

    const maxScroll = Math.max(1, section.offsetHeight - window.innerHeight);
    const current = window.scrollY;
    // If already near the end of the run, restart smoothly from the top crest
    const startScroll = current > maxScroll * 0.88 ? 0 : current;
    if (startScroll === 0 && current > 40) {
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    }

    const remainingFraction = clamp((maxScroll - startScroll) / maxScroll, 0.15, 1);
    const durationMs = 5600 * remainingFraction;
    const startTime = performance.now();

    autoPlayRef.current = {
      active: true,
      rafId: 0,
      startTime,
      startScroll,
      targetScroll: maxScroll * 0.99,
    };
    setIsAutoPlaying(true);

    const step = (now: number) => {
      if (!autoPlayRef.current.active) return;
      const t = clamp((now - startTime) / durationMs, 0, 1);
      // Smooth slight ease-in-out for cinematic momentum across the ridge and flip
      const eased = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
      window.scrollTo({
        top: lerp(autoPlayRef.current.startScroll, autoPlayRef.current.targetScroll, eased),
        behavior: 'instant' as ScrollBehavior,
      });
      if (t < 1) {
        autoPlayRef.current.rafId = requestAnimationFrame(step);
      } else {
        stopAutoPlay();
      }
    };
    autoPlayRef.current.rafId = requestAnimationFrame(step);
  };

  useEffect(() => {
    const cancelOnInput = () => stopAutoPlay();
    window.addEventListener('wheel', cancelOnInput, { passive: true });
    window.addEventListener('touchstart', cancelOnInput, { passive: true });
    const onKey = (e: KeyboardEvent) => {
      if (['ArrowDown', 'ArrowUp', 'PageDown', 'PageUp', 'Space', ' '].includes(e.key)) {
        cancelOnInput();
      }
    };
    window.addEventListener('keydown', onKey, { passive: true });
    return () => {
      stopAutoPlay();
      window.removeEventListener('wheel', cancelOnInput);
      window.removeEventListener('touchstart', cancelOnInput);
      window.removeEventListener('keydown', onKey);
    };
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    const canvas = canvasRef.current;
    if (!section || !canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let vw = window.innerWidth;
    let vh = window.innerHeight;

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      vw = window.innerWidth;
      vh = window.innerHeight;
      canvas.width = Math.round(vw * dpr);
      canvas.height = Math.round(vh * dpr);
      canvas.style.width = `${vw}px`;
      canvas.style.height = `${vh}px`;
    };
    resize();
    window.addEventListener('resize', resize);

    let rawProgress = 0;
    let smoothProgress = 0;
    let prevProgress = 0;
    let prevAirborne = false;
    let lastTime = performance.now();
    let idleTime = 0;
    let rafId = 0;

    const particles: SnowParticle[] = [];

    const readScrollProgress = () => {
      const rect = section.getBoundingClientRect();
      const scrollable = Math.max(1, section.offsetHeight - window.innerHeight);
      rawProgress = clamp(-rect.top / scrollable, 0, 1);
    };
    readScrollProgress();
    smoothProgress = rawProgress;
    prevProgress = rawProgress;
    window.addEventListener('scroll', readScrollProgress, { passive: true });

    const spawnBurst = (
      x: number,
      y: number,
      count: number,
      speedScale: number,
      upwardBias: number,
      dirX: number,
      scaleRef: number
    ) => {
      for (let i = 0; i < count; i++) {
        if (particles.length > 260) particles.shift();
        const isFleck = i % 3 === 0;
        const spread = (Math.random() - 0.5) * 1.15;
        const spd = (0.35 + Math.random() * 0.95) * speedScale * scaleRef;
        particles.push({
          x: x + (Math.random() - 0.5) * 26 * scaleRef,
          y: y + (Math.random() - 0.6) * 8 * scaleRef,
          vx: (dirX * spd + spread * spd * 0.6),
          vy: (-upwardBias * (0.4 + Math.random() * 0.9) * scaleRef) + (Math.random() - 0.35) * 24,
          size: isFleck
            ? (1.2 + Math.random() * 2.1) * scaleRef
            : (7 + Math.random() * 14) * scaleRef,
          grow: isFleck ? 0.4 : 26 + Math.random() * 22,
          alpha: isFleck ? 0.55 + Math.random() * 0.35 : 0.24 + Math.random() * 0.22,
          life: 0,
          maxLife: isFleck ? 0.45 + Math.random() * 0.45 : 0.65 + Math.random() * 0.65,
          kind: isFleck ? 'fleck' : 'puff',
          shade: Math.random() * 0.55,
        });
      }
    };

    const drawCarvedTracks = (tf: ViewportTransform, currentP: number) => {
      const drawSegment = (uStart: number, uEnd: number, alpha: number) => {
        if (uEnd <= uStart + 0.002) return;
        const steps = Math.max(8, Math.ceil((uEnd - uStart) / 0.008));

        // Dual parallel tracks: cool alpine-blue trough + faint sunlit upper edge
        for (const offsetPx of [-2.4, 2.2]) {
          ctx.beginPath();
          for (let s = 0; s <= steps; s++) {
            const u = lerp(uStart, uEnd, s / steps);
            const { v } = sampleTerrain(u);
            const pt = tf.toScreen(u, v);
            const y = pt.y + offsetPx;
            if (s === 0) ctx.moveTo(pt.x, y);
            else ctx.lineTo(pt.x, y);
          }
          ctx.strokeStyle = `rgba(38, 78, 132, ${(alpha * 0.42).toFixed(3)})`;
          ctx.lineWidth = 1.9;
          ctx.lineCap = 'round';
          ctx.stroke();

          ctx.beginPath();
          for (let s = 0; s <= steps; s++) {
            const u = lerp(uStart, uEnd, s / steps);
            const { v } = sampleTerrain(u);
            const pt = tf.toScreen(u, v);
            const y = pt.y + offsetPx - 1.1;
            if (s === 0) ctx.moveTo(pt.x, y);
            else ctx.lineTo(pt.x, y);
          }
          ctx.strokeStyle = `rgba(244, 249, 255, ${(alpha * 0.58).toFixed(3)})`;
          ctx.lineWidth = 1.0;
          ctx.stroke();
        }
      };

      const poseNow = evaluateSkier(currentP, 0);
      if (currentP < P_TAKEOFF) {
        drawSegment(0.0, poseNow.u - 0.004, 0.82);
      } else {
        drawSegment(0.0, U_LIP - 0.002, 0.72);
        if (currentP > P_LAND) {
          drawSegment(U_LAND, Math.min(poseNow.u - 0.004, U_EXIT), 0.88);
        }
      }
    };

    const drawParticles = (filter: 'back' | 'front') => {
      for (let i = 0; i < particles.length; i++) {
        const pt = particles[i];
        const isFront = pt.kind === 'fleck' || i % 3 === 0;
        if ((filter === 'front') !== isFront) continue;

        const t = pt.life / pt.maxLife;
        const env = Math.sin(clamp(t, 0, 1) * Math.PI) * (1 - t * 0.35);
        const a = pt.alpha * env;
        if (a <= 0.005) continue;

        if (pt.kind === 'fleck') {
          ctx.fillStyle = `rgba(245, 250, 255, ${a.toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(pt.x, pt.y, pt.size, 0, Math.PI * 2);
          ctx.fill();
        } else {
          const r = pt.size + pt.grow * t;
          const grad = ctx.createRadialGradient(
            pt.x + r * 0.18,
            pt.y - r * 0.18,
            r * 0.05,
            pt.x,
            pt.y,
            r
          );
          const rCol = Math.round(lerp(244, 188, pt.shade));
          const gCol = Math.round(lerp(249, 212, pt.shade));
          const bCol = Math.round(lerp(255, 238, pt.shade));
          grad.addColorStop(0, `rgba(${rCol}, ${gCol}, ${bCol}, ${a.toFixed(3)})`);
          grad.addColorStop(0.55, `rgba(${rCol}, ${gCol}, ${bCol}, ${(a * 0.42).toFixed(3)})`);
          grad.addColorStop(1, `rgba(${rCol}, ${gCol}, ${bCol}, 0)`);
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(pt.x, pt.y, r, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    };

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;
      idleTime += dt;

      // Smooth critically-damped tracking of scroll progress for cinema-grade motion
      const followRate = reducedMotion ? 1 : 1 - Math.exp(-10.5 * dt);
      smoothProgress = lerp(smoothProgress, rawProgress, followRate);
      if (Math.abs(rawProgress - smoothProgress) < 0.00008) {
        smoothProgress = rawProgress;
      }

      const velocity = (smoothProgress - prevProgress) / Math.max(0.008, dt);
      const speed = Math.abs(velocity);

      const pose = evaluateSkier(smoothProgress, idleTime);
      const tf = computeTransform(vw, vh, pose.u, smoothProgress);

      // Synchronize photographic background image with exact same transform box
      const bgImg = bgImgRef.current;
      if (bgImg) {
        bgImg.style.width = `${tf.drawW}px`;
        bgImg.style.height = `${tf.drawH}px`;
        bgImg.style.transform = `translate3d(${tf.offsetX}px, ${tf.offsetY}px, 0)`;
      }

      // Sync lightweight DOM telemetry without React re-renders
      if (progressBarRef.current) {
        progressBarRef.current.style.transform = `scaleX(${Math.max(0.02, smoothProgress)})`;
      }
      if (headlineRef.current) {
        // Headline sits on the open lower-left shadowed snow face, completely clear of the ridge and backflip;
        // soften gently on compact screens as the skier sweeps low across the landing bowl.
        const isCompact = vw < 768;
        const fade = isCompact
          ? 1 - smoothstep(0.52, 0.78, smoothProgress) * 0.85
          : 1 - smoothstep(0.78, 0.96, smoothProgress) * 0.28;
        const shiftY = smoothstep(0.0, 0.9, smoothProgress) * -14;
        headlineRef.current.style.opacity = fade.toFixed(3);
        headlineRef.current.style.transform = `translate3d(0, ${shiftY}px, 0)`;
        headlineRef.current.style.pointerEvents = fade < 0.35 ? 'none' : 'auto';
      }
      if (scrollPromptRef.current) {
        const promptFade = 1 - smoothstep(0.02, 0.14, smoothProgress);
        scrollPromptRef.current.style.opacity = promptFade.toFixed(3);
      }
      if (pose.phase !== phaseRef.current) {
        phaseRef.current = pose.phase;
        setActivePhase(pose.phase);
      }

      // Compute skier screen position & natural perspective depth scale across the ridge
      const pos = tf.toScreen(pose.u, pose.v);
      const groundPos = tf.toScreen(pose.u, pose.groundV);
      const perspective = lerp(0.84, 1.12, smoothstep(0.08, 0.92, pose.u));
      const baseScale = clamp(tf.drawH * 0.00096, 0.58, 1.14);
      const skierScale = baseScale * perspective;

      // Ambient subtle alpine spindrift blowing off the natural wind-lip & ridge
      if (!reducedMotion && Math.random() < 0.38) {
        const ridgeU =
          Math.random() < 0.65 ? 0.525 + (Math.random() - 0.5) * 0.018 : 0.16 + Math.random() * 0.18;
        const rV = sampleTerrain(ridgeU).v;
        const rPt = tf.toScreen(ridgeU, rV);
        if (particles.length < 240) {
          particles.push({
            x: rPt.x,
            y: rPt.y - 2,
            vx: -(18 + Math.random() * 32) * baseScale,
            vy: -(4 + Math.random() * 14) * baseScale,
            size: (6 + Math.random() * 10) * baseScale,
            grow: 22 + Math.random() * 16,
            alpha: 0.075 + Math.random() * 0.06,
            life: 0,
            maxLife: 1.4 + Math.random() * 1.1,
            kind: 'spindrift',
            shade: 0.12,
          });
        }
      }

      // Emit realistic motion-coupled powder spray while carving on snow
      if (!reducedMotion && !pose.airborne && speed > 0.018 && pose.u < 1.03) {
        const intensity = clamp(speed * 11, 0.35, 3.0);
        const tailX = pos.x - Math.cos(pose.bodyAngle) * 32 * skierScale;
        const tailY = pos.y - Math.sin(pose.bodyAngle) * 32 * skierScale;
        const count = Math.max(1, Math.round(intensity * (pose.phase === 3 ? 3.2 : 1.9)));
        const dirX = velocity >= 0 ? -1 : 1;
        spawnBurst(tailX, tailY, count, 62 + intensity * 38, 42 + intensity * 26, dirX, skierScale);
      }

      // Delicate snow dust shed off skis during mid-air backflip
      if (!reducedMotion && pose.airborne && speed > 0.025 && Math.random() < 0.55) {
        if (particles.length < 250) {
          particles.push({
            x: pos.x + (Math.random() - 0.5) * 18 * skierScale,
            y: pos.y + (Math.random() - 0.5) * 18 * skierScale,
            vx: -28 - Math.random() * 26,
            vy: -12 + Math.random() * 24,
            size: (1.2 + Math.random() * 1.6) * skierScale,
            grow: 0,
            alpha: 0.42,
            life: 0,
            maxLife: 0.55 + Math.random() * 0.35,
            kind: 'fleck',
            shade: 0,
          });
        }
      }

      // Crisp takeoff plume when launching off the wind-lip kicker
      if (!reducedMotion && pose.airborne && !prevAirborne && velocity > 0) {
        const lipPt = tf.toScreen(U_LIP, sampleTerrain(U_LIP).v);
        spawnBurst(lipPt.x - 10 * skierScale, lipPt.y, 26, 135, 92, -0.95, skierScale);
      }

      // Explosive sunlit powder absorption plume on landing stomp
      if (!reducedMotion && !pose.airborne && prevAirborne && velocity > 0 && pose.u > 0.65) {
        spawnBurst(pos.x, pos.y + 2, 42, 175, 118, -0.65, skierScale * 1.15);
        spawnBurst(pos.x + 14 * skierScale, pos.y, 16, 110, 75, 0.55, skierScale * 0.9);
      }

      // Update particles
      for (let i = particles.length - 1; i >= 0; i--) {
        const pt = particles[i];
        pt.life += dt;
        if (pt.life >= pt.maxLife) {
          particles.splice(i, 1);
          continue;
        }
        pt.x += pt.vx * dt;
        pt.y += pt.vy * dt;
        if (pt.kind === 'fleck') {
          pt.vy += 125 * dt; // gravity
          pt.vx *= 1 - 1.1 * dt;
        } else if (pt.kind === 'puff') {
          pt.vy += 24 * dt;
          pt.vx -= 14 * dt; // subtle mountain breeze drifting left
          pt.vx *= 1 - 1.8 * dt;
          pt.vy *= 1 - 1.6 * dt;
        } else {
          // Spindrift
          pt.vx *= 1 - 0.35 * dt;
        }
      }

      // Render synchronized scene
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, vw, vh);

      // 1. Carved dual ski tracks on the snow ridge
      drawCarvedTracks(tf, smoothProgress);

      // 2. Projected cool alpine-blue cast shadow matching upper-right sun direction
      if (pose.u < 1.04) {
        const altPx = pose.altitudeNorm * tf.drawH;
        const shadowFade = clamp(1 - pose.altitudeNorm * 3.1, 0.08, 0.42);
        const shadowShiftX = -10 * skierScale - altPx * 0.28;
        const shadowShiftY = 2.5 + altPx * 0.04;
        const rx = (50 * skierScale) * (1 - pose.altitudeNorm * 0.42);
        const ry = (6.5 * skierScale) * (1 + pose.altitudeNorm * 1.4);
        const { slopeRad } = sampleTerrain(pose.u);

        ctx.save();
        ctx.translate(groundPos.x + shadowShiftX, groundPos.y + shadowShiftY);
        ctx.rotate(slopeRad);
        const shGrad = ctx.createRadialGradient(0, 0, rx * 0.1, 0, 0, rx);
        shGrad.addColorStop(0, `rgba(18, 48, 92, ${shadowFade.toFixed(3)})`);
        shGrad.addColorStop(0.65, `rgba(18, 48, 92, ${(shadowFade * 0.4).toFixed(3)})`);
        shGrad.addColorStop(1, 'rgba(18, 48, 92, 0)');
        ctx.fillStyle = shGrad;
        ctx.beginPath();
        ctx.ellipse(0, 0, Math.max(8, rx), Math.max(3, ry), 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      // 3. Background volumetric powder puffs
      drawParticles('back');

      // 4. Articulated directional backlit freeride skier
      if (pose.u > -0.04 && pose.u < 1.06) {
        drawSkierFigure(ctx, pos.x, pos.y, skierScale, pose);
      }

      // 5. Foreground crisp backlit snow flecks & billowing powder spray overlapping skis
      drawParticles('front');

      prevProgress = smoothProgress;
      prevAirborne = pose.airborne;
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('scroll', readScrollProgress);
    };
  }, []);

  const currentMeta = PHASE_META[activePhase];

  return (
    <section
      ref={sectionRef}
      id="top"
      aria-label="Powder Hound alpine descent hero experience"
      className="relative h-[265vh] sm:h-[290vh] w-full bg-[#08111E]"
    >
      <div className="sticky top-0 h-screen w-full overflow-hidden bg-[#08111E]">
        {/* Synchronized high-resolution panoramic alpine photograph */}
        <img
          ref={bgImgRef}
          src="./images/hero-alpine-ridge.jpg"
          alt="Pristine high-altitude alpine snow ridge and wind-sculpted kicker at dawn beneath jagged peaks"
          width={IMG_WIDTH}
          height={IMG_HEIGHT}
          decoding="async"
          fetchPriority="high"
          className="absolute top-0 left-0 max-w-none select-none pointer-events-none will-change-transform"
          style={{
            width: '100vw',
            height: '100vh',
            objectFit: 'cover',
          }}
        />

        {/* Restrained atmospheric depth scrim: keeps navigation crisp at top and anchors headline cleanly in lower-left snow shadow while leaving the entire ridge & backflip sky untouched */}
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'linear-gradient(180deg, rgba(6,15,28,0.42) 0%, rgba(6,15,28,0.0) 20%, rgba(6,15,28,0.0) 58%, rgba(8,17,30,0.62) 100%)',
          }}
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'radial-gradient(ellipse 58% 52% at 14% 92%, rgba(8,17,30,0.78) 0%, rgba(8,17,30,0.34) 50%, rgba(8,17,30,0) 78%)',
          }}
        />

        {/* Synchronized canvas layer: carved tracks, cast shadow, volumetric spray & articulated skier */}
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none"
        />

        {/* Editorial hero composition: full ridge & sky left open for the skier; headline anchored calmly on the lower-left snow slope */}
        <div className="relative z-10 h-full max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14 flex flex-col justify-end pb-8 sm:pb-11 lg:pb-14 pointer-events-none">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
            <div
              ref={headlineRef}
              className="max-w-[540px] will-change-[transform,opacity] pointer-events-auto"
            >
              <p className="font-mono text-[10.5px] sm:text-[11px] tracking-[0.22em] uppercase text-[#C9DBF0]/92 mb-3.5 flex items-center gap-3">
                <span className="inline-block w-6 h-px bg-[#1D7BFF]" />
                Powder Hound Apparel · Winter 2026
              </p>
              <h1 className="font-display font-medium text-white text-[2.25rem] sm:text-[3.2rem] lg:text-[4rem] leading-[1.0] tracking-[-0.032em]">
                Built for powder days and everything after.
              </h1>
              <p className="mt-3.5 sm:mt-4 text-[13.5px] sm:text-[15px] leading-relaxed text-[#E3ECF6]/90 max-w-[420px] font-light">
                Original graphic tees and heavyweight garment-dyed long sleeves made for powder days, travel, and life after last chair.
              </p>
              <div className="mt-5 sm:mt-7 flex flex-wrap items-center gap-6">
                <button
                  type="button"
                  onClick={onExploreCollection}
                  className="group inline-flex items-center gap-3 bg-[#F7F9FB] text-[#08111E] px-6 py-3.5 text-[11.5px] font-medium tracking-[0.15em] uppercase hover:bg-white transition-colors cursor-pointer"
                >
                  Explore Collection
                  <ArrowRightIcon
                    size={14}
                    className="transition-transform duration-300 group-hover:translate-x-1"
                  />
                </button>
                <button
                  type="button"
                  onClick={toggleAutoPlay}
                  className="inline-flex items-center gap-2.5 text-[11.5px] font-medium tracking-[0.16em] uppercase text-white pb-1 border-b border-white/55 hover:border-white transition-colors cursor-pointer"
                >
                  {isAutoPlaying ? <PauseIcon /> : <PlayIcon />}
                  {isAutoPlaying ? 'Pause Run' : 'Watch Descent'}
                </button>
              </div>
            </div>

            {/* Right column: subtle scroll prompt + live descent telemetry */}
            <div className="flex flex-row md:flex-col items-center md:items-end justify-between md:justify-end gap-4 pointer-events-auto">
              <div
                ref={scrollPromptRef}
                className="flex items-center gap-3 text-white/90 pointer-events-none transition-opacity"
              >
                <span className="font-mono text-[10px] tracking-[0.22em] uppercase text-white/90 order-2 md:order-1">
                  Scroll to descend
                </span>
                <div className="w-px h-8 bg-white/30 overflow-hidden relative order-1 md:order-2">
                  <div className="absolute inset-x-0 top-0 h-full bg-white animate-scroll-tick" />
                </div>
              </div>

              <div className="flex flex-col items-end gap-2 bg-[#08111E]/68 backdrop-blur-md border border-white/16 px-4 py-3 text-white">
                <div className="flex items-center gap-3.5 font-mono text-[10px] tracking-[0.18em] uppercase">
                  <span className="text-[#6EB0FF]">{currentMeta.code} / 04</span>
                  <span className="text-white/95 min-w-[110px] text-right">
                    {currentMeta.label}
                  </span>
                  <span className="hidden sm:inline text-white/55 border-l border-white/20 pl-3.5">
                    {currentMeta.alt}
                  </span>
                  <button
                    type="button"
                    onClick={toggleAutoPlay}
                    aria-label={isAutoPlaying ? 'Pause descent animation' : 'Play descent animation'}
                    className="inline-flex items-center justify-center border-l border-white/20 pl-3 text-white/85 hover:text-white transition-colors cursor-pointer"
                  >
                    {isAutoPlaying ? <PauseIcon size={9} /> : <PlayIcon size={9} />}
                  </button>
                </div>
                <div className="w-full h-[2px] bg-white/18 overflow-hidden">
                  <div
                    ref={progressBarRef}
                    className="h-full w-full bg-[#1D7BFF] origin-left will-change-transform"
                    style={{ transform: 'scaleX(0.02)' }}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

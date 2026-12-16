export type MerchSilhouette = 'Graphic Tees' | 'Long Sleeves';

export type MerchSeries = 'Signature Crest' | 'Après-Ski' | 'Mountain Series';

export type ProductCategory = 'All' | MerchSilhouette | MerchSeries;

export interface ProductSpec {
  label: string;
  value: string;
}

export interface Product {
  id: string;
  sku: string;
  name: string;
  subtitle: string;
  description: string;
  subcategory: MerchSilhouette;
  series: MerchSeries;
  price: number;
  materialTag: string;
  colorName: string;
  colorHex: string;
  secondaryHex?: string;
  image: string;
  imagePadding?: string;
  blendWhite?: boolean;
  sizes: string[];
  specs: ProductSpec[];
  details: string[];
}

export const PRODUCT_CATEGORIES: ProductCategory[] = [
  'All',
  'Graphic Tees',
  'Long Sleeves',
  'Signature Crest',
  'Après-Ski',
  'Mountain Series',
];

export function filterProductsByCategory(
  products: Product[],
  category: ProductCategory
): Product[] {
  if (category === 'All') return products;
  if (category === 'Graphic Tees' || category === 'Long Sleeves') {
    return products.filter((item) => item.subcategory === category);
  }
  return products.filter((item) => item.series === category);
}

export const PRODUCTS: Product[] = [
  {
    id: 'apres-ski-instructor-ls',
    sku: 'PH-AW26-L01',
    name: 'Après Ski Instructor Long Sleeve',
    subtitle: 'Garment-dyed heavyweight cotton long sleeve',
    description:
      'Relaxed-fit lodge crewneck cut from soft-washed heavyweight ring-spun cotton. Finished with a crisp white collegiate Après Ski Instructor · Est. 4PM illustration inspired by classic alpine resort terraces.',
    subcategory: 'Long Sleeves',
    series: 'Après-Ski',
    price: 48,
    materialTag: '6.1 oz Ring-Spun Cotton',
    colorName: 'Blue Jean',
    colorHex: '#5B6E84',
    secondaryHex: '#EAECEF',
    image:
      'https://user76919.na.imgto.link/public/20261216/887a99e7e4e506aad323ad9f-bfe5d45b-46f9-4f5f-8866-8ff7414cf4c3-3676430-front-blue-jean-product.png',
    imagePadding: 'px-8 py-2 sm:py-3',
    blendWhite: true,
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    specs: [
      { label: 'Fabric', value: '100% Ring-Spun US Cotton' },
      { label: 'Weight', value: '6.1 oz / yd² (Heavyweight)' },
      { label: 'Finish', value: 'Garment-Dyed Soft Wash' },
      { label: 'Fit', value: 'Relaxed Unisex Crewneck' },
    ],
    details: [
      'Pre-shrunk garment-dyed Comfort Colors jersey for a broken-in hand feel',
      'Crisp soft-hand white chest screenprint resistant to cracking',
      'Top-stitched rib collar and structured ribbed sleeve cuffs',
      'Twill-taped neck and shoulders for long-term shape retention',
    ],
  },
  {
    id: 'apres-martini-ls',
    sku: 'PH-AW26-L02',
    name: 'Après Martini Long Sleeve',
    subtitle: 'Garment-dyed heavyweight cotton long sleeve',
    description:
      'Warm pigment-dyed terracotta jersey paired with a minimalist single-ink black line illustration celebrating last chair and chalet hour. Soft enough for travel days, substantial enough to wear solo indoors.',
    subcategory: 'Long Sleeves',
    series: 'Après-Ski',
    price: 48,
    materialTag: '6.1 oz Ring-Spun Cotton',
    colorName: 'Terracotta',
    colorHex: '#DF8B72',
    secondaryHex: '#1A1A1A',
    image:
      'https://user76919.na.imgto.link/public/20261216/f4899cbe846db0697f63458f-bfe5d45b-46f9-4f5f-8866-8ff7414cf4c3-4467938-front-terracotta-product.png',
    imagePadding: 'px-8 py-2 sm:py-3',
    blendWhite: true,
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    specs: [
      { label: 'Fabric', value: '100% Ring-Spun US Cotton' },
      { label: 'Weight', value: '6.1 oz / yd² (Heavyweight)' },
      { label: 'Finish', value: 'Garment-Dyed Soft Wash' },
      { label: 'Fit', value: 'Relaxed Unisex Crewneck' },
    ],
    details: [
      'Pre-shrunk heavyweight Comfort Colors body in washed terracotta',
      'Minimalist monochrome black line-art ski & martini chest graphic',
      'Rib-knit cuffs keep sleeves anchored throughout travel and layering',
      'Double-needle stitched bottom hem and reinforced shoulder seams',
    ],
  },
  {
    id: 'powder-hound-crest-tee',
    sku: 'PH-AW26-T01',
    name: 'Powder Hound Classic Crest Tee',
    subtitle: 'Signature logo tri-blend short sleeve',
    description:
      'Our flagship mountain crest printed across an ultra-soft heathered tri-blend crewneck in deep red frost. Features the Powder Hound Apparel wordmark beneath crisp alpine peaks, rising sun, skier silhouette, and paw emblem.',
    subcategory: 'Graphic Tees',
    series: 'Signature Crest',
    price: 34,
    materialTag: '4.5 oz Perfect Tri-Blend',
    colorName: 'Red Frost',
    colorHex: '#A93C44',
    secondaryHex: '#EB6A1F',
    image:
      'https://user76919.na.imgto.link/public/20261216/0914f020849a92d28af34d94-bfe5d45b-46f9-4f5f-8866-8ff7414cf4c3-8577195-front-red-frost-product.png',
    imagePadding: 'px-5 sm:px-6 py-1',
    blendWhite: true,
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    specs: [
      { label: 'Fabric', value: '50% Poly / 25% Cotton / 25% Rayon' },
      { label: 'Weight', value: '4.5 oz / yd² Lightweight' },
      { label: 'Neckline', value: '1x1 Rib-Knit Crewneck' },
      { label: 'Fit', value: 'Classic Unisex Cut' },
    ],
    details: [
      'Breathable District Perfect Tri jersey built for effortless off-slope comfort',
      'Signature Powder Hound Apparel mountain crest with orange paw mark',
      'Heathered frost yarn finish gives each tee subtle tonal depth',
      'Shoulder-to-shoulder taping and easy tear-away neck label',
    ],
  },
  {
    id: 'powder-pals-cold-beers-tee',
    sku: 'PH-AW26-T02',
    name: 'Powder, Pals & Cold Beers Tee',
    subtitle: 'Lodge-dog graphic tri-blend tee',
    description:
      'A tribute to deep mornings, good company, and sun-drenched base-area chairs. Printed on deep heather black tri-blend featuring our signature golden retriever mascot kicking back beside skis and a winter sunset.',
    subcategory: 'Graphic Tees',
    series: 'Après-Ski',
    price: 34,
    materialTag: '4.5 oz Perfect Tri-Blend',
    colorName: 'Black',
    colorHex: '#18181A',
    secondaryHex: '#E87A24',
    image:
      'https://user76919.na.imgto.link/public/20261216/9c10c19bf20ef0b2f8a65e7e-bfe5d45b-46f9-4f5f-8866-8ff7414cf4c3-1621843-front-black-product.png',
    imagePadding: 'px-5 sm:px-6 py-1',
    blendWhite: true,
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    specs: [
      { label: 'Fabric', value: '50% Poly / 25% Cotton / 25% Rayon' },
      { label: 'Weight', value: '4.5 oz / yd² Lightweight' },
      { label: 'Neckline', value: '1x1 Rib-Knit Crewneck' },
      { label: 'Fit', value: 'Classic Unisex Cut' },
    ],
    details: [
      'Ultra-soft tri-blend knit with subtle charcoal-heather character',
      'Full-color front Powder Hound mascot & sunset ski illustration',
      'Smooth breathable drape layers comfortably from lodge to travel',
      'Tear-away label and double-needle stitched sleeves and hem',
    ],
  },
  {
    id: 'going-down-that-tee',
    sku: 'PH-AW26-T03',
    name: 'Going Down That! Graphic Tee',
    subtitle: 'Steep-line graphic tri-blend tee',
    description:
      'Made for the skiers standing at the edge of the steepest drop on the trail map. Rendered in maritime frost heather blue with an action powder-carving graphic and bold Powder Hound Apparel chest print.',
    subcategory: 'Graphic Tees',
    series: 'Mountain Series',
    price: 34,
    materialTag: '4.5 oz Perfect Tri-Blend',
    colorName: 'Maritime Frost',
    colorHex: '#5E7CB5',
    secondaryHex: '#D62828',
    image:
      'https://user76919.na.imgto.link/public/20261216/54a7f6d8d6066e51fb39d37d-bfe5d45b-46f9-4f5f-8866-8ff7414cf4c3-5513320-front-maritime-frost-product.png',
    imagePadding: 'px-5 sm:px-6 py-1',
    blendWhite: true,
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    specs: [
      { label: 'Fabric', value: '50% Poly / 25% Cotton / 25% Rayon' },
      { label: 'Weight', value: '4.5 oz / yd² Lightweight' },
      { label: 'Neckline', value: '1x1 Rib-Knit Crewneck' },
      { label: 'Fit', value: 'Classic Unisex Cut' },
    ],
    details: [
      'Lightweight maritime frost tri-blend in our signature alpine-blue tone',
      'Detailed freeride skier chest illustration with Powder Hound Apparel crest',
      'Pre-washed jersey delivers broken-in softness from day one',
      'Reinforced crew collar built to hold structure wash after wash',
    ],
  },
  {
    id: 'sailer-powder-hound-tee',
    sku: 'PH-AW26-T04',
    name: 'Sailer & Powder Hound Tee',
    subtitle: 'Coast-to-summit graphic tri-blend tee',
    description:
      'For those who split their calendar between open water and fresh snowfall. Features the "Son of a Son of a Sailer and a Powder Hound" sunset-and-summit crest printed on a muted blush frost tri-blend tee.',
    subcategory: 'Graphic Tees',
    series: 'Signature Crest',
    price: 34,
    materialTag: '4.5 oz Perfect Tri-Blend',
    colorName: 'Blush Frost',
    colorHex: '#B2615E',
    secondaryHex: '#1B365D',
    image:
      'https://user76919.na.imgto.link/public/20261216/9a2f90d97f377f7d98c2c5a3-bfe5d45b-46f9-4f5f-8866-8ff7414cf4c3-5367649-front-blush-frost-product.png',
    imagePadding: 'px-5 sm:px-6 py-1',
    blendWhite: true,
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    specs: [
      { label: 'Fabric', value: '50% Poly / 25% Cotton / 25% Rayon' },
      { label: 'Weight', value: '4.5 oz / yd² Lightweight' },
      { label: 'Neckline', value: '1x1 Rib-Knit Crewneck' },
      { label: 'Fit', value: 'Classic Unisex Cut' },
    ],
    details: [
      'Muted rose-rust blush frost heather for a vintage lived-in palette',
      'Coast-meets-peaks front graphic with palm, guitar, skier, and sunset',
      'Soft-hand tri-blend construction engineered for year-round wear',
      'Shoulder-to-shoulder taping with tear-away interior neck tag',
    ],
  },
  {
    id: 'your-wife-my-wife-tee',
    sku: 'PH-AW26-T05',
    name: 'Your Wife / My Wife Ski Tee',
    subtitle: 'Minimal graphic tri-blend short sleeve',
    description:
      'Clean two-panel ski-partner graphic printed in sharp white ink on vibrant royal frost heather. Built on the same featherlight, soft-draping tri-blend body made for resort lounges and weekend ski trips.',
    subcategory: 'Graphic Tees',
    series: 'Mountain Series',
    price: 34,
    materialTag: '4.5 oz Perfect Tri-Blend',
    colorName: 'Royal Frost',
    colorHex: '#395EC0',
    secondaryHex: '#F2F4F8',
    image:
      'https://user76919.na.imgto.link/public/20261216/b329f99b12a080e552b637c8-bfe5d45b-46f9-4f5f-8866-8ff7414cf4c3-4731440-front-royal-frost-product.png',
    imagePadding: 'px-5 sm:px-6 py-1',
    blendWhite: true,
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    specs: [
      { label: 'Fabric', value: '50% Poly / 25% Cotton / 25% Rayon' },
      { label: 'Weight', value: '4.5 oz / yd² Lightweight' },
      { label: 'Neckline', value: '1x1 Rib-Knit Crewneck' },
      { label: 'Fit', value: 'Classic Unisex Cut' },
    ],
    details: [
      'Heathered royal frost blue tri-blend with smooth matte finish',
      'Crisp single-color white graphic print across the upper chest',
      'Lightweight, quick-drying blend ideal after a full day on snow',
      'Double-needle hem stitching and easy tear-away neck label',
    ],
  },
  {
    id: 'ski-beer-wings-tee',
    sku: 'PH-AW26-T06',
    name: 'Ski, Beer & Wings Tee',
    subtitle: 'Après-lodge crest tri-blend tee',
    description:
      'The undisputed base-lodge equation — "Ski · Beer · Wings — That’s a Great Day!" — set over crossed alpine skis, snow-covered peaks, and a frosted pint on soft blush frost heather jersey.',
    subcategory: 'Graphic Tees',
    series: 'Après-Ski',
    price: 34,
    materialTag: '4.5 oz Perfect Tri-Blend',
    colorName: 'Blush Frost',
    colorHex: '#B2615E',
    secondaryHex: '#F0B429',
    image:
      'https://user76919.na.imgto.link/public/20261216/9b3a1b1bcb3312530a82b2ca-bfe5d45b-46f9-4f5f-8866-8ff7414cf4c3-8439512-front-blush-frost-product.png',
    imagePadding: 'px-5 sm:px-6 py-1',
    blendWhite: true,
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    specs: [
      { label: 'Fabric', value: '50% Poly / 25% Cotton / 25% Rayon' },
      { label: 'Weight', value: '4.5 oz / yd² Lightweight' },
      { label: 'Neckline', value: '1x1 Rib-Knit Crewneck' },
      { label: 'Fit', value: 'Classic Unisex Cut' },
    ],
    details: [
      'Soft-washed blush frost tri-blend with authentic heathered grain',
      'Detailed crossed-skis and alpine-peak Powder Hound Apparel emblem',
      'Breathable unisex silhouette designed for relaxed après comfort',
      'Rib-knit collar and shoulder-to-shoulder stabilizing tape',
    ],
  },
  {
    id: 'dont-follow-me-tee',
    sku: 'PH-AW26-T07',
    name: "Don't Follow Me Ski Tee",
    subtitle: 'Retro sunset jump tri-blend tee',
    description:
      'Fair warning for anyone riding behind you in the trees. A retro four-stripe sunset backdrop framed by pine silhouettes and a mid-air skier, printed cleanly on classic heather black tri-blend.',
    subcategory: 'Graphic Tees',
    series: 'Mountain Series',
    price: 34,
    materialTag: '4.5 oz Perfect Tri-Blend',
    colorName: 'Black',
    colorHex: '#18181A',
    secondaryHex: '#2E9E9A',
    image:
      'https://user76919.na.imgto.link/public/20261216/f8f976db318960c08f4f57f6-bfe5d45b-46f9-4f5f-8866-8ff7414cf4c3-9410255-front-black-product.png',
    imagePadding: 'px-5 sm:px-6 py-1',
    blendWhite: true,
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    specs: [
      { label: 'Fabric', value: '50% Poly / 25% Cotton / 25% Rayon' },
      { label: 'Weight', value: '4.5 oz / yd² Lightweight' },
      { label: 'Neckline', value: '1x1 Rib-Knit Crewneck' },
      { label: 'Fit', value: 'Classic Unisex Cut' },
    ],
    details: [
      'Deep heather black tri-blend knit with soft broken-in hand feel',
      'Vintage rust, cream, teal, and gold striped mountain-jump graphic',
      'Resists twisting and shrinking through repeated cold washes',
      'Double-needle finished cuffs and hem with tear-away tag',
    ],
  },
  {
    id: 'endless-ski-season-tee',
    sku: 'PH-AW26-T08',
    name: 'The Endless Ski Season Tee',
    subtitle: 'Vintage badge graphic tri-blend tee',
    description:
      'Inspired by the lifelong pursuit of winter from first November storm to final spring corn run. Circular sunset medallion print on bright green frost tri-blend finished with the Powder Hound Apparel mark.',
    subcategory: 'Graphic Tees',
    series: 'Signature Crest',
    price: 34,
    materialTag: '4.5 oz Perfect Tri-Blend',
    colorName: 'Green Frost',
    colorHex: '#34B368',
    secondaryHex: '#F28C28',
    image:
      'https://user76919.na.imgto.link/public/20261216/a93d037cd35fc1a1debaef34-bfe5d45b-46f9-4f5f-8866-8ff7414cf4c3-8772367-front-green-frost-product.png',
    imagePadding: 'px-5 sm:px-6 py-1',
    blendWhite: true,
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    specs: [
      { label: 'Fabric', value: '50% Poly / 25% Cotton / 25% Rayon' },
      { label: 'Weight', value: '4.5 oz / yd² Lightweight' },
      { label: 'Neckline', value: '1x1 Rib-Knit Crewneck' },
      { label: 'Fit', value: 'Classic Unisex Cut' },
    ],
    details: [
      'Heathered green frost tri-blend offers a vivid spring-skiing accent',
      'Circular vintage medallion featuring standing skis, peaks, and powder turn',
      'Featherweight breathable jersey for travel, summer, or lodge layering',
      'Reinforced crew collar with smooth shoulder-to-shoulder taping',
    ],
  },
];

/**
 * Curated, visually verified, strictly unique editorial photography registry.
 * Every Pexels asset ID below is used exactly once across the entire site.
 */
const pexels = (id: string, width = 1800) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${width}`;

export const EDITORIAL_MEDIA = {
  // Section C: The Skiing Experience
  experienceLead: {
    src: pexels('35712874', 2000),
    alt: 'Backcountry skier carving through deep golden-backlit powder above a Norwegian fjord',
  },
  experienceSpray: {
    src: pexels('20585288', 1600),
    alt: 'Freeride skier executing a hard edge stop in front of a towering wall of powder snow',
  },
  experienceAerial: {
    src: pexels('31934902', 1400),
    alt: 'Skier launching mid-air in a tight tuck jump against a crisp blue sky',
  },
  experienceCrest: {
    src: pexels('14095585', 1400),
    alt: 'Minimalist skier slashing across a snowy mountain crest against a deep slate-blue sky',
  },

  // Section D: Merch Highlights (editorial alpine pairings)
  highlightShell: {
    src: pexels('11455114', 1800),
    alt: 'Alpine freerider overlooking snow-covered peaks in Sölden',
  },
  highlightOptics: {
    src: pexels('36548332', 1800),
    alt: 'Close-up of reflective ski goggles mirroring a snowy alpine slope',
  },
  highlightTouring: {
    src: pexels('19550095', 1400),
    alt: 'Solitary ski tourer ascending a deep-blue shadowed alpine bowl toward sunlit dawn peaks',
  },

  // Section E: Ski Lifestyle Campaign
  campaignBanner: {
    src: pexels('30819550', 2200),
    alt: 'Wide aerial photograph of tiny ski-touring silhouettes ascending a curved ridge across a vast glacial basin',
  },
  campaignChamonix: {
    src: pexels('27301778', 1400),
    alt: 'Black-and-white editorial photograph of alpine skiers traversing a sharp snow ridge in Chamonix',
  },
  campaignNordic: {
    src: pexels('3761215', 1400),
    alt: 'Skier pausing above a frozen Scandinavian valley under crisp winter sun',
  },
  campaignDolomites: {
    src: pexels('33413116', 1400),
    alt: 'Freeride skier sending up a plume of fresh snow across a steep face beneath towering Italian Alps peaks',
  },

  // Section F: Curated Collections
  categoryTouring: {
    src: pexels('31293452', 1400),
    alt: 'Lone tiny skier skinning up an untouched snowy ridge beneath a towering storm-lit alpine peak',
  },
  categoryAllMountain: {
    src: pexels('11370605', 1400),
    alt: 'Skier carving hard across vast icy alpine snow with a long afternoon shadow',
  },
  categoryExpedition: {
    src: pexels('37084814', 1400),
    alt: 'Solitary alpine mountaineer ascending a wide white snow slope beneath mist-shrouded dark granite peaks',
  },
  categoryOptics: {
    src: pexels('30951335', 1400),
    alt: 'Two skiers walking out onto a knife-edge snow ridge in Chamonix overlooking endless peaks',
  },

  // Closing minimalist dispatch panel
  dispatchTracks: {
    src: pexels('15318899', 1600),
    alt: 'Minimalist paired ski tracks carved cleanly across an untouched snow slope beneath a deep alpine-blue sky',
  },
} as const;

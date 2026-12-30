// A reviewed edition role is independent of the article's editorial category.
// Keep the current explicit exceptions and legacy filters for articles without it.
const spaceSlugs = new Set([
  'december-solstice-2026-kampala-equator',
  'webb-five-years-mirrors-sunshield-infrared',
  'hubble-ds-tucanae-star-planet-atmospheric-escape',
  'millet-starry-night-nasa-orion-meteors',
  'iss-cooling-pump-replacement-second-spacewalk-december-2026'
]);
const natureSlugs = new Set([
  'arabian-oryx-recovery-near-threatened-habitat',
  'sumatran-tiger-bukit-barisan-core-stability',
  'snow-leopard-global-assessment-population-estimate',
  'inuit-hunters-nunavut-caribou-parasitic-disease',
  'wisdom-albatross-midway-return-december-2026',
  'thailand-libong-dugongs-seagrass-recovery-evidence'
]);
export const isSpaceStory = a => a.editionRole === 'space' ||
  spaceSlugs.has(a.slug?.current) ||
  /space|astronomy/i.test(a.category?.title||'') ||
  /\b(voyager|telescope|astronomy|asteroid|galaxy|orbital|exoplanet|nasa|interstellar)\b/i.test(a.title);
export const isNatureStory = a => ['nature','climate'].includes(a.editionRole) ||
  natureSlugs.has(a.slug?.current) ||
  /climate|wildlife|environment|conservation|biodiversity/i.test(a.category?.title||'') ||
  /\b(climate|wildlife|biodiversity|drought|heatwave|coral reefs?|endangered species|mangroves)\b/i.test(a.title);

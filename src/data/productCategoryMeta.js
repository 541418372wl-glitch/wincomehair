import { commercialLandingPages } from './commercialLandingPages.js';
import { productMeta } from './productMeta.js';

function representativeImage(slug) {
  const { image, imageAlt } = productMeta[slug];
  return { image, imageAlt };
}

export const productCategoryMeta = {
  'hair-claw-clips': {
    shortName: 'Hair Claw Clips',
    seoTitle: 'Bulk Claw Clips & Custom Logo Claw Clip Manufacturer | WINCOME',
    description: 'Source acetate, PC, ABS, acrylic and metal claw clips. Three stock styles start at 500 pcs per style per color. Custom MOQ: 1,000 pcs per design per color.',
    ...representativeImage('claw-butterfly'),
  },
  headbands: {
    shortName: 'Headbands',
    seoTitle: 'Custom Headbands & Bulk Wholesale Headband Manufacturer | WINCOME',
    description: 'Source custom and bulk headbands for private-label brands: padded, knotted, satin, velvet and stretch styles. Custom colors, logos and packaging from 1,000 pcs MOQ.',
    ...representativeImage('headband-braided'),
  },
  scrunchies: {
    shortName: 'Scrunchies',
    seoTitle: 'Custom Scrunchies & Bulk Wholesale Silk/Satin Scrunchies | WINCOME',
    description: 'Wholesale 100% mulberry silk, polyester satin, velvet and rhinestone scrunchies with custom labels and packaging. Compare widths/diameters; production MOQ 1,500 pcs.',
    ...representativeImage('scrunchie-velvet'),
  },
  'hair-bows': {
    shortName: 'Hair Bows',
    seoTitle: 'Custom Hair Bows & Wholesale Satin/Velvet Bow Clips | WINCOME',
    description: 'Bulk and custom satin, velvet, grosgrain and long-tail hair bows on duckbill or spring barrette clips. Custom colors, logos and display cards from 1,500 pcs MOQ.',
    ...representativeImage('bow-clip'),
  },
  'hair-clips-barrettes': {
    shortName: 'Hair Clips & Barrettes',
    seoTitle: commercialLandingPages.hairClips.seoTitle,
    description: commercialLandingPages.hairClips.metaDescription,
    ...representativeImage('clip-pearl'),
  },
};

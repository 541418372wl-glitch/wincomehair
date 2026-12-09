import { productCategoryMeta } from './productCategoryMeta.js';

function categoryImage(category) {
  const { image, imageAlt } = productCategoryMeta[category];
  return { image, imageAlt };
}

export const industrySolutions = {
  'hair-salons': {
    label: 'Hair Salons & Beauty Brands',
    path: '/solutions/hair-salons',
    title: 'Wholesale & Private-Label Hair Accessories for Salons and Beauty Brands',
    seoTitle: 'Wholesale & Private-Label Hair Accessories for Hair Salons | WINCOME',
    description: 'Source claw clips, headbands and scrunchies for salon retail or a studio label. Compare stock and custom minimums, fit checks and sample terms.',
    inquiryCategory: 'hair-claw-clips',
    ...categoryImage('hair-claw-clips'),
  },
  'boutiques-retailers': {
    label: 'Boutiques & Retailers',
    path: '/solutions/boutiques-retailers',
    title: 'Wholesale Hair Accessories for Boutiques & Retail Stores',
    seoTitle: 'Wholesale Hair Accessories for Boutiques & Retail Stores | WINCOME',
    description: 'Plan a boutique assortment of scrunchies, bows and barrettes. Compare opening quantities, retail display cards and repeat-order specifications.',
    inquiryCategory: 'scrunchies',
    ...categoryImage('hair-clips-barrettes'),
  },
  'dtc-amazon-brands': {
    label: 'DTC & Marketplace Brands',
    path: '/solutions/dtc-amazon-brands',
    title: 'Custom Hair Accessories for DTC, Shopify, Amazon & Etsy Brands',
    seoTitle: 'Custom Hair Accessories Manufacturer for DTC & Marketplace Brands | WINCOME',
    description: 'Plan a private-label accessory launch for Shopify, Amazon or Etsy. Compare custom MOQ, product variants, packaging versions and sample checks.',
    inquiryCategory: 'claw-clips',
    ...categoryImage('scrunchies'),
  },
  'bridal-events': {
    label: 'Bridal Boutiques & Event Planners',
    path: '/solutions/bridal-events',
    title: 'Bulk & Custom Hair Accessories for Bridal Boutiques and Events',
    seoTitle: 'Bulk & Custom Hair Accessories for Bridal Boutiques and Events | WINCOME',
    description: 'Source satin bows, pearl barrettes and headbands for bridal retail and event programs. Plan color approvals, gift packaging and sample timing.',
    inquiryCategory: 'hair-bows',
    ...categoryImage('hair-bows'),
  },
  'promotional-corporate-gifts': {
    label: 'Promotional & Corporate Gifts',
    path: '/solutions/promotional-corporate-gifts',
    title: 'Custom Logo Hair Accessories for Promotional & Corporate Gifting',
    seoTitle: 'Custom Logo Hair Accessories for Promotional & Corporate Gifts | WINCOME',
    description: 'Plan branded headbands, scrunchies and claw clips for corporate gifts or promotions. Review logo placement, pack-out and minimum order terms.',
    inquiryCategory: 'headbands',
    ...categoryImage('headbands'),
  },
};

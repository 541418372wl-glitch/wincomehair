// Lightweight product metadata stays separate from the lazy product-detail template.

import { selectedProducts } from './selectedProductStyles.js';

const regularProducts = {
  'claw-acetate': { name: 'Acetate Hair Claw Clips', moq: '1,000 pcs', perDesignAndColor: true, summary: 'Source 6, 8 or 11 cm cellulose acetate claw clips. Compare matte, gloss and tortoiseshell finishes for your quote.' },
  'claw-metal': { name: 'Metal Hair Claw Clips', moq: '1,000 pcs', perDesignAndColor: true, summary: 'Source 6, 8 or 11 cm zinc alloy claw clips. Compare gold, silver, rose gold and gunmetal finishes for your range.' },
  'claw-plastic': { name: 'Plastic Hair Claws', moq: '1,000 pcs', perDesignAndColor: true, summary: 'Source 6, 8 or 11 cm injection-molded ABS hair claws. Specify gloss or matte finish and color in your quote.' },
  'claw-butterfly': { name: 'Butterfly Hair Claw Clips', moq: '1,000 pcs', perDesignAndColor: true, summary: 'Source 7 cm butterfly claw clips with translucent resin wings and a gold-tone frame. Confirm color and finish.' },
  'claw-rectangular': { name: 'Rectangular Hair Claw Clips', moq: '1,000 pcs', perDesignAndColor: true, summary: 'Compare 7 and 9 cm open-frame rectangular claws in cellulose acetate or resin. Review gloss, matte and marble.' },
  'headband-pearl': { name: 'Pearl Embellished Headbands', moq: '1,000 pcs', summary: 'Choose faux-pearl headbands on a flexible metal base with a listed 38 cm circumference. Compare gold, silver and rose gold tones.' },
  'headband-knotted': { name: 'Knotted Fabric Headbands', moq: '1,000 pcs', summary: 'Develop knotted fabric headbands in velvet, cotton or silk. Compare the center knot and the listed 38 cm circumference on samples.' },
  'headband-padded': { name: 'Padded Cushion Headbands', moq: '1,000 pcs', summary: 'Source foam-padded headbands with velvet or satin covers. Review the listed 38 cm circumference and specify padding and lining.' },
  'headband-braided': { name: 'Braided Velvet Headbands', moq: '1,000 pcs', summary: 'Build a velvet headband range around a three-strand braid and a listed 38 cm circumference. Confirm the shade and braid profile.' },
  'headband-satin': { name: 'Satin Headbands', moq: '1,000 pcs', summary: 'Source high-sheen satin headbands with a listed 38 cm circumference. Specify the preferred profile, lining and branded packaging.' },
  'scrunchie-silk': { name: 'Silk Scrunchies', moq: '1,500 pcs', summary: 'Source mulberry silk scrunchies with a listed 12 cm diameter. Confirm the fabric specification, elastic and care on the sample.' },
  'scrunchie-velvet': { name: 'Velvet Scrunchies', moq: '1,500 pcs', summary: 'Order 12 cm velvet scrunchies with a soft pile for your seasonal range. Specify the shade, elastic feel and display packaging.' },
  'scrunchie-cotton': { name: 'Cotton Hair Ties', moq: '1,500 pcs', summary: 'Source cotton hair ties in a listed 10 cm diameter. Confirm knit texture, elastic tension and the pack count for the order.' },
  'scrunchie-ruffled': { name: 'Ruffled Satin Scrunchies', moq: '1,500 pcs', summary: 'Choose 12 cm ruffled satin scrunchies with stacked gathers for a fuller silhouette. Specify the color, finish and inner elastic.' },
  'scrunchie-bow': { name: 'Satin Bow Scrunchies', moq: '1,500 pcs', summary: 'Order 12 cm satin scrunchies with a matching fabric bow. Confirm bow proportion, color and elastic tension on finished samples.' },
  'bow-satin': { name: 'Satin Hair Bows', moq: '1,500 pcs', summary: 'Source double-layer satin hair bows in 8, 12 or 18 cm. Choose a matte or shiny finish and confirm the clip base and display card.' },
  'bow-grosgrain': { name: 'Grosgrain Ribbon Bows', moq: '1,500 pcs', summary: 'Compare 8, 12 and 18 cm grosgrain ribbon bows with a ribbed finish. Confirm ribbon color, tail length and backing dimensions.' },
  'bow-clip': { name: 'Bow Hair Clips', moq: '1,500 pcs', summary: 'Source fabric bows on metal alligator clips in 6, 10 or 14 cm. Compare satin, velvet and grosgrain with the same clip base.' },
  'bow-multilayer': { name: 'Multi-Layer Satin Bow Clips', moq: '1,500 pcs', summary: 'Source 7, 11 or 15 cm multi-layer satin bow clips. Confirm the gathered profile, finish and choice of barrette or alligator clip.' },
  'bow-oversized': { name: 'Oversized Hair Bows', moq: '1,500 pcs', summary: 'Choose oversized satin bows in 14, 18 or 22 cm widths. Confirm the loop shape, clip support and packing for the finished bow.' },
  'clip-pearl': { name: 'Pearl Hair Barrettes', moq: '2,000 pcs', perDesignAndColor: true, summary: 'Source 6, 9 or 12 cm faux-pearl barrettes. Compare gold and silver bases with single-row or cluster layouts.' },
  'clip-acetate': { name: 'Acetate Hair Barrettes', moq: '2,000 pcs', perDesignAndColor: true, summary: 'Choose 7–10 cm cellulose acetate barrettes in oval, rectangle or teardrop shapes. Compare marble or tortoiseshell.' },
  'clip-matte': { name: 'Matte Snap Hair Clips', moq: '2,000 pcs', perDesignAndColor: true, summary: 'Order 5, 7 or 9 cm matte metal snap clips. Confirm powder-coat color, backing size and preferred display card.' },
  'clip-crystal': { name: 'Crystal Rhinestone Barrettes', moq: '2,000 pcs', perDesignAndColor: true, summary: 'Source 8 or 11 cm rhinestone barrettes on a gold-tone frame. Confirm stone layout, closure and attachment.' },
  'clip-flower': { name: 'Flower Hair Clips', moq: '2,000 pcs', perDesignAndColor: true, summary: 'Choose 5, 7 or 9 cm floral clips with crystal petals on a gold-tone frame. Confirm the scale and clip base.' },
  'clip-pearl-barrette': { name: 'Pearl Cluster Barrettes', moq: '2,000 pcs', perDesignAndColor: true, summary: 'Compare 5, 8 and 10 cm faux-pearl cluster barrettes. Confirm the cluster layout and gold or silver tone.' },
  'clip-acetate-snap': { name: 'Acetate Snap Hair Clips', moq: '2,000 pcs', perDesignAndColor: true, summary: 'Order 5, 7 or 9 cm cellulose acetate snap clips in marble, tortoiseshell, pearl-effect or solid finishes.' },
  'bow-satin-barrette': { name: 'Satin Ribbon Bow Barrettes', moq: '1,500 pcs', summary: 'Source satin ribbon bow barrettes with a listed 10 cm bow width and 15–20 cm tails. Confirm the barrette and card dimensions.' },
  'claw-butterfly-resin': { name: 'Resin Butterfly Claw Clips', moq: '1,000 pcs', perDesignAndColor: true, summary: 'Source 7 or 9 cm resin butterfly claw clips on a gold-tone or rose-gold-tone frame. Confirm colors and accents.' },
};

function buildRegularProductDescription({ summary, moq, perDesignAndColor }) {
  const minimum = perDesignAndColor
    ? `Custom MOQ: ${moq} per design per color.`
    : `Production MOQ: ${moq}.`;
  return `${summary} ${minimum}`;
}

export const productMeta = {
  ...Object.fromEntries(selectedProducts.map(product => [product.slug, {
    name: product.title,
    seoTitle: `${product.title} | WINCOME`,
    seoDescription: product.metaDescription,
    image: product.image,
  }])),
  ...Object.fromEntries(Object.entries(regularProducts).map(([slug, product]) => [slug, {
    name: product.name,
    moq: product.moq,
    seoDescription: buildRegularProductDescription(product),
  }])),
};

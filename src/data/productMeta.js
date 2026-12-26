// Lightweight product metadata stays separate from the lazy product-detail template.

import { selectedProducts } from './selectedProductStyles.js';

const regularProducts = {
  'claw-acetate': { name: 'Acetate Hair Claw Clips', moq: '1,000 pcs', perDesignAndColor: true, summary: 'Source 6, 8 or 11 cm cellulose acetate claw clips. Compare matte, gloss and tortoiseshell finishes for your quote.', imageAlt: 'Rectangular acetate claw clips in tortoiseshell, amber, lavender and translucent finishes' },
  'claw-metal': { name: 'Metal Hair Claw Clips', moq: '1,000 pcs', perDesignAndColor: true, summary: 'Source 6, 8 or 11 cm zinc alloy claw clips. Compare gold, silver, rose gold and gunmetal finishes for your range.', imageAlt: 'Rounded claw clips in tortoiseshell, amber, cream, green and slate shades' },
  'claw-plastic': { name: 'Plastic Hair Claws', moq: '1,000 pcs', perDesignAndColor: true, summary: 'Source 6, 8 or 11 cm injection-molded ABS hair claws. Specify gloss or matte finish and color in your quote.', imageAlt: 'Assorted plastic hair claw clips in tortoiseshell, translucent and solid finishes' },
  'claw-butterfly': { name: 'Butterfly Hair Claw Clips', moq: '1,000 pcs', perDesignAndColor: true, summary: 'Source 7 cm butterfly claw clips with translucent resin wings and a gold-tone frame. Confirm color and finish.', imageAlt: 'Butterfly-shaped claw clips in pink, cream, brown and black with decorative frames' },
  'claw-rectangular': { name: 'Rectangular Hair Claw Clips', moq: '1,000 pcs', perDesignAndColor: true, summary: 'Compare 7 and 9 cm open-frame rectangular claws in cellulose acetate or resin. Review gloss, matte and marble.', imageAlt: 'Open-frame rectangular claw clips in mottled, translucent and black finishes' },
  'headband-pearl': { name: 'Pearl Embellished Headbands', moq: '1,000 pcs', summary: 'Choose faux-pearl headbands on a flexible metal base with a listed 38 cm circumference. Compare gold, silver and rose gold tones.', imageAlt: 'Pearl-embellished headbands draped over a cream display roll' },
  'headband-knotted': { name: 'Knotted Fabric Headbands', moq: '1,000 pcs', summary: 'Develop knotted fabric headbands in velvet, cotton or silk. Compare the center knot and the listed 38 cm circumference on samples.', imageAlt: 'Knotted, padded and pearl-trimmed headbands displayed on a cream stand' },
  'headband-padded': { name: 'Padded Cushion Headbands', moq: '1,000 pcs', summary: 'Source foam-padded headbands with velvet or satin covers. Review the listed 38 cm circumference and specify padding and lining.', imageAlt: 'Padded headbands with smooth, patterned and pearl-trimmed finishes' },
  'headband-braided': { name: 'Braided Velvet Headbands', moq: '1,000 pcs', summary: 'Build a velvet headband range around a three-strand braid and a listed 38 cm circumference. Confirm the shade and braid profile.', imageAlt: 'Braided velvet headbands in black, burgundy, brown, cream, green and pink' },
  'headband-satin': { name: 'Satin Headbands', moq: '1,000 pcs', summary: 'Source high-sheen satin headbands with a listed 38 cm circumference. Specify the preferred profile, lining and branded packaging.', imageAlt: 'Smooth, gathered and pearl-trimmed headbands in charcoal, burgundy, green and beige' },
  'scrunchie-silk': { name: 'Silk Scrunchies', seoTitle: '12 cm Mulberry Silk Scrunchie — Custom Bulk OEM | WINCOME', moq: '1,500 pcs', summary: 'Source mulberry silk scrunchies with a listed 12 cm diameter. Confirm the fabric specification, elastic and care on the sample.', imageAlt: 'Four glossy silk scrunchies in champagne, blush, silver and ivory' },
  'scrunchie-velvet': { name: 'Velvet Scrunchies', moq: '1,500 pcs', summary: 'Order 12 cm velvet scrunchies with a soft pile for your seasonal range. Specify the shade, elastic feel and display packaging.', imageAlt: 'Gathered scrunchies with round or ribbon-tail profiles in soft and dark colors' },
  'scrunchie-cotton': { name: 'Cotton Hair Ties', moq: '1,500 pcs', summary: 'Source cotton hair ties in a listed 10 cm diameter. Confirm knit texture, elastic tension and the pack count for the order.', imageAlt: 'Gathered hair ties with plain or ribbon-tail profiles in blush, sage, cream, lavender and black' },
  'scrunchie-ruffled': { name: 'Ruffled Satin Scrunchies', moq: '1,500 pcs', summary: 'Choose 12 cm ruffled satin scrunchies with stacked gathers for a fuller silhouette. Specify the color, finish and inner elastic.', imageAlt: 'Layered ruffled scrunchies in cream, pink, green, lavender and black' },
  'scrunchie-bow': { name: 'Satin Bow Scrunchies', moq: '1,500 pcs', summary: 'Order 12 cm satin scrunchies with a matching fabric bow. Confirm bow proportion, color and elastic tension on finished samples.', imageAlt: 'Gathered scrunchies and bow scrunchies in ivory, pink, sage, lavender and black' },
  'bow-satin': { name: 'Satin Hair Bows', moq: '1,500 pcs', summary: 'Source double-layer satin hair bows in 8, 12 or 18 cm. Choose a matte or shiny finish and confirm the clip base and display card.', imageAlt: 'Four satin hair bows with long tails in pink, lavender, mint and ivory' },
  'bow-grosgrain': { name: 'Grosgrain Ribbon Bows', moq: '1,500 pcs', summary: 'Compare 8, 12 and 18 cm grosgrain ribbon bows with a ribbed finish. Confirm ribbon color, tail length and backing dimensions.', imageAlt: 'Ribbon bows with short and long tails in cream, pink, sage and black' },
  'bow-clip': { name: 'Bow Hair Clips', moq: '1,500 pcs', summary: 'Source fabric bows on metal alligator clips in 6, 10 or 14 cm. Compare satin, velvet and grosgrain with the same clip base.', imageAlt: 'Bow hair clips with short and long ribbon tails arranged on a neutral display' },
  'bow-multilayer': { name: 'Multi-Layer Satin Bow Clips', moq: '1,500 pcs', summary: 'Source 7, 11 or 15 cm multi-layer satin bow clips. Confirm the gathered profile, finish and choice of barrette or alligator clip.', imageAlt: 'Layered ribbon bow clips in ivory, pink, sage, lavender and brown' },
  'bow-oversized': { name: 'Oversized Hair Bows', moq: '1,500 pcs', summary: 'Choose oversized satin bows in 14, 18 or 22 cm widths. Confirm the loop shape, clip support and packing for the finished bow.', imageAlt: 'Oversized hair bows with long ribbon tails in cream, pink, lavender and sage' },
  'clip-pearl': { name: 'Pearl Hair Barrettes', moq: '2,000 pcs', perDesignAndColor: true, summary: 'Source 6, 9 or 12 cm faux-pearl barrettes. Compare gold and silver bases with single-row or cluster layouts.', imageAlt: 'Hair barrettes with pearl-like beads on gold-tone and silver-tone settings' },
  'clip-acetate': { name: 'Acetate Hair Barrettes', moq: '2,000 pcs', perDesignAndColor: true, summary: 'Choose 7–10 cm cellulose acetate barrettes in oval, rectangle or teardrop shapes. Compare marble or tortoiseshell.', imageAlt: 'Marbled and translucent hair clips with rounded and tapered decorative shapes' },
  'clip-matte': { name: 'Matte Snap Hair Clips', moq: '2,000 pcs', perDesignAndColor: true, summary: 'Order 5, 7 or 9 cm matte metal snap clips. Confirm powder-coat color, backing size and preferred display card.', imageAlt: 'Six matte open-center hair clips in muted cream, blue, green and brown shades' },
  'clip-crystal': { name: 'Crystal Rhinestone Barrettes', moq: '2,000 pcs', perDesignAndColor: true, summary: 'Source 8 or 11 cm rhinestone barrettes on a gold-tone frame. Confirm stone layout, closure and attachment.', imageAlt: 'Crystal rhinestone barrettes on a round glass dish' },
  'clip-flower': { name: 'Flower Hair Clips', moq: '2,000 pcs', perDesignAndColor: true, summary: 'Choose 5, 7 or 9 cm floral clips with crystal petals on a gold-tone frame. Confirm the scale and clip base.', imageAlt: 'Crystal and pearl-like hair clips with a floral spray clip on a glass dish' },
  'clip-pearl-barrette': { name: 'Pearl Cluster Barrettes', moq: '2,000 pcs', perDesignAndColor: true, summary: 'Compare 5, 8 and 10 cm faux-pearl cluster barrettes. Confirm the cluster layout and gold or silver tone.', imageAlt: 'Curved barrettes with clustered pearl-like beads and gold-tone accents' },
  'clip-acetate-snap': { name: 'Acetate Snap Hair Clips', moq: '2,000 pcs', perDesignAndColor: true, summary: 'Order 5, 7 or 9 cm cellulose acetate snap clips in marble, tortoiseshell, pearl-effect or solid finishes.', imageAlt: 'Slim and open-frame acetate snap clips in cream, blush, blue and mottled brown' },
  'bow-satin-barrette': { name: 'Satin Ribbon Bow Barrettes', moq: '1,500 pcs', summary: 'Source satin ribbon bow barrettes with a listed 10 cm bow width and 15–20 cm tails. Confirm the barrette and card dimensions.', imageAlt: 'Satin ribbon bow barrettes in ivory, pink, plum, sage, brown and black' },
  'claw-butterfly-resin': { name: 'Resin Butterfly Claw Clips', moq: '1,000 pcs', perDesignAndColor: true, summary: 'Source 7 or 9 cm resin butterfly claw clips on a gold-tone or rose-gold-tone frame. Confirm colors and accents.', imageAlt: 'Translucent resin butterfly claw clips in cream, amber and pink' },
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
    imageAlt: product.alt,
  }])),
  ...Object.fromEntries(Object.entries(regularProducts).map(([slug, product]) => [slug, {
    name: product.name,
    ...(product.seoTitle ? { seoTitle: product.seoTitle } : {}),
    moq: product.moq,
    seoDescription: buildRegularProductDescription(product),
    image: `/assets/images/product-${slug}.webp`,
    imageAlt: product.imageAlt,
  }])),
};

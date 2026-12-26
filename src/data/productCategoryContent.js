import { buyerDecisionClusters, HAIR_CLIP_BUYER_DECISION_CLUSTER } from './buyerDecisionClusters.js';

export const productCategoryContent = {
  'hair-claw-clips': {
    developmentRoute: {
      title: 'Decide What Needs to Change',
      intro: 'Start with the change you need, rather than choosing a material from appearance alone. A familiar silhouette with a new color is a different brief from a clip that needs more usable capacity or an original outline. Ask the quotation to state which parts of the reference can be retained and which need development.',
      routes: [
        {
          startingPoint: 'An existing product direction with appearance changes',
          brief: 'Identify the reference, color or pattern, finish, logo placement and packaging version.',
          question: 'Which changes are feasible on the reference construction, and which require a different process or tooling?',
        },
        {
          startingPoint: 'A reference that needs a different fit or hold',
          brief: 'Identify the target hairstyle and the requested changes to jaw opening, teeth, weight or spring behavior.',
          question: 'Which dimensions and components must change, and how will the sample be assessed against the intended use?',
        },
        {
          startingPoint: 'An original silhouette or decorative concept',
          brief: 'Provide your design files, views, key dimensions and a list of features that must be preserved.',
          question: 'Which development or tooling steps are proposed, and which costs and revision terms remain to be confirmed?',
        },
      ],
    },
    quoteBrief: 'For a custom quote, share the style or reference, quantity and color split, logo artwork and placement, packaging, destination and required delivery date. Logo methods and the production schedule need confirmation for the selected construction.',
    positioning: 'Built for fashion, beauty and private-label programs that need reliable grip, repeatable color and retail-ready presentation.',
    facts: [
      { label: 'Custom MOQ', value: '1,000 pcs', note: 'Per design per color' },
      { label: 'Production', value: 'Confirm separately', note: 'Schedule depends on specifications, quantity and sample approval' },
      { label: 'Materials', value: '4 core options', note: 'Acetate, ABS, metal and resin' },
      { label: 'Sampling', value: 'Approx. 15 days', note: 'Confirm the sample schedule for your selected style and requirements' },
    ],
    customization: [
      { area: 'Construction', options: 'Cellulose acetate, ABS plastic, zinc alloy, resin or mixed-material designs' },
      { area: 'Fit & hold', options: 'Overall length, jaw opening, tooth depth, spacing and spring tension' },
      { area: 'Color & finish', options: 'Pantone-matched solid colors, patterns, translucent effects, plating and surface finish' },
      { area: 'Branding', options: 'Laser engraving, metal logo plates, printed cards and branded inserts' },
      { area: 'Packaging', options: 'Individual cards, pouches, gift boxes and display-ready assortments' },
    ],
    buyers: [
      { title: 'Fashion & beauty brands', text: 'Develop coordinated seasonal colors, statement shapes and branded packaging.' },
      { title: 'Retailers & wholesalers', text: 'Build mixed assortments across premium acetate, everyday plastic and decorative metal ranges.' },
      { title: 'Subscription & gift programs', text: 'Combine selected styles into themed sets with cards, pouches or gift boxes.' },
    ],
    relatedGuides: [
      { slug: 'bulk-claw-clips-with-custom-logo-guide', title: 'Bulk Claw Clips with Custom Logo', text: 'Compare stock orders of 500 pieces per style per color with custom production, then plan a logo and sample brief.' },
      { slug: 'flexible-vs-rigid-claw-clips', title: 'Flexible vs Rigid Claw Clips', text: 'Compare material identity, flex recovery, spring hold, testing and responsible product claims.' },
      { slug: 'acetate-vs-plastic-claw-clips', title: 'Acetate vs Plastic Claw Clips', text: 'Compare finish, durability, tooling and price positioning before selecting a material.' },
      { slug: 'claw-clip-size-guide', title: 'Claw Clip Size Guide', text: 'Match clip capacity, tooth depth and jaw opening to the target hairstyle.' },
      { slug: 'claw-clips-thick-long-hair', title: 'Claw Clips for Thick, Long Hair', text: 'See which construction details matter most for high-volume hair.' },
    ],
  },
  headbands: {
    positioning: 'Private-label headband production with adjustable structure, comfort, fabric, decoration and packaging for fashion and occasion collections.',
    sourcingOverview: {
      intro: 'Start with the structure, then specify the cover fabric and finish. Custom production starts at 1,000 pieces for listed headbands. Allow about 15 days for a physical sample and confirm bulk timing separately.',
      styles: [
        { style: 'Padded', construction: 'Foam padding under a fabric cover builds a raised profile.', fit: 'Statement fashion ranges. Check padding height, symmetry and pressure at the ends.' },
        { style: 'Knotted', construction: 'A fabric knot adds volume at the center of the band.', fit: 'Seasonal fashion assortments. Check the knot position, seam feel and band curve.' },
        { style: 'Satin', construction: 'A smooth satin cover gives the band a lustrous finish. Specify the fabric fiber separately.', fit: 'Polished everyday or occasion collections. Review color, surface finish and lining grip.' },
        { style: 'Velvet', construction: 'A pile fabric adds texture and can be wrapped or braided.', fit: 'Seasonal or gift ranges. Compare pile direction, color under your display lighting and seam placement.' },
        { style: 'Stretch fabric', construction: 'Soft fabric and an elastic construction conform around the head.', fit: 'Everyday basics. Check relaxed dimensions, comfortable stretch and recovery on the sample.' },
      ],
      branding: 'For private label, send logo artwork and indicate a woven label, embroidery or logo plate position. Share hang card, sleeve or box dimensions so the branding, fit and presentation can be reviewed during sampling.',
    },
    facts: [
      { label: 'Starting MOQ', value: '1,000 pcs', note: 'All listed headband styles' },
      { label: 'Production', value: 'Confirm separately', note: 'Schedule depends on specifications, quantity and sample approval' },
      { label: 'Core styles', value: '5 directions', note: 'Padded, knotted, braided, satin and pearl' },
      { label: 'Sampling', value: 'Approx. 15 days', note: 'Physical sample for fit and finish approval' },
    ],
    customization: [
      { area: 'Core & fit', options: 'Core width, curvature, end treatment, pressure and underside grip' },
      { area: 'Cover materials', options: 'Satin, velvet, cotton, silk and customer-specified fabrics' },
      { area: 'Silhouette', options: 'Padded, knotted, braided, flat and embellished constructions' },
      { area: 'Decoration', options: 'Pearls, crystals, trims, embroidery, woven labels and logo plates' },
      { area: 'Packaging', options: 'Hang cards, protective sleeves, gift boxes and coordinated retail sets' },
    ],
    buyers: [
      { title: 'Fashion labels', text: 'Translate seasonal fabrics, prints and colors into coordinated headband capsules.' },
      { title: 'Bridal & occasion brands', text: 'Develop embellished styles with pearl, crystal and premium presentation packaging.' },
      { title: 'Retail programs', text: 'Balance padded statement designs with comfortable everyday satin and fabric styles.' },
    ],
    relatedGuides: [
      { slug: 'custom-headbands-wholesale-buyer-guide', title: 'Custom Headbands Wholesale Guide', text: 'Compare structured and stretch headbands, then define the fit, labels and sample checks for a bulk order.' },
      { slug: 'velvet-vs-cotton-headbands', title: 'Headband Materials Compared', text: 'Compare velvet, cotton and silk by comfort, finish and brand positioning.' },
      { slug: 'why-headbands-hurt-or-slip', title: 'Why Headbands Hurt or Slip', text: 'Use fit, curvature and underside grip to reduce common comfort problems.' },
      { slug: 'private-label-hair-accessories-guide', title: 'Private-Label Hair Accessories Guide', text: 'Plan branding, samples and packaging before placing a production order.' },
    ],
  },
  scrunchies: {
    oemSpecTable: {
      id: 'scrunchie-oem-spec-table',
      title: 'Scrunchie OEM Material & Specification Matrix',
      intro: 'Compare the four core scrunchie fabrics, listed widths and sample checks before requesting a quotation. Coordinated from Hangzhou, China with specialized cut-and-sew production lines; confirm final color splits, pack formats and sample charges in writing.',
      caption: 'Compare mulberry silk, polyester satin, velvet and cotton scrunchies by width, branding and packaging options, sample checks and production MOQ.',
      headers: ['Fabric Option', 'Listed Widths & Diameters', 'Branding, Sets & Sample Checks', 'Production MOQ'],
      rows: [
        [
          '100% Mulberry Silk',
          '2, 4, 6 and 8 cm listed widths (~6, 8, 12 and 16 cm outer diameters); 12 cm catalog style; 1 cm skinny width and custom diameters quoted on request',
          'Woven labels (including compact / micro-tab placement), hang tags, gift boxes or coordinated sets; confirm fabric hand-feel, seam finish, elastic recovery and care label on ~15-day sample',
          '1,500 pcs',
        ],
        [
          'Polyester Satin (incl. Charmeuse / Ruffled / Bow)',
          '12 cm ruffled and bow styles, 12–14 cm rhinestone satin, 16–18 cm oversized satin; custom diameters on request',
          'Salon bulk packs or retail display cards and pouches; check sheen, gather fullness, hot-fix stone adhesion and cold hand-wash care instructions on sample',
          '1,500 pcs',
        ],
        [
          'Velvet',
          '12 cm listed outer diameter; custom mini to oversized widths on request',
          'Seasonal retail palettes, woven labels, cards or gift multi-packs; verify pile direction, seam closure and 2-wrap vs 3-wrap elastic tension on sample',
          '1,500 pcs',
        ],
        [
          'Cotton',
          '10 cm listed outer diameter; custom widths and knit textures on request',
          'Everyday, kids or multi-pack retail assortments; verify knit texture, relaxed elastic loop and post-wash recovery on sample',
          '1,500 pcs',
        ],
      ],
      note: 'Samples and available stock below 1,500 pcs are confirmed separately. Bulk unit pricing, mixed-size/color allocations and salon-bulk versus retail gift-box packaging are quoted by project.',
    },
    eyebrow: 'Wholesale Scrunchie Sourcing',
    positioning: 'Production MOQ is 1,500 pcs for all listed scrunchies, including selected styles. Samples and in-stock items can be discussed separately. Confirm availability and delivery timing for your selection.',
    faqTitle: 'Questions About Custom Scrunchie Programs',
    facts: [
      { label: 'Starting MOQ', value: '1,500 pcs', note: 'All listed scrunchie styles' },
      { label: 'Production', value: 'Confirm separately', note: 'Schedule depends on specifications, quantity and sample approval' },
      { label: 'Materials', value: '4 core options', note: 'Silk, satin, velvet and cotton' },
      { label: 'Sampling', value: 'Approx. 15 days', note: 'Physical sample for size, tension and finish approval' },
    ],
    customization: [
      { area: 'Fabric', options: 'Mulberry silk, satin, velvet, cotton and approved customer-specified materials' },
      { area: 'Size & fullness', options: 'Fabric strip width, finished diameter, ruffle ratio and bow dimensions' },
      { area: 'Elastic', options: 'Elastic length and tension matched to the intended hair volume and use case' },
      { area: 'Branding', options: 'Woven labels, printed ribbon, hang tags, cards and branded pouches' },
      { area: 'Sets & packaging', options: 'Single units, color sets, gift boxes and display-ready multi-packs' },
    ],
    buyers: [
      { title: 'Beauty & sleep brands', text: 'Create silk or satin ranges positioned around smooth feel and nighttime routines.' },
      { title: 'Fashion retailers', text: 'Build seasonal color stories in velvet, cotton, satin and bow constructions.' },
      { title: 'Gift & subscription brands', text: 'Package coordinated color sets in branded pouches, cards or boxes.' },
    ],
    relatedGuides: [
      { slug: 'wholesale-scrunchies-private-label-guide', title: 'Wholesale & Custom Scrunchies Guide', text: 'Choose the fiber, finished size, elastic and private-label details before sampling.' },
      { slug: 'silk-vs-satin-scrunchies', title: 'Silk vs Satin Scrunchies', text: 'Compare fiber, feel, care requirements and price positioning for a retail range.' },
      { slug: 'how-to-wash-scrunchies', title: 'Scrunchie Washing & Care Guide', text: 'Review finished-product care instructions and record sample changes after washing and drying.' },
      { slug: 'hair-accessories-moq-guide', title: 'Hair Accessories MOQ Guide', text: 'Understand what changes minimum quantities for fabric accessories.' },
      { slug: 'private-label-hair-accessories-guide', title: 'Private-Label Hair Accessories Guide', text: 'Plan labels, packaging and sampling for a branded collection.' },
    ],
  },
  'hair-bows': {
    positioning: 'Custom bow manufacturing for fashion, school, kids, event and gift collections with controllable ribbon, dimensions, hardware and presentation.',
    facts: [
      { label: 'Starting MOQ', value: '1,500 pcs', note: 'All listed bow styles' },
      { label: 'Production', value: 'Confirm separately', note: 'Schedule depends on specifications, quantity and sample approval' },
      { label: 'Core materials', value: 'Satin & grosgrain', note: 'Other approved fabrics available' },
      { label: 'Sampling', value: 'Approx. 15 days', note: 'Physical sample for shape, tails and clip approval' },
    ],
    customization: [
      { area: 'Ribbon & fabric', options: 'Satin, grosgrain and approved customer-specified materials or prints' },
      { area: 'Bow construction', options: 'Loop count, width, tail length, layering, edge finish and overall scale' },
      { area: 'Hardware', options: 'Alligator clips, barrettes and suitable bases selected for the bow size' },
      { area: 'Branding', options: 'Printed ribbon, woven labels, branded cards and packaging inserts' },
      { area: 'Packaging', options: 'Individual cards, paired sets, pouches and retail or gift boxes' },
    ],
    buyers: [
      { title: 'Fashion & lifestyle brands', text: 'Develop polished adult and statement bows in seasonal fabrics and colors.' },
      { title: 'Kids & school programs', text: 'Specify durable ribbon, secure hardware and coordinated color assortments.' },
      { title: 'Events & gifting', text: 'Pair premium satin constructions with branded cards, pouches or presentation boxes.' },
    ],
    relatedGuides: [
      { slug: 'custom-hair-bows-wholesale-buyer-guide', title: 'Custom Hair Bows Wholesale Guide', text: 'Specify ribbon, clip bases, finished dimensions and packaging before sampling.' },
      { slug: 'hair-bows-for-adults-style-guide', title: 'Hair Bows for Adults', text: 'Use proportion, fabric and placement to create a polished adult collection.' },
      { slug: 'private-label-hair-accessories-guide', title: 'Private-Label Hair Accessories Guide', text: 'Structure branding, samples and packaging before production.' },
      { slug: 'hair-accessories-moq-guide', title: 'Hair Accessories MOQ Guide', text: 'See how ribbon, hardware and branding affect order minimums.' },
    ],
  },
  'hair-clips-barrettes': {
    buyerDecisionPath: {
      title: 'Choose the Working Clip Before the Decoration',
      intro: 'Use the same three decisions for an acetate barrette, a matte snap clip or a decorated piece: define what it must hold, specify the construction and finish, then confirm the quotation and sample plan. The decorative outline and the working base need separate dimensions in the brief.',
      steps: buyerDecisionClusters[HAIR_CLIP_BUYER_DECISION_CLUSTER].steps,
    },
    positioning: 'Private-label clips and barrettes across acetate, coated metal, pearl, crystal and decorative constructions for everyday and occasion ranges.',
    quoteBrief: 'For a useful first quote, share the clip type, approximate size, preferred material or finish, quantity, logo or packaging needs and destination market.',
    facts: [
      { label: 'Custom MOQ', value: '2,000 pcs', note: 'Per design per color' },
      { label: 'Production', value: 'Confirm separately', note: 'Schedule depends on specifications, quantity and sample approval' },
      { label: 'Product directions', value: '7 options', note: 'Everyday through embellished' },
      { label: 'Sampling', value: 'Approx. 15 days', note: 'Physical sample for closure and decoration approval' },
    ],
    customization: [
      { area: 'Base hardware', options: 'Snap clips, barrettes and other suitable closures in custom dimensions' },
      { area: 'Materials', options: 'Cellulose acetate, coated metal, plated alloy, faux pearl, crystal and mixed decoration' },
      { area: 'Surface design', options: 'Pantone color, patterns, plating, coating, stone layouts and pearl arrangements' },
      { area: 'Branding', options: 'Laser marks, logo plates, branded cards, labels and printed inserts' },
      { area: 'Packaging', options: 'Individual cards, paired sets, pouches, boxes and retail displays' },
    ],
    buyers: [
      { title: 'Accessory brands', text: 'Combine acetate, metal and embellished designs into a coordinated retail collection.' },
      { title: 'Bridal & occasion buyers', text: 'Develop pearl, crystal and floral pieces with presentation-ready packaging.' },
      { title: 'Wholesalers & retailers', text: 'Balance accessible snap clips with premium barrettes across multiple price points.' },
    ],
    relatedGuides: [
      { slug: 'wholesale-hair-clips-barrettes-oem-guide', title: 'Wholesale Hair Barrettes & Snap Clips OEM Guide', text: 'Compare closure fit, plating and the sample checks to put in a barrette brief.' },
      { slug: 'private-label-hair-accessories-guide', title: 'Private-Label Hair Accessories Guide', text: 'Prepare branding, samples and packaging before ordering.' },
    ],
  },
};

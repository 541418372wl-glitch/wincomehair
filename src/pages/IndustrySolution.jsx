import { Link, useParams } from 'react-router-dom';
import { ORGANIZATION_ID, SITE, WEBSITE_ID } from '../components/SEO';
import OptimizedProductImage from '../components/OptimizedProductImage';
import { industrySolutions } from '../data/industrySolutions';
import { productCategoryMeta } from '../data/productCategoryMeta';
import { productMeta } from '../data/productMeta';
import { selectedClawStockTerms, selectedProducts } from '../data/selectedProductStyles';
import { waLink } from '../lib/whatsapp';
import NotFound from './NotFound';

const stockClaws = selectedProducts.filter(product => product.category === 'hair-claw-clips' && !product.customProduction);

const buyerPrograms = {
  'hair-salons': {
    answer: 'For a salon counter or a studio label, start with claw clips that stylists can demonstrate and fabric accessories that suit your service and retail menu. Three stock claw styles start at 500 pieces per style per color. Standard custom claws start at 1,000 per design per color, headbands at 1,000 and scrunchies at 1,500. Confirm fabric-style color splits in your quote.',
    assortment: 'Build a Salon Counter Assortment',
    picks: [
      { category: 'hair-claw-clips', product: 'medium-rounded-pc-claw-clip', use: 'Choose a reference by style and size. Have stylists compare the clip on the intended hairstyles before recommending it to clients.' },
      { category: 'headbands', product: 'solid-stretch-fabric-headband', use: 'Compare the contact area, stretch and fit for salon routines and everyday retail. Request a sample in the intended construction.' },
      { category: 'scrunchies', product: 'mulberry-silk-scrunchie', use: 'Offer an assortment organized by fiber, finished diameter and fullness so staff can describe each piece accurately.' },
    ],
    stockFit: 'Use the three shapes for a counter trial. Record which colors and shapes sell by location before planning a reorder.',
    brief: [
      ['Material & fit', 'List the hairstyles, styling tasks and finish you want to show. Check the working clip on the intended hair sections in your sample review.'],
      ['Color allocation', 'Enter the count by design and color and note how stores will share the initial order. Confirm which colors are available.'],
      ['Studio branding', 'Send logo artwork and mark whether you want on-product branding or a printed card. Confirm the method on the selected construction.'],
      ['Retail packaging', 'Send counter or peg-display dimensions and ask to see the product mounted on the proposed card.'],
      ['Sample inspection', 'Check edge finish, tooth alignment and opening and closing on the sample, along with fabric seams or elastic recovery where relevant.'],
    ],
    guide: ['Compare claw-clip sizes and fit checks', '/blog/claw-clip-size-guide'],
    quoteLabel: 'Request a Salon Quote',
    chatContext: 'a salon retail or studio-label assortment',
    faq: [
      { q: 'Can salons test a few stock claw colors before a private-label order?', a: 'The listed stock minimum for the three featured claw clips is 500 pieces per style per color. Ask separately about physical samples. Once you choose a stock shape, provide color quantities and ask what logo or packaging changes can be quoted.' },
      { q: 'How should stylists compare claw clips on clients?', a: 'Use the same intended hair section and hairstyle for each sample. Record opening, contact and closure impressions in the trial. Overall product dimensions describe the shell and are only a starting point for a fit check.' },
      { q: 'Can I match the accessory packaging to my salon brand?', a: 'Include your artwork, card size and display setup. Printed cards, labels or other branding methods depend on the accessory and packaging construction. Approve the selected format with the physical sample.' },
      { q: 'When should I plan a salon restock?', a: 'Record the design, color and approved card version by location. Make a separate replenishment inquiry with on-hand counts and needed-by dates. Availability, packing and bulk delivery timing are confirmed in the quote.' },
    ],
  },
  'boutiques-retailers': {
    answer: 'For boutiques and multi-store retailers, build an assortment around display space and repeatable product identifiers. Compare clips and barrettes, scrunchies and ribbon bows, with three stock claw styles at 500 pieces per style per color. Custom clips and barrettes start at 2,000 per design per color. Scrunchies and bows start at 1,500 each, with color allocation confirmed in writing.',
    assortment: 'Plan a Shelf-Ready Retail Edit',
    picks: [
      { category: 'hair-clips-barrettes', product: 'clip-matte', use: 'Use closure, visible size and finish to plan an everyday selection. Check the card fit with the clip fastened to the sample.' },
      { category: 'scrunchies', product: 'oversized-polyester-scrunchie', use: 'Plan a coordinated color palette around finished diameter and fabric. Assign a separate identifier to each size and finish you intend to carry.' },
      { category: 'hair-bows', product: 'bow-grosgrain', use: 'Choose bow width, tail length and closure with the shelf presentation in mind. Compare folded depth and appearance after unpacking.' },
    ],
    stockFit: 'Keep the three stock options as a separate order line. A shared display palette still needs the minimum and availability confirmed for every chosen style and color.',
    brief: [
      ['Assortment map', 'List the opening mix by store, with size, material, color and a reference product for each line.'],
      ['Display dimensions', 'Send fixture dimensions and desired facing count, then check card hole placement, hanging angle and visibility in the sample.'],
      ['Brand artwork', 'Identify where the logo belongs and reserve room for labels, a retailer SKU or barcode when needed. Supply the exact artwork.'],
      ['Packing and allocation', 'Request a written pack-out by style and color. Confirm inner and master carton counts before planning store allocation.'],
      ['Receipt inspection', 'Check quantity by SKU, color identification, clip attachment, bow creases and labels against the approved assortment sheet.'],
    ],
    guide: ['Review retail packaging and display-card options', '/blog/hair-accessory-packaging-guide'],
    quoteLabel: 'Request a Retail Assortment Quote',
    chatContext: 'an opening assortment for a boutique or retail program',
    faq: [
      { q: 'Can a retailer combine accessory categories on one order?', a: 'You can request one quote for multiple categories. List each style, color and pack format independently so the quotation can show the applicable minimum and packing terms for each line.' },
      { q: 'Which details matter for hanging cards at retail?', a: 'Provide the card dimensions, hole location, display orientation and barcode artwork where required. Test how the assembled sample hangs and whether the clip or fabric covers any printed information.' },
      { q: 'How do I keep repeat orders consistent across stores?', a: 'Retain the approved sample and the exact SKU, color and artwork references. Include these with your next inquiry and reconfirm availability, packing and delivery timing for the reorder.' },
      { q: 'What should I check before allocating units to each store?', a: 'Confirm finished pack dimensions, pieces per pack, quantities by store and the case configuration in writing. Match those details to your fixture space before bulk production.' },
    ],
  },
  'dtc-amazon-brands': {
    answer: 'For direct-to-consumer stores and marketplace brands, define the product and its package as separate specifications. Three listed stock claw clips start at 500 pieces per style per color. Custom claws start at 1,000 per design per color and scrunchies at 1,500, with fabric-style color splits confirmed in your quote.',
    assortment: 'Choose a Product Family for Your Launch',
    picks: [
      { category: 'hair-claw-clips', product: 'claw-acetate', use: 'Distinguish mold and finish changes from a new logo treatment. Confirm which changes can use the existing design and which require new tooling.' },
      { category: 'scrunchies', product: 'mulberry-silk-scrunchie', use: 'Match each product listing to a checked fiber and size specification. Approve finished measurements and care information on a physical sample.' },
      { category: 'hair-clips-barrettes', product: 'clip-acetate-snap', use: 'Build variants by closure, size and finish. Review the working base separately from the decorative shape before publishing a listing.' },
    ],
    stockFit: 'Use a listed shape to compare your first product brief against an existing construction. Keep the stock terms separate from any tooling or packaging work.',
    brief: [
      ['Variant data', 'Provide a table with one SKU per style and color, the material, dimensions, planned quantity and required product-label details.'],
      ['Artwork approval', 'State logo placement and desired finish. Ask for a sample to review the mark on the actual surface or printed packaging.'],
      ['Shipping packaging', 'Share the intended selling unit, packed items, barcode placement and any instructions for your warehouse or fulfillment provider.'],
      ['Listing measurements', 'Approve product dimensions and packed dimensions separately. Match the selected images and claims to the sample version.'],
      ['Pre-production check', 'Compare the approved variant, closure or elastic, labels and included items against the specification before signing off.'],
    ],
    guide: ['Compare stock and custom claw-clip sourcing', '/blog/bulk-claw-clips-with-custom-logo-guide'],
    quoteLabel: 'Request a Custom Brand Quote',
    chatContext: 'a private-label accessory launch for an online store or marketplace',
    faq: [
      { q: 'Should online brands start with a stock claw clip or a custom design?', a: 'Use stock to evaluate an existing shape and color range. If the shape, teeth, material or dimensions must change, ask for a custom quote and confirm whether existing tooling fits the brief.' },
      { q: 'Can I request a branded insert or barcode label for my online store?', a: 'Include the artwork, exact identifier, required placement and pack dimensions. Approve the label and packaging on the final sample and check the current requirements of your own store or fulfillment provider.' },
      { q: 'What measurements should I provide for an Amazon, Etsy or Shopify product brief?', a: 'List the dimensions and weight of the finished product and measure the packed unit separately. Include material, closure and items per pack so the listing information can be checked against the sample.' },
      { q: 'What should be approved before the first bulk shipment?', a: 'Confirm the approved product, packaging and labels by SKU. Agree in writing on quantities, carton specifications, destination and inspection requirements. Bulk timing is quoted for those specifications.' },
    ],
  },
  'bridal-events': {
    answer: 'For bridal boutiques and coordinated events, choose accessory finishes that can be approved against the event palette and allocate each design before booking delivery. Custom bows start at 1,500 pieces, headbands at 1,000 and barrettes at 2,000 per design per color. Color splits for bows and headbands are confirmed in writing. Three selected stock claws are available to quote at 500 per style per color.',
    assortment: 'Coordinate the Occasion Assortment',
    picks: [
      { category: 'hair-bows', product: 'textured-long-tail-bow-barrette', use: 'Compare bow width, tail length and clip base for the hairstyle and outfit. Check how the full silhouette sits in the intended box.' },
      { category: 'hair-clips-barrettes', product: 'clip-pearl', use: 'Use the sample to review bead layout, closure and attachment. Compare the finish against another item from the occasion assortment.' },
      { category: 'headbands', product: 'headband-pearl', use: 'Review the headband profile and trim placement during a hairstyle fitting, then approve presentation packaging with the sample.' },
    ],
    stockFit: 'These shapes can serve as separate gifting or everyday styles alongside the occasion collection. Ask for the available colors before matching a fixed event palette.',
    brief: [
      ['Event and arrival dates', 'State the event date, delivery destination and latest acceptable arrival. Request distinct dates for sample review, bulk completion and shipping.'],
      ['Palette & materials', 'Provide color references and compare satin, textured ribbon, pearl-like trim and related pieces together under the intended lighting.'],
      ['Decoration & brand', 'Mark the decoration layout and logo position in the brief. Agree which details belong on the accessory, insert or gift card.'],
      ['Gift presentation', 'State the accessories per set and ask how each is held in place. Approve a packed sample with the finished bow tails and clips arranged.'],
      ['Final confirmation', 'Check the finished shape, trim attachment and closure against the sample. Confirm set counts and transport packing separately.'],
    ],
    guide: ['Compare fabrics, clip bases and sizes for custom bows', '/blog/custom-hair-bows-wholesale-buyer-guide'],
    quoteLabel: 'Request a Bridal or Event Quote',
    chatContext: 'a coordinated bridal or event accessory program',
    faq: [
      { q: 'When should I start sampling for a fixed event date?', a: 'Physical sampling takes about 15 days. Provide the arrival deadline first and allow for approval, any revisions, the separately quoted bulk schedule and shipping. Request written dates before committing to the event.' },
      { q: 'Can I coordinate bows and barrettes to one event palette?', a: 'Share a physical color reference or a clearly identified standard for each item. Compare finished samples together because fabric, stones and metal can appear different under the same light.' },
      { q: 'How should I specify a gift set for attendants?', a: 'List the exact quantities and accessories per set, along with the card or insert artwork and box dimensions. Review an assembled sample before confirming inner and master carton counts.' },
      { q: 'Can I order a small quantity for a single event?', a: 'The listed production minimums apply to custom styles. Ask separately about samples and current stock where your quantity is lower. The three listed stock claw clips start at 500 pieces per style per color.' },
    ],
  },
  'promotional-corporate-gifts': {
    answer: 'For corporate gifting and event promotions, decide whether your logo belongs on the product, on a label or on the packaging before requesting a quote. Three stock claw clips start at 500 pieces per style per color, with logo and packaging quoted separately. Custom headbands start at 1,000 pieces and scrunchies at 1,500, with color splits confirmed for the selected styles.',
    assortment: 'Choose an Accessory for Your Gift Program',
    picks: [
      { category: 'headbands', product: 'ruched-wide-fabric-headband', use: 'Choose the profile and fabric before specifying a label or card. Compare the relaxed flat size with the packaging footprint.' },
      { category: 'scrunchies', product: 'oversized-polyester-scrunchie', use: 'Pick the fabric option and dimensions first. Review woven-label positioning and elasticity on a sample made to your brief.' },
      { category: 'hair-claw-clips', product: 'long-crossed-acrylic-claw-clip', use: 'Select an existing shape for a stock inquiry and share the logo artwork. Ask which surface or packaging treatment fits that design.' },
    ],
    stockFit: 'An existing shape can simplify the initial gift brief. List the quantity for each color and get the branding and presentation costs confirmed separately.',
    brief: [
      ['Program quantities', 'Provide the project type, recipient count, units per set, delivery locations and any spares needed for the program.'],
      ['Style and color', 'Identify the selected design, material and intended color reference. Define what variations the brand can accept.'],
      ['Logo method', 'Supply artwork, usage requirements and an approved logo position. Compare a product mark with a branded label or packaging card on the sample.'],
      ['Gift-box pack-out', 'List the card, pouch or box items and intended presentation. Request a packed sample and agree on carton specifications in writing.'],
      ['Approvals', 'Check logo clarity, color, accessory condition and the items in the final pack. Confirm physical sample and bulk timing against the handover date.'],
    ],
    guide: ['Plan private-label artwork, inserts and samples', '/blog/private-label-hair-accessories-guide'],
    quoteLabel: 'Request a Branded Gift Quote',
    chatContext: 'a promotional or corporate branded gift program',
    faq: [
      { q: 'Can branding go on the packaging instead of the accessory?', a: 'Include packaging-only branding in your brief when a printed card, insert or other agreed pack component can carry the mark. Confirm the available construction, artwork placement and sample costs for the selected style.' },
      { q: 'What should I send for a logo quote on existing stock?', a: 'Name the chosen style and color, give the quantity per color and include the logo specifications in your brief. Stock starts at 500 pieces per style per color for the three listed claw clips. Logo and packaging customization are quoted separately.' },
      { q: 'Can recipients receive a coordinated accessory set?', a: 'You can request a set quotation. Specify the items and colors in each set, the presentation and total sets required. The individual style minimums and packing terms are confirmed in writing.' },
      { q: 'How long does it take to approve a branded sample?', a: 'Use approximately 15 days as the reference for physical sampling. If artwork, packaging or fit needs revision, request an updated approval schedule. Bulk shipment timing is confirmed separately.' },
    ],
  },
};

export default function IndustrySolution() {
  const { slug } = useParams();
  if (!Object.prototype.hasOwnProperty.call(industrySolutions, slug)) return <NotFound />;
  const solution = industrySolutions[slug];
  const program = buyerPrograms[slug];
  const url = SITE + solution.path;
  const inquiryPath = `/contact?category=${solution.inquiryCategory}#stock-inquiry`;
  const chatUrl = waLink(`Hello WINCOME, I am sourcing ${program.chatContext}. Style: [ ] | Quantities by color: [ ] | Destination: [ ]. Could you confirm MOQ and sample terms?`);
  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': url + '#webpage',
        url,
        name: solution.title,
        description: solution.description,
        inLanguage: 'en',
        isPartOf: { '@id': WEBSITE_ID },
        publisher: { '@id': ORGANIZATION_ID },
      },
      {
        '@type': 'FAQPage',
        '@id': url + '#faq',
        isPartOf: { '@id': url + '#webpage' },
        mainEntity: program.faq.map(({ q, a }) => ({
          '@type': 'Question',
          name: q,
          acceptedAnswer: { '@type': 'Answer', text: a },
        })),
      },
    ],
  };

  return (
    <div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }} />
      <header className="container-site pb-14 pt-12 md:pb-20 md:pt-20">
        <div className="grid gap-10 md:grid-cols-2">
          <div>
            <h1 className="max-w-4xl text-[36px] leading-[1.1] text-navy sm:text-display-lg">{solution.title}</h1>
            <div className="mt-6 border border-bronze/10 bg-sand/30 p-5">
              <h2 className="text-lg font-medium text-navy">Direct Answer</h2>
              <p className="mt-3 text-sm leading-relaxed text-tan">{program.answer}</p>
              <p className="mt-3 text-sm leading-relaxed text-tan">Physical sampling takes about 15 days. Confirm stock availability, bulk timing and pricing for your requested specification in writing.</p>
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to={inquiryPath} className="btn-primary justify-center">{program.quoteLabel}</Link>
              <a href={chatUrl} target="_blank" rel="noopener noreferrer" data-analytics-location="solution_inquiry" className="btn-outline justify-center">Chat on WhatsApp</a>
            </div>
          </div>
          <div className="overflow-hidden border border-bronze/10 bg-sand">
            <OptimizedProductImage
              image={solution.image}
              alt={solution.imageAlt}
              className="h-full w-full object-cover"
              pictureClassName="block h-full"
            />
          </div>
        </div>
      </header>

      <section className="border-y border-bronze/10 bg-white" aria-labelledby="solution-assortment">
        <div className="container-site py-10 md:py-14">
          <h2 id="solution-assortment" className="text-display-md text-navy">{program.assortment}</h2>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {program.picks.map(({ category, product, use }) => (
              <article key={category} className="border border-bronze/10 bg-sand/30 p-6">
                <h3 className="font-display text-lg text-navy">
                  <Link to={`/products/category/${category}`} className="underline underline-offset-4 hover:text-gold">{productCategoryMeta[category].shortName}</Link>
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-tan">{use}</p>
                <Link to={`/products/${product}`} className="mt-5 inline-block text-sm font-medium text-navy underline underline-offset-4 hover:text-gold">{productMeta[product].name} <span aria-hidden="true">→</span></Link>
              </article>
            ))}
          </div>

          <div className="mt-8 border-t border-bronze/10 pt-6">
            <h3 className="font-display text-lg text-navy">Three In-Stock Claw Clip Styles</h3>
            <p className="mt-2 max-w-3xl text-sm leading-relaxed text-tan">Stock MOQ is {selectedClawStockTerms} {program.stockFit}</p>
            <ul className="mt-5 grid gap-3 md:grid-cols-3">
              {stockClaws.map(product => (
                <li key={product.slug}>
                  <Link to={`/products/${product.slug}`} className="btn-outline justify-center w-full">{product.title}</Link>
                </li>
              ))}
            </ul>
            <Link to="/products/category/hair-claw-clips#selected-styles" className="mt-5 inline-block text-sm font-medium text-navy underline underline-offset-4 hover:text-gold">Compare all three styles and their specifications</Link>
          </div>
        </div>
      </section>

      <section className="container-site section-gap" aria-labelledby="solution-checklist">
        <h2 id="solution-checklist" className="text-display-md text-navy">Procurement Checklist</h2>
        <dl className="mt-9 overflow-hidden border border-bronze/10">
          {program.brief.map(([label, detail], index) => (
            <div key={label} className={`grid gap-2 p-5 sm:grid-cols-[0.28fr_0.72fr] sm:gap-8 ${index ? 'border-t border-bronze/10' : ''}`}>
              <dt className="text-sm font-medium text-navy">{label}</dt>
              <dd className="text-sm leading-relaxed text-tan">{detail}</dd>
            </div>
          ))}
        </dl>
        <div className="mt-7 flex flex-wrap gap-5 text-sm">
          <Link to={program.guide[1]} className="font-medium text-navy underline underline-offset-4 hover:text-gold">{program.guide[0]}</Link>
          <Link to="/sourcing" className="font-medium text-navy underline underline-offset-4 hover:text-gold">Review MOQ and the order process</Link>
        </div>
      </section>

      <section className="border-t border-bronze/10 bg-sand/35" aria-labelledby="solution-faq">
        <div className="container-site section-gap">
          <h2 id="solution-faq" className="text-display-md text-navy">Buyer Questions</h2>
          <div className="mt-8 max-w-4xl space-y-3">
            {program.faq.map(({ q, a }) => (
              <details key={q} className="group border border-bronze/10 bg-white open:border-bronze/25">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-6 py-5">
                  <span className="text-sm font-medium text-navy">{q}</span>
                  <span aria-hidden="true" className="shrink-0 text-lg leading-none text-gold transition-transform group-open:rotate-45">+</span>
                </summary>
                <p className="px-6 pb-6 text-sm leading-relaxed text-tan">{a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

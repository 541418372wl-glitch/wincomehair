import { Link } from 'react-router-dom';
import BuyerSourcingResources from '../components/BuyerSourcingResources';
import { ProductionGallery } from '../components/PartnerProduction';
import BuyerTypeLinks from '../components/BuyerTypeLinks';

const capabilities = [
  { title: 'Logo & Branding', icon: 'M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5', desc: 'Discuss laser engraving, foil stamping, metal plates, woven labels or printed ribbon. The suitable method depends on the selected material, construction and logo placement.' },
  { title: 'Color Customization', icon: 'M12 22C6.5 22 2 17.5 2 12S6.5 2 12 2s10 4.5 10 10-4.5 10-10 10z', desc: 'Pantone color matching across all materials. Custom colors for acetate, fabric, metal plating, and embellishments.' },
  { title: 'Material Selection', icon: 'M4 7v10c0 2 1 3 3 3h10c2 0 3-1 3-3V7', desc: 'Choose from cellulose acetate, zinc alloy, mulberry silk, premium satin, organic cotton, velvet, and more.' },
  { title: 'Packaging Design', icon: 'M20 12H4m16 0l-4-4m4 4l-4 4', desc: 'Custom packaging from individual cards to luxury gift boxes. Complete unboxing experience design.' },
  { title: 'Size & Shape', icon: 'M21 16V8a2 2 0 00-1-1.73l-7-4a2 2 0 00-2 0l-7 4A2 2 0 002 8v8a2 2 0 001 1.73l7 4a2 2 0 002 0l7-4A2 2 0 0021 16z', desc: 'Discuss custom dimensions and shapes for the selected style. Confirm the need for new tooling, minimums and any fees in the quotation.' },
  { title: 'Quality Assurance', icon: 'M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z', desc: 'Incoming material checks, in-process verification and pre-shipment inspection aligned with your approved sample and written tolerances.' },
];

const materialsList = [
  { name: 'Cellulose Acetate', use: 'Claw clips, barrettes, hair pins', eco: 'Plant-based sheet material (confirm supporting claims before retail labeling)' },
  { name: 'Zinc Alloy', use: 'Metal clips, headband frames', eco: 'Recyclable metal' },
  { name: 'Mulberry Silk', use: 'Scrunchies, hair ties, ribbons', eco: 'Natural protein fiber' },
  { name: 'Premium Satin', use: 'Bows, ribbons, headband wraps', eco: 'Polyester or silk blend' },
  { name: 'Cotton', use: 'Scrunchies, fabric headbands', eco: 'Confirm fiber content' },
  { name: 'Velvet', use: 'Scrunchies, headband covers', eco: 'Confirm fiber content and pile' },
];

const customSteps = [
  { step: '01', title: 'Share Your Vision', desc: 'Send the selected style or reference, quantity, colors, logo artwork and placement, packaging and delivery requirements so we can review the brief.' },
  { step: '02', title: 'Design & Prototype', desc: 'Physical sampling takes approximately 15 days. Confirm the sample schedule, artwork and any development or revision steps for your specific brief.' },
  { step: '03', title: 'Bulk Production', desc: 'Confirm the bulk production schedule separately for the approved specifications, quantity and packaging. Agree on the sample approval and delivery requirements before production.' },
  { step: '04', title: 'Quality & Shipping', desc: 'Final QC inspection, professional packaging, and global shipping via your preferred logistics method.' },
];

const serviceFacts = [
  { value: 'By product', label: 'Custom MOQ' },
  { value: 'Per project', label: 'Quote and specifications' },
  { value: 'Approx. 15 days', label: 'Physical sample' },
  { value: 'Confirm separately', label: 'Production schedule' },
];

const privateLabelRows = [
  ['Product development', 'Existing catalog styles, modified constructions or new shapes with custom dimensions and performance requirements'],
  ['Color & finish', 'Pantone-matched materials, custom prints, metal plating, surface coating and coordinated seasonal color sets'],
  ['Product branding', 'Share logo artwork, intended size and placement. Confirm a suitable method for the selected material and construction before sampling'],
  ['Retail packaging', 'Logo cards, hang tags, pouches, gift boxes, inserts, barcodes and display-ready packaging'],
  ['Compliance support', 'Material documentation, agreed testing, destination labels and pre-shipment inspection records'],
];

const quoteFactors = [
  { title: 'Existing vs new construction', text: 'Using an existing style avoids new tooling. Bespoke shapes, molds and hardware are quoted separately.' },
  { title: 'Material and finish', text: 'Acetate, metal, silk, decoration, plating and special color effects have different setup and unit costs.' },
  { title: 'Quantity and color split', text: 'List the quantity for each design and color. Standard custom claws and barrettes have category-specific production minimums. Stock orders for the three selected claw clips start at 500 pieces per style per color.' },
  { title: 'Branding and packaging', text: 'Logo method, labels, inserts, cards, pouches and boxes add artwork, tooling and assembly steps.' },
];

export default function Customization() {
  return (
    <div className="pt-24">
      <div className="container-site section-gap">
        <p className="section-label">OEM / ODM Capabilities</p>
        <h1 className="text-[38px] leading-[1.1] sm:text-display-lg text-navy mb-4">OEM/ODM Private Label Hair Accessories <span className="text-gold">&amp; Custom Packaging</span></h1>
        <p className="text-tan text-lg max-w-3xl mb-10 leading-relaxed">
          Develop custom hair clips, claw clips, headbands, scrunchies and bows with controlled materials, Pantone colors, dimensions, logos, labels and retail packaging. WINCOME supports the process from product brief and physical sample to inspected bulk production and global shipping.
        </p>

        <div className="mb-20 grid grid-cols-2 border border-bronze/10 bg-white md:grid-cols-4" aria-label="Customization service facts">
          {serviceFacts.map((fact, index) => (
            <div key={fact.label} className={`p-5 md:p-6 ${index < 3 ? 'md:border-r md:border-bronze/10' : ''} ${index < 2 ? 'border-b border-bronze/10 md:border-b-0' : ''} ${index % 2 === 0 ? 'border-r border-bronze/10 md:border-r' : ''}`}>
              <p className="font-display text-xl text-navy">{fact.value}</p>
              <p className="mt-1 text-xs uppercase tracking-wider text-tan">{fact.label}</p>
            </div>
          ))}
        </div>

        <section id="claw-clips-barrettes" aria-labelledby="claw-capabilities-title" className="scroll-mt-28 mb-24">
          <h2 id="claw-capabilities-title" className="text-display-sm text-navy mb-6">Custom Hair Claw Clips &amp; Metal Barrettes OEM/ODM Capabilities</h2>
          <p className="text-tan leading-relaxed max-w-3xl mb-6">When comparing hair accessories manufacturers, start with the exact construction, material, dimensions and finish you need. Review cellulose acetate claw clips and metal barrette directions in the catalog; confirm the selected material, hardware and available changes before sampling. A material name alone does not establish grip or wear performance.</p>
          <div className="flex flex-wrap gap-x-6 gap-y-3 text-sm mb-8">
            <Link to="/products/category/hair-claw-clips" className="text-navy underline underline-offset-4 hover:text-gold">Compare custom claw clip options →</Link>
            <Link to="/products/category/hair-clips-barrettes" className="text-navy underline underline-offset-4 hover:text-gold">Custom hair clip manufacturer: clips and barrettes →</Link>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {capabilities.map(cap => (
              <div key={cap.title} className="bg-white p-8 border border-bronze/10">
                <svg className="w-10 h-10 text-gold mb-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d={cap.icon} />
                </svg>
                <h3 className="text-lg font-display text-navy mb-3">{cap.title}</h3>
                <p className="text-sm text-tan leading-relaxed">{cap.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Materials */}
        <div className="mb-24">
          <h2 className="text-display-sm text-navy mb-8">Material <span className="text-gold">Library</span></h2>
          <div className="grid md:grid-cols-3 gap-4">
            {materialsList.map(m => (
              <div key={m.name} className="border border-bronze/10 p-6 bg-white">
                <h3 className="text-sm font-medium text-navy mb-2">{m.name}</h3>
                <p className="text-xs text-tan mb-1">Best for: {m.use}</p>
                <p className="text-xs text-gold">{m.eco}</p>
              </div>
            ))}
          </div>
        </div>

        <ProductionGallery ids={[1, 6, 5, 3, 7, 10]} />

        <section id="private-label-moq" aria-labelledby="private-label-title" className="scroll-mt-28 mb-24 grid gap-10 lg:grid-cols-[0.75fr_1.25fr] lg:gap-16">
          <div>
            <p className="section-label">Private-Label Scope</p>
            <h2 id="private-label-title" className="text-display-sm text-navy">Flexible MOQ &amp; Private Label Solutions for Emerging Accessory Brands</h2>
            <p className="mt-5 leading-relaxed text-tan">Start with an existing production direction or send a complete design brief. Each quotation separates the product, branding, packaging and any tooling so buyers can compare options clearly.</p>
            <p className="mt-5 leading-relaxed text-tan">Custom production MOQ depends on the product and construction. For the three selected claw clips, stock orders start at 500 pieces per style per color. Custom logos and packaging are quoted separately. A new mold requires a higher minimum agreed for the design. Ask about pricing and sample availability for your selection.</p>
            <Link to="/sourcing" className="mt-6 inline-flex text-sm font-medium text-navy underline underline-offset-4 hover:text-gold">Review MOQ and order requirements</Link>
          </div>
          <div className="border border-bronze/10 bg-white">
            {privateLabelRows.map(([area, detail], index) => (
              <div key={area} className={`grid gap-2 p-5 sm:grid-cols-[0.28fr_0.72fr] sm:gap-6 ${index < privateLabelRows.length - 1 ? 'border-b border-bronze/10' : ''}`}>
                <h3 className="text-sm font-medium text-navy">{area}</h3>
                <p className="text-sm leading-relaxed text-tan">{detail}</p>
              </div>
            ))}
          </div>
        </section>

        <BuyerSourcingResources className="mb-24" />
        <BuyerTypeLinks className="mb-24" />

        <section id="headband-fit-options" aria-labelledby="headband-fit-title" className="scroll-mt-28 mb-24 border border-bronze/10 bg-sand/40 p-6 md:p-8">
          <p className="section-label">Headband Development Brief</p>
          <h2 id="headband-fit-title" className="text-display-sm text-navy mb-4">Review Headband Fit &amp; Grip Options</h2>
          <p className="text-tan leading-relaxed max-w-3xl mb-4">Specify the intended head size, hairstyle and wear time. For rigid bands, discuss core width, curvature and end treatment; for fabric loops, review width, elastic recovery and seam placement. Describe any underside texture or lining you want assessed, then confirm feasibility and compare representative samples for pressure and slipping.</p>
          <p className="text-tan leading-relaxed max-w-3xl mb-6">Comfort and grip depend on the finished construction and wearer. The selected solid stretch fabric headband has no silicone anti-slip strip; a fabric or lining name alone does not establish non-slip performance.</p>
          <div className="flex flex-wrap gap-x-6 gap-y-3 text-sm">
            <Link to="/products/category/headbands" className="text-navy underline underline-offset-4 hover:text-gold">Compare headband styles →</Link>
            <Link to="/contact" className="text-navy underline underline-offset-4 hover:text-gold">Discuss a fit-focused sample brief →</Link>
          </div>
        </section>

        <div className="mb-24">
          <p className="section-label">Factory-Direct Quotation</p>
          <h2 className="text-display-sm text-navy">What Changes MOQ and Unit Cost</h2>
          <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {quoteFactors.map((factor) => (
              <article key={factor.title} className="border border-bronze/10 bg-sand/35 p-6">
                <h3 className="font-display text-lg text-navy">{factor.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-tan">{factor.text}</p>
              </article>
            ))}
          </div>
        </div>

        {/* Custom Process */}
        <div className="bg-navy text-white p-12 md:p-20 mb-24">
          <p className="text-xs font-medium tracking-[0.15em] uppercase text-champagne mb-4">Custom Project Process</p>
          <h2 className="text-display-sm mb-12">From Concept to <span className="text-champagne italic font-light">Completion</span></h2>
          <div className="grid md:grid-cols-4 gap-8">
            {customSteps.map((s, i) => (
              <div key={s.step} className="relative">
                {i < 3 && <div className="hidden md:block absolute top-8 left-[60%] w-[calc(100%-2rem)] h-px bg-white/10" />}
                <div className="text-5xl font-display text-champagne/30 mb-4">{s.step}</div>
                <h3 className="text-lg font-display text-white mb-2">{s.title}</h3>
                <p className="text-white/50 text-sm leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-display-sm text-navy mb-4">Start Your <span className="text-gold">Custom Project</span></h2>
          <p className="text-tan text-lg mb-8">Send the details below with your inquiry. We will review the selected construction, branding and packaging before confirming the sample plan and quotation.</p>
          <ul aria-label="Custom quote checklist" className="mb-8 list-disc space-y-3 pl-5 text-left text-sm leading-relaxed text-tan">
            <li><strong className="font-medium text-navy">Style:</strong> Product name or link, reference photos or drawings, and the changes you need.</li>
            <li><strong className="font-medium text-navy">Quantity and colors:</strong> Total quantity, quantity per style and color, and color references.</li>
            <li><strong className="font-medium text-navy">Logo:</strong> Artwork file, desired size and placement on the product or packaging. The suitable process needs confirmation.</li>
            <li><strong className="font-medium text-navy">Packaging:</strong> Card, pouch or box requirements, packing quantities, labels and barcodes if needed.</li>
            <li><strong className="font-medium text-navy">Delivery:</strong> Destination country or region and required arrival date. Physical sampling takes approximately 15 days; bulk production and shipping schedules are confirmed separately.</li>
          </ul>
          <Link to="/contact" className="btn-primary text-base px-12 py-5">
            Request Custom Quote <span className="ml-1">→</span>
          </Link>
          <p className="mt-5 text-sm text-tan">Need QC or compliance details first? <Link to="/quality" className="font-medium text-navy underline underline-offset-4 hover:text-gold">Review our quality-control process</Link>.</p>
        </div>
      </div>
    </div>
  );
}

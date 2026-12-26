import { Link } from 'react-router-dom';
import { ProductionPhoto } from '../components/PartnerProduction';

const stages = [
  {
    title: 'Raw Material Inspection',
    desc: 'Compare incoming materials with the approved specifications before cutting or assembly.',
    items: ['Review agreed material documentation', 'Compare color and texture with the reference swatch', 'Check sheets for scratches and bubbles', 'Confirm plating requirements'],
  },
  {
    title: 'In-Process Quality Control',
    desc: 'In-process checkpoints verify dimensions, finish, spring function and assembly against the approved pre-production sample across production stages.',
    items: ['Spring mechanism tension and durability testing', 'Edge finishing and burr inspection', 'Adhesive strength for embellished and multi-part products', 'Dimensional accuracy against approved sample specs'],
  },
  {
    title: 'Pre-Shipment Inspection',
    desc: 'Before shipment, finished goods are inspected against the approved sample and written order tolerances (visual finish, color consistency, logo placement, function and carton packing). Agreed inspection criteria or third-party inspection arrangements are confirmed before bulk production.',
    items: ['Agreed sampling plan', 'Color, surface and logo checks', 'Packaging and labeling review', 'Functional checks by product'],
  },
  {
    title: 'Pre-Shipment Documentation',
    desc: "Order-specific inspection summaries, commercial shipping documents and project-arranged third-party lab testing (such as U.S. Prop 65, CPSIA for children's products, or EU REACH where applicable) are confirmed before sampling.",
    items: ['Inspection summary', 'Shipping documents', 'Agreed test scope and laboratory reports'],
  },
];

const testItems = [
  { category: 'Metal Clips', tests: 'Spring tension, plating finish, edge smoothness and any agreed nickel testing' },
  { category: 'Acetate Claws', tests: 'Tooth alignment, smooth opening, polished edges and dimensions' },
  { category: 'Fabric Accessories', tests: 'Seam strength, elastic recovery, color transfer and care instructions' },
  { category: 'Pearl & Rhinestone', tests: 'Setting security, placement and agreed material tests' },
  { category: 'Packaging', tests: 'Print alignment, barcode placement and carton packing' },
];

export default function Quality() {
  return (
    <div className="pt-24">
      <div className="container-site section-gap">
        <p className="section-label">Quality Assurance</p>
        <h1 className="text-display-lg text-navy mb-4">Hair Accessories <span className="text-gold">Quality Control & Compliance</span></h1>
        <p className="text-tan text-lg max-w-3xl mb-16 leading-relaxed">
          Approve a physical sample and written tolerances before bulk production. Our partner lines use them to check incoming materials, work in progress and finished pieces before shipment.
        </p>

        <div className="mb-16 max-w-3xl">
          <ProductionPhoto id={9} eager sizes="(min-width: 768px) 768px, 100vw" />
          <p className="mt-2 text-sm text-tan">At a partner workshop, the inspector closes the clip to compare tooth spacing and checks the spring by hand.</p>
        </div>
        <div className="space-y-16 mb-24">
          {stages.map((stage, i) => (
            <div key={stage.title} className="grid md:grid-cols-12 gap-8">
              <div className="md:col-span-2">
                <div className="text-5xl font-display text-gold/30">{`0${i + 1}`}</div>
              </div>
              <div className="md:col-span-4">
                <h2 className="text-xl font-display text-navy mb-3">{stage.title}</h2>
                <p className="text-sm text-tan leading-relaxed">{stage.desc}</p>
              </div>
              <div className="md:col-span-6">
                <ul className="space-y-3">
                  {stage.items.map(item => (
                    <li key={item} className="flex items-start gap-3 text-sm text-bronze/80">
                      <svg className="w-4 h-4 text-gold mt-0.5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20 6L9 17l-5-5"/></svg>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        {/* Test Standards Table */}
        <div className="mb-24">
          <h2 className="text-display-sm text-navy mb-8">Sample Checks by Product Category</h2>
          <div className="border border-bronze/10">
            {testItems.map((item, i) => (
              <div key={item.category} className={`grid md:grid-cols-5 gap-4 p-6 ${i < testItems.length - 1 ? 'border-b border-bronze/10' : ''}`}>
                <div className="md:col-span-1">
                  <p className="text-sm font-medium text-navy">{item.category}</p>
                </div>
                <div className="md:col-span-4">
                  <p className="text-sm text-tan leading-relaxed">{item.tests}</p>
                </div>
              </div>
            ))}
          </div>
        </div>


        <div className="bg-navy text-white p-12 md:p-20 mb-24">
          <h2 className="text-display-sm mb-8">Destination-Market Compliance &amp; Pre-Shipment Verification</h2>
          <div className="grid md:grid-cols-4 gap-6">
            {[
              { name: 'Approved Reference Sample', desc: 'Record approved materials, dimensions and tolerances before production.' },
              { name: 'U.S. Market (Prop 65 / CPSIA)', desc: 'Identify the intended age group and confirm any applicable testing with the buyer and lab.' },
              { name: 'EU & UK (REACH / Nickel)', desc: 'Confirm the destination, contact materials and applicable nickel testing before sampling.' },
              { name: 'Third-Party Inspection', desc: 'Agree on scope, fees and timing with the inspection provider before bulk production.' },
            ].map(cert => (
              <div key={cert.name} className="border border-white/10 p-6 text-center">
                <svg className="w-10 h-10 text-champagne mx-auto mb-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
                <h3 className="text-sm font-medium text-white mb-2">{cert.name}</h3>
                <p className="text-xs text-white/50">{cert.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-display-sm text-navy mb-4">Request a <span className="text-gold">Sample Report</span></h2>
          <p className="text-tan text-lg mb-8">Want to see our QC reports or request a pre-production sample? Let us know.</p>
          <Link to="/contact" className="btn-primary text-base px-12 py-5">
            Request Sample <span className="ml-1">→</span>
          </Link>
          <p className="mt-5 text-sm text-tan">Planning a first order? <Link to="/sourcing" className="font-medium text-navy underline underline-offset-4 hover:text-gold">Review MOQ, sampling and shipping terms</Link>.</p>
        </div>
      </div>
    </div>
  );
}

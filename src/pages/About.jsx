import { Link } from 'react-router-dom';
import { ProductionPhoto, ProductionGallery } from '../components/PartnerProduction';

export default function About() {
  return (
    <div className="pt-24">
      <div className="container-site section-gap">
        {/* Hero */}
        <div className="grid md:grid-cols-2 gap-16 items-center mb-24">
          <div>
            <p className="section-label">About WINCOME</p>
            <h1 className="text-[36px] leading-[1.1] sm:text-display-lg text-navy mb-4">The Partner Behind <span className="text-gold">Elegant Hair Accessories</span></h1>
            <p className="text-tan text-lg leading-relaxed mb-6">
              Our hair accessories product development and sourcing team operates from Hangzhou, China.
            </p>
            <p className="text-tan leading-relaxed mb-6">
              We work directly with specialized partner production lines in China for cellulose acetate, injection-molded plastic, zinc alloy and cut-and-sew fabric accessories.
            </p>
            <Link to="/manufacturer-profile" className="text-sm font-medium text-navy underline underline-offset-4 hover:text-gold transition-colors">
              Review manufacturer facts and buyer fit →
            </Link>
          </div>
          <ProductionPhoto id={2} eager />
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center py-12 border-y border-bronze/10 mb-24">
          {[
            ['Hangzhou, China', 'Operations & product development'],
            ['5 Categories', 'Hard & soft hair accessories'],
            ['Approx. 15 Days', 'Physical sampling'],
            ['Written Quote', 'Category MOQ & QC plan'],
          ].map(([value, label]) => (
            <div key={label}>
              <div className="text-display-sm text-navy font-display mb-1">{value}</div>
              <div className="text-xs tracking-[0.15em] uppercase text-tan">{label}</div>
            </div>
          ))}
        </div>

        <ProductionGallery ids={[3, 4, 8, 10]} title="Partner Production Lines">
          <p className="mx-auto mt-6 max-w-3xl text-center text-tan">Our partners coat and assemble hard accessories and sew fabric pieces. Ask us which line and finishing steps fit your design.</p>
        </ProductionGallery>

        <section className="mb-16 max-w-3xl space-y-5 leading-relaxed text-tan">
          <h2 className="text-display-sm text-navy">Quality, Compliance &amp; Supplier Verification</h2>
          <p>Your approved physical sample and written tolerances guide production and pre-shipment checks. Before sampling, agree on any third-party testing for your market, including U.S. Prop 65, CPSIA for children’s items or EU REACH where applicable.</p>
          <p>Request a video walkthrough or a sample review. See our <Link className="underline" to="/quality">inspection process</Link> and <Link className="underline" to="/manufacturer-profile">supplier verification checklist</Link>.</p>
        </section>

        {/* CTA */}
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-display-sm text-navy mb-4">Let&apos;s Build <span className="text-gold">Something Great</span></h2>
          <p className="text-tan text-lg mb-8">Partner with WINCOME for your next hair accessories collection.</p>
          <Link to="/contact" className="btn-primary text-base px-12 py-5">
            Get in Touch <span className="ml-1">→</span>
          </Link>
        </div>
      </div>
    </div>
  );
}

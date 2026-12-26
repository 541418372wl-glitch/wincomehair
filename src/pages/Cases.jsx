import { Link } from 'react-router-dom';

const cases = [
  {
    title: 'Acetate Claw Clips in 12 Colors',
    client: 'Accessories brand',
    challenge: 'Keep the logo readable across light and dark acetate patterns.',
    solution: 'Compare sheet swatches, then position a gold foil stamp on a sample. Check each barcode against the color on its backing card.',
    results: ['12 color references', 'Foil placement proof', 'Barcode and card layout'],
  },
  {
    title: 'Mulberry Silk Scrunchies',
    client: 'Retail collection',
    challenge: 'Coordinate the silk, woven label and hanging card for a retail display.',
    solution: 'Review the shade and seam on a physical sample. Check label placement and hang the packed item on a Euro hook before approving the card.',
    results: ['Silk color swatch', 'Woven label position', 'Euro-hook hanging card'],
  },
  {
    title: 'Embellished Bridal Headbands',
    client: 'Bridal boutique',
    challenge: 'Balance the trim placement with comfort behind the ears.',
    solution: 'Plan about 15 days for a physical sample. Review the fit, trim security and protective packaging before scheduling production.',
    results: ['Band width and fit', 'Trim attachment', 'Protective packing'],
  },
  {
    title: 'Seasonal Grosgrain Bows',
    client: 'Seasonal retail range',
    challenge: 'Keep a printed motif centered after the ribbon is folded.',
    solution: 'Check print repeats on a tied bow, then plan the clip backing, seasonal color mix and custom packaging together.',
    results: ['Print repeat', 'Fastener placement', 'Seasonal packaging proof'],
  },
];

export default function Cases() {
  return (
    <div className="pt-24">
      <div className="container-site section-gap">
        <p className="section-label">OEM/ODM Development</p>
        <h1 className="text-display-lg text-navy mb-4">Representative Custom Program Examples</h1>
        <p className="text-tan text-lg max-w-2xl mb-16 leading-relaxed">
          These examples illustrate how buyers can develop hair accessories from a brief through sampling, branding and packaging.
        </p>
        <p className="-mt-10 mb-16 max-w-2xl text-sm leading-relaxed text-bronze/80">
          Confirm the current category MOQ, sample costs and production schedule in a written quote for your order.
        </p>

        {/* Case Studies List */}
        <div className="space-y-20 mb-24">
          {cases.map((c, i) => (
            <div key={c.title} className="grid md:grid-cols-12 gap-8">
              <div className="md:col-span-3">
                <div className="text-sm font-medium text-tan mb-1">{`Case ${`0${i + 1}`}`}</div>
                <p className="text-xs text-tan">{c.client}</p>
              </div>
              <div className="md:col-span-5">
                <h2 className="text-xl font-display text-navy mb-4">{c.title}</h2>
                <div className="space-y-4">
                  <div>
                    <p className="text-[10px] tracking-wider uppercase text-tan mb-1">Challenge</p>
                    <p className="text-sm text-bronze/80 leading-relaxed">{c.challenge}</p>
                  </div>
                  <div>
                    <p className="text-[10px] tracking-wider uppercase text-tan mb-1">Development steps</p>
                    <p className="text-sm text-bronze/80 leading-relaxed">{c.solution}</p>
                  </div>
                </div>
              </div>
              <div className="md:col-span-4">
                <div className="bg-sand/50 p-6 border border-bronze/10">
                  <p className="text-[10px] tracking-wider uppercase text-tan mb-4">Approval checklist</p>
                  <ul className="space-y-3">
                    {c.results.map((r, j) => (
                      <li key={j} className="flex items-start gap-2 text-sm text-navy">
                        <svg className="w-4 h-4 text-gold mt-0.5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20 6L9 17l-5-5"/></svg>
                        {r}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {i < cases.length - 1 && (
                <div className="md:col-span-12">
                  <div className="divider" />
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Capability Summary */}
        <div className="bg-white p-12 md:p-16 border border-bronze/10 mb-24">
          <div className="max-w-3xl mx-auto text-center">
            <p className="section-label">What We Can Do For You</p>
            <h2 className="text-display-sm text-navy mb-8">Your Project, <span className="text-gold">Our Expertise</span></h2>
            <div className="grid md:grid-cols-3 gap-6 text-left">
              {[
                { title: 'New Brand Launch', desc: 'From first sample to first bulk order — we guide new brands through category-specific MOQs and the sampling process.' },
                { title: 'Existing Line Expansion', desc: 'Add new categories, colors, or seasonal collections to your existing product line with consistent quality and on-time delivery.' },
                { title: 'Private Label Partnership', desc: 'Full private label manufacturing with your branding on product, packaging, and marketing materials. We become your production partner.' },
              ].map(item => (
                <div key={item.title}>
                  <h3 className="text-sm font-medium text-navy mb-2">{item.title}</h3>
                  <p className="text-xs text-tan leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-display-sm text-navy mb-4">Ready to Be Our <span className="text-gold">Next Case Study?</span></h2>
          <p className="text-tan text-lg mb-8">Share your style, quantity by color, branding and destination market to request a written quote and sample plan.</p>
          <Link to="/contact" className="btn-primary text-base px-12 py-5">
            Start Your Project <span className="ml-1">→</span>
          </Link>
        </div>
      </div>
    </div>
  );
}

import { useState } from 'react';

const faqData = [
  {
    q: 'What is the minimum order quantity (MOQ)?',
    a: 'Custom production MOQ is 1,000 pcs per design per color for Hair Claws & Clips and 2,000 pcs per design per color for Hair Clips & Barrettes. Headbands require 1,000 pcs; scrunchies and bows require 1,500 pcs, including selected styles. Samples and in-stock items may be available below the production MOQ.'
  },
  {
    q: 'How long does production take?',
    a: 'Bulk production timing is confirmed separately based on the selected style, specifications, quantity and packaging. Share your required delivery date when requesting a quote so the production and shipping schedules can be checked for your order.'
  },
  {
    q: 'Do you provide physical samples before bulk production?',
    a: 'Physical pre-production sampling takes about 15 days. We begin bulk production after sample approval. Confirm sample fees, any credit toward your first order and shipping time to your destination in writing.'
  },
  {
    q: 'Can I use my own design / Pantone colors?',
    a: 'We work with your design files (AI, PDF, PSD), reference photos and Pantone swatches, and advise on feasible constructions and artwork placement before sampling. Any custom tooling or specialized design development fees are confirmed in writing before work begins.'
  },
  {
    q: 'What customization options are available?',
    a: 'We offer full customization: product size and shape, material selection (acetate, metal, silk, satin, velvet, cotton), custom Pantone colors, logo application (laser engraving, foil stamping, metal plate, woven label), and packaging design (individual card, gift box, display packaging).'
  },
  {
    q: 'What materials do you work with?',
    a: 'Our material library includes: cellulose acetate (plant-based sheet material), zinc alloy (metal clips and frames), mulberry silk, premium satin, organic cotton (confirm fiber documentation by project), velvet, grosgrain ribbon, ABS plastic, and faux pearls. We source globally and can accommodate custom material requests.'
  },
  {
    q: 'What are your payment terms?',
    a: 'We accept T/T (bank transfer) and PayPal. Deposit and pre-shipment balance milestones are confirmed in writing on your quotation and proforma invoice.'
  },
  {
    q: 'Do you ship worldwide? What about customs?',
    a: 'Yes — we coordinate international shipping via air express (DHL/FedEx/UPS), air freight or sea freight. Transit time, carton dimensions, trade terms (EXW, FOB or DDP) and customs and duty responsibilities are confirmed in your written quotation alongside standard export documents (commercial invoice and packing list). Amazon FBA carton/FNSKU labeling and delivery to designated warehouses or freight forwarders can be arranged by written quote.'
  },
  {
    q: 'Can you do eco-friendly or sustainable products?',
    a: 'We offer plant-based cellulose acetate and recyclable or lower-waste packaging options upon request. Any specific material or packaging certification—and its effect on MOQ, unit cost or lead time—is confirmed in writing before sampling.'
  },
  {
    q: 'What is your quality control process?',
    a: 'We coordinate incoming material checks, in-process production checks and pre-shipment inspection against your approved pre-production sample across our partner production lines in China. Inspection criteria and optional third-party testing (such as U.S. Prop 65, CPSIA or EU REACH) are confirmed per project before production.'
  },
  {
    q: 'Do you offer private label services?',
    a: 'Yes. We provide full private label manufacturing — your brand name, logo, packaging design, and hang tags. We can also create custom branded packaging including individual cards, gift boxes, and display-ready packaging. Minimum private label order quantities vary by product type.'
  },
  {
    q: 'How do I place my first order?',
    a: 'Use the quote form to share your product type, quantity by color, design requirements and destination. Include a reference link in your message or send images via WhatsApp. Confirm the quote and approve a physical sample before bulk production.'
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(null);

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqData.map(item => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: { '@type': 'Answer', text: item.a },
    })),
  };

  return (
    <div className="pt-24">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <div className="container-site section-gap">
        <div className="max-w-3xl mx-auto">
          <p className="section-label text-center">Frequently Asked Questions</p>
          <h1 className="text-display-lg text-navy text-center mb-4">
            Everything You <span className="text-gold">Need to Know</span>
          </h1>
          <p className="text-tan text-lg text-center mb-16 max-w-xl mx-auto leading-relaxed">
            Common questions about our custom hair accessories manufacturing process, MOQ, shipping, and more.
          </p>

          <div className="divide-y divide-bronze/10">
            {faqData.map((item, index) => (
              <div key={index} className="py-6">
                <button
                  type="button"
                  onClick={() => setOpenIndex(openIndex === index ? null : index)}
                  aria-expanded={openIndex === index}
                  aria-controls={`faq-answer-${index}`}
                  className="w-full text-left flex items-start justify-between gap-4 group"
                >
                  <span className="text-base text-navy group-hover:text-gold transition-colors font-display leading-relaxed">
                    {item.q}
                  </span>
                  <span aria-hidden="true" className={`text-gold transition-transform duration-200 mt-1 shrink-0 ${openIndex === index ? 'rotate-45' : ''}`}>
                    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M12 5v14M5 12h14"/>
                    </svg>
                  </span>
                </button>
                <div
                  id={`faq-answer-${index}`}
                  hidden={openIndex !== index}
                  className="mt-4 text-sm text-tan leading-relaxed pl-0 animate-[fadeIn_0.3s_ease-out]"
                >
                  {item.a}
                </div>
              </div>
            ))}
          </div>

          {/* Bottom CTA */}
          <div className="text-center mt-20 pt-12 border-t border-bronze/10">
            <h3 className="text-display-sm text-navy mb-3">Still Have Questions?</h3>
            <p className="text-tan mb-8">Our product specialists are ready to help with any specific inquiries.</p>
            <a href="/contact" className="btn-primary text-base px-12 py-5">
              Contact Our Team <span className="ml-1">→</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

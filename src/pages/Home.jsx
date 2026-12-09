import { Link } from 'react-router-dom';
import { articles } from 'virtual:article-summaries';
import { commercialLandingPages } from '../data/commercialLandingPages';
import OptimizedProductImage from '../components/OptimizedProductImage';
import BuyerTypeLinks from '../components/BuyerTypeLinks';

const productCategories = [
  { name: 'Hair Claw Clips', slug: 'hair-claw-clips', image: '/assets/images/product-claw-butterfly.webp', desc: 'Acetate, metal, butterfly & more' },
  { name: 'Headbands', slug: 'headbands', image: '/assets/images/product-headband-braided.webp', desc: 'Padded, knotted, braided & embellished' },
  { name: 'Scrunchies & Hair Ties', slug: 'scrunchies', image: '/assets/images/product-scrunchie-velvet.webp', desc: 'Silk, velvet, satin & cotton' },
  { name: 'Hair Bows & Ribbons', slug: 'hair-bows', image: '/assets/images/product-bow-clip.webp', desc: 'Satin, grosgrain & custom print' },
  { name: 'Hair Clips & Barrettes', slug: 'hair-clips-barrettes', image: '/assets/images/product-clip-pearl.webp', desc: 'Acetate, pearl, crystal & metal' },
];

const featuredProducts = [
  { id: 'claw-butterfly', name: 'Butterfly Hair Claw Clips', image: '/assets/images/product-claw-butterfly.webp', moq: '1,000 pcs', leadTime: 'Production schedule on request', material: 'Metal Frame + Resin' },
  { id: 'headband-braided', name: 'Braided Velvet Headbands', image: '/assets/images/product-headband-braided.webp', moq: '1,000 pcs', leadTime: 'Production schedule on request', material: 'Premium Velvet' },
  { id: 'scrunchie-velvet', name: 'Velvet Scrunchies', image: '/assets/images/product-scrunchie-velvet.webp', moq: '1,500 pcs', leadTime: 'Production schedule on request', material: 'Premium Velvet' },
  { id: 'bow-clip', name: 'Bow Hair Clips', image: '/assets/images/product-bow-clip.webp', moq: '1,500 pcs', leadTime: 'Production schedule on request', material: 'Fabric + Metal Clip' },
];

const homeLanding = commercialLandingPages.home;

const stockClawLinks = [
  { slug: 'long-crossed-acrylic-claw-clip', label: 'Long Crossed Acrylic Claw Clip (500 MOQ)' },
  { slug: 'medium-rounded-pc-claw-clip', label: 'Medium Rounded PC Claw Clip (500 MOQ)' },
  { slug: 'openwork-abs-claw-clip', label: 'Openwork ABS Claw Clip (500 MOQ)' },
];

const wholesaleCollectionLinks = [
  { slug: 'scrunchies', label: 'Wholesale Silk & Satin Scrunchies', moq: '1,500 pcs' },
  { slug: 'hair-bows', label: 'Custom & Wholesale Hair Bows', moq: '1,500 pcs' },
  { slug: 'headbands', label: 'Custom & Bulk Headbands', moq: '1,000 pcs' },
];

const processSteps = [
  { step: '01', title: 'Send Requirements', desc: 'Share your product idea, reference image, or design brief. No design files needed to start.', details: ['Approx. dimensions', 'Product type & quantity', 'Target material & color'] },
  { step: '02', title: 'Review the Design & Quote', desc: 'Confirm the construction, branding, packaging and quotation for the selected style.', details: ['Material & finish options', 'Order quantity by color', 'Sample terms'] },
  { step: '03', title: 'Approve Sample', desc: 'Review a physical pre-production sample before committing to bulk production.', details: ['Sampling takes about 15 days', 'Confirm revision and sample freight terms'] },
  { step: '04', title: 'Production & Delivery', desc: 'We manufacture, you track. Every production milestone is documented with photo updates.', details: ['Bulk timing confirmed separately', 'Sea freight or air shipping', 'Amazon FBA direct supported'] },
];

const testimonials = [
  { quote: 'WINCOME exceeded every expectation. The acetate clips arrived perfectly finished and on schedule. Our buyers specifically commented on the quality.', author: 'Sarah Mitchell', role: 'Founder, Bloom Accessories', country: 'US' },
  { quote: 'After trying 3 other manufacturers, WINCOME is in a different league. Consistent quality, excellent communication, and they handled our custom colors perfectly.', author: 'James Chen', role: 'Procurement Manager, StyleHouse EU', country: 'UK' },
  { quote: 'We order quarterly and WINCOME has never missed a deadline. Their design team is fast and professional. The price-quality ratio is unmatched.', author: 'Amina Rashid', role: 'Supply Chain Director, LuxeBeauty ME', country: 'UAE' },
];

export default function Home() {
  return (
    <div className="home-page">
      {/* Hero */}
      <section className="relative min-h-[780px] md:min-h-screen flex items-center bg-navy overflow-hidden">
        <div className="absolute inset-0 opacity-25">
          <picture className="block w-full h-full">
            <source type="image/avif" srcSet="/assets/images/hero-clips-mobile.avif 1024w, /assets/images/hero-clips.avif 1536w" sizes="100vw" />
            <source type="image/webp" srcSet="/assets/images/hero-clips-mobile.webp 1024w, /assets/images/hero-clips.webp 1536w" sizes="100vw" />
            <img src="/assets/images/hero-clips-mobile.webp" alt="" width="1536" height="1024" fetchpriority="high" decoding="async" className="w-full h-full object-cover" />
          </picture>
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-navy/80 via-navy/60 to-navy" />

        <div className="container-site relative z-10 pt-28 pb-14 md:pt-32 md:pb-20">
          <div className="flex items-center gap-3 mb-4">
            <span className="w-8 h-px bg-blush" />
            <p className="text-xs font-medium tracking-[0.15em] uppercase text-champagne">{homeLanding.eyebrow}</p>
          </div>
          <h1 className="text-white text-[38px] sm:text-[56px] md:text-[88px] max-w-3xl leading-[1.05] mb-6 md:mb-8">
            {homeLanding.headingLines[0]}<br />
            <span className="text-champagne italic font-light">{homeLanding.headingLines[1]}</span>
          </h1>
          <p className="text-white/80 text-lg max-w-xl mb-8 md:mb-12 leading-relaxed">
            {homeLanding.summary}
          </p>

          <div className="flex flex-wrap gap-3 mb-8 md:mb-12">
            {['Custom MOQ: By Category', 'Sampling: About 15 Days', 'Logo & Packaging Options', 'Global Shipping'].map(badge => (
              <span key={badge} className="badge !border-white/20 !bg-white/12 !text-white/90">
                <svg className="badge-icon !text-champagne" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20 6L9 17l-5-5"/></svg>
                {badge}
              </span>
            ))}
          </div>

          <div className="flex flex-wrap gap-4">
            <Link to="/contact" className="inline-flex w-full sm:w-auto justify-center items-center gap-2 border border-champagne bg-transparent text-champagne px-8 md:px-10 py-4 md:py-5 text-base font-medium tracking-wider uppercase transition-all duration-200 hover:bg-champagne hover:text-navy">
              Request a Manufacturer Quote <span className="ml-1">→</span>
            </Link>
            <Link to="/products" className="btn-outline w-full sm:w-auto justify-center !border-white/20 !text-white hover:!border-white/40 hover:!bg-white/5 text-base px-8 md:px-10 py-4 md:py-5">
              Compare Product Categories
            </Link>
          </div>
          <p className="mt-5 text-sm text-white/65">
            Sourcing clips or barrettes? Visit our{' '}
            <Link to="/products/category/hair-clips-barrettes" className="text-champagne underline underline-offset-4 hover:text-white">
              custom hair clip manufacturer page
            </Link>.
          </p>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="bg-white border-y border-bronze/10">
        <div className="container-site py-8 md:py-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-5 md:gap-8 text-center">
            {homeLanding.orderFacts.map(stat => (
              <div key={stat.label}>
                <div className="text-display-sm text-navy font-display mb-1">{stat.value}</div>
                <div className="text-xs tracking-[0.15em] uppercase text-tan">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="sourcing-snapshot-heading" className="border-y border-sand bg-sand/20 py-10">
        <div className="container-site">
          <h2 id="sourcing-snapshot-heading" className="text-display-md text-navy">Featured In-Stock &amp; Wholesale Collections</h2>
          <div className="mt-5 grid gap-4 md:grid-cols-2">
            <div className="bg-white p-5 border border-sand">
              <h3 className="font-medium text-navy">In-Stock Claw Clips</h3>
              <p className="mt-1 text-sm text-tan">500 pieces per style per color. Custom logos and packaging are quoted separately.</p>
              <ul className="mt-4 space-y-2 text-sm text-navy">
                {stockClawLinks.map(({ slug, label }) => (
                  <li key={slug}><Link to={`/products/${slug}`} className="underline underline-offset-4 hover:text-gold">{label}</Link></li>
                ))}
              </ul>
            </div>
            <div className="bg-white p-5 border border-sand">
              <h3 className="font-medium text-navy">Custom Production Collections</h3>
              <ul className="mt-4 space-y-2 text-sm text-navy">
                {wholesaleCollectionLinks.map(({ slug, label, moq }) => (
                  <li key={slug}>
                    <Link to={`/products/category/${slug}`} className="underline underline-offset-4 hover:text-gold">{label}</Link>
                    <span className="ml-2 text-tan">· MOQ {moq}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-sm text-tan">Custom claws start at 1,000 pieces and barrettes at 2,000 pieces per design per color.</p>
            </div>
          </div>
          <p className="mt-4 text-sm text-tan">Physical sampling takes about 15 days. Bulk lead time, carton specifications and freight are confirmed in writing per quote.</p>
          <div className="mt-5 flex flex-wrap gap-3 text-sm">
            <Link to="/products/category/hair-claw-clips#selected-styles" className="btn-primary">Compare In-Stock Claw Clips →</Link>
            <Link to="/contact" className="btn-outline">Request a Wholesale Quote</Link>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="section-gap">
        <div className="container-site">
          <p className="section-label">Product Categories</p>
          <h2 className="text-display-lg text-navy mb-4">What We <span className="text-gold">Manufacture</span></h2>
          <p className="text-tan text-lg max-w-xl mb-10 md:mb-12">WINCOME is a custom hair accessories manufacturer for brands and wholesalers. Compare the five categories below, then review our <Link to="/customization" className="text-navy underline underline-offset-4 hover:text-gold">OEM/ODM and private-label options</Link> for materials, dimensions, logos and packaging.</p>

          <div className="grid grid-cols-2 gap-4 md:grid-cols-3 md:gap-6 lg:grid-cols-5">
            {productCategories.map(cat => (
              <Link to={`/products/category/${cat.slug}`} key={cat.slug} className="group relative col-span-1 h-56 overflow-hidden last:col-span-2 sm:h-64 md:last:col-span-1 lg:h-72">
                <OptimizedProductImage image={cat.image} alt={cat.name} sizes="(max-width: 767px) 46vw, 50vw" pictureClassName="absolute inset-0 block w-full h-full" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-navy/80 via-navy/20 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-6 md:p-8">
                  <h3 className="text-white text-xl md:text-2xl font-display mb-1">{cat.name}</h3>
                  <p className="text-white/60 text-sm">{cat.desc}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <div className="container-site section-gap">
        <BuyerTypeLinks />
      </div>

      {/* Featured Products */}
      <section className="section-gap bg-sand/50">
        <div className="container-site">
          <p className="section-label">Featured Products</p>
          <h2 className="text-display-lg text-navy mb-4">Best-Selling <span className="text-gold">Collections</span></h2>
          <p className="text-tan text-lg max-w-xl mb-10 md:mb-12">Proven designs trusted by brands worldwide. Every product is fully customizable — size, color, material, finish, logo, and packaging.</p>

          <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
            {featuredProducts.map(product => (
              <Link to={`/products/${product.id}`} key={product.id} className="group bg-white overflow-hidden border border-bronze/10 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
                <div className="aspect-square overflow-hidden">
                  <OptimizedProductImage image={product.image} alt={product.name} sizes="(max-width: 767px) 46vw, (max-width: 1023px) 50vw, 25vw" pictureClassName="block w-full h-full" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                </div>
                <div className="p-4 md:p-5">
                  <h3 className="text-base font-medium text-navy mb-3 group-hover:text-gold transition-colors">{product.name}</h3>
                  <div className="flex flex-wrap gap-2 mb-4">
                    <span className="text-[11px] tracking-wider uppercase bg-sand/60 text-tan px-2 py-1">Custom MOQ: {product.moq}</span>
                    <span className="text-[11px] tracking-wider uppercase bg-sand/60 text-tan px-2 py-1">{product.leadTime}</span>
                    <span className="hidden sm:inline text-[11px] tracking-wider uppercase bg-sand/60 text-tan px-2 py-1">{product.material}</span>
                  </div>
                  <span className="text-[11px] sm:text-xs font-medium tracking-wider uppercase text-navy group-hover:text-gold transition-colors inline-flex items-center gap-1">
                    Quote This Product <span className="group-hover:translate-x-1 transition-transform">→</span>
                  </span>
                </div>
              </Link>
            ))}
          </div>

          <div className="text-center mt-10 md:mt-12">
            <Link to="/products" className="btn-outline">
              View Full Catalog <span className="ml-1">→</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Manufacturing Excellence */}
      <section className="section-gap bg-navy text-white">
        <div className="container-site">
          <div className="grid md:grid-cols-2 gap-12 md:gap-16 items-center mb-16 md:mb-24">
            <div>
              <p className="text-xs font-medium tracking-[0.15em] uppercase text-champagne mb-4">Why WINCOME</p>
              <h2 className="text-display-lg mb-6">Factory-Direct.<br /><span className="text-champagne italic font-light">Zero Middlemen.</span></h2>
              <p className="text-white/60 text-lg leading-relaxed mb-8">
                When you work with WINCOME, you work directly with the people making your products — no agents, no markups, no surprises.
              </p>
              <ul className="space-y-4 md:space-y-6">
                {[
                  { title: 'Design Development', desc: 'Review material, construction and artwork requirements when you request a quote.' },
                  { title: 'Product Documentation', desc: 'Discuss documentation and inspection requirements for the selected product and destination.' },
                  { title: 'Real-Time Updates', desc: 'Photo and video proof at every production milestone.' },
                  { title: 'Clear MOQ, Direct Planning', desc: 'See the production minimum for each category before sampling and quotation.' },
                ].map(item => (
                  <li key={item.title} className="flex gap-4">
                    <svg className="w-5 h-5 text-champagne mt-0.5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20 6L9 17l-5-5"/></svg>
                    <div>
                      <h3 className="text-base md:text-sm font-medium mb-1">{item.title}</h3>
                      <p className="text-white/50 text-base md:text-sm">{item.desc}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-white/5 p-6 md:p-8">
              <h3 className="text-lg font-display mb-6 md:mb-8 text-white">WINCOME vs. Generic Platforms</h3>
              <div className="space-y-4">
                {[
                  { win: 'Wholesale Factory Pricing', lose: '30-50% platform markup' },
                  { win: 'Bespoke Customization — any size, any material', lose: 'Limited template designs' },
                  { win: '1-on-1 Design Expert Support', lose: 'Bot or generic customer service' },
                  { win: 'Factory-direct logistics at trade rates', lose: 'Standard carrier rates, no negotiation' },
                  { win: 'Physical sampling: about 15 days', lose: 'Confirm the sample schedule with each supplier' },
                ].map((row, i) => (
                  <div key={i} className="flex items-start gap-4 py-3 border-b border-white/10">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <svg className="w-4 h-4 text-gold shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20 6L9 17l-5-5"/></svg>
                        <span className="text-sm text-white/90">{row.win}</span>
                      </div>
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <svg className="w-4 h-4 text-white/20 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 6L6 18M6 6l12 12"/></svg>
                        <span className="text-sm text-white/60">{row.lose}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Process Flow */}
          <div>
            <p className="text-xs font-medium tracking-[0.15em] uppercase text-champagne mb-4">How It Works</p>
            <h2 className="text-display-lg mb-8 md:mb-12">From Brief to <span className="text-champagne italic font-light">Doorstep</span></h2>
            <div className="grid md:grid-cols-4 gap-6 md:gap-8">
              {processSteps.map((step, i) => (
                <div key={step.step} className="relative">
                  {i < 3 && <div className="hidden md:block absolute top-8 left-[60%] w-[calc(100%-2rem)] h-px bg-white/10" />}
                  <div className="text-5xl font-display text-champagne/60 mb-4">{step.step}</div>
                  <h3 className="text-lg font-display text-white mb-2">{step.title}</h3>
                  <p className="text-white/50 text-base md:text-sm leading-relaxed mb-4">{step.desc}</p>
                  <ul className="hidden sm:block space-y-1">
                    {step.details.map(d => (
                      <li key={d} className="text-xs text-white/60 flex items-center gap-2">
                        <span className="w-1 h-1 bg-gold/50" />{d}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section-gap bg-sand/50">
        <div className="container-site">
          <p className="section-label">Client Reviews</p>
          <h2 className="text-display-lg text-navy mb-4">What Our <span className="text-gold">Clients Say</span></h2>
          <p className="text-tan text-lg max-w-xl mb-10 md:mb-12">Real feedback from brands who trust WINCOME for their hair accessories manufacturing.</p>

          <div className="mobile-card-strip md:grid-cols-3 md:gap-8" role="region" aria-label="Client reviews" tabIndex="0">
            {testimonials.map((t, i) => (
              <div key={i} className="bg-white p-6 md:p-8 border border-bronze/10">
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, j) => (
                    <svg key={j} className="w-4 h-4 text-gold" fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/></svg>
                  ))}
                </div>
                <p className="text-base md:text-sm text-bronze/80 leading-relaxed mb-6 italic">&ldquo;{t.quote}&rdquo;</p>
                <div className="border-t border-bronze/10 pt-4">
                  <p className="text-sm font-medium text-navy">{t.author}</p>
                  <p className="text-xs text-tan">{t.role} <span className="ml-1">({t.country})</span></p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="section-gap bg-white">
        <div className="container-site text-center max-w-3xl">
          <p className="section-label">Start Your Project</p>
                <h2 className="text-[34px] leading-[1.15] sm:text-display-lg text-navy mb-4">Ready to Discuss <span className="text-gold">Your Requirements?</span></h2>
          <p className="text-tan text-lg mb-10 leading-relaxed">
            Share your preferred styles, quantities by color, branding and packaging. We can confirm sample and bulk order terms for your brief.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link to="/contact" className="btn-primary w-full sm:w-auto justify-center text-base px-8 sm:px-12 py-5">
              Request a Free Quote <span className="ml-1">→</span>
            </Link>
            <Link to="/customization" className="btn-outline w-full sm:w-auto justify-center text-base px-8 sm:px-12 py-5">
              Explore OEM / ODM
            </Link>
          </div>
        </div>
      </section>

      {/* Blog Preview */}
      <section className="section-gap bg-sand/50">
        <div className="container-site">
          <p className="section-label">Insights</p>
          <h2 className="text-display-lg text-navy mb-4">Hair Accessories <span className="text-gold">Resources</span></h2>
          <p className="text-tan text-lg max-w-xl mb-10 md:mb-12">Expert guides on sourcing, customization, and trends in the hair accessories industry.</p>
          <div className="mobile-card-strip md:grid-cols-3 md:gap-6" role="region" aria-label="Featured hair accessories guides" tabIndex="0">
            {articles.slice(0, 3).map(post => (
              <Link to={`/blog/${post.slug}`} key={post.title} className="group bg-white p-6 md:p-8 border border-bronze/10 hover:border-bronze/20 transition-all duration-300">
                <p className="text-[10px] tracking-wider uppercase text-tan mb-3"><time dateTime={post.date}>{new Intl.DateTimeFormat('en', { month: 'short', year: 'numeric', timeZone: 'UTC' }).format(new Date(`${post.date}T00:00:00Z`))}</time></p>
                <h3 className="text-base font-display text-navy group-hover:text-gold transition-colors leading-relaxed">{post.title}</h3>
                <span className="text-xs font-medium tracking-wider uppercase text-navy mt-4 inline-flex items-center gap-1 group-hover:text-gold transition-colors">
                  Read Article <span className="group-hover:translate-x-1 transition-transform">→</span>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

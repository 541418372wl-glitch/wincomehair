import { Link, useParams } from 'react-router-dom';
import { categoryMap, categoryProducts, productCategories } from '../data/productCatalog';
import { productCategoryContent } from '../data/productCategoryContent';
import { productCategoryMeta } from '../data/productCategoryMeta';
import { productMeta } from '../data/productMeta';
import { ORGANIZATION_ID, SITE, WEBSITE_ID } from '../components/SEO';
import SelectedProductStyles from '../components/SelectedProductStyles';
import InquiryForm from '../components/InquiryForm';
import { inquiryProductCategory } from '../data/productInquiry';
import { waLink } from '../lib/whatsapp';
import BowSourcingGuide from '../components/BowSourcingGuide';
import { selectedProductStyles, selectedProductPath } from '../data/selectedProductStyles';

function ProductCard({ product }) {
  return (
    <Link
      to={`/products/${product.id}`}
      className="group overflow-hidden border border-bronze/10 bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
    >
      <div className="aspect-square overflow-hidden bg-sand">
        <img
          src={product.image}
          alt={productMeta[product.id]?.imageAlt || product.name}
          loading="lazy"
          decoding="async"
          width="1024"
          height="1024"
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
      </div>
      <div className="p-6">
        <p className="mb-2 text-[10px] uppercase tracking-wider text-tan">{product.material}</p>
        <h2 className="mb-3 text-base font-display text-navy transition-colors group-hover:text-gold">{product.name}</h2>
        <div className="mb-4 flex flex-wrap gap-2">
          <span className="bg-sand/60 px-2 py-1 text-[10px] uppercase tracking-wider text-tan">Custom MOQ: {product.moq}</span>
          <span className="bg-sand/60 px-2 py-1 text-[10px] uppercase tracking-wider text-tan">{product.leadTime}</span>
        </div>
        <span className="inline-flex items-center gap-1 text-xs font-medium uppercase tracking-wider text-navy transition-colors group-hover:text-gold">
          View Specifications <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">→</span>
        </span>
      </div>
    </Link>
  );
}

function OemSpecTable({ table }) {
  return (
    <section className="container-site section-gap" aria-labelledby={table.id}>
      <h2 id={table.id} className="text-display-sm text-navy">{table.title}</h2>
      <p className="mt-4 max-w-3xl leading-relaxed text-tan">{table.intro}</p>
      <div role="region" aria-labelledby={table.id} tabIndex={0} className="mt-6 overflow-x-auto border border-bronze/20">
        <table className="w-full min-w-[42rem] border-collapse text-left text-sm leading-relaxed">
          <caption className="sr-only">{table.caption}</caption>
          <thead className="bg-navy text-white">
            <tr>{table.headers.map(header => <th key={header} scope="col" className="p-4 font-medium">{header}</th>)}</tr>
          </thead>
          <tbody>
            {table.rows.map(([fabric, ...cells]) => (
              <tr key={fabric} className="border-t border-bronze/10 align-top even:bg-sand/40">
                <th scope="row" className="w-1/5 p-4 text-navy">{fabric}</th>
                {cells.map((cell, i) => <td key={table.headers[i + 1]} className="p-4 text-tan last:whitespace-nowrap">{cell}</td>)}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-4 text-sm leading-relaxed text-tan">{table.note}</p>
    </section>
  );
}

export default function ProductCategory() {
  const { category } = useParams();
  const data = Object.prototype.hasOwnProperty.call(categoryMap, category) ? categoryMap[category] : undefined;

  if (!data) {
    return (
      <div className="container-site py-20 text-center">
        <h1 className="text-display-md text-navy">Product category not found</h1>
        <Link to="/products" className="mt-5 inline-block text-gold underline">Browse all products</Link>
      </div>
    );
  }

  const items = categoryProducts(category);
  const content = productCategoryContent[category];
  const url = SITE + '/products/category/' + category;
  const selection = selectedProductStyles[category];
  const fabricProgram = ['headbands', 'scrunchies', 'hair-bows'].includes(category);
  // The full hair-claw-clips slug is reserved for the stock comparison.
  const quoteCategory = category === 'hair-claw-clips' ? 'claw-clips' : category;
  const listedItems = [
    ...(selection?.items || []).map(product => ({ name: product.title, url: SITE + selectedProductPath(product) })),
    ...items.map(product => ({ name: product.name, url: SITE + '/products/' + product.id })),
  ];
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        name: data.title,
        description: productCategoryMeta[category].description,
        url,
        isPartOf: { '@id': WEBSITE_ID },
        publisher: { '@id': ORGANIZATION_ID },
        mainEntity: {
          '@type': 'ItemList',
          numberOfItems: listedItems.length,
          itemListElement: listedItems.map((product, index) => ({
            '@type': 'ListItem',
            position: index + 1,
            name: product.name,
            url: product.url,
          })),
        },
      },
      {
        '@type': 'FAQPage',
        mainEntity: data.faq.map(item => ({
          '@type': 'Question',
          name: item.q,
          acceptedAnswer: { '@type': 'Answer', text: item.a },
        })),
      },
    ],
  };

  return (
    <div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <section className="container-site pb-14 pt-12 md:pb-20 md:pt-20">
        <p className="section-label">{content.eyebrow || 'Factory-Direct Product Category'}</p>
        <h1 className="max-w-4xl text-display-lg leading-tight text-navy">{data.title}</h1>
        <p className="mt-6 max-w-3xl text-lg leading-relaxed text-tan">{data.intro}</p>
        <p className="mt-4 max-w-3xl leading-relaxed text-bronze/80">{content.positioning}</p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link to={`/contact?category=${quoteCategory}#stock-inquiry`} className="btn-primary justify-center">{data.quoteLabel || 'Request a Category Quote'}</Link>
          <Link to="/customization" className="btn-outline justify-center">Explore OEM / ODM</Link>
          {selection ? <a href="#selected-styles" className="btn-outline justify-center">View Selected Styles</a> : null}
        </div>
        {content.quoteBrief ? <p className="mt-5 max-w-3xl text-sm leading-relaxed text-tan">{content.quoteBrief}</p> : null}
      </section>

      <SelectedProductStyles key={category} category={category} />

      <section className="container-site pb-14 md:pb-20" aria-label={`${data.shortName} order facts`}>
        {selection ? <div className="mb-5"><h2 className="text-xl text-navy">Custom Program Reference</h2><p className="mt-2 max-w-3xl text-sm text-tan">{fabricProgram ? 'The production MOQ applies to all listed styles, including the selected styles above. Samples and in-stock items can be discussed separately.' : 'The figures below describe the existing custom collection. Confirm separate order terms for the selected styles above.'}</p></div> : null}
        <div className="grid grid-cols-2 border border-bronze/10 bg-white md:grid-cols-4">
          {content.facts.map((fact, index) => (
            <div
              key={fact.label}
              className={`p-5 md:p-6 ${index % 2 === 0 ? 'border-r border-bronze/10' : ''} ${index < 2 ? 'border-b border-bronze/10 md:border-b-0' : ''} ${index > 0 ? 'md:border-l md:border-bronze/10' : ''}`}
            >
              <p className="text-[10px] font-medium uppercase tracking-[0.14em] text-tan">{fact.label}</p>
              <p className="mt-2 font-display text-xl text-navy">{fact.value}</p>
              <p className="mt-1 text-xs leading-relaxed text-tan">{fact.note}</p>
            </div>
          ))}
        </div>
      </section>

      {content.sourcingOverview ? (
        <section className="container-site pb-14 md:pb-20" aria-labelledby="headband-sourcing-overview">
          <h2 id="headband-sourcing-overview" className="text-display-md text-navy">Custom Headband Sourcing Overview</h2>
          <p className="mt-5 max-w-3xl leading-relaxed text-tan">{content.sourcingOverview.intro}</p>
          <div className="mt-8 overflow-x-auto border border-bronze/10 bg-white" role="region" aria-labelledby="headband-sourcing-overview" tabIndex={0}>
            <table className="w-full min-w-[38rem] border-collapse text-left text-sm leading-relaxed">
              <caption className="sr-only">Compare five wholesale headband styles by construction, assortment and sample checks.</caption>
              <thead className="bg-sand/40 text-navy">
                <tr>
                  <th scope="col" className="p-4 font-medium">Style</th>
                  <th scope="col" className="p-4 font-medium">Construction</th>
                  <th scope="col" className="p-4 font-medium">Assortment and sample checks</th>
                </tr>
              </thead>
              <tbody>
                {content.sourcingOverview.styles.map(row => (
                  <tr key={row.style} className="border-t border-bronze/10 align-top">
                    <th scope="row" className="p-4 font-medium text-navy">{row.style}</th>
                    <td className="p-4 text-tan">{row.construction}</td>
                    <td className="p-4 text-tan">{row.fit}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-6 max-w-3xl leading-relaxed text-tan">{content.sourcingOverview.branding}</p>
        </section>
      ) : null}

      {content.oemSpecTable && <OemSpecTable table={content.oemSpecTable} />}

      <section className="border-y border-bronze/10 bg-sand/40">
        <div className="container-site py-10 md:py-14">
          <p className="mb-5 text-xs font-medium uppercase tracking-[0.15em] text-tan">Compare All Categories</p>
          <nav aria-label="Product categories" className="flex gap-2 overflow-x-auto pb-2">
            {productCategories.map(item => (
              <Link
                key={item.slug}
                to={`/products/category/${item.slug}`}
                aria-current={item.slug === category ? 'page' : undefined}
                className={`shrink-0 border px-4 py-3 text-xs font-medium uppercase tracking-wider transition-colors ${
                  item.slug === category ? 'border-navy bg-navy text-white' : 'border-bronze/20 bg-white text-tan hover:border-navy hover:text-navy'
                }`}
              >
                {item.shortName}
              </Link>
            ))}
          </nav>
        </div>
      </section>

      {category === 'hair-bows' ? <BowSourcingGuide /> : null}

      <section id={category === 'hair-bows' ? 'bow-product-directions' : undefined} className={`container-site section-gap${category === 'hair-bows' ? ' scroll-mt-28' : ''}`}>
        <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="section-label">Customizable Collection</p>
            <h2 className="text-display-md text-navy">Explore {items.length} <span className="text-gold">Product Directions</span></h2>
          </div>
          <Link to="/products" className="text-sm font-medium text-navy underline underline-offset-4 hover:text-gold">View the full product catalog</Link>
        </div>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {items.map(product => <ProductCard key={product.id} product={product} />)}
        </div>
      </section>

      <section className="border-y border-bronze/10 bg-white">
        <div className="container-site section-gap">
          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
            <div>
              <p className="section-label">OEM / ODM Specification</p>
              <h2 className="text-display-md text-navy">What Buyers Can Customize</h2>
              <p className="mt-5 max-w-xl leading-relaxed text-tan">
                A useful quotation starts with the product construction, target customer and retail positioning. These are the main variables we confirm before sampling {data.shortName.toLowerCase()}.
              </p>
              <div className="mt-7 flex flex-col gap-3 sm:flex-row lg:flex-col lg:items-start">
                <Link to="/customization" className="btn-outline justify-center">View OEM / ODM Capabilities</Link>
                <Link to="/sourcing" className="text-sm font-medium text-navy underline underline-offset-4 hover:text-gold">Review MOQ, samples and production</Link>
                <Link to="/quality" className="text-sm font-medium text-navy underline underline-offset-4 hover:text-gold">Review quality control</Link>
              </div>
            </div>
            <div className="border border-bronze/10">
              {content.customization.map((item, index) => (
                <div key={item.area} className={`grid gap-2 p-5 sm:grid-cols-[0.32fr_0.68fr] sm:gap-6 ${index < content.customization.length - 1 ? 'border-b border-bronze/10' : ''}`}>
                  <h3 className="text-sm font-medium text-navy">{item.area}</h3>
                  <p className="text-sm leading-relaxed text-tan">{item.options}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {content.developmentRoute ? (
        <section className="container-site section-gap" aria-labelledby="development-route-title">
          <p className="section-label">Product Development Route</p>
          <h2 id="development-route-title" className="text-display-md text-navy">{content.developmentRoute.title}</h2>
          <p className="mt-5 max-w-3xl leading-relaxed text-tan">{content.developmentRoute.intro}</p>
          <div className="mt-8 grid gap-5 lg:grid-cols-3">
            {content.developmentRoute.routes.map(route => (
              <article key={route.startingPoint} className="border border-bronze/10 bg-white p-6">
                <h3 className="font-display text-lg text-navy">{route.startingPoint}</h3>
                <dl className="mt-5 space-y-4 text-sm leading-relaxed">
                  <div><dt className="font-medium text-navy">Define in the brief</dt><dd className="mt-2 text-tan">{route.brief}</dd></div>
                  <div><dt className="font-medium text-navy">Ask before sampling</dt><dd className="mt-2 text-tan">{route.question}</dd></div>
                </dl>
              </article>
            ))}
          </div>
          <p className="mt-6 max-w-3xl leading-relaxed text-tan">
            For an original outline or complex decoration, use the <Link to="/blog/custom-novelty-claw-clips-quality-guide" className="font-medium text-navy underline underline-offset-4 hover:text-gold">novelty claw clip development checklist</Link> for the detailed brief and sample checks.
          </p>
        </section>
      ) : null}

      {content.buyerDecisionPath ? (
        <section className="container-site section-gap" aria-labelledby="buyer-decision-title">
          <p className="section-label">Buyer Decision Path</p>
          <h2 id="buyer-decision-title" className="text-display-md text-navy">{content.buyerDecisionPath.title}</h2>
          <p className="mt-5 max-w-3xl leading-relaxed text-tan">{content.buyerDecisionPath.intro}</p>
          <ol className="mt-8 grid gap-5 md:grid-cols-3">
            {content.buyerDecisionPath.steps.map(step => (
              <li key={step.slug} className="border border-bronze/10 bg-white p-6">
                <h3 className="font-display text-lg text-navy"><span className="mr-3 text-gold">{step.number}</span>{step.label}</h3>
                <p className="mt-4 text-sm leading-relaxed text-tan">{step.question}</p>
                <Link to={'/blog/' + step.slug} className="mt-5 inline-block text-sm font-medium text-navy underline underline-offset-4 hover:text-gold">Read {step.label.toLowerCase()} guide</Link>
              </li>
            ))}
          </ol>
        </section>
      ) : null}

      <section className="container-site section-gap">
        <p className="section-label">Wholesale & Private Label</p>
        <h2 className="max-w-3xl text-display-md text-navy">Programs This Category Supports</h2>
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {content.buyers.map((buyer) => (
            <article key={buyer.title} className="border border-bronze/10 bg-sand/30 p-6">
              <h3 className="font-display text-lg text-navy">{buyer.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-tan">{buyer.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-navy text-white">
        <div className="container-site section-gap">
          <div className="grid gap-10 md:grid-cols-[0.8fr_1.2fr] md:gap-20">
            <div>
              <p className="section-label !text-champagne">Buyer Checklist</p>
              <h2 className="text-display-md">What to Define Before Sampling</h2>
            </div>
            <div className="space-y-4">
              {data.buyerNotes.map((note, index) => (
                <div key={note} className="flex gap-4 border-b border-white/10 pb-4 text-white/70">
                  <span className="text-champagne">0{index + 1}</span>
                  <p className="leading-relaxed">{note}</p>
                </div>
              ))}
              <p className="pt-3 leading-relaxed text-white/60">
                Confirm target customer, retail price, dimensions, materials, color references, branding and packaging before requesting a sample. WINCOME can then compare construction options and provide a production-ready quotation.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="container-site section-gap">
        <p className="section-label">Category FAQ</p>
        <h2 className="mb-8 text-display-md text-navy">{content.faqTitle || 'Questions Buyers Ask'}</h2>
        <div className="max-w-3xl space-y-3">
          {data.faq.map(item => (
            <details key={item.q} className="group border border-bronze/10 bg-white open:border-bronze/25">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-6 py-5">
                <span className="text-sm font-medium text-navy">{item.q}</span>
                <span aria-hidden="true" className="shrink-0 text-lg leading-none text-gold transition-transform group-open:rotate-45">+</span>
              </summary>
              <p className="px-6 pb-6 text-sm leading-relaxed text-tan">{item.a}</p>
            </details>
          ))}
        </div>
      </section>

      <section id="category-inquiry" className="border-t border-bronze/10 bg-white">
        <div className="container-site section-gap grid gap-8 lg:grid-cols-[2fr_3fr] lg:gap-16">
          <div className="min-w-0 space-y-5 leading-relaxed text-tan">
            <h2 className="text-display-sm text-navy">Request a {data.shortName} Quote</h2>
            <p>WINCOME Hair Accessories · Operated from Hangzhou, China (cooperating with specialized China production lines).</p>
            {category === 'hair-claw-clips' && (
              <p>Three listed stock claw clip styles start at 500 pcs per style per color (<a href="#selected-styles" className="underline">compare stock styles above</a>); custom production starts at 1,000 pcs per design per color.</p>
            )}
            <div className="flex flex-wrap gap-x-5 gap-y-2 text-navy underline">
              <a href={waLink('Hello WINCOME, I would like a quote for ' + data.shortName + '.')} target="_blank" rel="noopener noreferrer" data-analytics-location="category_inquiry_whatsapp">WhatsApp</a>
              <a href="mailto:info@wincomehair.com" data-analytics-location="category_inquiry_email">info@wincomehair.com</a>
            </div>
          </div>
          <InquiryForm key={category} presetCategory={inquiryProductCategory({ category })}
            idPrefix="cat-" formId="category-inquiry-form" lazyChallenge />
        </div>
      </section>

      <section className="border-t border-bronze/10 bg-sand/35">
        <div className="container-site section-gap">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="section-label">Buyer Resources</p>
              <h2 className="text-display-md text-navy">Research Before You Sample</h2>
            </div>
            <Link to="/blog" className="text-sm font-medium text-navy underline underline-offset-4 hover:text-gold">Browse all sourcing guides</Link>
          </div>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {content.relatedGuides.map((guide) => (
              <Link key={guide.slug} to={`/blog/${guide.slug}`} className="group border border-bronze/10 bg-white p-6 transition-colors hover:border-gold">
                <h3 className="font-display text-lg text-navy transition-colors group-hover:text-gold">{guide.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-tan">{guide.text}</p>
                <span className="mt-5 inline-flex text-xs font-medium uppercase tracking-wider text-navy group-hover:text-gold">Read guide <span aria-hidden="true" className="ml-1">→</span></span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

import { Link } from 'react-router-dom';

const guides = [
  ['Claw clips', 'hair-claw-clips', 'bulk-claw-clips-with-custom-logo-guide', 'Compare stock claw clips with custom production and logo options.'],
  ['Headbands', 'headbands', 'custom-headbands-wholesale-buyer-guide', 'Specify core shape, fabric, fit and packaging.'],
  ['Scrunchies', 'scrunchies', 'wholesale-scrunchies-private-label-guide', 'Choose fabric, size, elastic and labels.'],
  ['Hair bows', 'hair-bows', 'custom-hair-bows-wholesale-buyer-guide', 'Specify ribbon, clip base, dimensions and display packaging.'],
  ['Hair clips and barrettes', 'hair-clips-barrettes', 'wholesale-hair-clips-barrettes-oem-guide', 'Compare clip closures, finishes and sample checks.'],
];

const linkClass = 'font-medium text-navy underline underline-offset-4 hover:text-gold';

export default function BuyerSourcingResources({ className = '' }) {
  return (
    <section className={className}>
      <h2 className="text-display-sm text-navy mb-4">Compare Stock and Custom Orders</h2>
      <p className="text-tan leading-relaxed max-w-3xl mb-6">Choose an existing stock style for a smaller opening order, or specify the construction and finish for custom production. Confirm pricing, bulk timing and color splits in the written quote.</p>
      <div className="overflow-x-auto border border-bronze/10 bg-white">
        <table className="w-full border-collapse text-left">
          <caption className="sr-only">Stock claw clips versus custom production</caption>
          <thead className="bg-sand/50 text-xs uppercase tracking-wider text-tan">
            <tr>
              <th scope="col" className="p-4 font-medium">Order path</th>
              <th scope="col" className="p-4 font-medium">Starting quantity</th>
              <th scope="col" className="p-4 font-medium">Confirm before ordering</th>
            </tr>
          </thead>
          <tbody className="text-sm leading-relaxed text-tan">
            <tr className="border-t border-bronze/10">
              <th scope="row" className="p-4 font-medium text-navy"><Link to="/products/category/hair-claw-clips#selected-styles" className={linkClass}>Selected stock claw clips</Link></th>
              <td className="p-4">500 pieces per style per color for the three listed styles.</td>
              <td className="p-4">Confirm stock colors and availability. Logo and packaging are quoted separately.</td>
            </tr>
            <tr className="border-t border-bronze/10">
              <th scope="row" className="p-4 font-medium text-navy">Custom OEM production</th>
              <td className="p-4">Claw clips 1,000 and clips or barrettes 2,000, per design per color. Headbands 1,000. Scrunchies and bows 1,500.</td>
              <td className="p-4">Confirm color splits, artwork and packaging. Physical sampling takes about 15 days. Bulk timing and new tooling are quoted separately.</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2 className="mt-10 text-display-sm text-navy mb-4">Sourcing Guides by Product</h2>
      <ul className="space-y-3 text-sm leading-relaxed text-tan">
        {guides.map(([label, category, slug, summary]) => (
          <li key={slug}>
            <Link to={`/blog/${slug}`} className={linkClass}>{label} buyers’ guide</Link>{' · '}
            {summary}{' '}
            <Link to={`/products/category/${category}`} className={linkClass}>Compare {label.toLowerCase()} styles</Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

import { Link } from 'react-router-dom';
import { industrySolutions } from '../data/industrySolutions';

const buyerRoutes = Object.values(industrySolutions);

export default function BuyerTypeLinks({ className = '' }) {
  return (
    <section className={className} aria-label="By buyer type">
      <h2 className="text-display-md text-navy">By Buyer Type</h2>
      <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {buyerRoutes.map(({ path, label }) => (
          <li key={path}>
            <Link to={path} className="btn-outline justify-center w-full">
              {label} <span aria-hidden="true">→</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

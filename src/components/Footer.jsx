import { Link } from 'react-router-dom';
import { waLink } from '../lib/whatsapp';
import { openConsentPreferences } from '../lib/analytics';
import { industrySolutions } from '../data/industrySolutions';

const footerLinks = {
  Products: [
    { to: '/products/category/hair-claw-clips', label: 'Hair Claw Clips' },
    { to: '/products/category/headbands', label: 'Headbands' },
    { to: '/products/category/scrunchies', label: 'Scrunchies & Hair Ties' },
    { to: '/products/category/hair-bows', label: 'Hair Bows & Ribbons' },
    { to: '/products/category/hair-clips-barrettes', label: 'Hair Clips & Barrettes' },
  ],
  Services: [
    { to: '/customization', label: 'OEM / ODM' },
    { to: '/customization', label: 'Private Label & Packaging' },
    { to: '/sourcing', label: 'MOQ & Sampling' },
    { to: '/sourcing', label: 'Order & Shipping Process' },
  ],
  Company: [
    { to: '/about', label: 'About Us' },
    { to: '/manufacturer-profile', label: 'Manufacturer Profile' },
    { to: '/about', label: 'Production Lines' },
    { to: '/faq', label: 'FAQ' },
    { to: '/contact', label: 'Contact' },
  ],
};

export default function Footer() {
  return (
    <footer className="bg-navy text-white/80">
      <div className="container-site py-20">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-12">
          <div className="col-span-2 md:col-span-1">
            <div className="flex flex-col leading-none mb-6">
              <span className="text-base font-medium tracking-[0.15em] uppercase text-white">WINCOME</span>
              <span className="text-[10px] tracking-[0.2em] uppercase text-white/50">Hair Accessories</span>
            </div>
            <p className="text-sm text-white/50 leading-relaxed max-w-xs">
              Operated from Hangzhou, China with specialized partner production lines in China. OEM/ODM hair accessories, clear category MOQs and worldwide shipping.
            </p>
          </div>

          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 className="text-xs font-medium tracking-[0.15em] uppercase text-white/60 mb-4">{title}</h4>
              <ul className="space-y-2">
                {links.map(link => (
                  <li key={link.label}>
                    <Link to={link.to} className="text-sm text-white/50 hover:text-champagne transition-colors duration-200">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <nav aria-label="Buyer solutions" className="mt-10">
          <h4 className="text-xs font-medium tracking-[0.15em] uppercase text-white/60 mb-4">By Buyer Type</h4>
          <ul className="flex flex-wrap gap-5">
            {Object.values(industrySolutions).map(({ path, label }) => (
              <li key={path}>
                <Link to={path} className="text-sm text-white/50 hover:text-champagne transition-colors duration-200">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="divider !bg-white/10 my-12" />

        <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-white/60">
          <p>&copy; {new Date().getFullYear()} WINCOME Hair Accessories. All rights reserved.</p>
          <div className="flex flex-wrap justify-center gap-6">
            <span>wincomehair.com</span>
            <Link to="/privacy" className="text-white/60 hover:text-gold transition-colors duration-200">Privacy Policy</Link>
            <Link to="/terms" className="text-white/60 hover:text-gold transition-colors duration-200">Terms</Link>
            <button type="button" onClick={openConsentPreferences} className="text-white/60 hover:text-gold transition-colors duration-200">Cookie Settings</button>
            <a href="mailto:info@wincomehair.com" className="text-white/60 hover:text-gold transition-colors duration-200">info@wincomehair.com</a>
            <a
              href={waLink('Hello WINCOME, I would like to inquire about your custom hair accessories. Can we chat?')}
              target="_blank"
              rel="noopener noreferrer"
              data-analytics-location="footer"
              className="text-white/60 hover:text-champagne transition-colors duration-200 inline-flex items-center gap-1.5"
            >
              <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
              +86 156 5801 3186
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

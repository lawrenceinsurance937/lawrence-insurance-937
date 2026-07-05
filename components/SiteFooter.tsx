import { PHONE_DISPLAY, PHONE_HREF, EMAIL, PRODUCTS, CITIES } from "./site-data";

// Shared footer. Coverage list now links to the product subpages.
export default function SiteFooter() {
  return (
    <footer className="bg-navy-900 py-12 text-white/70">
      <div className="container-x grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="flex items-center gap-2.5 text-white">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-gold font-display text-sm font-extrabold text-white">937</span>
            <span className="font-display font-bold">Lawrence Insurance</span>
          </div>
          <p className="mt-3 text-sm">Independent life insurance for Dayton families. No exam, no pressure.</p>
        </div>
        <div>
          <p className="font-display font-semibold text-white">Coverage</p>
          <ul className="mt-3 space-y-1.5 text-sm">
            {PRODUCTS.map((p) => (
              <li key={p.href}>
                <a href={p.href} className="hover:text-white">{p.title}</a>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="font-display font-semibold text-white">Serving the 937</p>
          <p className="mt-3 text-sm">{CITIES}</p>
        </div>
        <div>
          <p className="font-display font-semibold text-white">Contact</p>
          <p className="mt-3 text-sm">
            📞 <a href={`tel:${PHONE_HREF}`} className="hover:text-white">{PHONE_DISPLAY}</a>
            <br />✉️ <a href={`mailto:${EMAIL}`} className="hover:text-white">{EMAIL}</a>
          </p>
          <a href="#quote" className="btn-white mt-4 !py-1.5 !pl-5 !text-sm">
            Free Quote <span className="cta-ico !h-7 !w-7">→</span>
          </a>
        </div>
      </div>
      <div className="container-x mt-10 border-t border-white/10 pt-6 text-xs text-white/45">
        <p>
          Antwan Lawrence · Licensed Insurance Agent. Not affiliated with or endorsed by any single
          insurer. Coverage is subject to underwriting and approval; rates shown are estimates and not a guarantee of
          coverage or price.
        </p>
        <p className="mt-3">© 2026 Lawrence Insurance 937 · Privacy Policy · Terms · TCPA Disclosure</p>
      </div>
    </footer>
  );
}

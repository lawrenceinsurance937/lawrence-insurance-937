import { NAV } from "./site-data";

// Shared top nav. `variant="solid"` gives subpages a real bar (border + cream
// bg); the homepage hero overlays a transparent header on top of itself.
export default function SiteHeader({ variant = "overlay" }: { variant?: "overlay" | "solid" }) {
  const solid = variant === "solid";
  return (
    <header
      className={
        solid
          ? "sticky top-0 z-40 border-b border-navy/10 bg-cream/90 backdrop-blur"
          : "absolute inset-x-0 top-0 z-40"
      }
    >
      <div className="container-x flex items-center justify-between py-5">
        <a href="/" className="flex items-center gap-2.5 text-navy">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-gold font-display text-sm font-extrabold text-white">937</span>
          <span className="font-display text-lg font-bold leading-tight">Lawrence Insurance</span>
        </a>
        <nav className="hidden items-center gap-7 lg:flex">
          {NAV.map(([label, href]) => (
            <a key={label} href={href} className="text-sm font-medium text-ink/70 transition hover:text-navy">
              {label}
            </a>
          ))}
          <a href="#quote" className="btn-gold !py-1.5 !pl-5 !text-sm">
            Get My Free Quote <span className="cta-ico !h-7 !w-7">→</span>
          </a>
        </nav>
      </div>
    </header>
  );
}

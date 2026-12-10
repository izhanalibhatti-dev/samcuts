import { Link } from "@tanstack/react-router";
import logo from "@/assets/logo.png";
import { HoursTable } from "./HoursTable";

const pages = [
  { to: "/services", label: "Services" },
  { to: "/about", label: "About" },
  { to: "/gallery", label: "Gallery" },
  { to: "/contact", label: "Contact" },
] as const;

export function Footer() {
  return (
    <footer className="mt-24 border-t border-gold/20 bg-card">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 py-16 md:grid-cols-[1.2fr_1fr_1fr] lg:px-10">
        <div>
          <img src={logo} alt="Sam's Cuts" className="-ml-3 h-20 w-auto" loading="lazy" />
          <p className="mt-4 max-w-xs leading-relaxed text-muted-foreground">
            286 Colne Rd, Burnley BB10 1DZ
          </p>
          <p className="mt-2">
            <a href="tel:+447413536353" className="font-medium hover:text-gold">
              07413 536353
            </a>
          </p>
          <p className="mt-2">
            <a
              href="https://www.facebook.com/p/Sams-Cuts-61552116857669/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-gold"
            >
              Facebook
            </a>
          </p>
        </div>

        <div>
          <h2 className="font-display text-xl">Opening hours</h2>
          <HoursTable className="mt-4 text-sm" />
        </div>

        <nav aria-label="Footer">
          <h2 className="font-display text-xl">Pages</h2>
          <ul className="mt-4 space-y-2.5 text-sm">
            {pages.map((p) => (
              <li key={p.to}>
                <Link to={p.to} className="text-muted-foreground hover:text-gold">
                  {p.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <div className="mx-auto flex max-w-7xl flex-col gap-3 px-6 pb-8 text-xs text-muted-foreground md:flex-row md:justify-between lg:px-10">
        <p>© {new Date().getFullYear()} Sam&apos;s Cuts, Burnley</p>
        <div className="flex flex-wrap gap-x-5 gap-y-2">
          <Link to="/cookie-settings" className="hover:text-gold">
            Cookie settings
          </Link>
          <Link to="/cookie-policy" className="hover:text-gold">
            Cookie policy
          </Link>
          <Link to="/privacy-policy" className="hover:text-gold">
            Privacy policy
          </Link>
        </div>
      </div>
    </footer>
  );
}

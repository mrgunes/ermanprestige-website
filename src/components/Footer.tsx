import { Instagram, Facebook } from "./Icons";

export default function Footer() {
  return (
    <footer className="bg-forest text-cream/80">
      <div className="mx-auto max-w-7xl px-6 lg:px-12 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Brand */}
          <div>
            <div className="flex flex-col leading-tight mb-4">
              <span className="font-heading text-xl text-cream">
                Erman Prestige
              </span>
              <span className="text-xs tracking-[0.25em] text-sage uppercase font-body">
                Kitchen Design
              </span>
            </div>
            <p className="text-sm font-body leading-relaxed text-cream/60 max-w-xs">
              Luxury kitchen design for discerning NJ &amp; NYC homeowners. Over
              20 years of crafting spaces you&apos;ll love.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-heading text-sm tracking-wide text-cream mb-4">
              Quick Links
            </h4>
            <nav className="flex flex-col gap-2">
              {[
                { label: "Portfolio", href: "#portfolio" },
                { label: "About", href: "#about" },
                { label: "Services", href: "#services" },
                { label: "Process", href: "#process" },
              ].map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-sm font-body text-cream/50 hover:text-cream transition-colors duration-300"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>

          {/* Contact & Social */}
          <div>
            <h4 className="font-heading text-sm tracking-wide text-cream mb-4">
              Connect
            </h4>
            <p className="text-sm font-body text-cream/60 mb-4">
              Serving New Jersey &amp; New York City
            </p>
            <div className="flex gap-4">
              <a
                href="https://www.instagram.com/prestigekitchendesign?igsh=Nml0dzhjcnJhMGxj"
                target="_blank"
                rel="noopener noreferrer"
                className="text-cream/50 hover:text-cream transition-colors duration-300"
                aria-label="Instagram"
              >
                <Instagram />
              </a>
              <a
                href="https://www.facebook.com/share/1N3GAhG4CX/?mibextid=wwXIfr"
                target="_blank"
                rel="noopener noreferrer"
                className="text-cream/50 hover:text-cream transition-colors duration-300"
                aria-label="Facebook"
              >
                <Facebook />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-cream/10 text-center">
          <p className="text-xs font-body text-cream/40">
            &copy; {new Date().getFullYear()} Erman Prestige Kitchen Design. All
            rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

"use client";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative border-t border-border/50">
      <div className="absolute inset-0 bg-surface-light/60" />

      <div className="max-w-[1200px] mx-auto px-5 relative z-10">
        {/* Main footer */}
        <div className="py-14 grid grid-cols-1 md:grid-cols-3 gap-10">
          {/* Brand */}
          <div>
            <h3 className="text-lg font-bold text-text mb-3">
              <span className="gradient-text">FANOMEZANTSOA</span>
            </h3>
            <p className="text-text-muted text-sm leading-relaxed mb-5">
              Développeur Full-Stack & Data Scientist passionné par l&apos;IA et les données.
            </p>
            <div className="flex gap-3">
              <a
                href="https://www.linkedin.com/in/maminiaina-sitraka-fanomezantsoa-50459a318"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 flex items-center justify-center rounded-lg text-text-muted border border-border/50 hover:text-[#0077b5] hover:border-[#0077b5]/40 hover:bg-[#0077b5]/5 transition-all duration-300"
              >
                <i className="fab fa-linkedin-in text-sm"></i>
              </a>
              <a
                href="https://github.com/sitraka2623?tab=repositories"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 flex items-center justify-center rounded-lg text-text-muted border border-border/50 hover:text-text hover:border-text/40 hover:bg-text/5 transition-all duration-300"
              >
                <i className="fab fa-github text-sm"></i>
              </a>
              <a
                href="mailto:fanomezantsoamaminiainasitraka@gmail.com"
                className="w-9 h-9 flex items-center justify-center rounded-lg text-text-muted border border-border/50 hover:text-primary hover:border-primary/40 hover:bg-primary/5 transition-all duration-300"
              >
                <i className="fas fa-envelope text-sm"></i>
              </a>
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="text-text font-semibold text-sm uppercase tracking-wider mb-4">Navigation</h4>
            <div className="flex flex-col gap-2.5">
              {[
                { href: "#home", label: "Accueil" },
                { href: "#about", label: "À propos" },
                { href: "#skills", label: "Compétences" },
                { href: "#experience", label: "Expériences" },
                { href: "#projects", label: "Projets" },
                { href: "#contact", label: "Contact" },
              ].map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-text-muted text-sm hover:text-primary hover:translate-x-1 transition-all duration-300 inline-flex items-center gap-2"
                >
                  <span className="w-1 h-1 rounded-full bg-border group-hover:bg-primary transition-colors" />
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          {/* Contact info */}
          <div>
            <h4 className="text-text font-semibold text-sm uppercase tracking-wider mb-4">Contact</h4>
            <div className="flex flex-col gap-3">
              <a
                href="mailto:fanomezantsoamaminiainasitraka@gmail.com"
                className="flex items-center gap-3 text-text-muted text-sm hover:text-primary transition-colors duration-300"
              >
                <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                  <i className="fas fa-envelope text-xs text-primary"></i>
                </div>
                fanomezantsoamaminiainasitraka@gmail.com
              </a>
              <a
                href="tel:+261387825055"
                className="flex items-center gap-3 text-text-muted text-sm hover:text-primary transition-colors duration-300"
              >
                <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                  <i className="fas fa-phone text-xs text-primary"></i>
                </div>
                038 78 250 55
              </a>
              <div className="flex items-center gap-3 text-text-muted text-sm">
                <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                  <i className="fas fa-map-marker-alt text-xs text-primary"></i>
                </div>
                Fianarantsoa, Madagascar
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-border/30 py-5">
          <p className="text-text-muted text-xs text-center">
            &copy; {currentYear} FANOMEZANTSOA Maminiaina Sitraka. Tous droits réservés.
          </p>
        </div>
      </div>
    </footer>
  );
}

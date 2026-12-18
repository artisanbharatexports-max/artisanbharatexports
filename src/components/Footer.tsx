import { Link } from 'react-router-dom';
import { Linkedin, Mail, MapPin, Phone } from 'lucide-react';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-[var(--border-subtle)] bg-[var(--bg-secondary)] text-[var(--text-primary)]">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="space-y-4">
            <div className="inline-block rounded-lg bg-[#F7F4ED] px-3 py-2 shadow-sm border border-[#244A87]/10">
              <img
                src="/assets/logo/logo.png"
                alt="Artisan Bharat Exports Logo"
                className="h-14 w-auto object-contain"
              />
            </div>
            <div>
              <h3 className="font-editorial text-xl font-bold text-[var(--brand-blue)]">
                Artisan Bharat Exports
              </h3>
              <p className="text-sm font-medium text-[var(--accent-terracotta)]">
                Handcrafted Heritage, Global Appeal.
              </p>
            </div>
            <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
              Connecting authentic Sohrai &amp; Khovar paintings and Indian handcrafted products with international B2B buyers.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="font-editorial text-lg font-semibold mb-4">Navigation</h4>
            <ul className="space-y-2.5 text-sm text-[var(--text-secondary)]">
              <li><Link to="/" className="hover:text-[var(--brand-blue)] transition-colors">Home</Link></li>
              <li><Link to="/collection" className="hover:text-[var(--brand-blue)] transition-colors">Our Collection</Link></li>
              <li><Link to="/services" className="hover:text-[var(--brand-blue)] transition-colors">Our Services</Link></li>
              <li><Link to="/story" className="hover:text-[var(--brand-blue)] transition-colors">The Sohrai &amp; Khovar Story</Link></li>
              <li><Link to="/about" className="hover:text-[var(--brand-blue)] transition-colors">About Us</Link></li>
              <li><Link to="/contact" className="hover:text-[var(--brand-blue)] transition-colors">Contact Us</Link></li>
            </ul>
          </div>

          {/* Collections & Services */}
          <div>
            <h4 className="font-editorial text-lg font-semibold mb-4">Collections &amp; Services</h4>
            <ul className="space-y-2.5 text-sm text-[var(--text-secondary)]">
              <li><Link to="/collection#sohrai" className="hover:text-[var(--brand-blue)] transition-colors">Sohrai Paintings</Link></li>
              <li><Link to="/collection#khovar" className="hover:text-[var(--brand-blue)] transition-colors">Khovar Paintings</Link></li>
              <li><Link to="/collection#handcrafted" className="hover:text-[var(--brand-blue)] transition-colors">Handcrafted Products</Link></li>
              <li><Link to="/services" className="hover:text-[var(--brand-blue)] transition-colors">Handicraft Sourcing</Link></li>
              <li><Link to="/services" className="hover:text-[var(--brand-blue)] transition-colors">Quality Inspection</Link></li>
              <li><Link to="/services" className="hover:text-[var(--brand-blue)] transition-colors">Export Coordination</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div className="space-y-3">
            <h4 className="font-editorial text-lg font-semibold mb-4">Contact</h4>
            <div className="flex items-start gap-2.5 text-sm text-[var(--text-secondary)]">
              <MapPin className="h-4 w-4 mt-0.5 shrink-0 text-[var(--accent-terracotta)]" />
              <span>Ranchi, Jharkhand, India</span>
            </div>
            <div className="flex items-center gap-2.5 text-sm text-[var(--text-secondary)]">
              <Phone className="h-4 w-4 shrink-0 text-[var(--accent-terracotta)]" />
              <a
                href="https://wa.me/918797714689?text=Hello%20Artisan%20Bharat%20Exports%2C%20I%20am%20interested%20in%20your%20handcrafted%20products%20and%20would%20like%20to%20discuss%20a%20business%20enquiry."
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[var(--brand-blue)] transition-colors"
              >
                +91 8797714689 (WhatsApp)
              </a>
            </div>
            <div className="flex items-center gap-2.5 text-sm text-[var(--text-secondary)]">
              <Mail className="h-4 w-4 shrink-0 text-[var(--accent-terracotta)]" />
              <a href="mailto:sale@artisanexports.in" className="hover:text-[var(--brand-blue)] transition-colors">
                sale@artisanexports.in
              </a>
            </div>
            <div className="pt-2">
              <a
                href="https://www.linkedin.com/in/chahat-gupta-6376a9218/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Chahat Kumar Gupta on LinkedIn"
                className="inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-4 py-2 text-xs font-semibold text-[var(--brand-blue)] transition-all hover:border-[var(--brand-blue)] hover:shadow-sm"
              >
                <Linkedin className="h-4 w-4" />
                <span>LinkedIn Profile</span>
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 border-t border-[var(--border-subtle)] pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[var(--text-secondary)]">
          <p>&copy; {year} Artisan Bharat Exports. All rights reserved.</p>
          <p>EVERY PIECE, MADE BY HAND. EVERY DETAIL, MADE WITH PATIENCE.</p>
        </div>
      </div>
    </footer>
  );
}

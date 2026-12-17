import { Link } from "react-router-dom";
import { Phone, Mail, Instagram } from "lucide-react";
import footerLogo from "@/assets/footer-logo.png";

const Footer = () => {
  return (
    <footer className="bg-dark text-dark-foreground py-12">
      <div className="container mx-auto px-4">
        <div className="flex flex-col items-center mb-8">
          {/* Centered Logo */}
          <img src={footerLogo} alt="TOFA - Zariya khushiyo ka" className="h-40 w-auto mb-8" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-3xl mx-auto mb-8">
          {/* Quick Links */}
          <div className="text-center md:text-left">
            <h3 className="text-lg font-semibold mb-4 text-primary">Quick Links</h3>
            <ul className="space-y-3">
              <li>
                <Link to="/categories" className="hover:text-primary transition-colors text-base">
                  Categories
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-primary transition-colors text-base">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-primary transition-colors text-base">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Connect With Us */}
          <div className="text-center md:text-left">
            <h3 className="text-lg font-semibold mb-4 text-primary">Connect With Us</h3>
            <ul className="space-y-3">
              <li className="flex items-center justify-center md:justify-start gap-2">
                <Mail className="w-5 h-5 text-primary" />
                <a href="mailto:info@tofa.com" className="hover:text-primary transition-colors text-base">
                  info@tofa.com
                </a>
              </li>
              <li className="flex items-center justify-center md:justify-start gap-2">
                <Phone className="w-5 h-5 text-primary" />
                <span className="text-base">+1 (234) 567-890</span>
              </li>
              <li className="flex items-center justify-center md:justify-start gap-2">
                <Instagram className="w-5 h-5 text-primary" />
                <a href="https://instagram.com/tofa_official" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors text-base">
                  @tofa_official
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-dark-foreground/30 pt-6">
          <p className="text-center text-sm text-dark-foreground/70">
            © 2025 TOFA. All rights reserved. Handcrafted with love.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

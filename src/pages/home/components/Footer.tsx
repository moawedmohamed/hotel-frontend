import {
  Mail,
  MapPin,
  Phone,
  Facebook,
  Twitter,
  Instagram,
} from "lucide-react";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer
      id="contact"
      className="bg-[#fbf7f1] border-t border-[#eadfd2] py-12"
    >
      <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-[1.2fr_1fr_1fr] lg:px-8">
        <div>
          <div className="text-lg font-semibold tracking-[0.3em] text-[#3f3b36]">
            LUXARIA
          </div>
          <p className="mt-4 text-sm text-[#6c6358]">
            An intimate collection of luxury suites crafted for timeless escapes
            and unforgettable moments.
          </p>
          <div className="mt-6 flex gap-3">
            {[Facebook, Twitter, Instagram].map((Icon, index) => (
              <div
                key={index}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#eadfd2] text-[#6c6358]"
              >
                <Icon className="h-4 w-4" />
              </div>
            ))}
          </div>
        </div>

        <div>
          <h3 className="text-xs font-semibold uppercase tracking-[0.3em] text-[#6c6358]">
            Explore
          </h3>
          <ul className="mt-4 space-y-3 text-sm text-[#6c6358]">
            <li>
              <a
                href="#accommodations"
                className="transition hover:text-[#3f3b36]"
              >
                Suites & Villas
              </a>
            </li>
            <li>
              <a href="#benefits" className="transition hover:text-[#3f3b36]">
                Signature Benefits
              </a>
            </li>
            <li>
              <a href="#experience" className="transition hover:text-[#3f3b36]">
                Royal Experience
              </a>
            </li>
            <li>
              <Link to="/about" className="transition hover:text-[#3f3b36]">
                About Luxaria
              </Link>
            </li>
            <li>
              <a href="#" className="transition hover:text-[#3f3b36]">
                Exclusive Offers
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-xs font-semibold uppercase tracking-[0.3em] text-[#6c6358]">
            Contact
          </h3>
          <div className="mt-4 space-y-3 text-sm text-[#6c6358]">
            <div className="flex items-center gap-3">
              <MapPin className="h-4 w-4 text-[#b28a5b]" />
              <span>Marina Boulevard, Dubai</span>
            </div>
            <div className="flex items-center gap-3">
              <Phone className="h-4 w-4 text-[#b28a5b]" />
              <span>+971 555 112 334</span>
            </div>
            <div className="flex items-center gap-3">
              <Mail className="h-4 w-4 text-[#b28a5b]" />
              <span>reservations@luxaria.com</span>
            </div>
          </div>
        </div>
      </div>
      <div className="mx-auto mt-10 max-w-6xl px-4 text-xs text-[#9a9186] sm:px-6 lg:px-8">
        © 2026 Luxaria Hospitality. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;

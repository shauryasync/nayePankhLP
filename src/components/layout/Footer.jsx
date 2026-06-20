import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-stone-100 px-6 py-16">
      <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-3">
        {/* Brand */}
        <div>
          <h3 className="font-serif text-3xl font-bold text-emerald-800">
            NayePankh
          </h3>

          <p className="mt-4 max-w-sm leading-7 text-stone-600">
            Working alongside communities to create opportunities through
            education, health, nutrition, and cleanliness initiatives.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="mb-4 font-semibold text-stone-800">Quick Links</h4>

          <ul className="space-y-3 text-stone-600">
            <li>
              <a href="#mission" className="hover:text-emerald-700">
                Mission
              </a>
            </li>

            <li>
              <a href="#programs" className="hover:text-emerald-700">
                Programs
              </a>
            </li>

            <li>
              <a href="#impact" className="hover:text-emerald-700">
                Impact
              </a>
            </li>

            <li>
              <a href="#gallery" className="hover:text-emerald-700">
                Gallery
              </a>
            </li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="mb-4 font-semibold text-stone-800">Get in Touch</h4>

          <div className="space-y-4 text-stone-600">
            <div className="flex items-center gap-3">
              <Mail size={18} />
              <span>hello@nayepankh.org</span>
            </div>

            <div className="flex items-center gap-3">
              <Phone size={18} />
              <span>+91 98765 XXXXX</span>
            </div>

            <div className="flex items-center gap-3">
              <MapPin size={18} />
              <span>Lucknow, Uttar Pradesh</span>
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto mt-12 flex max-w-6xl flex-col items-center justify-between gap-4 border-t border-stone-200 pt-6 text-sm text-stone-500 md:flex-row">
        <p>© 2025 NayePankh Foundation. </p>

        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="flex items-center gap-2 hover:text-emerald-700"
        >
          Back to top
          <ArrowUpRight size={16} />
        </button>
      </div>
    </footer>
  );
}

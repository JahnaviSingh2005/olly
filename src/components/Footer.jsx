import { useState } from "react";
import { Instagram, Facebook } from "lucide-react";
import { footerColumns } from "../data/content";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    if (!email) return;
    setSubmitted(true);
  }

  return (
    <footer className="bg-[#AF1685] text-white pt-10 pb-6">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-12 gap-8 mb-8">
          {/* Column 1: Logo, Newsletter & Socials */}
          <div className="lg:col-span-4 flex flex-col items-start">
            <img
              src="https://www.olly.com/cdn/shop/t/301/assets/logo-magenta.svg?v=2"
              alt="OLLY"
              className="h-6 w-auto brightness-0 invert mb-4"
            />
            <h4 className="font-display font-bold text-[13px] mb-1">Stay in the loop</h4>
            <p className="font-body text-[12px] text-white/80 mb-4 max-w-xs leading-[1.5] text-left">
              Sign up to get promos, giveaways, and product news.
            </p>

            {submitted ? (
              <p className="font-body font-bold text-[#E9FFAC] mb-4 text-[12px]">
                You're on the list! 🎉
              </p>
            ) : (
              <form onSubmit={handleSubmit} className="flex w-full max-w-xs mb-4 gap-1.5">
                <input
                  type="email"
                  required
                  placeholder="Enter your email"
                  className="flex-1 px-3 py-2 rounded text-charcoal font-body text-[12px] outline-none bg-white placeholder-charcoal/50 focus:ring-2 focus:ring-white/50"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
                <button
                  type="submit"
                  className="bg-white text-[#AF1685] font-body font-bold text-[10px] uppercase tracking-widest px-4 py-2 rounded hover:bg-[#E8F8D6] hover:text-[#2F7A52] transition-colors"
                >
                  Join
                </button>
              </form>
            )}

            <div className="flex gap-3">
              <a href="#" aria-label="Instagram" className="hover:opacity-80 transition-opacity">
                <Instagram size={18} />
              </a>
              <a href="#" aria-label="Facebook" className="hover:opacity-80 transition-opacity">
                <Facebook size={18} />
              </a>
            </div>
          </div>

          {/* Links Columns */}
          <div className="lg:col-span-8 grid grid-cols-2 sm:grid-cols-3 gap-6">
            {footerColumns.map((col) => (
              <div key={col.title}>
                <h4 className="font-body font-bold text-[10px] uppercase tracking-[0.18em] text-[#E9FFAC] mb-3 text-left">
                  {col.title}
                </h4>
                <ul className="space-y-2 text-left">
                  {col.links.map((link) => (
                    <li key={link}>
                      <a
                        href="#"
                        className="font-body text-[12px] text-white/80 hover:text-white hover:underline transition-all leading-[1.4]"
                      >
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <hr className="border-white/10 mb-6" />

        {/* Bottom Bar */}
        <div className="flex flex-col gap-4 text-[10px] text-white/60 font-body leading-[1.5]">
          <p className="text-left border-l-2 border-white/20 pl-3">
            *These statements have not been evaluated by the Food and Drug Administration. This product is not intended to diagnose, treat, cure or prevent any disease.
          </p>
          <div className="flex flex-col sm:flex-row justify-between items-center gap-3 pt-2 border-t border-white/5">
            <p>© {new Date().getFullYear()} OLLY PBC. All rights reserved.</p>
            <div className="flex gap-5">
              <a href="#" className="hover:underline">Privacy Policy</a>
              <a href="#" className="hover:underline">Terms of Use</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

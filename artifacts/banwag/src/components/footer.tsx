import { SiFacebook, SiInstagram, SiGithub } from "react-icons/si";
import { Mail } from "lucide-react";
import banwagLogo from "@assets/image_1782028053877.png";

export default function Footer() {
  return (
    <footer className="mt-24 px-4 md:px-6 lg:px-8 pb-8">
      <div className="bg-[#0d0e15] rounded-3xl text-white p-8 md:p-12 lg:p-16 w-full max-w-[1400px] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">

          {/* Brand */}
          <div className="flex flex-col gap-4 lg:col-span-1">
            <div className="flex items-center gap-3">
              <img
                src={banwagLogo}
                alt="The Banwag Publication"
                className="w-14 h-14 object-contain shrink-0"
              />
              <h2 className="text-xl font-black tracking-tight leading-none">
                THE BANWAG<br />PUBLICATION
              </h2>
            </div>
            <p className="text-sm text-white/70 italic mt-2">
              "Grounded by Truth, Guided by Faith."
            </p>
            <div className="flex gap-4 mt-4">
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary transition-colors text-white" aria-label="Facebook">
                <SiFacebook className="w-4 h-4" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary transition-colors text-white" aria-label="Instagram">
                <SiInstagram className="w-4 h-4" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary transition-colors text-white" aria-label="GitHub">
                <SiGithub className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Newsletter */}
          <div className="flex flex-col gap-4 lg:col-span-2 lg:px-8">
            <h3 className="text-xl font-bold">Subscribe to our newsletter</h3>
            <p className="text-sm text-white/70">
              Get the latest stories delivered to your inbox.
            </p>
            <form className="mt-2 flex flex-col sm:flex-row gap-3 relative" onSubmit={(e) => e.preventDefault()}>
              <input
                type="email"
                placeholder="Email address"
                required
                className="flex-grow bg-white/10 border border-white/20 rounded-full px-6 py-4 text-white placeholder:text-white/50 focus:outline-none focus:ring-2 focus:ring-primary focus:bg-white/15 transition-all"
              />
              <button
                type="submit"
                className="bg-white text-[#0d0e15] font-bold tracking-widest px-8 py-4 rounded-full hover:bg-primary hover:text-white transition-colors uppercase text-sm shrink-0 sm:absolute sm:right-1 sm:top-1 sm:bottom-1 sm:py-0"
                data-testid="subscribe-button"
              >
                Subscribe
              </button>
            </form>
          </div>

          {/* Links */}
          <div className="grid grid-cols-2 gap-8 lg:col-span-1">
            <div className="flex flex-col gap-4">
              <h4 className="text-sm font-bold text-white/50 uppercase tracking-wider mb-2">Corporate</h4>
              <a href="#" className="text-sm hover:text-primary transition-colors">About Us</a>
              <a href="#" className="text-sm hover:text-primary transition-colors">Contact Us</a>
              <a href="#" className="text-sm hover:text-primary transition-colors">Privacy Policy</a>
            </div>
            <div className="flex flex-col gap-4">
              <h4 className="text-sm font-bold text-white/50 uppercase tracking-wider mb-2">Quick Links</h4>
              <a href="#" className="text-sm hover:text-primary transition-colors">Volunteer</a>
              <a href="#" className="text-sm hover:text-primary transition-colors">Subscribe</a>
            </div>
          </div>

        </div>

        {/* Privacy Policy + Contact row */}
        <div className="mt-12 pt-8 border-t border-white/10 grid grid-cols-1 md:grid-cols-2 gap-8">
          <div>
            <h4 className="text-sm font-bold text-white/50 uppercase tracking-wider mb-3">Privacy Policy</h4>
            <p className="text-sm text-white/50 leading-relaxed">
              We respect your privacy. Any data collected through this website will be used solely
              for improving user experience and communication.
            </p>
          </div>
          <div>
            <h4 className="text-sm font-bold text-white/50 uppercase tracking-wider mb-3">Contact</h4>
            <a
              href="mailto:smc.banwag22@gmail.com"
              className="flex items-center gap-2 text-sm text-white/50 hover:text-primary transition-colors"
            >
              <Mail className="w-4 h-4 shrink-0" />
              smc.banwag22@gmail.com
            </a>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-8 pt-6 border-t border-white/5 text-center">
          <p className="text-xs text-white/40">
            © The Banwag Publication 2026. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

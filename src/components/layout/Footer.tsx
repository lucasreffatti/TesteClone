"use client";

import Link from "next/link";
import { Icons } from "@/components/icons";

export function Footer() {
  return (
    <footer className="bg-foreground text-white pt-24 pb-8">
      <div className="container mx-auto px-6 lg:px-12">
        {/* Top Section - Newsletter & Social */}
        <div className="flex flex-col lg:flex-row justify-between pb-16 border-b border-white/20 gap-16">
          <div className="lg:w-1/2">
            <h3 className="font-heading text-3xl font-bold uppercase mb-4">Registration completed successfully</h3>
            <p className="text-white/70 mb-8 max-w-md">Subscribe and receive the latest news and trends in your inbox.</p>
            
            <form className="flex flex-col gap-4">
              <div className="flex border-b border-white/40 pb-2">
                <input 
                  type="email" 
                  placeholder="E-mail" 
                  className="bg-transparent border-none outline-none flex-grow text-white placeholder:text-white/50"
                  required 
                />
                <button type="submit" className="font-bold uppercase tracking-wider text-sm hover:text-primary transition-colors">
                  Send
                </button>
              </div>
              <div className="flex items-center gap-3 text-sm text-white/60">
                <input type="checkbox" id="privacy" required className="accent-primary" />
                <label htmlFor="privacy">
                  I have read and accept the <Link href="/privacy-cookies" className="underline hover:text-white">Privacy policy</Link>
                </label>
              </div>
            </form>
          </div>
          
          <div className="lg:w-1/3 flex flex-col gap-8">
            <div>
              <h4 className="font-bold uppercase tracking-wider mb-6 text-sm">Follow us</h4>
              <div className="flex items-center gap-6">
                <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">
                  <Icons.Facebook className="w-6 h-6" />
                </a>
                <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">
                  <Icons.Instagram className="w-6 h-6" />
                </a>
                <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">
                  <Icons.Linkedin className="w-6 h-6" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Middle Section - Links & Contact */}
        <div className="py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 border-b border-white/20">
          <div className="flex flex-col gap-4">
            <h4 className="font-bold uppercase tracking-wider mb-2 text-sm text-white/60">Company</h4>
            <Link href="/company/about-us" className="hover:text-primary transition-colors">About us</Link>
            <Link href="/company/vision-values" className="hover:text-primary transition-colors">Vision and Values</Link>
            <Link href="/company/join-our-team" className="hover:text-primary transition-colors">Join Our Team</Link>
            <Link href="/company/news" className="hover:text-primary transition-colors">News</Link>
          </div>
          
          <div className="flex flex-col gap-4">
            <h4 className="font-bold uppercase tracking-wider mb-2 text-sm text-white/60">Information</h4>
            <Link href="/information/catalogues" className="hover:text-primary transition-colors">Catalogues</Link>
            <Link href="/information/documentation" className="hover:text-primary transition-colors">Documentation</Link>
            <a href="https://iaso.bizneohr.com/whistleblowing-channel" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors flex items-center gap-2">
              Ethics Channel <Icons.ArrowUpRight className="w-3 h-3" />
            </a>
          </div>

          <div className="flex flex-col gap-4">
            <h4 className="font-bold uppercase tracking-wider mb-2 text-sm text-white/60">Solutions</h4>
            <Link href="/solutions/parasols" className="hover:text-primary transition-colors">Parasols</Link>
            <Link href="/solutions/pergolas" className="hover:text-primary transition-colors">Pergolas</Link>
            <Link href="/solutions/awnings" className="hover:text-primary transition-colors">Awnings</Link>
            <Link href="/solutions/customisation-and-accessories" className="hover:text-primary transition-colors">Customisation and accessories</Link>
            <Link href="/solutions/textile-architecture" className="hover:text-primary transition-colors">Textile Architecture</Link>
            <Link href="/solutions/pools" className="hover:text-primary transition-colors">Pools</Link>
            <Link href="/solutions/advertising-and-events" className="hover:text-primary transition-colors">Advertising and events</Link>
            <Link href="/solutions/inflatable-air-beam" className="hover:text-primary transition-colors">Inflatable Air Beam</Link>
          </div>

          <div className="flex flex-col gap-6">
            <Icons.Logo className="w-24 text-white" />
            <address className="not-italic text-sm text-white/70 flex flex-col gap-2">
              <div className="flex items-start gap-3">
                <Icons.MapPin className="w-5 h-5 shrink-0 mt-0.5" />
                <p>Avinguda Exèrcit 35-37<br/>25194 Lleida<br/>Spain</p>
              </div>
              <div className="flex items-center gap-3 mt-2">
                <Icons.Phone className="w-4 h-4 shrink-0" />
                <a href="tel:+34973263022" className="hover:text-primary transition-colors">+34 973 263 022</a>
              </div>
              <div className="flex items-center gap-3">
                <Icons.Mail className="w-4 h-4 shrink-0" />
                <a href="mailto:info@iasoglobal.com" className="hover:text-primary transition-colors">info@iasoglobal.com</a>
              </div>
            </address>
            <Link 
              href="/contact-us" 
              className="inline-flex justify-center border border-white px-6 py-3 uppercase font-bold tracking-wider hover:bg-white hover:text-foreground transition-colors duration-300 mt-2"
            >
              Contact us
            </Link>
          </div>
        </div>

        {/* Bottom Section - Legal */}
        <div className="pt-8 flex flex-col lg:flex-row justify-between items-center gap-6 text-xs text-white/50 font-bold uppercase tracking-wider">
          <div className="flex flex-wrap gap-4 justify-center lg:justify-start">
            <a href="/downloads/terminos-y-condiciones.pdf" target="_blank" className="hover:text-white transition-colors">Service Guarantee</a>
            <Link href="/environmental-policy" className="hover:text-white transition-colors">Environmental Policy</Link>
            <Link href="/privacy-cookies" className="hover:text-white transition-colors">Privacy and Cookies Policy</Link>
            <Link href="/quality-policy" className="hover:text-white transition-colors">Quality Policy</Link>
            <a href="https://horeca.iasoglobal.com/horeca/login.php" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">Horeca</a>
          </div>
          <div className="flex items-center gap-2">
            By <a href="https://www.emascaro.com/" target="_blank" rel="noopener noreferrer" className="text-white hover:text-primary transition-colors">eMascaró</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

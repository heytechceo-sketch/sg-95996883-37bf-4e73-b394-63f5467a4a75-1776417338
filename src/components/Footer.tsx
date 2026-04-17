import Link from "next/link";
import { Hospital, Mail, MapPin, Phone } from "lucide-react";

export function Footer() {
  return (
    <footer id="contact" className="bg-foreground text-white">
      <div className="container py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-2">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <Hospital className="h-8 w-8 text-primary" />
              <span className="font-heading font-bold text-xl">Heytech Medical</span>
            </Link>
            <p className="text-white/80 mb-6 max-w-md">
              Leading provider of PACS solutions for clinics and small hospitals across Taiwan. 
              Proven deployments in O&G, IVF, Internal Medicine, ENT, Rehabilitation, and Veterinary practices.
            </p>
            <div className="flex flex-col gap-3">
              <a href="mailto:info@heytech-medical.com" className="flex items-center gap-2 text-white/80 hover:text-primary transition-colors">
                <Mail className="h-4 w-4" />
                info@heytech-medical.com
              </a>
              <a href="tel:+886-2-xxxx-xxxx" className="flex items-center gap-2 text-white/80 hover:text-primary transition-colors">
                <Phone className="h-4 w-4" />
                +886-2-xxxx-xxxx
              </a>
              <div className="flex items-center gap-2 text-white/80">
                <MapPin className="h-4 w-4" />
                Taiwan
              </div>
            </div>
          </div>

          <div>
            <h3 className="font-heading font-semibold text-lg mb-4">Solutions</h3>
            <ul className="space-y-2">
              <li>
                <Link href="#clinics" className="text-white/80 hover:text-primary transition-colors">
                  Case Studies
                </Link>
              </li>
              <li>
                <Link href="#topology" className="text-white/80 hover:text-primary transition-colors">
                  System Architecture
                </Link>
              </li>
              <li>
                <Link href="#products" className="text-white/80 hover:text-primary transition-colors">
                  Product Line
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-heading font-semibold text-lg mb-4">Specialties</h3>
            <ul className="space-y-2">
              <li className="text-white/80">O&G / IVF</li>
              <li className="text-white/80">Internal Medicine</li>
              <li className="text-white/80">ENT</li>
              <li className="text-white/80">Rehabilitation</li>
              <li className="text-white/80">Veterinary</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/20 mt-8 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-white/60 text-sm">
              © 2026 Heytech Medical. All rights reserved.
            </p>
            <div className="flex gap-6">
              <Link href="#" className="text-white/60 hover:text-primary text-sm transition-colors">
                Privacy Policy
              </Link>
              <Link href="#" className="text-white/60 hover:text-primary text-sm transition-colors">
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
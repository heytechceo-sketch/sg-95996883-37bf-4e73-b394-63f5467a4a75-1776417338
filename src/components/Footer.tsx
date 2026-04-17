import Link from "next/link";
import { Hospital, Mail, MapPin, Phone } from "lucide-react";

export function Footer() {
  return (
    <footer id="contact" className="bg-foreground text-white py-16">
      <div className="container">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <Hospital className="h-8 w-8 text-primary" />
              <span className="font-heading font-bold text-xl">EWeb Medical</span>
            </div>
            <p className="text-sm text-white/70">
              Leading PACS solutions provider for clinics and small hospitals across Taiwan. Trusted by healthcare professionals since 2000.
            </p>
          </div>

          <div className="space-y-4">
            <h3 className="font-heading font-bold text-lg">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link href="#clinics" className="text-sm text-white/70 hover:text-white transition-colors">
                  Case Studies
                </Link>
              </li>
              <li>
                <Link href="#topology" className="text-sm text-white/70 hover:text-white transition-colors">
                  System Architecture
                </Link>
              </li>
              <li>
                <Link href="#products" className="text-sm text-white/70 hover:text-white transition-colors">
                  Products
                </Link>
              </li>
              <li>
                <Link href="#contact" className="text-sm text-white/70 hover:text-white transition-colors">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-4">
            <h3 className="font-heading font-bold text-lg">Services</h3>
            <ul className="space-y-2 text-sm text-white/70">
              <li>PACS Implementation</li>
              <li>HIS Integration</li>
              <li>Equipment Connectivity</li>
              <li>Report Engine Solutions</li>
              <li>Technical Support</li>
            </ul>
          </div>

          <div className="space-y-4">
            <h3 className="font-heading font-bold text-lg">Contact Info</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-3 text-sm text-white/70">
                <MapPin className="h-5 w-5 shrink-0 text-primary" />
                <span>Taiwan</span>
              </li>
              <li className="flex items-start gap-3 text-sm text-white/70">
                <Mail className="h-5 w-5 shrink-0 text-primary" />
                <a href="mailto:info@eweb-medical.com" className="hover:text-white transition-colors">
                  info@eweb-medical.com
                </a>
              </li>
              <li className="flex items-start gap-3 text-sm text-white/70">
                <Phone className="h-5 w-5 shrink-0 text-primary" />
                <span>Contact via website</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-white/10">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-sm text-white/50">
              © {new Date().getFullYear()} EWeb Medical. All rights reserved.
            </p>
            <div className="flex items-center gap-6 text-sm text-white/50">
              <Link href="#" className="hover:text-white transition-colors">
                Privacy Policy
              </Link>
              <Link href="#" className="hover:text-white transition-colors">
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
import Link from "next/link";
import { Hospital } from "lucide-react";

export function Navigation() {
  return (
    <nav className="bg-white/95 backdrop-blur-sm border-b border-border sticky top-0 z-50">
      <div className="container">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center gap-2">
            <Hospital className="h-8 w-8 text-primary" />
            <span className="font-heading font-bold text-xl text-foreground">Heytech Medical</span>
          </Link>
          <div className="hidden md:flex items-center gap-8">
            <Link href="#clinics" className="text-sm font-medium hover:text-primary transition-colors">
              Case Studies
            </Link>
            <Link href="#topology" className="text-sm font-medium hover:text-primary transition-colors">
              System Architecture
            </Link>
            <Link href="#products" className="text-sm font-medium hover:text-primary transition-colors">
              Products
            </Link>
            <Link href="#contact" className="text-sm font-medium hover:text-primary transition-colors">
              Contact
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
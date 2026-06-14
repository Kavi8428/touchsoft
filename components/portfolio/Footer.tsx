"use client";

import Image from "next/image";
import Link from "next/link";
import { Globe, Share2, MessageCircle, Mail } from "lucide-react";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-card border-t border-border pt-16 pb-8">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          
          {/* Brand Col */}
          <div className="col-span-1 lg:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-6">
              <div className="relative w-8 h-8">
                <Image 
                  src="/image/TouchSoft_Logo.png" 
                  alt="Touch Soft Logo" 
                  fill 
                  className="object-contain"
                />
              </div>
              <span className="text-xl font-bold tracking-tight text-primary">
                Touch Soft
              </span>
            </Link>
            <p className="text-muted-foreground leading-relaxed mb-6">
              Building intelligent, scalable, and beautiful digital solutions that empower businesses worldwide.
            </p>
            <div className="flex items-center gap-4">
              <Link href="#" className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center text-muted-foreground hover:bg-primary hover:text-primary-foreground transition-colors">
                <Globe className="w-5 h-5" />
              </Link>
              <Link href="#" className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center text-muted-foreground hover:bg-primary hover:text-primary-foreground transition-colors">
                <Share2 className="w-5 h-5" />
              </Link>
              <Link href="#" className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center text-muted-foreground hover:bg-primary hover:text-primary-foreground transition-colors">
                <MessageCircle className="w-5 h-5" />
              </Link>
              <Link href="#" className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center text-muted-foreground hover:bg-primary hover:text-primary-foreground transition-colors">
                <Mail className="w-5 h-5" />
              </Link>
            </div>
          </div>

          {/* Links Col 1 */}
          <div>
            <h4 className="font-bold text-lg mb-6">Company</h4>
            <ul className="flex flex-col gap-4">
              <li><Link href="#about" className="text-muted-foreground hover:text-primary transition-colors">About Us</Link></li>
              <li><Link href="#portfolio" className="text-muted-foreground hover:text-primary transition-colors">Our Work</Link></li>
              <li><Link href="#testimonials" className="text-muted-foreground hover:text-primary transition-colors">Testimonials</Link></li>
              <li><Link href="#contact" className="text-muted-foreground hover:text-primary transition-colors">Contact</Link></li>
            </ul>
          </div>

          {/* Links Col 2 */}
          <div>
            <h4 className="font-bold text-lg mb-6">Services</h4>
            <ul className="flex flex-col gap-4">
              <li><Link href="#services" className="text-muted-foreground hover:text-primary transition-colors">Web Development</Link></li>
              <li><Link href="#services" className="text-muted-foreground hover:text-primary transition-colors">Mobile Apps</Link></li>
              <li><Link href="#services" className="text-muted-foreground hover:text-primary transition-colors">Cloud & DevOps</Link></li>
              <li><Link href="#services" className="text-muted-foreground hover:text-primary transition-colors">UI/UX Design</Link></li>
            </ul>
          </div>

          {/* Links Col 3 */}
          <div>
            <h4 className="font-bold text-lg mb-6">Legal</h4>
            <ul className="flex flex-col gap-4">
              <li><Link href="#" className="text-muted-foreground hover:text-primary transition-colors">Privacy Policy</Link></li>
              <li><Link href="#" className="text-muted-foreground hover:text-primary transition-colors">Terms of Service</Link></li>
              <li><Link href="#" className="text-muted-foreground hover:text-primary transition-colors">Cookie Policy</Link></li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-border flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-muted-foreground text-sm">
            © {currentYear} Touch Soft. All rights reserved.
          </p>
          <p className="text-muted-foreground text-sm">
            Designed with <span className="text-red-500">♥</span> in Sri Lanka
          </p>
        </div>
      </div>
    </footer>
  );
}

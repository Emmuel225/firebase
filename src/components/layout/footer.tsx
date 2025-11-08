import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import Logo from "./logo";
import { Button } from "../ui/button";

const quickLinks = [
  { href: "/about", label: "About Us" },
  { href: "/services", label: "Our Services" },
  { href: "/virtual-tour", label: "Virtual Tour" },
  { href: "/gallery", label: "Gallery" },
  { href: "/contact", label: "Contact & Directions" },
];

const socialLinks = [
  { name: "Facebook", href: "#", icon: <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path fillRule="evenodd" d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" clipRule="evenodd" /></svg> },
  { name: "Instagram", href: "#", icon: <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path fillRule="evenodd" d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 012.153 1.153 4.902 4.902 0 011.153 2.153c.247.636.316 1.363.364 2.427.048 1.024.06 1.378.06 3.808s-.012 2.784-.06 3.808c-.048 1.064-.217 1.791-.465 2.427a4.902 4.902 0 01-1.153 2.153 4.902 4.902 0 01-2.153 1.153c-.636.247-1.363.316-2.427.364-1.024.048-1.378.06-3.808.06s-2.784-.012-3.808-.06c-1.064-.048-1.791-.217-2.427-.465a4.902 4.902 0 01-2.153-1.153 4.902 4.902 0 01-1.153-2.153c-.247-.636-.316-1.363-.364-2.427C2.013 15.098 2 14.744 2 12.315s.013-2.784.06-3.808c.048-1.064.217-1.791.465-2.427a4.902 4.902 0 011.153-2.153A4.902 4.902 0 016.035 2.525c.636-.247 1.363-.316 2.427-.364C9.53 2.013 9.884 2 12.315 2zM12 7.177a5.138 5.138 0 100 10.276A5.138 5.138 0 0012 7.177zM12 15.454a3.138 3.138 0 110-6.276 3.138 3.138 0 010 6.276zM16.802 6.11a1.2 1.2 0 100 2.4 1.2 1.2 0 000-2.4z" clipRule="evenodd" /></svg> },
];

export default function Footer() {
  return (
    <footer className="bg-secondary text-secondary-foreground">
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {/* About */}
          <div className="md:col-span-2">
            <Link href="/" className="mb-4 inline-block">
              <Logo />
            </Link>
            <p className="max-w-md text-muted-foreground">
              Obioma Care is dedicated to providing a warm, safe, and engaging environment for seniors, offering personalized care that respects independence and enhances quality of life.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-headline text-xl font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-muted-foreground hover:text-primary transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-headline text-xl font-semibold mb-4">Contact Us</h4>
            <ul className="space-y-3 text-muted-foreground">
              <li className="flex items-start gap-3">
                <MapPin className="h-5 w-5 mt-1 text-primary flex-shrink-0" />
                <span>26847 Grand River Avenue, Redford MI 48240</span>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="h-5 w-5 mt-1 text-primary flex-shrink-0" />
                <a href="tel:248-665-3966" className="hover:text-primary transition-colors">248-665-3966</a>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="h-5 w-5 mt-1 text-primary flex-shrink-0" />
                <a href="mailto:contact@obiomacare.com" className="hover:text-primary transition-colors">contact@obiomacare.com</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-border/50 flex flex-col md:flex-row items-center justify-between">
          <div className="text-sm text-muted-foreground text-center md:text-left">
            <p>&copy; {new Date().getFullYear()} Obioma Care. All Rights Reserved.</p>
            <p>Obioma Care is 501(c)(3) nonprofit organization.</p>
          </div>
          <div className="flex items-center gap-4 mt-4 md:mt-0">
            {socialLinks.map((social) => (
              <a key={social.name} href={social.href} className="text-muted-foreground hover:text-primary transition-colors">
                <span className="sr-only">{social.name}</span>
                {social.icon}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

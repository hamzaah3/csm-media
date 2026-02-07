import Link from "next/link";
import Image from "next/image";
import { Instagram, Facebook, Twitter, Linkedin, Music } from "lucide-react";

// TikTok icon component to match lucide-react icon interface
const TikTokIcon = ({ size = 20, className }: { size?: number; className?: string }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
    xmlns="http://www.w3.org/2000/svg"
  >
    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
  </svg>
);

export function Footer() {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    company: [
      { href: "/about", label: "About Us" },
      { href: "/services", label: "Services" },
      { href: "/how-it-works", label: "How It Works" },
      { href: "/contact", label: "Contact" },
    ],
  };

  const socialLinks = [
    { 
      icon: Instagram, 
      href: "https://www.instagram.com/csm.media12?igsh=MTlneGVzaXI3OGJuNw==", 
      label: "Instagram" 
    },
    { 
      icon: Facebook, 
      href: "https://www.facebook.com/share/1BxBtTHBd5/", 
      label: "Facebook" 
    },
    { 
      icon: Twitter, 
      href: "https://x.com/WaqasWaqas73859", 
      label: "X (Twitter)" 
    },
    { 
      icon: TikTokIcon, 
      href: "https://www.tiktok.com/@csm.media?_r=1&_t=ZS-93LZmfLUiqD", 
      label: "TikTok" 
    },
    { 
      icon: Linkedin, 
      href: "https://www.linkedin.com/in/waqas-waqas-ahmed-b84985281?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app", 
      label: "LinkedIn" 
    },
  ];

  return (
    <footer className="border-t border-border bg-card">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <Link href="/">
              <Image
                src="/logo.jpeg"
                alt="Social Media Center"
                width={56}
                height={56}
                className="h-14 w-14 rounded-full object-cover border-2 border-border/50 shadow-md"
              />
            </Link>
            <p className="text-sm text-muted-foreground">
              Premium social media growth services. Trusted by creators and
              businesses worldwide.
            </p>
            <div className="flex space-x-4">
              {socialLinks.map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="text-muted-foreground hover:text-foreground transition-colors"
                  >
                    <Icon size={20} />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Company Links */}
          <div>
            <h4 className="font-semibold text-foreground mb-4">Company</h4>
            <ul className="space-y-2">
              {footerLinks.company.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-semibold text-foreground mb-4">Contact</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>csmmedia.12@gmail.com</li>
              <li>Available 24/7</li>
              <li>Fast Response Time</li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-border text-center text-sm text-muted-foreground">
          <p>© {currentYear} Social Media Center. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}

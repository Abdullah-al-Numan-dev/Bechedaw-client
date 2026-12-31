import Link from "next/link";
import { FaFacebook, FaInstagram, FaXTwitter } from "react-icons/fa6";
import { Logo } from "./Logo";
import { Newsletter } from "./Newsletter";

const links = [
  { href: "/listings", label: "Browse Listings" },
  { href: "/categories", label: "Categories" },
  { href: "/about", label: "About Us" },
  { href: "/contact", label: "Contact" },
  { href: "/terms", label: "Terms" },
];

const socials = [
  { href: "https://x.com", label: "X", Icon: FaXTwitter },
  { href: "https://facebook.com", label: "Facebook", Icon: FaFacebook },
  { href: "https://instagram.com", label: "Instagram", Icon: FaInstagram },
];

export function Footer() {
  return (
    <footer className="brand">
      <div className="container-page grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-4">
        <div className="space-y-3">
          <Logo />
          <p className="text-muted-foreground">Give good things a second home. Buy and sell with your community.</p>
        </div>
        <nav className="flex flex-col gap-2">
          <h2 className="text-lg">Quick links</h2>
          {links.map((link) => (
            <Link key={link.href} href={link.href} className="text-muted-foreground hover:text-foreground">
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="space-y-3">
          <h2 className="text-lg">Contact</h2>
          <a href="mailto:support@bechedaw.com" className="block text-muted-foreground">support@bechedaw.com</a>
          <p className="text-muted-foreground">Bangladesh</p>
          <div className="flex gap-4">
            {socials.map(({ href, label, Icon }) => (
              <a key={label} href={href} aria-label={label} target="_blank" rel="noreferrer" className="hover:text-peach">
                <Icon className="size-5" />
              </a>
            ))}
          </div>
        </div>
        <div className="space-y-3">
          <h2 className="text-lg">Newsletter</h2>
          <p className="text-muted-foreground">New finds in your inbox.</p>
          <Newsletter />
        </div>
      </div>
      <p className="border-t py-4 text-center text-sm text-muted-foreground">
        © {new Date().getFullYear()} Bechedaw.com. All rights reserved.
      </p>
    </footer>
  );
}
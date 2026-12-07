"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowUp,
  Globe,
  Coins,
  ChevronDown,
  Check,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

interface FooterLink {
  label: string;
  href: string;
}

interface LinkColumn {
  title: string;
  links: FooterLink[];
}

const LINK_COLUMNS: LinkColumn[] = [
  {
    title: "Quick Links",
    links: [
      { label: "Home", href: "/" },
      { label: "Catalog", href: "/catalog" },
      { label: "About", href: "/about" },
      { label: "Contact", href: "/contact" },
      { label: "FAQ", href: "/faq" },
    ],
  },
  {
    title: "Collections",
    links: [
      { label: "New Arrivals", href: "/collections/new-arrivals" },
      { label: "Best Sellers", href: "/collections/best-sellers" },
      { label: "Instant Noodles", href: "/collections/instant-noodles" },
      { label: "Snacks", href: "/collections/snacks" },
      { label: "Limited Edition", href: "/collections/limited-edition" },
    ],
  },
  {
    title: "Our Policies",
    links: [
      { label: "Privacy Policy", href: "/policies/privacy-policy" },
      { label: "Cookie Policy", href: "/policies/cookie-policy" },
      { label: "Refund Policy", href: "/policies/refund-policy" },
      { label: "Terms and Conditions", href: "/policies/terms-and-conditions" },
      { label: "Delivery and Return", href: "/policies/delivery-and-return" },
    ],
  },
];

const LANGUAGES = ["English", "বাংলা (Bangla)"];
const CURRENCIES = [
  "Bangladesh - BDT ৳",
  "United States - USD $",
  "United Kingdom - GBP £",
];

export default function Footer() {
  const [email, setEmail] = useState<string>("");
  const [submitted, setSubmitted] = useState<boolean>(false);
  const [language, setLanguage] = useState<string>("English");
  const [currency, setCurrency] = useState<string>("Bangladesh - BDT ৳");

  const handleSubscribe = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubmitted(true);
    setEmail("");
    setTimeout(() => setSubmitted(false), 3000);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative bg-[#1e1e1d] text-[#d4d4d2] font-sans">
      {/* Main Content Grid */}
      <div className="max-w-[1400px] mx-auto px-6 md:px-14 pt-14 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8">
          {/* Left Column: Brand + Newsletter + Socials */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              {/* Brand Wordmark */}
              <Link
                href="/"
                className="inline-flex items-center select-none mb-5"
              >
                <span className="text-white text-3xl font-black tracking-tight uppercase font-mono">
                  <img
                                src="/logo.png"
                                alt="PizzaHub"
                                width={704}
                                height={280}
                                className="h-8 w-auto sm:h-10 md:h-12"
                              />
                </span>
              </Link>

              <p className="text-[#a8a8a6] text-sm leading-relaxed max-w-sm mb-12">
                From delicious pizzas to irresistible snacks, satisfy your
                cravings with bold flavors and tasty moments. Make every bite a
                little more exciting with CRUNCH!
              </p>

              {/* Newsletter CTA */}
              <h3 className="text-white text-2xl font-bold tracking-tight mb-3">
                Got a Craving or Question?
              </h3>
              <p className="text-[#a8a8a6] text-sm leading-relaxed max-w-sm mb-6">
                Have questions about our snacks, noodles, ingredients, or your
                order? Drop us a message. We&apos;re always happy to help!
              </p>

              {/* Pill Email Input using shadcn Input & Button */}
              <form
                onSubmit={handleSubscribe}
                className="relative flex items-center max-w-md bg-[#f5f5f4] rounded-full p-1.5 pl-6 shadow-sm"
              >
                <Input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Email"
                  aria-label="Email address"
                  className="border-0 bg-transparent text-[#1e1e1d] placeholder:text-[#737371] text-sm shadow-none focus-visible:ring-0 px-0 pr-3 h-auto"
                />
                <Button
                  type="submit"
                  size="icon"
                  variant="ghost"
                  aria-label="Subscribe"
                  className="w-11 h-11 rounded-full border border-dashed border-[#c7c7c5] bg-[#ededeb] hover:bg-[#e2e2df] shrink-0 cursor-pointer"
                >
                  <span className="w-2 h-2 rounded-full bg-[#a1a19f]" />
                </Button>
              </form>

              {submitted && (
                <p className="text-xs text-emerald-400 mt-2 pl-2">
                  Thanks! We&apos;ll get back to you soon.
                </p>
              )}
            </div>

            {/* Social Icons Row */}
            <div className="flex items-center gap-5 mt-8 text-[#d4d4d2]">
              {/* Facebook */}
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Facebook"
                className="hover:text-white transition-colors"
              >
                <svg
                  className="w-4 h-4 fill-current"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z" />
                </svg>
              </a>

              {/* X */}
              <a
                href="https://x.com"
                target="_blank"
                rel="noreferrer"
                aria-label="X"
                className="hover:text-white transition-colors"
              >
                <svg
                  className="w-4 h-4 fill-current"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>

              {/* Instagram */}
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="hover:text-white transition-colors"
              >
                <svg
                  className="w-4 h-4 stroke-current fill-none"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
              </a>

              {/* YouTube */}
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noreferrer"
                aria-label="YouTube"
                className="hover:text-white transition-colors"
              >
                <svg
                  className="w-4 h-4 fill-current"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                </svg>
              </a>

              {/* Pinterest */}
              <a
                href="https://pinterest.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Pinterest"
                className="hover:text-white transition-colors"
              >
                <svg
                  className="w-4 h-4 fill-current"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path d="M12.017 2C6.486 2 2 6.486 2 12.017c0 4.242 2.636 7.868 6.357 9.328-.088-.792-.167-2.008.035-2.873.182-.78 1.172-4.97 1.172-4.97s-.299-.599-.299-1.484c0-1.39.806-2.428 1.809-2.428.853 0 1.265.641 1.265 1.409 0 .858-.546 2.141-.828 3.331-.236.996.499 1.808 1.481 1.808 1.778 0 3.144-1.874 3.144-4.58 0-2.394-1.72-4.068-4.177-4.068-2.845 0-4.515 2.134-4.515 4.34 0 .859.331 1.781.744 2.282a.3.3 0 0 1 .069.288l-.278 1.133c-.044.183-.145.223-.335.134-1.249-.581-2.03-2.407-2.03-3.874 0-3.154 2.292-6.052 6.608-6.052 3.469 0 6.165 2.473 6.165 5.776 0 3.447-2.173 6.22-5.19 6.22-1.013 0-1.966-.527-2.292-1.148l-.623 2.378c-.226.869-.835 1.958-1.244 2.621.937.29 1.931.446 2.962.446 5.531 0 10.017-4.486 10.017-10.017C22.034 6.486 17.548 2 12.017 2z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Right Columns: Navigation Links */}
          <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-8 pt-2">
            {LINK_COLUMNS.map((column) => (
              <div key={column.title}>
                <h4 className="text-white text-base font-medium mb-6">
                  {column.title}
                </h4>
                <ul className="space-y-4">
                  {column.links.map((item) => (
                    <li key={item.label}>
                      <Link
                        href={item.href}
                        className="text-sm text-[#c7c7c5] hover:text-white transition-colors"
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="max-w-[1400px] mx-auto px-6 md:px-14 py-6 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-[#a8a8a6]">
          {/* Interactive Language & Currency Selectors */}
          <div className="flex items-center gap-6">
            <DropdownMenu>
              <DropdownMenuTrigger
                render={
                  <button
                    type="button"
                    className="flex items-center gap-2 hover:text-white transition-colors cursor-pointer focus:outline-none"
                  >
                    <Globe className="w-4 h-4 text-[#8c8c8a]" />
                    <span>{language}</span>
                    <ChevronDown className="w-3.5 h-3.5" />
                  </button>
                }
              />
              <DropdownMenuContent
                align="start"
                className="bg-[#262625] border-white/15 text-[#d4d4d2]"
              >
                {LANGUAGES.map((lang) => (
                  <DropdownMenuItem
                    key={lang}
                    onClick={() => setLanguage(lang)}
                    className="flex items-center justify-between gap-4 text-xs focus:bg-white/10 focus:text-white cursor-pointer"
                  >
                    <span>{lang}</span>
                    {language === lang && <Check className="w-3.5 h-3.5" />}
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>

            <DropdownMenu>
              <DropdownMenuTrigger
                render={
                  <button
                    type="button"
                    className="flex items-center gap-2 hover:text-white transition-colors cursor-pointer focus:outline-none"
                  >
                    <Coins className="w-4 h-4 text-[#8c8c8a]" />
                    <span>{currency}</span>
                    <ChevronDown className="w-3.5 h-3.5" />
                  </button>
                }
              />
              <DropdownMenuContent
                align="start"
                className="bg-[#262625] border-white/15 text-[#d4d4d2]"
              >
                {CURRENCIES.map((curr) => (
                  <DropdownMenuItem
                    key={curr}
                    onClick={() => setCurrency(curr)}
                    className="flex items-center justify-between gap-4 text-xs focus:bg-white/10 focus:text-white cursor-pointer"
                  >
                    <span>{curr}</span>
                    {currency === curr && <Check className="w-3.5 h-3.5" />}
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
          </div>

          {/* Copyright */}
          <p className="text-center">
            © 2026 coco-theme-crunch, Powered by Shopify
          </p>

          {/* Payment Method Badges */}
          <div className="flex items-center gap-2 flex-wrap justify-center">
            <span className="h-6 px-2 bg-white rounded-[3px] flex items-center justify-center text-[10px] font-extrabold italic text-[#1434CB]">
              VISA
            </span>
            <span className="h-6 px-2 bg-[#252525] rounded-[3px] flex items-center justify-center">
              <span className="w-3 h-3 rounded-full bg-[#EB001B] -mr-1" />
              <span className="w-3 h-3 rounded-full bg-[#F79E1B]/90" />
            </span>
            <span className="h-6 px-1.5 bg-[#016FD0] rounded-[3px] flex items-center justify-center text-[8px] font-bold text-white leading-none text-center">
              AM
              <br />
              EX
            </span>
            <span className="h-6 px-2.5 bg-white rounded-[3px] flex items-center justify-center text-[11px] font-black italic text-[#003087]">
              P
            </span>
            <span className="h-6 px-2 bg-white rounded-[3px] flex items-center justify-center">
              <span className="w-3.5 h-3.5 rounded-full border-2 border-[#0079BE] flex items-center justify-center">
                <span className="w-0.5 h-2 bg-[#0079BE]" />
              </span>
            </span>
            <span className="h-6 px-1.5 bg-white rounded-[3px] flex items-center justify-center text-[7px] font-extrabold text-[#231F20]">
              DISCOVER
            </span>
          </div>
        </div>
      </div>

      {/* Floating Scroll-to-Top Button */}
      <Button
        onClick={scrollToTop}
        size="icon"
        aria-label="Scroll to top"
        className="fixed bottom-12 left-5 w-11 h-11 rounded-full bg-[#0d0d0d] border border-white/25 text-white shadow-lg hover:bg-black hover:scale-105 transition-all cursor-pointer z-50"
      >
        <ArrowUp className="w-4 h-4" />
      </Button>
    </footer>
  );
}
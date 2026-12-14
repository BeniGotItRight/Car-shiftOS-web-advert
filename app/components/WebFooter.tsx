"use client";

import Link from "next/link";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { variants } from "@/lib/animations";
import { Instagram, Linkedin, Facebook } from "lucide-react";
import { openCookiePreferences } from "@/components/CookieConsentBanner";

export function WebFooter() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end end"]
  });

  const y = useTransform(scrollYProgress, [0, 1], ["50%", "0%"]);
  const opacity = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <footer ref={containerRef} className="bg-black text-white overflow-hidden relative pt-16 pb-8 sm:pt-24 sm:pb-12 flex flex-col justify-end min-h-[50vh]">
      <motion.div 
        style={{ y, opacity }}
        className="mx-auto w-full max-w-[1600px] px-6 sm:px-8 relative z-10 flex-1 flex flex-col justify-between"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-16">
          <div className="max-w-md">
            <Link href="/" className="inline-flex items-center mb-6 transition-transform active:scale-95">
              <Image
                src="/assets/carshiftos-logo.png"
                alt="Car ShiftOS"
                width={200}
                height={109}
                className="h-10 w-auto object-contain"
              />
            </Link>
            <p className="text-slate-400 text-lg leading-relaxed">
              The operating system for Kenyan car yards: inventory, leads, and payments in one place.
            </p>
            <div className="flex gap-3 mt-6">
              <a
                href="https://www.facebook.com/profile.php?id=61578542036938"
                target="_blank"
                rel="me noopener noreferrer"
                aria-label="Car ShiftOS on Facebook"
                className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-slate-400 hover:bg-blue-600 hover:text-white hover:border-blue-600 transition-all"
              >
                <Facebook className="size-5" />
              </a>
              <a
                href="https://www.instagram.com/carshiftos"
                target="_blank"
                rel="me noopener noreferrer"
                aria-label="CarShiftOS on Instagram"
                className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-slate-400 hover:bg-blue-600 hover:text-white hover:border-blue-600 transition-all"
              >
                <Instagram className="size-5" />
              </a>
              <a
                href="https://www.linkedin.com/company/carshiftos"
                target="_blank"
                rel="me noopener noreferrer"
                aria-label="Car ShiftOS on LinkedIn"
                className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-slate-400 hover:bg-blue-600 hover:text-white hover:border-blue-600 transition-all"
              >
                <Linkedin className="size-5" />
              </a>
              <a
                href="https://www.tiktok.com/@carshiftos"
                target="_blank"
                rel="me noopener noreferrer"
                aria-label="Car ShiftOS on TikTok"
                className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-slate-400 hover:bg-blue-600 hover:text-white hover:border-blue-600 transition-all"
              >
                <svg viewBox="0 0 24 24" className="size-5" fill="currentColor" aria-hidden="true">
                  <path d="M16.6 5.82s.51.5 0 0A4.278 4.278 0 0 1 15.54 3h-3.09v12.4a2.592 2.592 0 0 1-2.59 2.5c-1.42 0-2.6-1.16-2.6-2.6 0-1.72 1.66-3.01 3.37-2.48V9.66c-3.45-.46-6.47 2.22-6.47 5.64 0 3.33 2.76 5.7 5.69 5.7 3.14 0 5.69-2.55 5.69-5.7V9.01a7.35 7.35 0 0 0 4.3 1.38V7.3s-1.88.09-3.24-1.48z"/>
                </svg>
              </a>
            </div>
          </div>
          
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-8 md:gap-12">
            <div className="flex flex-col gap-3 sm:gap-4">
              <h3 className="text-white font-medium uppercase tracking-wider text-xs sm:text-sm mb-1 sm:mb-2">
                Platform
              </h3>
              <Link href="/services" className="text-slate-400 hover:text-white transition-colors text-sm sm:text-base">Our Services</Link>
              <Link href="/about" className="text-slate-400 hover:text-white transition-colors text-sm sm:text-base">About Us</Link>
              <Link href="/faq" className="text-slate-400 hover:text-white transition-colors text-sm sm:text-base">FAQ</Link>
            </div>

            <div className="flex flex-col gap-3 sm:gap-4">
              <h3 className="text-white font-medium uppercase tracking-wider text-xs sm:text-sm mb-1 sm:mb-2">Company</h3>
              <Link href="/about" className="text-slate-400 hover:text-white transition-colors text-sm sm:text-base">About Us</Link>
              <Link href="/services" className="text-slate-400 hover:text-white transition-colors text-sm sm:text-base">Our Services</Link>
              <Link href="/insights" className="text-slate-400 hover:text-white transition-colors text-sm sm:text-base">Insights</Link>
              <Link href="/contact" className="text-slate-400 hover:text-white transition-colors text-sm sm:text-base">Contact</Link>
            </div>
            
            <div className="flex flex-col gap-3 sm:gap-4">
              <h3 className="text-white font-medium uppercase tracking-wider text-xs sm:text-sm mb-1 sm:mb-2">Legal</h3>
              <Link href="/privacy" className="text-slate-400 hover:text-white transition-colors text-sm sm:text-base">Privacy</Link>
              <Link href="/terms" className="text-slate-400 hover:text-white transition-colors text-sm sm:text-base">Terms</Link>
              <button
                type="button"
                onClick={openCookiePreferences}
                className="text-left text-slate-400 hover:text-white transition-colors text-sm sm:text-base"
              >
                Cookie Preferences
              </button>
            </div>
          </div>
        </div>

        {/* Massive Statement Typography */}
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-10%" }}
          variants={{
            visible: { transition: { staggerChildren: 0.05 } }
          }}
          className="border-t border-white/10 pt-16 mt-auto overflow-hidden"
        >
          <div className="flex flex-wrap justify-center sm:justify-between items-center overflow-hidden mb-8">
            {"SHIFT YOUR EXPECTATIONS".split(" ").map((word, i) => (
              <span key={i} className="inline-block overflow-hidden mr-4 last:mr-0 mb-2">
                <motion.span 
                  variants={variants.revealText}
                  className="inline-block text-[12vw] sm:text-[8vw] md:text-[6.5vw] font-bold tracking-tighter leading-none text-white/90"
                >
                  {word}
                </motion.span>
              </span>
            ))}
          </div>
          
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-white/10 pt-8 mt-8">
            <span className="text-sm text-slate-400 max-w-sm text-center sm:text-left">
              &copy; {new Date().getFullYear()} CarShiftOS Digital Enterprises. All rights reserved.
            </span>
            <div className="flex flex-wrap items-center justify-center gap-3">
              <a
                href="https://www.startuplist.africa/startups/car-shiftos"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Car ShiftOS on StartupList Africa"
                className="opacity-50 hover:opacity-100 transition-opacity"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="https://www.startuplist.africa/badges/listed-on-startuplist-africa-light.png"
                  alt="Listed on StartupList Africa"
                  width={153}
                  height={35}
                  loading="lazy"
                  className="h-[35px] w-auto rounded-md"
                />
              </a>
              <a
                href="https://www.producthunt.com/products/car-shiftos/reviews/new?utm_source=badge-product_review&utm_medium=badge&utm_campaign=badge-car-shiftos"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Review Car ShiftOS on Product Hunt"
                className="opacity-50 hover:opacity-100 transition-opacity"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="https://api.producthunt.com/widgets/embed-image/v1/product_review.svg?product_id=1397010&theme=dark"
                  alt="Car ShiftOS - Car Yard & Dealer Management System Kenya | Product Hunt"
                  width={160}
                  height={35}
                  loading="lazy"
                  className="h-[35px] w-[160px]"
                />
              </a>
            </div>
          </div>
        </motion.div>
      </motion.div>
      
      {/* Background Graphic */}
      <div className="absolute top-0 right-0 w-[80vw] h-[80vw] md:w-[40vw] md:h-[40vw] bg-blue-600/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3 pointer-events-none" />
    </footer>
  );
}

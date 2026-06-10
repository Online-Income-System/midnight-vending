import React from "react";
import { Link } from "react-router-dom";
import { Instagram } from "lucide-react";
import Logo from "./Logo";

const Footer = () => (
  <footer className="border-t border-white/10 bg-ink-950 px-6 md:px-12 py-14">
    <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
      <div className="text-2xl">
        <Logo />
      </div>

      <div className="flex items-center gap-8 text-sm text-slate-400">
        <a href="/#how" className="hover:text-white transition-colors">How it works</a>
        <a href="/#inside" className="hover:text-white transition-colors">Inside</a>
        <a href="/#compliant" className="hover:text-white transition-colors">Compliance</a>
        <Link to="/contact" className="hover:text-white transition-colors">Contact</Link>
      </div>

      <a
        href="https://www.instagram.com/midnightvendingcompany/"
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 text-slate-300 hover:text-neon-pink transition-colors"
      >
        <Instagram className="w-5 h-5" />
        <span className="text-sm">@midnightvendingcompany</span>
      </a>
    </div>

    <p className="max-w-7xl mx-auto mt-10 text-center md:text-left text-xs text-slate-500">
      &copy; {new Date().getFullYear()} Midnight Vending. All rights reserved. Products
      sold are age-restricted (19+) and dispensed only after ID verification.
    </p>
  </footer>
);

export default Footer;

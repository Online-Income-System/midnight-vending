import React from "react";
import { Instagram, Mail, ArrowRight } from "lucide-react";
import Section from "../components/Section";
import SEO from "../components/SEO";
import InquiryForm from "../components/InquiryForm";

const Contact = () => {
  return (
    <div className="bg-ink-900">
      <SEO
        title="Contact"
        description="Get in touch with Midnight Vending about placing a smart vending machine in your bar or club."
        path="/contact"
      />

      <header className="relative pt-36 pb-12 px-6 md:px-12 overflow-hidden">
        <div className="absolute inset-0 -z-10 aurora" />
        <div className="max-w-3xl mx-auto text-center">
          <h1 className="text-5xl md:text-7xl font-display font-extrabold leading-[1.05] mb-6">
            Let&apos;s <span className="text-gradient">talk</span>
          </h1>
          <p className="text-lg text-slate-300/90 max-w-xl mx-auto">
            Interested in hosting a machine, or just have a question? Reach out — we&apos;d
            love to hear about your venue.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-8">
            <a
              href="https://www.instagram.com/midnightvendingcompany/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full font-semibold text-white neon-border-pink hover:bg-white/5 transition-all"
            >
              <Instagram className="w-5 h-5" /> DM us on Instagram
            </a>
            <a
              href="mailto:hello@midnightvending.co"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full font-semibold text-white neon-border-cyan hover:bg-white/5 transition-all"
            >
              <Mail className="w-5 h-5" /> Email us
            </a>
          </div>
          <p className="text-xs text-slate-500 mt-4">
            (Placeholder contact details — swap in the real handle and email.)
          </p>
        </div>
      </header>

      <Section>
        <div className="max-w-3xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-display font-bold mb-6 text-center">
            Or send a venue inquiry
          </h2>
          <InquiryForm />
          <p className="text-center mt-8">
            <a href="/#how" className="inline-flex items-center gap-2 text-neon-cyan hover:text-white transition-colors">
              See how it works <ArrowRight className="w-4 h-4" />
            </a>
          </p>
        </div>
      </Section>
    </div>
  );
};

export default Contact;

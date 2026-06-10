import React from "react";
import { motion } from "motion/react";
import {
  Cigarette,
  BatteryCharging,
  Camera,
  Zap,
  SprayCan,
  Wrench,
  Boxes,
  Banknote,
  ShieldCheck,
  BadgeCheck,
  Wifi,
  Lock,
  Clock,
  ArrowRight,
  Check,
} from "lucide-react";
import Section from "../components/Section";
import SEO from "../components/SEO";
import VendingMachine from "../components/VendingMachine";
import InquiryForm from "../components/InquiryForm";

/* ---- small building blocks ------------------------------------------ */

const Eyebrow = ({ children, color = "pink" }: { children: React.ReactNode; color?: "pink" | "cyan" }) => (
  <span
    className={`inline-block font-mono text-xs font-bold uppercase tracking-[0.3em] mb-4 ${
      color === "pink" ? "neon-pink" : "neon-cyan"
    }`}
  >
    {children}
  </span>
);

const products = [
  { icon: Cigarette, label: "Disposable vapes", color: "#ff2da8" },
  { icon: BatteryCharging, label: "Portable phone chargers", color: "#19e3ff" },
  { icon: Camera, label: "Disposable cameras", color: "#2bff88" },
  { icon: Zap, label: "Energy & hangover shots", color: "#ffae2b" },
  { icon: SprayCan, label: "Breath strips, perfume & more", color: "#b06bff" },
];

const steps = [
  {
    icon: Wrench,
    title: "We install",
    body: "We deliver and set up a sleek, fully-branded smart machine in your venue. No build-out, no hassle, nothing for your team to learn.",
    color: "#ff2da8",
  },
  {
    icon: Boxes,
    title: "We stock & manage",
    body: "We keep it filled with the things your customers reach for on a night out, and monitor every machine remotely. Restocking is on us.",
    color: "#19e3ff",
  },
  {
    icon: Banknote,
    title: "You earn",
    body: "The machine runs 24/7 and you take a share of every sale. Found money from floor space that was sitting empty.",
    color: "#2bff88",
  },
];

const benefits = [
  { icon: Banknote, title: "Zero cost to you", body: "No purchase, no lease, no setup fee. We own and maintain the machine — you simply host it." },
  { icon: Clock, title: "No staffing, no effort", body: "It sells while your team pours drinks. No handling stock, no cash to count, no extra work." },
  { icon: Wifi, title: "Remote managed", body: "Every machine is monitored live, so it stays stocked, working, and earning around the clock." },
  { icon: ShieldCheck, title: "On-brand & low footprint", body: "A compact, eye-catching machine that fits the room and adds to the night — not clutter." },
];

const compliance = [
  { icon: BadgeCheck, title: "19+ ID verified", body: "Every age-restricted purchase requires on-machine ID verification before anything dispenses." },
  { icon: Lock, title: "Tamper-proof", body: "Secure, monitored hardware built to prevent theft and misuse." },
  { icon: ShieldCheck, title: "Built for compliance", body: "Designed to meet provincial health-authority requirements wherever it's placed." },
];

const Home = () => {
  return (
    <div className="bg-ink-900">
      <SEO
        title="Smart Vending for 19+ Venues"
        description="Midnight Vending places ID-verified smart vending machines in bars and clubs — stocked with everything your customers need on a night out. Zero cost to you, we handle everything, you earn."
        path="/"
      />

      {/* ============================ HERO ============================ */}
      <header className="relative min-h-screen flex items-center pt-28 pb-16 px-6 md:px-12 overflow-hidden">
        <div className="absolute inset-0 -z-10 aurora" />
        {/* faint grid */}
        <div
          className="absolute inset-0 -z-10 opacity-[0.07]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.4) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.4) 1px, transparent 1px)",
            backgroundSize: "48px 48px",
          }}
        />

        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center w-full">
          {/* copy */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
          >
            <span className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-mono uppercase tracking-widest text-slate-300 neon-border-cyan mb-7">
              <span className="w-2 h-2 rounded-full bg-neon-cyan flicker" />
              Coming to a bar near you
            </span>

            <h1 className="text-5xl md:text-7xl font-display font-extrabold leading-[1.03] mb-6">
              Smart vending <br />
              for <span className="text-gradient">19+ venues</span>
            </h1>

            <p className="text-lg md:text-xl text-slate-300/90 max-w-xl mb-9 leading-relaxed">
              We put a smart vending machine inside your venue, stocked with everything
              your customers need on a night out — and you earn from every sale.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="#inquiry"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full font-bold text-white bg-neon-pink hover:bg-neon-magenta transition-all hover:scale-105"
                style={{ boxShadow: "0 0 24px rgba(255,45,168,0.55)" }}
              >
                Request a machine <ArrowRight className="w-5 h-5" />
              </a>
              <a
                href="#inside"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full font-semibold text-white neon-border-cyan hover:bg-white/5 transition-all"
              >
                See what&apos;s inside
              </a>
            </div>

            <div className="flex flex-wrap items-center gap-x-7 gap-y-2 mt-9 text-sm text-slate-400">
              {["Zero cost to the venue", "19+ ID verified", "We handle everything"].map((t) => (
                <span key={t} className="inline-flex items-center gap-2">
                  <Check className="w-4 h-4 text-neon-green" /> {t}
                </span>
              ))}
            </div>
          </motion.div>

          {/* machine */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, ease: "easeOut", delay: 0.15 }}
            className="relative flex justify-center"
          >
            <div className="absolute bottom-0 w-[80%] h-24 rounded-full blur-2xl bg-neon-pink/30" />
            <VendingMachine className="w-[260px] md:w-[340px] float relative z-10" />
          </motion.div>
        </div>
      </header>

      {/* ===================== QUICK VALUE STRIP ===================== */}
      <div className="border-y border-white/10 bg-ink-950/60">
        <div className="max-w-7xl mx-auto px-6 md:px-12 py-8 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          {[
            { k: "Install", v: "We handle it" },
            { k: "Restock", v: "We handle it" },
            { k: "Compliance", v: "We handle it" },
            { k: "Your cost", v: "$0" },
          ].map((s) => (
            <div key={s.k}>
              <div className="text-2xl md:text-3xl font-display font-extrabold text-gradient">{s.v}</div>
              <div className="text-xs font-mono uppercase tracking-widest text-slate-400 mt-1">{s.k}</div>
            </div>
          ))}
        </div>
      </div>

      {/* ========================= HOW IT WORKS ===================== */}
      <Section id="how">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <Eyebrow>How it works</Eyebrow>
          <h2 className="text-4xl md:text-5xl font-display font-bold leading-tight">
            We handle install. <span className="neon-cyan">Zero cost to you.</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {steps.map((s, i) => (
            <div key={s.title} className="glass rounded-3xl p-8 relative overflow-hidden">
              <span className="absolute -top-4 -right-2 text-8xl font-display font-extrabold text-white/5 select-none">
                {i + 1}
              </span>
              <div
                className="w-14 h-14 rounded-2xl flex items-center justify-center mb-6"
                style={{ border: `1.5px solid ${s.color}`, boxShadow: `0 0 16px ${s.color}55` }}
              >
                <s.icon className="w-7 h-7" style={{ color: s.color }} />
              </div>
              <h3 className="text-2xl font-display font-bold mb-3">{s.title}</h3>
              <p className="text-slate-400 leading-relaxed">{s.body}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* ========================= WHAT'S INSIDE ==================== */}
      <div className="relative">
        <div className="absolute inset-0 -z-10 aurora opacity-70" />
        <Section id="inside">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <Eyebrow color="cyan">What we put inside</Eyebrow>
            <h2 className="text-4xl md:text-5xl font-display font-bold leading-tight">
              Everything they need on a <span className="text-gradient">night out</span>
            </h2>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-5 gap-5">
            {products.map((p) => (
              <motion.div
                key={p.label}
                whileHover={{ y: -6 }}
                className="glass rounded-2xl p-6 flex flex-col items-center text-center"
              >
                <div
                  className="w-16 h-16 rounded-full flex items-center justify-center mb-4"
                  style={{ border: `1.5px solid ${p.color}`, boxShadow: `0 0 18px ${p.color}55` }}
                >
                  <p.icon className="w-8 h-8" style={{ color: p.color }} />
                </div>
                <span className="text-sm font-medium text-slate-200">{p.label}</span>
              </motion.div>
            ))}
          </div>
        </Section>
      </div>

      {/* ========================= WHY IT PAYS ===================== */}
      <Section id="earn">
        <div className="grid lg:grid-cols-2 gap-14 items-center">
          <div>
            <Eyebrow>Why it pays</Eyebrow>
            <h2 className="text-4xl md:text-5xl font-display font-bold leading-tight mb-6">
              Found money from floor space you already have
            </h2>
            <p className="text-lg text-slate-300/90 leading-relaxed mb-8">
              A machine the size of a bar stool&apos;s footprint quietly earns through every
              busy night — no staffing, no stock to manage, no upfront cost. You host it,
              we run it, and you share the revenue.
            </p>
            <a
              href="#inquiry"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full font-bold text-white bg-neon-pink hover:bg-neon-magenta transition-all hover:scale-105"
              style={{ boxShadow: "0 0 24px rgba(255,45,168,0.55)" }}
            >
              Request a machine <ArrowRight className="w-5 h-5" />
            </a>
          </div>

          <div className="grid sm:grid-cols-2 gap-5">
            {benefits.map((b) => (
              <div key={b.title} className="glass rounded-2xl p-6">
                <b.icon className="w-8 h-8 text-neon-cyan mb-4" />
                <h3 className="text-lg font-display font-bold mb-2">{b.title}</h3>
                <p className="text-sm text-slate-400 leading-relaxed">{b.body}</p>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* ====================== LICENSED & COMPLIANT =============== */}
      <div className="relative">
        <div className="absolute inset-0 -z-10 bg-ink-950/60 border-y border-white/10" />
        <Section id="compliant">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <Eyebrow color="cyan">Licensed · Compliant · Ready</Eyebrow>
            <h2 className="text-4xl md:text-5xl font-display font-bold leading-tight">
              Built right, so you&apos;re <span className="neon-pink">covered</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {compliance.map((c, i) => (
              <div
                key={c.title}
                className={`rounded-3xl p-8 ${i % 2 === 0 ? "neon-border-pink" : "neon-border-cyan"}`}
              >
                <c.icon className={`w-9 h-9 mb-5 ${i % 2 === 0 ? "text-neon-pink" : "text-neon-cyan"}`} />
                <h3 className="text-xl font-display font-bold mb-3">{c.title}</h3>
                <p className="text-slate-400 leading-relaxed">{c.body}</p>
              </div>
            ))}
          </div>
        </Section>
      </div>

      {/* ========================= INQUIRY ========================= */}
      <Section id="inquiry">
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          <div className="lg:sticky lg:top-28">
            <Eyebrow>Get a machine</Eyebrow>
            <h2 className="text-4xl md:text-5xl font-display font-bold leading-tight mb-6">
              Put a Midnight machine in your venue
            </h2>
            <p className="text-lg text-slate-300/90 leading-relaxed mb-8">
              Tell us about your spot. If it&apos;s a fit, we&apos;ll handle the install,
              the stock and the compliance — and you start earning from night one.
            </p>
            <ul className="space-y-3">
              {[
                "No cost and no commitment to enquire",
                "We come to you for install and setup",
                "Revenue share paid on every sale",
              ].map((t) => (
                <li key={t} className="flex items-start gap-3 text-slate-300">
                  <Check className="w-5 h-5 text-neon-green mt-0.5 shrink-0" />
                  <span>{t}</span>
                </li>
              ))}
            </ul>
          </div>

          <InquiryForm />
        </div>
      </Section>
    </div>
  );
};

export default Home;

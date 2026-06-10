import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Check, Loader2 } from "lucide-react";

/**
 * Venue inquiry form — UI ONLY for v1.
 *
 * There is intentionally no backend wired up yet. On submit it simulates a
 * short delay then shows a success state, so the design demos end-to-end.
 * When the project is greenlit, post `form` to a Netlify function / Supabase
 * (same pattern as the Science of Selling site) inside handleSubmit.
 */

const inputBase =
  "w-full rounded-xl bg-white/5 border border-white/10 px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:border-neon-cyan/70 focus:ring-1 focus:ring-neon-cyan/40 transition-colors";

const InquiryForm = () => {
  const [status, setStatus] = useState<"idle" | "sending" | "done">("idle");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    // Front-end demo only — no data leaves the page.
    setTimeout(() => setStatus("done"), 900);
  };

  return (
    <div className="glass rounded-3xl p-6 md:p-10">
      <AnimatePresence mode="wait">
        {status === "done" ? (
          <motion.div
            key="done"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center py-10"
          >
            <div
              className="mx-auto mb-6 w-16 h-16 rounded-full flex items-center justify-center neon-border-cyan"
            >
              <Check className="w-8 h-8 text-neon-cyan" />
            </div>
            <h3 className="text-2xl md:text-3xl font-display font-bold mb-3">
              Request received
            </h3>
            <p className="text-slate-400 max-w-md mx-auto">
              Thanks — we&apos;ll be in touch within 48 hours to talk through placing a
              machine in your venue. (Demo only: this form isn&apos;t connected to a
              backend yet.)
            </p>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            onSubmit={handleSubmit}
            className="grid grid-cols-1 md:grid-cols-2 gap-4"
          >
            {/* Honeypot — bots fill this, humans never see it. */}
            <input
              type="text"
              name="company_website"
              tabIndex={-1}
              autoComplete="off"
              className="hidden"
              aria-hidden="true"
            />

            <div className="md:col-span-1">
              <label className="block text-xs font-mono uppercase tracking-widest text-slate-400 mb-2">
                Your name
              </label>
              <input required type="text" name="name" placeholder="Jordan Lee" className={inputBase} />
            </div>

            <div className="md:col-span-1">
              <label className="block text-xs font-mono uppercase tracking-widest text-slate-400 mb-2">
                Venue name
              </label>
              <input required type="text" name="venue" placeholder="The Late Room" className={inputBase} />
            </div>

            <div className="md:col-span-1">
              <label className="block text-xs font-mono uppercase tracking-widest text-slate-400 mb-2">
                Venue type
              </label>
              <select required name="venueType" defaultValue="" className={`${inputBase} appearance-none`}>
                <option value="" disabled>Select one</option>
                <option className="bg-ink-800">Bar</option>
                <option className="bg-ink-800">Nightclub</option>
                <option className="bg-ink-800">Pub</option>
                <option className="bg-ink-800">Live music / event venue</option>
                <option className="bg-ink-800">Other</option>
              </select>
            </div>

            <div className="md:col-span-1">
              <label className="block text-xs font-mono uppercase tracking-widest text-slate-400 mb-2">
                City
              </label>
              <input required type="text" name="city" placeholder="City" className={inputBase} />
            </div>

            <div className="md:col-span-1">
              <label className="block text-xs font-mono uppercase tracking-widest text-slate-400 mb-2">
                Email
              </label>
              <input required type="email" name="email" placeholder="you@venue.com" className={inputBase} />
            </div>

            <div className="md:col-span-1">
              <label className="block text-xs font-mono uppercase tracking-widest text-slate-400 mb-2">
                Phone
              </label>
              <input type="tel" name="phone" placeholder="(optional)" className={inputBase} />
            </div>

            <div className="md:col-span-2">
              <label className="block text-xs font-mono uppercase tracking-widest text-slate-400 mb-2">
                Anything else?
              </label>
              <textarea
                name="note"
                rows={3}
                placeholder="Foot traffic, busiest nights, where a machine could go…"
                className={`${inputBase} resize-none`}
              />
            </div>

            <div className="md:col-span-2 mt-2">
              <button
                type="submit"
                disabled={status === "sending"}
                className="w-full md:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full font-bold text-white bg-neon-pink hover:bg-neon-magenta transition-all hover:scale-[1.02] disabled:opacity-70"
                style={{ boxShadow: "0 0 22px rgba(255,45,168,0.5)" }}
              >
                {status === "sending" ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" /> Sending…
                  </>
                ) : (
                  "Request a machine →"
                )}
              </button>
              <p className="text-xs text-slate-500 mt-3">
                Zero cost to you. We handle install, stocking and ID-verified compliance.
              </p>
            </div>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
};

export default InquiryForm;

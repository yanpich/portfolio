import { useState } from "react";
import { motion } from "framer-motion";
import { Check, Copy, Github, Mail, MapPin, Phone, Send } from "lucide-react";
import { usePortfolioData } from "../context/PortfolioContext";
import {
  VIEWPORT_ONCE,
  buttonMotionProps,
  fadeInUp,
  staggerContainer,
} from "../utils/animations";

export default function Contact() {
  const { data } = usePortfolioData();
  const { profile } = data;

  const [copiedField, setCopiedField] = useState(null);
  const [submitted, setSubmitted] = useState(false);
  const [formState, setFormState] = useState({ name: "", email: "", message: "" });

  const handleCopy = async (field, value, fallbackHref) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      setTimeout(() => setCopiedField((cur) => (cur === field ? null : cur)), 2200);
    } catch {
      if (fallbackHref) window.location.href = fallbackHref;
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio Inquiry from ${formState.name || "Visitor"}`);
    const body = encodeURIComponent(
      `Name: ${formState.name}\nEmail: ${formState.email}\n\n${formState.message}`
    );
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3500);
  };

  return (
    <section id="contact" className="relative py-20">
      <motion.div
        variants={fadeInUp}
        initial="hidden"
        whileInView="visible"
        viewport={VIEWPORT_ONCE}
        className="mb-10"
      >
        <p className="font-mono text-xs font-bold uppercase tracking-[0.18em] text-[#fb923c]">
          Get In Touch
        </p>
        <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
          Let&apos;s Work Together
        </h2>
      </motion.div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1.1fr_0.9fr]">
        {/* Glassmorphic Contact Form */}
        <motion.form
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          onSubmit={handleSubmit}
          className="relative overflow-hidden rounded-2xl border border-[#ffffff17] bg-gradient-to-br from-[#090b12f2] to-[#04050aeb] p-6 backdrop-blur-xl shadow-[0_28px_80px_rgba(0,0,0,0.65),inset_0_1px_0_rgba(255,255,255,0.06)] before:pointer-events-none before:absolute before:left-[12%] before:top-0 before:h-px before:w-[76%] before:bg-gradient-to-r before:from-transparent before:via-[#f9731666] before:to-transparent sm:p-8"
        >
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="contact-name" className="mb-1.5 block font-mono text-xs text-[#cbd5e1]">
                Your Name
              </label>
              <input
                id="contact-name"
                type="text"
                required
                value={formState.name}
                onChange={(e) => setFormState((s) => ({ ...s, name: e.target.value }))}
                placeholder="John Doe"
                className="w-full rounded-xl border border-white/10 bg-[#010104]/85 px-4 py-3 text-sm text-white placeholder-[#64748b] outline-none transition-colors focus:border-[#f97316]"
              />
            </div>

            <div>
              <label htmlFor="contact-email" className="mb-1.5 block font-mono text-xs text-[#cbd5e1]">
                Your Email
              </label>
              <input
                id="contact-email"
                type="email"
                required
                value={formState.email}
                onChange={(e) => setFormState((s) => ({ ...s, email: e.target.value }))}
                placeholder="you@example.com"
                className="w-full rounded-xl border border-white/10 bg-[#010104]/85 px-4 py-3 text-sm text-white placeholder-[#64748b] outline-none transition-colors focus:border-[#f97316]"
              />
            </div>
          </div>

          <div className="mt-4">
            <label htmlFor="contact-message" className="mb-1.5 block font-mono text-xs text-[#cbd5e1]">
              Message
            </label>
            <textarea
              id="contact-message"
              rows={5}
              required
              value={formState.message}
              onChange={(e) => setFormState((s) => ({ ...s, message: e.target.value }))}
              placeholder="Tell me about your project or role..."
              className="w-full resize-none rounded-xl border border-white/10 bg-[#010104]/85 px-4 py-3 text-sm text-white placeholder-[#64748b] outline-none transition-colors focus:border-[#f97316]"
            />
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
            <motion.button
              type="submit"
              {...buttonMotionProps}
              className="inline-flex items-center gap-2 rounded-[14px] bg-[#ea580c] px-6 py-3 text-sm font-semibold text-white shadow-[0_0_26px_#ea580c66] transition-colors hover:bg-[#f97316] hover:shadow-[0_0_36px_#f9731699]"
            >
              <Send className="h-4 w-4" />
              <span>Send Message</span>
            </motion.button>

            {submitted && (
              <span className="font-mono text-xs text-[#4ade80]">
                Opening your email client...
              </span>
            )}
          </div>
        </motion.form>

        {/* Quick Connect Cards */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          className="flex flex-col gap-4"
        >
          {/* Email with Copy */}
          <motion.div
            variants={fadeInUp}
            className="flex items-center justify-between gap-4 rounded-[14px] border border-[#ffffff1a] bg-gradient-to-br from-[#ffffff0e] to-[#ffffff05] p-4 backdrop-blur-lg transition-all duration-[250ms] hover:-translate-y-[3px] hover:border-[#f9731680] hover:from-[#ea580c24] hover:to-[#f9731614]"
          >
            <a href={`mailto:${profile.email}`} className="flex min-w-0 items-center gap-4">
              <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#f973164d] bg-[#ea580c1f] text-[#fb923c]">
                <Mail className="h-5 w-5" />
              </span>
              <div className="min-w-0">
                <p className="font-mono text-xs uppercase tracking-wider text-[#94a3b8]">Email</p>
                <p className="truncate font-display text-base font-semibold text-white">
                  {profile.email}
                </p>
              </div>
            </a>
            <button
              type="button"
              onClick={() => handleCopy("email", profile.email, `mailto:${profile.email}`)}
              aria-label="Copy email address"
              className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-white/15 bg-white/[0.06] px-3 py-1.5 font-mono text-xs font-medium text-[#cbd5e1] transition-colors hover:border-[#f97316] hover:text-white"
            >
              {copiedField === "email" ? (
                <Check className="h-3.5 w-3.5 text-[#4ade80]" />
              ) : (
                <Copy className="h-3.5 w-3.5" />
              )}
              <span>{copiedField === "email" ? "Copied" : "Copy"}</span>
            </button>
          </motion.div>

          {/* Phone */}
          <motion.div
            variants={fadeInUp}
            className="flex items-center justify-between gap-4 rounded-[14px] border border-[#ffffff1a] bg-gradient-to-br from-[#ffffff0e] to-[#ffffff05] p-4 backdrop-blur-lg transition-all duration-[250ms] hover:-translate-y-[3px] hover:border-[#f9731680] hover:from-[#ea580c24] hover:to-[#f9731614]"
          >
            <a href={profile.phoneHref} className="flex min-w-0 items-center gap-4">
              <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#f973164d] bg-[#ea580c1f] text-[#fb923c]">
                <Phone className="h-5 w-5" />
              </span>
              <div className="min-w-0">
                <p className="font-mono text-xs uppercase tracking-wider text-[#94a3b8]">Phone</p>
                <p className="truncate font-display text-base font-semibold text-white">
                  {profile.phone}
                </p>
              </div>
            </a>
            <button
              type="button"
              onClick={() => handleCopy("phone", profile.phone, profile.phoneHref)}
              aria-label="Copy phone number"
              className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-white/15 bg-white/[0.06] px-3 py-1.5 font-mono text-xs font-medium text-[#cbd5e1] transition-colors hover:border-[#f97316] hover:text-white"
            >
              {copiedField === "phone" ? (
                <Check className="h-3.5 w-3.5 text-[#4ade80]" />
              ) : (
                <Copy className="h-3.5 w-3.5" />
              )}
              <span>{copiedField === "phone" ? "Copied" : "Copy"}</span>
            </button>
          </motion.div>

          {/* GitHub */}
          <motion.a
            variants={fadeInUp}
            href={profile.github}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-4 rounded-[14px] border border-[#ffffff1a] bg-gradient-to-br from-[#ffffff0e] to-[#ffffff05] p-4 backdrop-blur-lg transition-all duration-[250ms] hover:-translate-y-[3px] hover:border-[#f9731680] hover:from-[#ea580c24] hover:to-[#f9731614]"
          >
            <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#f973164d] bg-[#ea580c1f] text-[#fb923c]">
              <Github className="h-5 w-5" />
            </span>
            <div>
              <p className="font-mono text-xs uppercase tracking-wider text-[#94a3b8]">GitHub</p>
              <p className="font-display text-base font-semibold text-white">
                {profile.githubHandle}
              </p>
            </div>
          </motion.a>

          {/* Location */}
          <motion.div
            variants={fadeInUp}
            className="flex items-center gap-4 rounded-[14px] border border-[#ffffff1a] bg-gradient-to-br from-[#ffffff0e] to-[#ffffff05] p-4 backdrop-blur-lg"
          >
            <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#f973164d] bg-[#ea580c1f] text-[#fb923c]">
              <MapPin className="h-5 w-5" />
            </span>
            <div>
              <p className="font-mono text-xs uppercase tracking-wider text-[#94a3b8]">Location</p>
              <p className="font-display text-base font-semibold text-white">{profile.location}</p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import emailjs from "@emailjs/browser";
import toast from "react-hot-toast";
import { Phone, Mail, Linkedin, Github, Send, Loader2 } from "lucide-react";
import SectionTitle from "../ui/SectionTitle";
import { personalInfo } from "../../data/personalInfo";
import { EMAILJS_CONFIG } from "../../utils/constants";
import { isValidEmail } from "../../utils/helpers";
import { slideUp, staggerContainer, viewportOnce } from "../../utils/animations";

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

const initialState: FormState = { name: "", email: "", subject: "", message: "" };

const contactCards = [
  {
    icon: Phone,
    label: "Phone",
    lines: personalInfo.phones,
  },
  {
    icon: Mail,
    label: "Email",
    lines: [personalInfo.email],
    href: `mailto:${personalInfo.email}`,
  },
  {
    icon: Linkedin,
    label: "LinkedIn",
    lines: ["Connect with me"],
    href: personalInfo.linkedin,
  },
  {
    icon: Github,
    label: "GitHub",
    lines: ["See my repositories"],
    href: personalInfo.github,
  },
];

export default function Contact() {
  const [form, setForm] = useState<FormState>(initialState);
  const [errors, setErrors] = useState<Partial<FormState>>({});
  const [submitting, setSubmitting] = useState(false);

  const validate = (): boolean => {
    const next: Partial<FormState> = {};
    if (!form.name.trim()) next.name = "Please enter your name";
    if (!form.email.trim()) next.email = "Please enter your email";
    else if (!isValidEmail(form.email)) next.email = "Enter a valid email address";
    if (!form.subject.trim()) next.subject = "Please add a subject";
    if (!form.message.trim() || form.message.trim().length < 10)
      next.message = "Message should be at least 10 characters";

    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) {
      toast.error("Please fix the highlighted fields");
      return;
    }

    setSubmitting(true);
    try {
      if (
        EMAILJS_CONFIG.serviceId.startsWith("YOUR_") ||
        EMAILJS_CONFIG.templateId.startsWith("YOUR_") ||
        EMAILJS_CONFIG.publicKey.startsWith("YOUR_")
      ) {
        // EmailJS not configured yet — simulate success so the UI flow remains testable.
        await new Promise((res) => setTimeout(res, 1200));
      } else {
        await emailjs.send(
          EMAILJS_CONFIG.serviceId,
          EMAILJS_CONFIG.templateId,
          {
            from_name: form.name,
            from_email: form.email,
            subject: form.subject,
            message: form.message,
          },
          { publicKey: EMAILJS_CONFIG.publicKey }
        );
      }

      toast.success("Message sent — I'll get back to you soon!");
      setForm(initialState);
      setErrors({});
    } catch (err) {
      toast.error("Something went wrong. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact" className="section-padding relative">
      <div className="section-container">
        <SectionTitle
          eyebrow="Get In Touch"
          title="Let's build something"
          highlight="together"
          description="Open to internships, placement opportunities, and collaborative projects. Reach out any way that's convenient."
        />

        <div className="grid lg:grid-cols-[0.85fr_1.15fr] gap-10">
          <motion.div
            variants={staggerContainer(0.08)}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="grid sm:grid-cols-2 lg:grid-cols-1 gap-4"
          >
            {contactCards.map(({ icon: Icon, label, lines, href }) => (
              <motion.div
                key={label}
                variants={slideUp}
                whileHover={{ y: -4 }}
                className="glass-card p-5 flex items-start gap-4"
              >
                <div className="w-11 h-11 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center shrink-0">
                  <Icon size={18} className="text-signal-cyan" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-mono uppercase tracking-wider text-ink-400 mb-1">
                    {label}
                  </p>
                  {lines.map((line) =>
                    href ? (
                      <a
                        key={line}
                        href={href}
                        target={label !== "Email" ? "_blank" : undefined}
                        rel="noopener noreferrer"
                        className="block text-sm text-ink-50 hover:text-signal-cyan transition-colors truncate"
                      >
                        {line}
                      </a>
                    ) : (
                      <p key={line} className="text-sm text-ink-50">
                        {line}
                      </p>
                    )
                  )}
                </div>
              </motion.div>
            ))}
          </motion.div>

          <motion.form
            variants={slideUp}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            onSubmit={handleSubmit}
            noValidate
            className="glass-card p-6 sm:p-8 space-y-5"
          >
            <div className="grid sm:grid-cols-2 gap-5">
              <div>
                <label className="block text-xs font-mono uppercase tracking-wider text-ink-400 mb-2">
                  Name
                </label>
                <input
                  type="text"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Your full name"
                  className={`w-full px-4 py-3 rounded-xl bg-white/5 border text-sm placeholder:text-ink-400 outline-none transition-colors ${
                    errors.name
                      ? "border-signal-rose/60"
                      : "border-white/10 focus:border-signal-cyan/50"
                  }`}
                />
                {errors.name && (
                  <p className="text-signal-rose text-xs mt-1.5">{errors.name}</p>
                )}
              </div>

              <div>
                <label className="block text-xs font-mono uppercase tracking-wider text-ink-400 mb-2">
                  Email
                </label>
                <input
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="you@example.com"
                  className={`w-full px-4 py-3 rounded-xl bg-white/5 border text-sm placeholder:text-ink-400 outline-none transition-colors ${
                    errors.email
                      ? "border-signal-rose/60"
                      : "border-white/10 focus:border-signal-cyan/50"
                  }`}
                />
                {errors.email && (
                  <p className="text-signal-rose text-xs mt-1.5">{errors.email}</p>
                )}
              </div>
            </div>

            <div>
              <label className="block text-xs font-mono uppercase tracking-wider text-ink-400 mb-2">
                Subject
              </label>
              <input
                type="text"
                value={form.subject}
                onChange={(e) => setForm({ ...form, subject: e.target.value })}
                placeholder="What's this about?"
                className={`w-full px-4 py-3 rounded-xl bg-white/5 border text-sm placeholder:text-ink-400 outline-none transition-colors ${
                  errors.subject
                    ? "border-signal-rose/60"
                    : "border-white/10 focus:border-signal-cyan/50"
                }`}
              />
              {errors.subject && (
                <p className="text-signal-rose text-xs mt-1.5">{errors.subject}</p>
              )}
            </div>

            <div>
              <label className="block text-xs font-mono uppercase tracking-wider text-ink-400 mb-2">
                Message
              </label>
              <textarea
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder="Tell me about the opportunity or project..."
                rows={5}
                className={`w-full px-4 py-3 rounded-xl bg-white/5 border text-sm placeholder:text-ink-400 outline-none transition-colors resize-none ${
                  errors.message
                    ? "border-signal-rose/60"
                    : "border-white/10 focus:border-signal-cyan/50"
                }`}
              />
              {errors.message && (
                <p className="text-signal-rose text-xs mt-1.5">{errors.message}</p>
              )}
            </div>

            <motion.button
              type="submit"
              disabled={submitting}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.97 }}
              className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-signal-gradient text-white font-medium shadow-glow disabled:opacity-60 disabled:cursor-not-allowed transition-opacity"
            >
              {submitting ? (
                <>
                  <Loader2 size={16} className="animate-spin" /> Sending...
                </>
              ) : (
                <>
                  <Send size={16} /> Send Message
                </>
              )}
            </motion.button>
          </motion.form>
        </div>
      </div>
    </section>
  );
}

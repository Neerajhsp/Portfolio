import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Github, Linkedin, Mail, Download, ArrowRight, ChevronDown } from "lucide-react";
import { personalInfo } from "../../data/personalInfo";
import Button from "../ui/Button";
import { fadeIn, slideUp, staggerContainer } from "../../utils/animations";

function useTypewriter(words: string[], speed = 90, pause = 1400) {
  const [index, setIndex] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = words[index % words.length];
    let timeout: ReturnType<typeof setTimeout>;

    if (!deleting && text.length < current.length) {
      timeout = setTimeout(() => setText(current.slice(0, text.length + 1)), speed);
    } else if (!deleting && text.length === current.length) {
      timeout = setTimeout(() => setDeleting(true), pause);
    } else if (deleting && text.length > 0) {
      timeout = setTimeout(() => setText(current.slice(0, text.length - 1)), speed / 2);
    } else if (deleting && text.length === 0) {
      setDeleting(false);
      setIndex((i) => i + 1);
    }

    return () => clearTimeout(timeout);
  }, [text, deleting, index, words, speed, pause]);

  return text;
}

const floatingTech = ["⚛", "{ }", "</>", "λ", "git", "Py"];

export default function Hero() {
  const typed = useTypewriter(personalInfo.roles);

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center pt-32 pb-20 overflow-hidden"
    >
      <div className="absolute inset-0 bg-grid opacity-60 [mask-image:radial-gradient(ellipse_at_center,black,transparent_70%)]" />
      <div className="absolute top-20 -left-32 w-96 h-96 bg-signal-indigo/25 rounded-full blur-[120px]" />
      <div className="absolute bottom-0 -right-32 w-96 h-96 bg-signal-cyan/20 rounded-full blur-[120px]" />

      {floatingTech.map((t, i) => (
        <motion.span
          key={t}
          className="hidden md:flex absolute font-mono text-signal-indigo/30 text-2xl select-none"
          style={{
            top: `${15 + i * 13}%`,
            left: i % 2 === 0 ? `${4 + i * 2}%` : undefined,
            right: i % 2 !== 0 ? `${4 + i}%` : undefined,
          }}
          animate={{ y: [0, -18, 0] }}
          transition={{ duration: 5 + i, repeat: Infinity, ease: "easeInOut" }}
        >
          {t}
        </motion.span>
      ))}

      <div className="section-container relative grid lg:grid-cols-[1.1fr_0.9fr] gap-16 items-center">
        <motion.div
          variants={staggerContainer(0.12)}
          initial="hidden"
          animate="visible"
        >
          <motion.span variants={slideUp} className="eyebrow">
            {personalInfo.status} · {personalInfo.location}
          </motion.span>

          <motion.h1
            variants={slideUp}
            className="font-display text-4xl sm:text-5xl lg:text-6xl font-semibold mt-5 leading-[1.1]"
          >
            Hi, I'm{" "}
            <span className="heading-gradient">{personalInfo.firstName}</span>
            <br />
            <span className="text-ink-200">a </span>
            <span className="relative inline-block">
              {typed}
              <span className="inline-block w-[3px] h-[0.9em] bg-signal-cyan ml-1 align-middle animate-blink" />
            </span>
          </motion.h1>

          <motion.p
            variants={slideUp}
            className="text-ink-400 text-base sm:text-lg mt-6 max-w-xl leading-relaxed"
          >
            {personalInfo.shortIntro}
          </motion.p>

          <motion.div variants={slideUp} className="flex flex-wrap gap-4 mt-9">
            <Button
              as="a"
              href={personalInfo.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              icon={<Download size={16} />}
              variant="primary"
              size="md"
            >
              Download Resume
            </Button>
            <Button
              as="a"
              href="#projects"
              icon={<ArrowRight size={16} />}
              iconPosition="right"
              variant="secondary"
              size="md"
            >
              View Projects
            </Button>
            <Button as="a" href="#contact" variant="outline" size="md">
              Contact Me
            </Button>
          </motion.div>

          <motion.div variants={slideUp} className="flex items-center gap-4 mt-10">
            <a
              href={personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="w-11 h-11 rounded-full border border-white/10 bg-white/5 flex items-center justify-center hover:border-signal-cyan/50 hover:text-signal-cyan transition-colors"
            >
              <Github size={18} />
            </a>
            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="w-11 h-11 rounded-full border border-white/10 bg-white/5 flex items-center justify-center hover:border-signal-cyan/50 hover:text-signal-cyan transition-colors"
            >
              <Linkedin size={18} />
            </a>
            <a
              href={`mailto:${personalInfo.email}`}
              aria-label="Email"
              className="w-11 h-11 rounded-full border border-white/10 bg-white/5 flex items-center justify-center hover:border-signal-cyan/50 hover:text-signal-cyan transition-colors"
            >
              <Mail size={18} />
            </a>
          </motion.div>
        </motion.div>

        <motion.div
          variants={fadeIn}
          initial="hidden"
          animate="visible"
          className="relative mx-auto w-full max-w-sm"
        >
          <motion.div
            animate={{ y: [0, -16, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="relative glass-card p-8 aspect-square flex flex-col items-center justify-center text-center"
          >
            <div className="absolute inset-0 rounded-2xl bg-signal-gradient opacity-10" />
            <div className="w-32 h-32 rounded-full bg-signal-gradient flex items-center justify-center text-4xl font-display font-bold text-white shadow-glow relative">
              NK
            </div>
            <p className="font-display text-lg font-semibold mt-6 relative">
              {personalInfo.name}
            </p>
            <p className="text-ink-400 text-sm mt-1 relative">{personalInfo.status}</p>

            <div className="flex gap-2 mt-6 relative flex-wrap justify-center">
              {["C++", "Python", "React"].map((t) => (
                <span key={t} className="tag-pill">
                  {t}
                </span>
              ))}
            </div>
          </motion.div>

          <motion.div
            className="absolute -top-6 -right-6 w-20 h-20 rounded-2xl glass-card flex items-center justify-center font-mono text-signal-cyan text-xl animate-float"
          >
            {"</>"}
          </motion.div>
          <motion.div className="absolute -bottom-6 -left-6 w-20 h-20 rounded-2xl glass-card flex items-center justify-center font-mono text-signal-amber text-xl animate-float-slow">
            Py
          </motion.div>
        </motion.div>
      </div>

      <motion.a
        href="#about"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-ink-400"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <span className="text-[11px] font-mono uppercase tracking-widest">Scroll</span>
        <ChevronDown size={18} />
      </motion.a>
    </section>
  );
}

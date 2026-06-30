import { motion } from "framer-motion";
import { GraduationCap, Code2, Lightbulb, Terminal, Hammer } from "lucide-react";
import SectionTitle from "../ui/SectionTitle";
import { personalInfo } from "../../data/personalInfo";
import { slideUp, staggerContainer, viewportOnce } from "../../utils/animations";

const highlights = [
  { icon: GraduationCap, label: "B.Tech CSE Student" },
  { icon: Code2, label: "Frontend Developer" },
  { icon: Lightbulb, label: "Problem Solver" },
  { icon: Terminal, label: "Python Developer" },
  { icon: Hammer, label: "Real Project Builder" },
];

export default function About() {
  return (
    <section id="about" className="section-padding relative">
      <div className="section-container">
        <SectionTitle
          eyebrow="About Me"
          title="The engineer behind the"
          highlight="code"
          description=""
        />

        <div className="grid lg:grid-cols-[1fr_0.8fr] gap-12 items-start">
          <motion.p
            variants={slideUp}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="text-ink-200 text-lg leading-relaxed"
          >
            {personalInfo.aboutParagraph}
          </motion.p>

          <motion.div
            variants={staggerContainer(0.08)}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-2 gap-4"
          >
            {highlights.map(({ icon: Icon, label }) => (
              <motion.div
                key={label}
                variants={slideUp}
                whileHover={{ y: -4 }}
                className="glass-card p-5 flex flex-col items-start gap-3"
              >
                <div className="w-10 h-10 rounded-xl bg-signal-gradient flex items-center justify-center shadow-glow">
                  <Icon size={18} className="text-white" />
                </div>
                <span className="text-sm font-medium text-ink-50">{label}</span>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

import { motion } from "framer-motion";
import { GraduationCap } from "lucide-react";
import SectionTitle from "../ui/SectionTitle";
import { education } from "../../data/education";
import { slideUp, viewportOnce } from "../../utils/animations";

export default function Education() {
  return (
    <section id="education" className="section-padding relative">
      <div className="section-container">
        <SectionTitle
          eyebrow="Academic Path"
          title="Education"
          highlight="timeline"
        />

        <div className="relative max-w-3xl mx-auto">
          <div className="absolute left-6 top-2 bottom-2 w-px bg-gradient-to-b from-signal-indigo via-signal-cyan to-transparent" />

          {education.map((item, i) => (
            <motion.div
              key={item.id}
              variants={slideUp}
              initial="hidden"
              whileInView="visible"
              viewport={viewportOnce}
              transition={{ delay: i * 0.1 }}
              className="relative pl-20 pb-4"
            >
              <div className="absolute left-0 top-0 w-12 h-12 rounded-2xl bg-signal-gradient flex items-center justify-center shadow-glow">
                <GraduationCap size={20} className="text-white" />
              </div>

              <div className="glass-card p-6 sm:p-7">
                <div className="flex flex-wrap items-center gap-3 mb-2">
                  <span className="tag-pill">{item.duration}</span>
                  <span className="tag-pill border-signal-cyan/30 text-signal-cyan">
                    {item.status}
                  </span>
                </div>
                <h3 className="font-display text-xl font-semibold">
                  {item.degree}
                </h3>
                <p className="text-signal-cyan text-sm font-mono mt-1">
                  {item.field}
                </p>
                <p className="text-ink-400 text-sm leading-relaxed mt-3">
                  {item.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

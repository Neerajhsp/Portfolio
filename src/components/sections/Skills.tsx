import { motion } from "framer-motion";
import SectionTitle from "../ui/SectionTitle";
import SkillCard from "../ui/SkillCard";
import { skillCategories } from "../../data/skills";
import { slideUp, viewportOnce } from "../../utils/animations";

export default function Skills() {
  return (
    <section id="skills" className="section-padding relative">
      <div className="section-container">
        <SectionTitle
          eyebrow="Toolkit"
          title="Skills &"
          highlight="technologies"
          description="A snapshot of the languages, frameworks, and concepts I reach for when building real software."
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category, i) => (
            <motion.div
              key={category.id}
              variants={slideUp}
              initial="hidden"
              whileInView="visible"
              viewport={viewportOnce}
              transition={{ delay: i * 0.08 }}
              className="glass-card p-6 sm:p-7"
            >
              <h3 className="font-display text-base font-semibold mb-6 text-ink-50">
                {category.title}
              </h3>
              <div className="space-y-5">
                {category.skills.map((skill, idx) => (
                  <SkillCard key={skill.name} skill={skill} index={idx} />
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

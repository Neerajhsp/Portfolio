import { motion } from "framer-motion";
import { Download, FileText, GraduationCap, Wrench, FolderGit2 } from "lucide-react";
import SectionTitle from "../ui/SectionTitle";
import Button from "../ui/Button";
import { personalInfo } from "../../data/personalInfo";
import { education } from "../../data/education";
import { skillCategories } from "../../data/skills";
import { projects } from "../../data/projects";
import { slideUp, staggerContainer, viewportOnce } from "../../utils/animations";

const summaryBlocks = [
  {
    icon: GraduationCap,
    title: "Education",
    body: `${education[0].degree} — ${education[0].field} (${education[0].status})`,
  },
  {
    icon: Wrench,
    title: "Core Skills",
    body: skillCategories
      .flatMap((c) => c.skills.map((s) => s.name))
      .slice(0, 8)
      .join(", "),
  },
  {
    icon: FolderGit2,
    title: "Projects",
    body: `${projects.length} shipped projects across C++ and Python, including a full banking system and a live weather console app.`,
  },
];

export default function Resume() {
  return (
    <section id="resume" className="section-padding relative">
      <div className="section-container">
        <SectionTitle
          eyebrow="Get The Full Picture"
          title="My"
          highlight="resume"
          description="A condensed view of my education, skills, and shipped projects — or grab the full PDF."
        />

        <div className="grid lg:grid-cols-[0.85fr_1.15fr] gap-10 items-center">
          <motion.div
            variants={slideUp}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="glass-card p-8 flex flex-col items-center text-center"
          >
            <div className="w-20 h-20 rounded-2xl bg-signal-gradient flex items-center justify-center shadow-glow mb-6">
              <FileText size={32} className="text-white" />
            </div>
            <h3 className="font-display text-xl font-semibold">
              {personalInfo.name}
            </h3>
            <p className="text-ink-400 text-sm mt-1">{personalInfo.status}</p>
            <p className="text-ink-400 text-xs font-mono mt-4">
              Updated for {new Date().getFullYear()} placements
            </p>
            <Button
              as="a"
              href={personalInfo.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              icon={<Download size={16} />}
              className="mt-7 w-full"
            >
              Download Resume
            </Button>
          </motion.div>

          <motion.div
            variants={staggerContainer(0.1)}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="space-y-5"
          >
            {summaryBlocks.map(({ icon: Icon, title, body }) => (
              <motion.div
                key={title}
                variants={slideUp}
                className="glass-card p-6 flex gap-5"
              >
                <div className="w-11 h-11 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center shrink-0">
                  <Icon size={18} className="text-signal-cyan" />
                </div>
                <div>
                  <h4 className="font-display text-sm font-semibold uppercase tracking-wider text-ink-200 mb-1.5">
                    {title}
                  </h4>
                  <p className="text-ink-400 text-sm leading-relaxed">{body}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

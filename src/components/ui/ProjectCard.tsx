import { motion } from "framer-motion";
import { Github, ExternalLink, ArrowUpRight } from "lucide-react";
import type { Project } from "../../types";
import { slideUp } from "../../utils/animations";

interface ProjectCardProps {
  project: Project;
  onOpen: (project: Project) => void;
}

const statusColor: Record<Project["status"], string> = {
  Completed: "text-signal-cyan border-signal-cyan/30 bg-signal-cyan/10",
  "In Progress": "text-signal-amber border-signal-amber/30 bg-signal-amber/10",
  Planned: "text-ink-400 border-white/10 bg-white/5",
};

export default function ProjectCard({ project, onOpen }: ProjectCardProps) {
  return (
    <motion.article
      variants={slideUp}
      whileHover={{ y: -8 }}
      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
      className="group relative glass-card p-6 sm:p-7 flex flex-col h-full overflow-hidden"
    >
      <div className="absolute -top-24 -right-24 w-48 h-48 bg-signal-indigo/20 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

      <div className="flex items-start justify-between gap-3 mb-4 relative">
        <span className="tag-pill">{project.category}</span>
        <span
          className={`text-[11px] px-3 py-1 rounded-full border font-mono ${statusColor[project.status]}`}
        >
          {project.status}
        </span>
      </div>

      <h3 className="font-display text-xl sm:text-2xl font-semibold mb-2 relative">
        {project.title}
      </h3>

      <p className="text-ink-400 text-sm leading-relaxed mb-5 relative line-clamp-3">
        {project.shortDescription}
      </p>

      <div className="flex flex-wrap gap-2 mb-6 relative">
        {project.technologies.slice(0, 4).map((tech) => (
          <span
            key={tech}
            className="text-[11px] font-mono px-2.5 py-1 rounded-md bg-white/5 border border-white/10 text-ink-200"
          >
            {tech}
          </span>
        ))}
        {project.technologies.length > 4 && (
          <span className="text-[11px] font-mono px-2.5 py-1 text-ink-400">
            +{project.technologies.length - 4}
          </span>
        )}
      </div>

      <div className="mt-auto flex items-center justify-between gap-3 relative">
        <button
          onClick={() => onOpen(project)}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-signal-cyan hover:gap-2.5 transition-all"
        >
          View details <ArrowUpRight size={15} />
        </button>

        <div className="flex items-center gap-2">
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${project.title} GitHub repository`}
            className="w-9 h-9 rounded-full border border-white/10 bg-white/5 flex items-center justify-center hover:bg-white/10 hover:border-signal-cyan/40 transition-colors"
          >
            <Github size={15} />
          </a>
          {project.liveDemo && (
            <a
              href={project.liveDemo}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${project.title} live demo`}
              className="w-9 h-9 rounded-full border border-white/10 bg-white/5 flex items-center justify-center hover:bg-white/10 hover:border-signal-cyan/40 transition-colors"
            >
              <ExternalLink size={14} />
            </a>
          )}
        </div>
      </div>
    </motion.article>
  );
}

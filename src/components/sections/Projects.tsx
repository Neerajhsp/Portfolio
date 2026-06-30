import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Github, ExternalLink, CheckCircle2 } from "lucide-react";
import SectionTitle from "../ui/SectionTitle";
import ProjectCard from "../ui/ProjectCard";
import Modal from "../ui/Modal";
import { projects, projectCategories } from "../../data/projects";
import type { Project, ProjectCategory } from "../../types";
import { staggerContainer, viewportOnce } from "../../utils/animations";

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>("All");
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState<Project | null>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return projects.filter((p) => {
      const matchesCategory = activeCategory === "All" || p.category === activeCategory;
      const matchesQuery =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.technologies.some((t) => t.toLowerCase().includes(q)) ||
        p.category.toLowerCase().includes(q);
      return matchesCategory && matchesQuery;
    });
  }, [activeCategory, query]);

  return (
    <section id="projects" className="section-padding relative">
      <div className="section-container">
        <SectionTitle
          eyebrow="Selected Work"
          title="Projects I've"
          highlight="built"
          description="Real, working software — from console-based systems engineered in C++ to modern interfaces in React."
        />

        <div className="flex flex-col md:flex-row gap-4 mb-10">
          <div className="relative flex-1">
            <Search
              size={16}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-ink-400"
            />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by title, technology, or category..."
              className="w-full pl-11 pr-4 py-3 rounded-full bg-white/5 border border-white/10 text-sm placeholder:text-ink-400 focus:border-signal-cyan/50 outline-none transition-colors"
            />
          </div>

          <div className="flex flex-wrap gap-2 overflow-x-auto no-scrollbar">
            {projectCategories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2.5 rounded-full text-xs font-medium whitespace-nowrap border transition-colors ${
                  activeCategory === cat
                    ? "bg-signal-gradient text-white border-transparent"
                    : "bg-white/5 text-ink-400 border-white/10 hover:text-white"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="text-center py-20 text-ink-400">
            No projects match your search. Try a different keyword or category.
          </div>
        ) : (
          <motion.div
            variants={staggerContainer(0.1)}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {filtered.map((project) => (
              <ProjectCard key={project.id} project={project} onOpen={setSelected} />
            ))}
          </motion.div>
        )}
      </div>

      <Modal isOpen={!!selected} onClose={() => setSelected(null)}>
        <AnimatePresence mode="wait">
          {selected && (
            <div>
              <div className="flex flex-wrap items-center gap-2 mb-4">
                <span className="tag-pill">{selected.category}</span>
                <span className="tag-pill border-signal-cyan/30 text-signal-cyan">
                  {selected.status}
                </span>
                <span className="tag-pill">{selected.date}</span>
                <span className="tag-pill">{selected.difficulty}</span>
              </div>

              <h3 className="font-display text-2xl sm:text-3xl font-semibold mb-4 pr-8">
                {selected.title}
              </h3>

              <p className="text-ink-200 leading-relaxed mb-6">
                {selected.longDescription}
              </p>

              <h4 className="font-display text-sm font-semibold uppercase tracking-wider text-ink-200 mb-3">
                Tech Stack
              </h4>
              <div className="flex flex-wrap gap-2 mb-6">
                {selected.technologies.map((tech) => (
                  <span key={tech} className="tag-pill">
                    {tech}
                  </span>
                ))}
              </div>

              <h4 className="font-display text-sm font-semibold uppercase tracking-wider text-ink-200 mb-3">
                Key Features
              </h4>
              <ul className="grid sm:grid-cols-2 gap-2.5 mb-8">
                {selected.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-start gap-2 text-sm text-ink-400"
                  >
                    <CheckCircle2 size={15} className="text-signal-cyan mt-0.5 shrink-0" />
                    {feature}
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-3">
                <a
                  href={selected.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-base-700 border border-white/10 text-sm font-medium hover:bg-base-600 transition-colors"
                >
                  <Github size={16} /> View on GitHub
                </a>
                {selected.liveDemo && (
                  <a
                    href={selected.liveDemo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-signal-gradient text-sm font-medium text-white shadow-glow"
                  >
                    <ExternalLink size={16} /> Live Demo
                  </a>
                )}
              </div>
            </div>
          )}
        </AnimatePresence>
      </Modal>
    </section>
  );
}

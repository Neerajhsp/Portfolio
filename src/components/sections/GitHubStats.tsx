import { motion } from "framer-motion";
import { Github, Users, BookMarked, Star, GitFork, ExternalLink } from "lucide-react";
import SectionTitle from "../ui/SectionTitle";
import Button from "../ui/Button";
import { useGitHubStats } from "../../hooks/useGitHubStats";
import { GITHUB_USERNAME } from "../../utils/constants";
import { formatNumber } from "../../utils/helpers";
import { slideUp, staggerContainer, viewportOnce } from "../../utils/animations";

export default function GitHubStats() {
  const { user, repos, loading, error } = useGitHubStats();

  const stats = [
    { icon: BookMarked, label: "Public Repos", value: user?.public_repos },
    { icon: Users, label: "Followers", value: user?.followers },
    { icon: Users, label: "Following", value: user?.following },
  ];

  return (
    <section id="github" className="section-padding relative">
      <div className="section-container">
        <SectionTitle
          eyebrow="Open Source"
          title="GitHub"
          highlight="activity"
          description="Live stats pulled directly from my GitHub profile — repositories, followers, and recent work."
        />

        {loading && (
          <div className="text-center text-ink-400 py-10 font-mono text-sm">
            Fetching GitHub data...
          </div>
        )}

        {error && !loading && (
          <div className="text-center text-ink-400 py-10 text-sm">
            Couldn't load live GitHub data right now. View the profile directly on{" "}
            <a
              href={`https://github.com/${GITHUB_USERNAME}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-signal-cyan underline"
            >
              GitHub
            </a>
            .
          </div>
        )}

        {!loading && !error && user && (
          <>
            <motion.div
              variants={slideUp}
              initial="hidden"
              whileInView="visible"
              viewport={viewportOnce}
              className="glass-card p-6 sm:p-8 flex flex-col sm:flex-row items-center gap-6 mb-10"
            >
              <img
                src={user.avatar_url}
                alt={user.name ?? user.login}
                className="w-24 h-24 rounded-full border-2 border-signal-cyan/40"
                loading="lazy"
              />
              <div className="flex-1 text-center sm:text-left">
                <h3 className="font-display text-xl font-semibold">
                  {user.name ?? user.login}
                </h3>
                <p className="text-ink-400 text-sm font-mono">@{user.login}</p>
                {user.bio && (
                  <p className="text-ink-400 text-sm mt-2 max-w-md">{user.bio}</p>
                )}
              </div>
              <Button
                as="a"
                href={user.html_url}
                target="_blank"
                rel="noopener noreferrer"
                icon={<Github size={16} />}
                variant="secondary"
              >
                View Profile
              </Button>
            </motion.div>

            <motion.div
              variants={staggerContainer(0.1)}
              initial="hidden"
              whileInView="visible"
              viewport={viewportOnce}
              className="grid grid-cols-3 gap-4 mb-12"
            >
              {stats.map(({ icon: Icon, label, value }) => (
                <motion.div
                  key={label}
                  variants={slideUp}
                  className="glass-card p-5 sm:p-6 text-center"
                >
                  <Icon size={20} className="mx-auto text-signal-cyan mb-2" />
                  <p className="font-display text-2xl sm:text-3xl font-semibold">
                    {value !== undefined ? formatNumber(value) : "—"}
                  </p>
                  <p className="text-ink-400 text-xs mt-1">{label}</p>
                </motion.div>
              ))}
            </motion.div>

            {repos.length > 0 && (
              <>
                <h3 className="font-display text-lg font-semibold mb-5">
                  Latest Repositories
                </h3>
                <motion.div
                  variants={staggerContainer(0.08)}
                  initial="hidden"
                  whileInView="visible"
                  viewport={viewportOnce}
                  className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5"
                >
                  {repos.map((repo) => (
                    <motion.a
                      key={repo.id}
                      variants={slideUp}
                      whileHover={{ y: -6 }}
                      href={repo.html_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="glass-card p-5 flex flex-col h-full group"
                    >
                      <div className="flex items-start justify-between mb-2">
                        <span className="font-display text-sm font-semibold group-hover:text-signal-cyan transition-colors line-clamp-1">
                          {repo.name}
                        </span>
                        <ExternalLink size={14} className="text-ink-400 shrink-0" />
                      </div>
                      <p className="text-ink-400 text-xs leading-relaxed line-clamp-2 mb-4 flex-1">
                        {repo.description ?? "No description provided."}
                      </p>
                      <div className="flex items-center gap-4 text-xs text-ink-400">
                        {repo.language && (
                          <span className="flex items-center gap-1.5">
                            <span className="w-2 h-2 rounded-full bg-signal-indigo" />
                            {repo.language}
                          </span>
                        )}
                        <span className="flex items-center gap-1">
                          <Star size={12} /> {repo.stargazers_count}
                        </span>
                        <span className="flex items-center gap-1">
                          <GitFork size={12} /> {repo.forks_count}
                        </span>
                      </div>
                    </motion.a>
                  ))}
                </motion.div>
              </>
            )}
          </>
        )}
      </div>
    </section>
  );
}

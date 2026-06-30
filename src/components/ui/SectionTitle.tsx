import { motion } from "framer-motion";
import { slideUp, viewportOnce } from "../../utils/animations";

interface SectionTitleProps {
  eyebrow: string;
  title: string;
  highlight?: string;
  description?: string;
  align?: "left" | "center";
}

export default function SectionTitle({
  eyebrow,
  title,
  highlight,
  description,
  align = "center",
}: SectionTitleProps) {
  return (
    <motion.div
      variants={slideUp}
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
      className={`max-w-2xl mb-14 sm:mb-16 ${
        align === "center" ? "mx-auto text-center" : "text-left"
      }`}
    >
      <span className="eyebrow">{eyebrow}</span>
      <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-semibold mt-3 leading-tight">
        {title}{" "}
        {highlight && <span className="heading-gradient">{highlight}</span>}
      </h2>
      {description && (
        <p className="text-ink-400 mt-4 text-base sm:text-lg leading-relaxed">
          {description}
        </p>
      )}
    </motion.div>
  );
}

import { motion } from "framer-motion";
import { Award } from "lucide-react";
import type { Certification } from "../../types";
import { zoomIn } from "../../utils/animations";

interface CertificateCardProps {
  certification: Certification;
}

export default function CertificateCard({ certification }: CertificateCardProps) {
  return (
    <motion.div
      variants={zoomIn}
      whileHover={{ y: -6 }}
      transition={{ duration: 0.3 }}
      className="glass-card p-6 sm:p-7 relative overflow-hidden group h-full flex flex-col"
    >
      <div className="absolute -bottom-16 -left-16 w-40 h-40 bg-signal-amber/10 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

      <div className="w-12 h-12 rounded-xl bg-amber-gradient flex items-center justify-center mb-5 shadow-glow relative">
        <Award size={22} className="text-white" />
      </div>

      <h3 className="font-display text-lg font-semibold mb-1 relative">
        {certification.title}
      </h3>
      <p className="text-signal-cyan text-xs font-mono mb-3 relative">
        {certification.issuer}
      </p>
      <p className="text-ink-400 text-sm leading-relaxed relative">
        {certification.description}
      </p>
    </motion.div>
  );
}

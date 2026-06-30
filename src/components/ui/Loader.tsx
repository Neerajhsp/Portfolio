import { motion, AnimatePresence } from "framer-motion";

interface LoaderProps {
  show: boolean;
}

export default function Loader({ show }: LoaderProps) {
  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-base-900"
        >
          <div className="flex flex-col items-center gap-6">
            <div className="relative w-16 h-16">
              <motion.span
                className="absolute inset-0 rounded-full border-2 border-signal-indigo/30"
                animate={{ rotate: 360 }}
                transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
              />
              <motion.span
                className="absolute inset-0 rounded-full border-t-2 border-signal-cyan"
                animate={{ rotate: 360 }}
                transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
              />
              <span className="absolute inset-0 flex items-center justify-center font-display text-xs text-ink-200">
                NK
              </span>
            </div>
            <p className="font-mono text-xs tracking-[0.3em] text-ink-400 uppercase">
              Loading portfolio
            </p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

import { Moon, Sun } from "lucide-react";
import { motion } from "framer-motion";
import { useTheme } from "../../hooks/useTheme";

export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();

  return (
    <motion.button
      onClick={toggleTheme}
      whileTap={{ scale: 0.9 }}
      aria-label="Toggle theme"
      className="relative w-11 h-11 rounded-full border border-white/10 bg-white/5 flex items-center justify-center hover:border-signal-cyan/50 transition-colors"
    >
      <motion.div
        key={theme}
        initial={{ rotate: -90, opacity: 0 }}
        animate={{ rotate: 0, opacity: 1 }}
        transition={{ duration: 0.3 }}
      >
        {theme === "dark" ? (
          <Sun size={18} className="text-signal-amber" />
        ) : (
          <Moon size={18} className="text-signal-indigo" />
        )}
      </motion.div>
    </motion.button>
  );
}

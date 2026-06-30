import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Home, ArrowLeft } from "lucide-react";
import Button from "../components/ui/Button";

export default function NotFound() {
  return (
    <main className="min-h-screen flex items-center justify-center relative overflow-hidden px-5">
      <div className="absolute inset-0 bg-grid opacity-50 [mask-image:radial-gradient(ellipse_at_center,black,transparent_70%)]" />
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-96 h-96 bg-signal-indigo/20 rounded-full blur-[120px]" />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="relative text-center max-w-md"
      >
        <h1 className="font-display text-7xl sm:text-8xl font-bold heading-gradient">
          404
        </h1>
        <p className="font-display text-xl font-semibold mt-4">
          This route doesn't compile
        </p>
        <p className="text-ink-400 text-sm mt-3 leading-relaxed">
          The page you're looking for either moved, never existed, or threw an
          unhandled exception. Let's get you back to safety.
        </p>

        <div className="flex flex-wrap gap-4 justify-center mt-8">
          <Link to="/">
            <Button icon={<Home size={16} />} variant="primary">
              Back Home
            </Button>
          </Link>
          <Button
            icon={<ArrowLeft size={16} />}
            variant="secondary"
            onClick={() => window.history.back()}
          >
            Go Back
          </Button>
        </div>
      </motion.div>
    </main>
  );
}

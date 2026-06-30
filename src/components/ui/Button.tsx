import { type ButtonHTMLAttributes, type ReactNode } from "react";
import { motion } from "framer-motion";
import { cn } from "../../utils/helpers";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost" | "outline";
  size?: "sm" | "md" | "lg";
  icon?: ReactNode;
  iconPosition?: "left" | "right";
  as?: "button" | "a";
  href?: string;
  target?: string;
  rel?: string;
}

const variants = {
  primary:
    "bg-signal-gradient text-white shadow-glow hover:shadow-glow-cyan border border-transparent",
  secondary:
    "bg-base-700 text-ink-50 border border-white/10 hover:bg-base-600",
  ghost: "bg-transparent text-ink-200 hover:text-white hover:bg-white/5",
  outline:
    "bg-transparent border border-signal-indigo/50 text-ink-50 hover:border-signal-cyan hover:text-signal-cyan",
};

const sizes = {
  sm: "px-4 py-2 text-sm",
  md: "px-6 py-3 text-sm",
  lg: "px-8 py-4 text-base",
};

export default function Button({
  variant = "primary",
  size = "md",
  icon,
  iconPosition = "left",
  as = "button",
  href,
  target,
  rel,
  className,
  children,
  ...rest
}: ButtonProps) {
  const classes = cn(
    "inline-flex items-center justify-center gap-2 rounded-full font-medium tracking-wide transition-all duration-300 select-none",
    variants[variant],
    sizes[size],
    className
  );

  const content = (
    <>
      {icon && iconPosition === "left" && <span className="shrink-0">{icon}</span>}
      <span>{children}</span>
      {icon && iconPosition === "right" && <span className="shrink-0">{icon}</span>}
    </>
  );

  const motionProps = {
    whileHover: { y: -2, scale: 1.02 },
    whileTap: { scale: 0.96 },
    transition: { duration: 0.2 },
  };

  if (as === "a" && href) {
    return (
      <motion.a
        href={href}
        target={target}
        rel={rel}
        className={classes}
        {...motionProps}
      >
        {content}
      </motion.a>
    );
  }

  return (
    <motion.button className={classes} {...motionProps} {...(rest as any)}>
      {content}
    </motion.button>
  );
}

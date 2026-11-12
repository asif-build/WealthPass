import React from "react";
import { useScrollReveal } from "../../hooks/useScrollReveal";

interface ScrollRevealProps {
  children: React.ReactNode;
  delay?: number;
  distance?: number;
  duration?: number;
  threshold?: number;
  className?: string;
  as?: React.ElementType;
}

/**
 * ScrollReveal
 *
 * Smooth, editorial entrance container.
 * - Fades in and translates upward gently (default 20px).
 * - Fires once when scrolled into view.
 * - Stays visible when scrolling back up (no jumpy restarts).
 * - Fully accessible and compliant with prefers-reduced-motion.
 */
export const ScrollReveal: React.FC<ScrollRevealProps> = ({
  children,
  delay = 0,
  distance = 20,
  duration = 550,
  threshold = 0.12,
  className = "",
  as: Component = "div",
}) => {
  const { ref, isRevealed } = useScrollReveal<HTMLDivElement>({
    threshold,
    delay,
    once: true,
  });

  return (
    <Component
      ref={ref}
      className={className}
      style={{
        opacity: isRevealed ? 1 : 0,
        transform: isRevealed ? "translate3d(0, 0, 0)" : `translate3d(0, ${distance}px, 0)`,
        transition: `opacity ${duration}ms cubic-bezier(0.16, 1, 0.3, 1), transform ${duration}ms cubic-bezier(0.16, 1, 0.3, 1)`,
        willChange: isRevealed ? "auto" : "opacity, transform",
      }}
    >
      {children}
    </Component>
  );
};

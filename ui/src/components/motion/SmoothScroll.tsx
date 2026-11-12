import { useEffect, useRef } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "lenis/dist/lenis.css";

// Register ScrollTrigger plugin with GSAP
if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

let globalLenisInstance: Lenis | null = null;

export const getSmoothScroller = (): Lenis | null => globalLenisInstance;

/**
 * Smoothly scrolls to a target element or offset using the global smooth scroller
 */
export const smoothScrollTo = (
  target: string | HTMLElement | number,
  options?: { offset?: number; duration?: number; immediate?: boolean }
) => {
  if (globalLenisInstance) {
    globalLenisInstance.scrollTo(target, options);
  } else if (typeof window !== "undefined") {
    if (typeof target === "number") {
      window.scrollTo({ top: target, behavior: options?.immediate ? "auto" : "smooth" });
    } else {
      const el = typeof target === "string" ? document.querySelector(target) : target;
      if (el) {
        el.scrollIntoView({ behavior: options?.immediate ? "auto" : "smooth" });
      }
    }
  }
};

interface SmoothScrollProps {
  children: React.ReactNode;
  currentPath?: string;
}

/**
 * SmoothScroll component wraps the entire application and equips
 * every page with buttery momentum scrolling integrated with GSAP ScrollTrigger.
 */
export const SmoothScroll: React.FC<SmoothScrollProps> = ({ children, currentPath }) => {
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    // Disable native browser scroll restoration to prevent jumps
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }

    // 1. Initialize Lenis Smooth Scroller with natural luxury inertia
    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // Exponential ease-out
      orientation: "vertical",
      gestureOrientation: "vertical",
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 1.5,
      infinite: false,
    });

    lenisRef.current = lenis;
    globalLenisInstance = lenis;

    // 2. Synchronize Lenis scroll updates with GSAP ScrollTrigger
    lenis.on("scroll", () => {
      ScrollTrigger.update();
    });

    // 3. Drive Lenis updates directly through GSAP's high-precision RAF ticker
    const tickerUpdate = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(tickerUpdate);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tickerUpdate);
      lenis.destroy();
      lenisRef.current = null;
      globalLenisInstance = null;
    };
  }, []);

  // Reset scroll smoothly to top on every page navigation
  useEffect(() => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { immediate: true });
    }
  }, [currentPath]);

  return <>{children}</>;
};

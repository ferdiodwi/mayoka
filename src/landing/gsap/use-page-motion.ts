import { useEffect, type RefObject } from "react";
import gsap from "gsap";

export function usePageMotion(rootRef: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const root = rootRef.current;
    if (!root || !("IntersectionObserver" in window)) return;

    const motion = gsap.matchMedia();
    motion.add("(prefers-reduced-motion: no-preference)", () => {
      const observer = new IntersectionObserver((entries) => {
        for (const { target, isIntersecting } of entries) {
          if (!isIntersecting) continue;
          observer.unobserve(target);
          gsap.from(target, {
            opacity: 0.25,
            y: 14,
            duration: 0.55,
            ease: "power3.out",
            clearProps: "opacity,transform",
          });
        }
      });
      const elements = root.querySelectorAll("[data-reveal]");
      elements.forEach(element => observer.observe(element));
      return () => {
        observer.disconnect();
        gsap.killTweensOf(elements);
        gsap.set(elements, { clearProps: "opacity,transform" });
      };
    });
    return () => motion.revert();
  }, [rootRef]);
}

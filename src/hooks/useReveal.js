import { useEffect, useRef } from "react";

// Adds the `is-visible` class to an element once it scrolls into view.
// Pairs with the .reveal / .reveal.is-visible classes in global.css.
export default function useReveal(options) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) {
      el.classList.add("is-visible");
      el.closest(".section")?.classList.add("section--entered");
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add("is-visible");
          el.closest(".section")?.classList.add("section--entered");
          observer.unobserve(el);
        }
      },
      { threshold: 0.08, ...options }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [options]);

  return ref;
}

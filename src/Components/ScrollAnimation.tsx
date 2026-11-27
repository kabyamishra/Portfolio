import { useEffect } from "react";

export default function ScrollReveal() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const container =
      document.querySelector<HTMLElement>(".page-container") ||
      document.querySelector<HTMLElement>("main");
    if (!container) return;

    const matched = Array.from(
      container.querySelectorAll<HTMLElement>(
        "section, .profile-section, .github-section, .content-section, .contact-section, .quote-section, .footer-wrap, .project-card, .skill-category, .contact-row"
      )
    );

    const rawItems =
      matched.length > 0
        ? matched
        : (Array.from(container.children) as HTMLElement[]);

    const items = Array.from(new Set(rawItems)).filter(
      (el) =>
        !el.classList.contains("hero") &&
        !el.classList.contains("section-divider") &&
        !el.querySelector(".hero-art")
    );

    if (items.length === 0) return;

    const limit = window.innerHeight * 0.88;
    const pending: HTMLElement[] = [];

    items.forEach((el) => {
      if (el.getBoundingClientRect().top > limit) {
        el.setAttribute("data-reveal", "hidden");
        pending.push(el);
      }
    });

    if (pending.length === 0) return;

    const timers: number[] = [];
    let rafId = 0;

    const revealElement = (el: HTMLElement, delayMs: number) => {
      el.style.transitionDelay = `${delayMs}ms`;
      el.setAttribute("data-reveal", "shown");
      timers.push(
        window.setTimeout(() => {
          el.removeAttribute("data-reveal");
          el.style.transitionDelay = "";
        }, 950 + delayMs)
      );
    };

    const io = new IntersectionObserver(
      (entries) => {
        let order = 0;
        entries.forEach((entry) => {
          const el = entry.target as HTMLElement;
          if (!entry.isIntersecting && entry.boundingClientRect.top > 0) return;
          io.unobserve(el);
          revealElement(el, order * 85);
          order += 1;
        });
      },
      { threshold: 0.01, rootMargin: "0px 0px -36px 0px" }
    );

    rafId = requestAnimationFrame(() => {
      pending.forEach((el) => io.observe(el));
    });

    return () => {
      cancelAnimationFrame(rafId);
      io.disconnect();
      timers.forEach((id) => window.clearTimeout(id));
      items.forEach((el) => {
        el.removeAttribute("data-reveal");
        el.style.transitionDelay = "";
      });
    };
  }, []);

  return null;
}
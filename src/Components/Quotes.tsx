import { useEffect, useRef, useState } from "react";

const quotes = [
  {
    text: "The only way to do great work is to love what you do.",
    author: "Steve Jobs",
  },
  {
    text: "Talk is cheap. Show me the code.",
    author: "Linus Torvalds",
  },
  {
    text: "The best way to predict the future is to invent it.",
    author: "Alan Kay",
  },
  {
    text: "A journey of a thousand miles begins with a single step.",
    author: "Lao Tzu",
  },
  {
    text: "Well done is better than well said.",
    author: "Benjamin Franklin",
  },
  {
    text: "Any sufficiently advanced technology is indistinguishable from magic.",
    author: "Arthur C. Clarke",
  },
];

const TYPE_SPEED = 55; // ms per character
const HOLD_TIME = 4000; // ms to keep the finished quote on screen

export default function Quotes() {
  const sectionRef = useRef<HTMLElement>(null);
  const [inView, setInView] = useState(false);
  const [index, setIndex] = useState(0);
  const [typed, setTyped] = useState(0);

  const reducedMotion =
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const { text, author } = quotes[index];
  const shown = reducedMotion ? text.length : typed;
  const done = shown >= text.length;

  // Start writing once the section is visible
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.4 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Type the quote, hold it, then move to the next one
  useEffect(() => {
    if (!inView) return;

    if (!done) {
      const t = setTimeout(() => setTyped((c) => c + 1), TYPE_SPEED);
      return () => clearTimeout(t);
    }

    const t = setTimeout(() => {
      setIndex((i) => (i + 1) % quotes.length);
      setTyped(0);
    }, HOLD_TIME);
    return () => clearTimeout(t);
  }, [inView, typed, done]);

  return (
    <section ref={sectionRef} className="content-section quote-section">
      <span className="eyebrow">WORDS TO BUILD BY / 07</span>

      <blockquote className="quote-block">
        <p className="quote-text">
          <span>“{text.slice(0, shown)}</span>
          {!done && <span className="quote-caret" />}
          <span className="quote-ghost">
            {text.slice(shown)}”
          </span>
        </p>

        <footer className={`quote-author ${done ? "show" : ""}`}>
          — {author}
        </footer>
      </blockquote>
    </section>
  );
}
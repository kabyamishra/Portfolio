import { useEffect, useState, type MouseEvent } from "react";
import Navbar from "./Components/Navbar";
import Hero from "./Components/Hero";
import Profile from "./Components/Profile";
import GitHubHeatmap from "./Components/GitHubHeatmap";
import About from "./Components/About";
import Skills from "./Components/Skills";
import Projects from "./Components/Projects";
import Quotes from "./Components/Quotes";
import Contact from "./Components/Contact";
import SectionTracker from "./Components/SectionTracker";
import Footer from "./Components/Footer";
import ScrollReveal from "./Components/ScrollAnimation";
import SakuraCorner from "./Components/SakuraCorner";
import kmLogo from "./assets/km-logo.png";
import "./App.css";

function App() {
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  const [wipeActive, setWipeActive] = useState(false);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  const handleToggleTheme = (e: MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;

    document.documentElement.style.setProperty("--wipe-x", `${x}px`);
    document.documentElement.style.setProperty("--wipe-y", `${y}px`);

    const nextTheme = theme === "dark" ? "light" : "dark";
    setWipeActive(true);
    window.setTimeout(() => setWipeActive(false), 5000);

    const doc = document as Document & {
      startViewTransition?: (cb: () => void) => void;
    };

    if (typeof doc.startViewTransition === "function") {
      doc.startViewTransition(() => {
        setTheme(nextTheme);
        document.documentElement.setAttribute("data-theme", nextTheme);
      });
    } else {
      setTheme(nextTheme);
    }
  };

  return (
    <div className={`app ${wipeActive ? "is-theme-wiping" : ""}`} id="home">
      <ScrollReveal />
      <SakuraCorner />
      <Navbar
        theme={theme}
        onToggleTheme={handleToggleTheme}
        logoSrc={kmLogo}
      />
      <SectionTracker />

      <main className="page-container">
        <Hero />
        <Profile />
        <About />
        <GitHubHeatmap />
        <Skills />
        <Projects />
        <Contact />
        <Quotes />
        <Footer />
      </main>
    </div>
  );
}

export default App;
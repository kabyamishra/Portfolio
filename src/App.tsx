import { useEffect, useState } from "react";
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
  const [isSwitching, setIsSwitching] = useState(false);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  const handleToggleTheme = () => {
    const nextTheme = theme === "dark" ? "light" : "dark";
    setIsSwitching(true);
    window.setTimeout(() => setIsSwitching(false), 380);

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
    <div className={`app ${isSwitching ? "is-theme-switching" : ""}`} id="home">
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
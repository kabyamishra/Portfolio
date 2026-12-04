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
import { AnalyticsSection } from './Components/AnalyticsSection';
import ScrollReveal from "./Components/ScrollAnimation";
import "./App.css";

function App() {
  return (
    <div className="app" id="home">
      <ScrollReveal />
      <Navbar />
      <SectionTracker />

      <main className="page-container">
        <Hero />
        <Profile />
        <About />
        <GitHubHeatmap />
        <Skills />
        <Projects />
        <AnalyticsSection />
        <Contact />
        <Quotes />
        <Footer />
      </main>
    </div>
  );
}

export default App;
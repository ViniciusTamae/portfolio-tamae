import { Analytics } from "@vercel/analytics/react";
import { Header } from "../components/layout/Header";
import { Footer } from "../components/layout/Footer";
import { Hero } from "../features/portfolio/sections/Hero";
import { About } from "../features/portfolio/sections/About";
import { Skills } from "../features/portfolio/sections/Skills";
import { Experience } from "../features/portfolio/sections/Experience";
import { Hackathon } from "../features/portfolio/sections/Hackathon";
import { Projects } from "../features/portfolio/sections/Projects";
import { Contact } from "../features/portfolio/sections/Contact";
import { ChatWidget } from "../features/leticia/ChatWidget";
import { useScrollReveal } from "../features/portfolio/hooks/useScrollReveal";

function App() {
  useScrollReveal();

  return (
    <>
      <Header />
      <main id="main-content" tabIndex={-1}>
        <Hero />
        <About />
        <Projects />
        <Experience />
        <Skills />
        <Hackathon />
        <Contact />
      </main>
      <Footer />
      <ChatWidget />
      <Analytics />
    </>
  );
}

export default App;

import { Analytics } from "@vercel/analytics/react";
import { useRef } from "react";
import { Footer } from "../components/layout/Footer";
import { Header } from "../components/layout/Header";
import { ChatWidget } from "../features/leticia/ChatWidget";
import { LeticiaProvider } from "../features/leticia/LeticiaContext";
import { useScrollRefresh } from "../features/portfolio/hooks/useMotion";
import { About } from "../features/portfolio/sections/About";
import { Contact } from "../features/portfolio/sections/Contact";
import { Experience } from "../features/portfolio/sections/Experience";
import { Hackathon } from "../features/portfolio/sections/Hackathon";
import { Hero } from "../features/portfolio/sections/Hero";
import { Projects } from "../features/portfolio/sections/Projects";
import { Skills } from "../features/portfolio/sections/Skills";

function App() {
  const mainRef = useRef<HTMLElement>(null);
  useScrollRefresh(mainRef);

  return (
    <LeticiaProvider>
      <Header />
      <main id="main-content" tabIndex={-1} ref={mainRef}>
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
    </LeticiaProvider>
  );
}

export default App;

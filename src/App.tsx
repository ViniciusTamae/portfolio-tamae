import { Analytics } from "@vercel/analytics/react";
import { Header } from "./components/layout/Header";
import { Footer } from "./components/layout/Footer";
import { Hero } from "./components/sections/Hero";
import { About } from "./components/sections/About";
import { Skills } from "./components/sections/Skills";
import { Experience } from "./components/sections/Experience";
import { Hackathon } from "./components/sections/Hackathon";
import { Projects } from "./components/sections/Projects";
import { Contact } from "./components/sections/Contact";
import { ChatWidget } from "./components/chat/ChatWidget";
import { useScrollReveal } from "./hooks/useScrollReveal";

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

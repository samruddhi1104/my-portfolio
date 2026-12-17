import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
// import Marquee from "./components/Marquee";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Interests from "./components/Interests";
import Contact from "./components/Contact";
import Reveal from "./components/Reveal";
import Journey from "./components/Journey";


export default function Home() {
  return (
    <main className="mx-auto max-w-7xl px-6">
      {/* <div className="progress" /> */}
      
      <Navbar />
      <Hero />
      {/* <Marquee /> */}
      <Reveal><About /></Reveal>
      <Reveal><Skills /></Reveal>
      <Reveal><Projects /></Reveal>
      {/* <Reveal><Interests /></Reveal> */}
       <Reveal><Journey /></Reveal>
      <Reveal><Contact /></Reveal>
     
      {/* <Projects />
      <Skills />
      <About />
      <Contact />
      < Reveal /> */}
    </main>
                       
  );
}
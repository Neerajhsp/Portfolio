import Hero from "../components/sections/Hero";
import About from "../components/sections/About";
import Education from "../components/sections/Education";
import Skills from "../components/sections/Skills";
import Projects from "../components/sections/Projects";
import Certifications from "../components/sections/Certifications";
import GitHubStats from "../components/sections/GitHubStats";
import Resume from "../components/sections/Resume";
import Contact from "../components/sections/Contact";

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <Education />
      <Skills />
      <Projects />
      <Certifications />
      <GitHubStats />
      <Resume />
      <Contact />
    </>
  );
}

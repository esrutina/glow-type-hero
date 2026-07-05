import { ThemeProvider } from "./components/theme-provider";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { About } from "./components/About";
import { Skills } from "./components/Skills";
import { Projects } from "./components/Projects";
import { Process } from "./components/Process";
import { Experience } from "./components/Experience";
import { Education } from "./components/Education";
import { WhyWorkWithMe } from "./components/WhyWorkWithMe";
import { Contact } from "./components/Contact";

function App() {
  return (
    <ThemeProvider defaultTheme="dark" storageKey="vite-ui-theme">
      <Header />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Process />
        <Experience />
        <Education />
        <WhyWorkWithMe />
        <Contact />
      </main>
    </ThemeProvider>
  );
}

export default App;

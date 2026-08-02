import Nav from "../components/Nav";
import Hero from "../components/Hero";
import About from "../components/About";
import Skills from "../components/Skills";
import Services from "../components/Services";
import Work from "../components/Work";
import Experience from "../components/Experience";
import Contact from "../components/Contact";
import Footer from "../components/Footer";

export default function Home() {
  return (
    <main className="bg-paper min-h-screen">
      <Nav />
      <Hero />
      <About />
      <Skills />
      <Services />
      <Work />
      <Experience />
      <Contact />
      <Footer />
    </main>
  );
}

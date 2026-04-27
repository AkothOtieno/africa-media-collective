import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Consultants from "@/components/Consultants";
import Services from "@/components/Services";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import ScrollReveal from "@/components/ScrollReveal";

export default function Home() {
  return (
    <>
      <ScrollReveal />
      <Navigation />
      <main>
        <Hero />
        <About />
        <Consultants />
        <Services />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

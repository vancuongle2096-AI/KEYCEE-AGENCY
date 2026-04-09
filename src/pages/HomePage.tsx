import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Services from "../components/Services";
import USPs from "../components/USPs";
import CaseStudies from "../components/CaseStudies";
import Contact from "../components/Contact";
import Footer from "../components/Footer";
import { useEffect } from "react";

export default function HomePage() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-background text-white selection:bg-cyan-accent/30 selection:text-cyan-accent">
      <Navbar />
      <main>
        <Hero />
        <Services />
        <USPs />
        <CaseStudies />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

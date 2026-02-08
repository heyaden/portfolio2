import { useState, useEffect } from "react";
import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Projects from "@/components/Projects";
import Media from "@/components/Media";
import Capabilities from "@/components/Capabilities";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import LoadingScreen from "@/components/LoadingScreen";
import OrangeAmbience from "@/components/OrangeAmbience";

const Index = () => {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2500);

    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <LoadingScreen isLoading={isLoading} />
      <div className="min-h-screen bg-background text-foreground relative">
        <OrangeAmbience />
        <Navigation />
        <main className="relative z-10">
          <Hero />
          <About />
          <Projects />
          <Media />
          <Capabilities />
          <Contact />
        </main>
        <Footer className="relative z-10" />
      </div>
    </>
  );
};

export default Index;

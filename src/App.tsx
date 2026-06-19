import { useRef } from "react";
import Scene from "./components/three/Scene";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Stats from "./components/Stats";
import FeaturedCards from "./components/FeaturedCards";
import Showcase from "./components/Showcase";
import Services from "./components/Services";
import Grading from "./components/Grading";
import Rarities from "./components/Rarities";
import Events from "./components/Events";
import Testimonials from "./components/Testimonials";
import CTA from "./components/CTA";
import Footer from "./components/Footer";
import { useMouse } from "./hooks/useMouse";
import { useScrollProgress } from "./hooks/useScrollProgress";

const App = (): JSX.Element => {
  const showcaseRef = useRef<HTMLElement>(null);
  const mouseRef = useMouse();
  const scrollRef = useScrollProgress(showcaseRef);

  return (
    <div className="relative">
      {/* Canvas 3D fixed di belakang seluruh konten (tidak menghalangi scroll/klik) */}
      <div className="fixed inset-0 -z-10 pointer-events-none">
        <Scene scrollRef={scrollRef} mouseRef={mouseRef} />
      </div>

      {/* Konten halaman */}
      <div className="relative z-10">
        <Navbar />
        <Hero />
        <About />
        <Stats />
        <FeaturedCards />
        <Showcase ref={showcaseRef} />
        <Services />
        <Grading />
        <Rarities />
        <Events />
        <Testimonials />
        <CTA />
        <Footer />
      </div>
    </div>
  );
};

export default App;

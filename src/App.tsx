import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Stats from "./components/Stats";
import About from "./components/About";
import Materials from "./components/Materials";
import Gallery from "./components/Gallery";
import Outputs from "./components/Outputs";
import Benefits from "./components/Benefits";
import Method from "./components/Method";
import Pricing from "./components/Pricing";
import FAQ from "./components/FAQ";
import CTA from "./components/CTA";
import Footer from "./components/Footer";
import FloatingWA from "./components/FloatingWA";

export default function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-yellow-50 overflow-x-hidden">
      <Navbar />
      <Hero />
      <Stats />
      <About />
      <Materials />
      <Gallery />
      <Outputs />
      <Method />
      <Benefits />
      <Pricing />
      <FAQ />
      <CTA />
      <Footer />
      <FloatingWA />
    </div>
  );
}

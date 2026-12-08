import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import ServicesSection from "./components/ServicesSection";
import BreedingProtocol from "./components/BreedingProtocol";
import ProofGallery from "./components/ProofGallery";
import ProfessionalsSection from "./components/ProfessionalsSection";
import ContactSection from "./components/ContactSection";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <ServicesSection />
        <BreedingProtocol />
        <ProofGallery />
        {/* <ProfessionalsSection /> */}
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}

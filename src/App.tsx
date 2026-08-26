/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import AcademyOverview from "./components/AcademyOverview";
import AcademyDetails from "./components/AcademyDetails";
import Services from "./components/Services";
import Testimonials from "./components/Testimonials";
import Gallery from "./components/Gallery";
import FAQ from "./components/FAQ";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import WhatsAppButton from "./components/WhatsAppButton";

export default function App() {
  const [showAcademyDetails, setShowAcademyDetails] = useState(false);

  return (
    <div className="min-h-screen bg-obsidian selection:bg-[#C5A000] selection:text-obsidian">
      <Navbar />
      
      {showAcademyDetails ? (
        <main className="pt-16 md:pt-20">
          <AcademyDetails onBack={() => {
            setShowAcademyDetails(false);
            window.scrollTo(0, 0);
          }} />
        </main>
      ) : (
        <main>
          <Hero />
          <About />
          <AcademyOverview onLearnMore={() => {
            setShowAcademyDetails(true);
            window.scrollTo(0, 0);
          }} />
          <Services />
          <Testimonials />
          <Gallery />
          <FAQ />
          <Contact />
        </main>
      )}
      
      <WhatsAppButton />
      <Footer />
    </div>
  );
}

import React from "react";
import Hero from "./components/Hero";
import WhyChooseUs from "./components/WhyChooseUs";
import ProgramsSplit from "./components/ProgramsSplit";
import Stats from "./components/Stats";
import Pricing from "./components/Pricing";
import StorySection from "./components/StorySection";
import ContactHub from "./components/ContactHub";
import Footer from "./components/Footer";


function App() {
  return (
    <>
      <Hero />
      {/* <Features /> */}
      <section id="about">
      <WhyChooseUs />
      </section>

      <section id="work">

      <ProgramsSplit />
      </section>
      <Stats />
      <Pricing />
      <StorySection />
      <section id="contact">
      <ContactHub />
      </section>
      <Footer />

    </>
  );
}

export default App; 
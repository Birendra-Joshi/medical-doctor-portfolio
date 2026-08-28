"use client";

import Navbar from "@/components/navbar";
import Hero from "@/components/sections/hero";
import CredentialStrip from "@/components/sections/credential-strip";
import About from "@/components/sections/about";
import Education from "@/components/sections/education";
import ClinicalInterests from "@/components/sections/clinical-interests";
import ProfessionalPhilosophy from "@/components/sections/professional-philosophy";
import Credentials from "@/components/sections/credentials";
import ResearchSection from "@/components/sections/research-section";
import ContactSection from "@/components/sections/contact-section";
import Footer from "@/components/sections/footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      <Navbar />
      <Hero />
      <CredentialStrip />
      <About />
      <Education />
      <ClinicalInterests />
      <ProfessionalPhilosophy />
      <Credentials />
      <ResearchSection />
      <ContactSection />
      <Footer />
    </main>
  );
}

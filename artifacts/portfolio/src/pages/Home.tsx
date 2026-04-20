import React from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Hero } from "@/components/sections/Hero";
import { AIArchitecture } from "@/components/sections/AIArchitecture";
import { PortfolioGrid } from "@/components/sections/PortfolioGrid";
import { ContactForm } from "@/components/sections/ContactForm";

export default function Home() {
  return (
    <main className="min-h-screen bg-background relative overflow-x-hidden">
      <Navbar />
      <Hero />
      <AIArchitecture />
      <PortfolioGrid />
      <ContactForm />
      
      <footer className="py-8 text-center text-muted-foreground border-t border-border bg-white">
        <p className="text-sm font-medium">© {new Date().getFullYear()} Andrew Rothman. All rights reserved.</p>
      </footer>
    </main>
  );
}

import React from "react";
import { Link } from "wouter";

export function Navbar() {
  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-border shadow-sm">
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <div className="font-bold text-lg text-primary tracking-tight">AR</div>
        <div className="flex items-center gap-6">
          <button 
            onClick={() => scrollTo('about')} 
            className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors"
            data-testid="nav-about"
          >
            About
          </button>
          <button 
            onClick={() => scrollTo('architecture')} 
            className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors"
            data-testid="nav-architecture"
          >
            AI Learning
          </button>
          <button 
            onClick={() => scrollTo('portfolio')} 
            className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors"
            data-testid="nav-portfolio"
          >
            Portfolio
          </button>
          <button 
            onClick={() => scrollTo('contact')} 
            className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors"
            data-testid="nav-contact"
          >
            Contact
          </button>
        </div>
      </div>
    </nav>
  );
}

import React from "react";
import { motion } from "framer-motion";
import headshot from "@assets/AndrewRothman-Headshot_1776521667350.png";
import logoUsf from "@assets/Screenshot_2026-04-18_at_7.20.29_AM_1776522033385.png";
import logoStanford from "@assets/Screenshot_2026-04-18_at_7.20.40_AM_1776522043566.png";
import logoBerkeley from "@assets/Screenshot_2026-04-18_at_7.20.53_AM_1776522056043.png";
import logoSfbu from "@assets/Screenshot_2026-04-18_at_7.21.16_AM_1776522079648.png";
import logoSfusd from "@assets/Screenshot_2026-04-18_at_7.21.28_AM_1776522091214.png";
import { Badge } from "@/components/ui/badge";
import { Linkedin } from "lucide-react";

export function Hero() {
  return (
    <section id="about" className="pt-32 pb-24 px-6 min-h-[90vh] flex flex-col justify-center">
      <div className="max-w-4xl mx-auto w-full">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-col items-center text-center space-y-8"
        >
          <div className="relative">
            <div className="w-48 h-48 rounded-full overflow-hidden border-4 border-white shadow-xl">
              <img 
                src={headshot} 
                alt="Andrew Rothman" 
                className="w-full h-full object-cover"
                data-testid="img-headshot"
              />
            </div>
            <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 bg-primary text-primary-foreground px-4 py-1.5 rounded-full text-sm font-medium whitespace-nowrap shadow-md">
              Available for work
            </div>
          </div>

          <div className="space-y-4">
            <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-foreground">
              Andrew Rothman
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground font-medium max-w-2xl mx-auto">
              AI-Enhanced Learning Architect
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-3">
            <Badge variant="secondary" className="px-4 py-1.5 text-sm">Program Management</Badge>
            <Badge variant="secondary" className="px-4 py-1.5 text-sm">Curriculum Development</Badge>
            <Badge variant="secondary" className="px-4 py-1.5 text-sm">Instruction</Badge>
          </div>

          <a
            href="https://www.linkedin.com/in/andrew-rothman-cs/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#0A66C2] text-white text-sm font-medium hover:bg-[#004182] transition-colors shadow-sm"
            data-testid="linkedin-link"
          >
            <Linkedin className="w-4 h-4" />
            Connect on LinkedIn
          </a>

          <div className="pt-12 w-full max-w-3xl border-t border-border mt-12">
            <p className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-8">
              Trusted by leading institutions
            </p>
            <div className="flex flex-wrap justify-center items-center gap-8 md:gap-12">
              <img src={logoStanford} alt="Stanford" className="h-8 md:h-10 object-contain" />
              <img src={logoBerkeley} alt="Berkeley" className="h-8 md:h-10 object-contain" />
              <img src={logoUsf} alt="USF" className="h-8 md:h-10 object-contain" />
              <img src={logoSfbu} alt="SFBU" className="h-8 md:h-10 object-contain" />
              <img src={logoSfusd} alt="SFUSD" className="h-8 md:h-10 object-contain" />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

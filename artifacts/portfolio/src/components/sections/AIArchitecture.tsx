import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

const programDevelopmentItems = [
  {
    id: 1,
    title: "Course Architecture",
    subtitle: "Structure the course coherently",
    subItems: [
      { title: "AI Course Mapping", bullets: ["Input: syllabus, rough materials", "Output: modules, sessions, outcomes, objectives"] },
      { title: "Outcome Alignment Engine", bullets: ["Aligns: objectives ↔ activities ↔ assessments"] },
      { title: "Content Gap Analysis", bullets: ['"What\'s missing / unclear?"'] },
    ],
  },
  {
    id: 2,
    title: "Content & Explanation",
    subtitle: "Produce clear, teachable materials",
    subItems: [
      { title: "Concept Decomposition", bullets: ["Break vague topics → teachable chunks"] },
      { title: "Instructional Slide Generation", bullets: ["10–15 slide structured decks"] },
      { title: "Explanation Refinement", bullets: ["Simplify, clarify, scaffold (especially for novices)"] },
    ],
  },
  {
    id: 3,
    title: "Active Learning Design",
    subtitle: "Turn content into doing",
    subItems: [
      { title: "Activity Generation", bullets: ["Pseudocode challenges, build tasks, case prompts"] },
      { title: "Scaffolded Practice Design", bullets: ['"I do → we do → you do" structures'] },
      { title: "Contextualization Engine", bullets: ["Real-world examples (APIs, apps, etc.)"] },
    ],
  },
  {
    id: 4,
    title: "Reinforcement Layer",
    subtitle: "Make learning stick",
    subItems: [
      { title: "Reinforcement Material Generation", bullets: ["Slide summaries, videos (NotebookLM), quick reviews"] },
      { title: "Retrieval Practice Design", bullets: ["Auto-generated quizzes tied to concepts"] },
      { title: "Spaced Review Assets", bullets: ["Revisit concepts after initial exposure"] },
    ],
  },
  {
    id: 5,
    title: "AI Learning Support",
    subtitle: "Extend support beyond class",
    subItems: [
      { title: "Review Chatbots", bullets: ["Trained on course materials"] },
      { title: "On-Demand Explanation", bullets: ["Students ask questions anytime"] },
      { title: "Guided Problem Solving", bullets: ["AI walks students through thinking (not just answers)"] },
    ],
  },
  {
    id: 6,
    title: "Assessment & Feedback",
    subtitle: "Close the loop",
    subItems: [
      { title: "Assessment Generation", bullets: ["MCQs, short answer, code reading"] },
      { title: "Feedback Assistance", bullets: ["Drafting targeted feedback"] },
      { title: "Iteration Loops", bullets: ["Students revise based on feedback"] },
    ],
  },
];

function AccordionCard({ item, index }: { item: typeof programDevelopmentItems[0]; index: number }) {
  const [open, setOpen] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.3, delay: index * 0.05 }}
      className="w-full bg-white rounded-2xl border border-border shadow-sm overflow-hidden"
      data-testid={`accordion-item-${item.id}`}
    >
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between px-5 py-4 text-left hover:bg-muted/20 transition-colors"
        data-testid={`accordion-trigger-${item.id}`}
      >
        <div className="flex items-center gap-4">
          <div className="flex-shrink-0 w-9 h-9 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold text-sm">
            {item.id}
          </div>
          <span className="font-semibold text-lg text-foreground">{item.title}</span>
        </div>
        <ChevronDown
          className={cn("w-5 h-5 text-muted-foreground flex-shrink-0 transition-transform duration-200", open && "rotate-180")}
        />
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            key="content"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden"
          >
            <div className="px-5 pb-5 pt-1">
              <p className="text-sm italic text-muted-foreground mb-4">
                What AI helps you do: {item.subtitle}
              </p>
              <div className="space-y-3">
                {item.subItems.map((sub) => (
                  <div
                    key={sub.title}
                    className="bg-muted/40 rounded-xl border border-border/60 px-4 py-3"
                  >
                    <p className="font-semibold text-foreground mb-1">{sub.title}</p>
                    <ul className="space-y-0.5">
                      {sub.bullets.map((b) => (
                        <li key={b} className="text-sm text-muted-foreground flex items-start gap-1.5">
                          <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-muted-foreground/50 flex-shrink-0" />
                          {b}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

const columns = [
  { title: "Program Development", active: true, items: programDevelopmentItems },
  { title: "Implementation & Training", active: false, items: [] },
  { title: "Evaluation & Iteration", active: false, items: [] },
];

export function AIArchitecture() {
  return (
    <section id="architecture" className="py-24 px-6 bg-muted/30">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">AI-Enhanced Learning Architecture</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            A systematic approach to building intelligent, scalable educational experiences.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {columns.map((column) => (
            <div key={column.title} className="flex flex-col gap-3">
              <div
                className={cn(
                  "w-full py-3 px-4 rounded-xl font-semibold text-sm text-center",
                  column.active
                    ? "bg-primary text-primary-foreground shadow-md"
                    : "bg-white border border-border text-muted-foreground"
                )}
                data-testid={`arch-column-${column.title.replace(/\s+/g, "-").toLowerCase()}`}
              >
                {column.title}
              </div>

              {column.items.map((item, i) => (
                <AccordionCard key={item.id} item={item} index={i} />
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

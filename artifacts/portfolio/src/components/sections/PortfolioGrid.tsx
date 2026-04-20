import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, ExternalLink } from "lucide-react";
import { cn } from "@/lib/utils";
import { SurveyDashboard } from "./SurveyDashboard";

type Resource = { label: string; url: string };
type ResourceSection = { heading: string; text?: string; items?: Resource[] };
type SubCard = { title: string; resources?: Resource[]; sections?: ResourceSection[] };
type PortfolioItem = { title: string; resources?: Resource[]; subCards?: SubCard[]; dashboard?: "survey" };

const designTrainingSubCards: SubCard[] = [
  {
    title: "App Inventor Design Challenge - Jan 2017",
    resources: [
      { label: "Slides", url: "https://docs.google.com/presentation/d/1j1T7Z4nutYXIGYDsQmmv2NEhaaqEwbJrrzLzSufhiYU/edit?usp=sharing" },
      { label: "Links to Design Training Resources", url: "https://docs.google.com/document/d/1HgXsQk9XuV5AbM3tN4_zTxfr6GICkkbQNyjR8Z0Ey-k/edit?usp=sharing" },
    ],
  },
  {
    title: "Modified Stanford D School Training - Nov 2017",
    resources: [
      { label: "Webpage", url: "https://sites.google.com/sfusd.edu/sfusdcsplc/pd/2017-2018/ms-design-pd-112817" },
      { label: "Agenda", url: "https://docs.google.com/document/d/1-hC-MGAGiJ5qeQc9c1dcbMHvUas-2bhUPS85HYfp0Hc/edit#" },
      { label: "Slides", url: "https://docs.google.com/presentation/d/1jI4Jjmv653D82bAgycAIHcRAWUZM2fRAOpX7kXpe1Ws/edit?usp=sharing" },
      { label: "Implementation Padlet", url: "https://padlet.com/rothmana1/fywgenxsxcac" },
    ],
  },
  {
    title: "CSinSF Summer Institute Design Challenge - Aug 2018",
    resources: [
      { label: "Slidedeck", url: "https://docs.google.com/presentation/d/1mZ2Z4qfEi41fEMRp8ID7ESZobsBJUMz_ic4XSyspfe8/edit#slide=id.g3e5eedae42_0_184" },
      { label: "Design a Chair Challenge", url: "https://docs.google.com/document/d/1GeJ_V_oUdrYOy3uh1wMoVMCS4mC-G7PE8kpx9w5DDbU/edit" },
    ],
  },
  {
    title: "Code.org CS Discoveries Unit 4 - Oct 2018",
    resources: [
      { label: "Webpage with Resources", url: "https://sites.google.com/sfusd.edu/2017-summer-institute/middle/cs-discoveries?authuser=0" },
    ],
  },
  {
    title: "Future Trailblazer Challenge Teacher Training - Jan/Feb 2019",
    resources: [
      { label: "Session 1", url: "https://sites.google.com/sfusd.edu/futuretrailblazerchallenge/home/sf-bay-area-chapter/trailblazer-challenge-training-1-01-29-19?authuser=0" },
      { label: "Session 2", url: "https://sites.google.com/sfusd.edu/futuretrailblazerchallenge/home/sf-bay-area-chapter/trailblazer-challenge-training-2-02-26-19?authuser=0" },
    ],
  },
];

const studentProjectsSubCards: SubCard[] = [
  {
    title: "CS 107 Design Challenge",
    sections: [
      {
        heading: "Overview",
        text: "I incorporated these incredible materials from Build.org into an intro to CS course I teach at USF.",
      },
      {
        heading: "Highlights",
        items: [
          { label: "Spring 2021", url: "https://padlet.com/rothmana1/a1z7al4qessur9d8" },
          { label: "Fall 2021 Section 1", url: "https://padlet.com/rothmana1/92jb23ky0a8av4yb" },
          { label: "Fall 2021 Section 2", url: "https://padlet.com/rothmana1/8ngmv6k9m7cf9ty9" },
        ],
      },
      {
        heading: "Resources",
        items: [
          { label: "Build.org COVID Challenge Materials — Spring 2021", url: "https://builduniversity.org/covid-19/" },
          { label: "107 Lesson Sequence — Session 0", url: "https://sites.google.com/view/cs107/design-challenge/d-0-explore-app-design-challenges" },
          { label: "107 Lesson Sequence — Session 1", url: "https://sites.google.com/view/cs107/design-challenge/d-1-design-challenge-session-i" },
          { label: "107 Lesson Sequence — Session 2", url: "https://sites.google.com/view/cs107/design-challenge/d-2-design-challenge-session-ii" },
          { label: "Build.org Materials — Fall 2021–present", url: "https://builduniversity.org/" },
        ],
      },
    ],
  },
  {
    title: "Future Trailblazer Challenge",
    sections: [
      {
        heading: "Overview",
        text: "In 2019, I developed a partnership between SFUSD, OUSD and Salesforce.org to create the Future Trailblazer Challenge: a 6-week, project based competition for middle school students. The Final competition rounds were held at the Trailhead DX (Spring) and Dreamforce (Fall) Events.",
      },
      {
        heading: "Highlights",
        items: [
          { label: "TrailheadDX and Dreamforce events", url: "https://sites.google.com/view/trailblazer-maker-challenge/home" },
        ],
      },
      {
        heading: "Resources",
        items: [
          { label: "Curriculum on Google Site", url: "https://sites.google.com/sfusd.edu/futuretrailblazerchallenge/curriculum" },
          { label: "Curriculum on Heroku", url: "https://future-trailblazer-challenge.herokuapp.com/slides/all#/" },
        ],
      },
    ],
  },
  {
    title: "SFUSD Design Project",
    sections: [
      {
        heading: "Overview",
        text: "The SFUSD 7th grade CS curriculum uses App Inventor- a basic app development platform. We used IDEO materials to develop a final app development project.",
      },
      {
        heading: "Highlights",
        items: [
          { label: "Claire Lilienthal MS", url: "https://sites.google.com/sfusd.edu/sfusdcsplc/secondary-2018-22/middle-2017-2020/design-projects/cs-2-design-projects/claire-lilienthal-q3-2017-18" },
          { label: "James Lick MS", url: "https://sites.google.com/sfusd.edu/sfusdcsplc/secondary-2018-22/middle-2017-2020/design-projects/cs-2-design-projects/james-lick-fall-2017" },
          { label: "Alice Fong Yu MS", url: "https://sites.google.com/sfusd.edu/sfusdcsplc/secondary-2018-22/middle-2017-2020/design-projects/cs-2-design-projects/alice-fong-yu-q3-2017-18" },
        ],
      },
      {
        heading: "Resources",
        items: [
          { label: "Student Design Guide", url: "https://drive.google.com/file/d/0B0TlX1G3mywqYWdHVXphZm5telk/view?usp=sharing&resourcekey=0-XqAvsml30rxOI7puHef2RA" },
          { label: "Online Lessons", url: "https://sites.google.com/sfusd.edu/app-inventor-2/unit-5-design-project" },
        ],
      },
    ],
  },
];

const columns: { title: string; items: PortfolioItem[] }[] = [
  {
    title: "Program Development",
    items: [
      {
        title: "Courses Taught",
        resources: [
          { label: "CS 107", url: "https://catalog.usfca.edu/preview_course_nopop.php?catoid=41&coid=584925" },
          { label: "CS 110", url: "https://catalog.usfca.edu/preview_course_nopop.php?catoid=38&coid=555484" },
          { label: "CS 10", url: "https://cs10.org/su24/" },
        ],
      },
      {
        title: "Curriculum Developed",
        subCards: [
          { title: "Vibe Coding" },
          {
            title: "Future Trailblazer Challenge",
            resources: [{ label: "Curriculum Website", url: "http://tinyurl.com/TBLZChallenge" }],
          },
          {
            title: "Thunkable",
            resources: [{ label: "Curriculum Website", url: "https://sites.google.com/view/cs107/home" }],
          },
          {
            title: "App Inventor",
            resources: [{ label: "Curriculum Website", url: "http://tinyurl.com/appinventorsf2" }],
          },
          {
            title: "Scratch",
            resources: [{ label: "Curriculum Website", url: "http://tinyurl.com/ScratchV4" }],
          },
        ],
      },
      { title: "Student Projects", subCards: studentProjectsSubCards },
    ],
  },
  {
    title: "Implementation & Training",
    items: [
      { title: "Design Training for Educators", subCards: designTrainingSubCards },
      {
        title: "CS Curriculum Trainings for Teachers",
        subCards: [
          {
            title: "MyCS / Scratch - June 2016",
            resources: [
              { label: "Day-by-day agenda", url: "https://docs.google.com/spreadsheets/d/1O248l_AYR8-yw4qeUYIbvAs5Z6gIrbZpxGWklSsrzZg/edit?usp=sharing" },
              { label: "Day 1 Slides", url: "https://docs.google.com/presentation/d/1EO1NJvQQfuzZq1Wt34FClCg4WbN1zC8tthf3782aDRg/edit?usp=sharing" },
              { label: "Day 2 Slides", url: "https://docs.google.com/presentation/d/1eeuamaK-bogZbXmCk4pEKjkVUTkUso08QEykEtHN6NU/edit?usp=sharing" },
              { label: "Day 3 Slides", url: "https://docs.google.com/presentation/d/1eJrKt_nHU87x2Q9D3DG2Rj02sEc1T0xMQ8EzEXIs1-U/edit?usp=sharing" },
              { label: "Day 4 Slides", url: "https://docs.google.com/presentation/d/1hJKUeBdaUIhCP4afE9oV8aU2f3U8IcKAT8aygCEEY9Y/edit?usp=sharing" },
              { label: "Day 5 Slides", url: "https://docs.google.com/presentation/d/1Y5tR824D2Ix-5wSF-RgLIwP4nWGc9OIKxeN6dNg0Ltk/edit?usp=sharing" },
            ],
          },
          {
            title: "App Inventor - Aug 2016",
            resources: [
              { label: "5 day training agenda", url: "https://drive.google.com/file/d/0B0TlX1G3mywqX2VKUm5IbzJVU0k/view?usp=sharing" },
              { label: "Notes and Teaching Strategies", url: "https://docs.google.com/document/d/1ffbvQo4JJpavCLnROO3MtqXHhomzJHpEMZJ5W2lCdHQ/edit?usp=sharing" },
              { label: "Day 1 Slides", url: "https://docs.google.com/presentation/d/1-WyP92dxnNvgpEtwrZW2CTRj47rL2FtIinTbY2JvSNY/edit?usp=sharing" },
              { label: "Day 2 Slides", url: "https://docs.google.com/presentation/d/1lS_jVLvtCv3zoxkpG7W7Yd7zEkgtZVP7eiFo1ggZ3ag/edit?usp=sharing" },
              { label: "Day 3 Slides", url: "https://docs.google.com/presentation/d/1G7YbLujUMRJfH8RwszSK6f6KmUibjYcR2H2AAvFfbW4/edit?usp=sharing" },
              { label: "Day 4 Slides", url: "https://docs.google.com/presentation/d/1ThILBtlxZ5jkmgpoGqpVELYguT-UXq3Isql_HqZ4TQc/edit?usp=sharing" },
              { label: "Day 5 Slides", url: "https://docs.google.com/presentation/d/18TmjZ4tMHZvmQiKAOZCApxzH8IHFhmCxzStM85v4BFw/edit?usp=sharing" },
            ],
          },
          {
            title: "CS Discoveries - July 2017",
            resources: [
              { label: "Website", url: "https://sites.google.com/sfusd.edu/2017-summer-institute/middle/cs-discoveries?authuser=0" },
            ],
          },
          {
            title: "2017 CSinSF Summer Institute",
            resources: [
              { label: "Website", url: "https://sites.google.com/sfusd.edu/2017-summer-institute/?authuser=0" },
            ],
          },
          {
            title: "2019 CSinSF Summer Institute",
            resources: [
              { label: "Website", url: "https://sites.google.com/sfusd.edu/cs-summer-institute/" },
            ],
          },
        ],
      },
      {
        title: "SFUSD Computer Science PLC",
        resources: [
          { label: "Website", url: "https://sites.google.com/sfusd.edu/sfusdcsplc/home" },
        ],
      },
    ],
  },
  {
    title: "Feedback & Iteration",
    items: [
      {
        title: "Rate My Professor",
        resources: [
          { label: "Rate My Professor Profile", url: "https://www.ratemyprofessors.com/professor/2541084" },
        ],
      },
      {
        title: "USF Official Evaluations",
        resources: [
          { label: "View Evaluations", url: "https://drive.google.com/drive/folders/19_dAFfxWdQllz22HDap0BGAPXvJicSIi?usp=drive_link" },
        ],
      },
      { title: "CS Instruction Weekly Survey", dashboard: "survey" },
    ],
  },
];

function SubCard({ card, index }: { card: SubCard; index: number }) {
  const [open, setOpen] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2, delay: index * 0.04 }}
      className="w-full bg-muted/40 rounded-xl border border-border overflow-hidden"
    >
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between px-4 py-3 text-left hover:bg-muted/60 transition-colors"
        data-testid={`subcard-${index}`}
      >
        <span className="text-sm font-medium text-foreground">{card.title}</span>
        <ChevronDown className={cn("w-4 h-4 text-muted-foreground flex-shrink-0 transition-transform duration-200", open && "rotate-180")} />
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden"
          >
            <div className="px-4 pb-3 pt-2 space-y-3">
              {card.sections ? (
                card.sections.map((section) => (
                  <div key={section.heading}>
                    <p className="text-xs font-semibold text-foreground uppercase tracking-wide mb-1">{section.heading}:</p>
                    {section.text && (
                      <p className="text-xs text-muted-foreground mb-1">{section.text}</p>
                    )}
                    {section.items && section.items.map((r) => (
                      <a
                        key={r.label}
                        href={r.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 text-sm text-primary hover:underline py-0.5"
                      >
                        <ExternalLink className="w-3 h-3 flex-shrink-0" />
                        {r.label}
                      </a>
                    ))}
                  </div>
                ))
              ) : (
                <>
                  <p className="text-xs text-muted-foreground">Resources:</p>
                  {card.resources?.map((r) => (
                    <a
                      key={r.label}
                      href={r.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 text-sm text-primary hover:underline"
                      data-testid={`resource-link-${r.label.replace(/\s+/g, "-").toLowerCase()}`}
                    >
                      <ExternalLink className="w-3 h-3 flex-shrink-0" />
                      {r.label}
                    </a>
                  ))}
                </>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

function PortfolioCard({ item, index }: { item: PortfolioItem; index: number }) {
  const [open, setOpen] = useState(false);
  const hasContent = (item.resources && item.resources.length > 0) || (item.subCards && item.subCards.length > 0) || item.dashboard;

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.3, delay: index * 0.05 }}
      className="w-full bg-white rounded-2xl border border-border shadow-sm overflow-hidden"
      data-testid={`portfolio-card-${index}`}
    >
      <button
        onClick={() => hasContent && setOpen(!open)}
        className={cn(
          "w-full flex items-center justify-between px-5 py-4 text-left transition-colors",
          hasContent ? "hover:bg-muted/20 cursor-pointer" : "cursor-default"
        )}
      >
        <span className="font-semibold text-foreground">{item.title}</span>
        {hasContent && (
          <ChevronDown className={cn("w-4 h-4 text-muted-foreground flex-shrink-0 transition-transform duration-200", open && "rotate-180")} />
        )}
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden"
          >
            <div className="px-5 pb-5 pt-1 space-y-3">
              {item.dashboard === "survey" && <SurveyDashboard />}
              {item.resources && item.resources.map((r) => (
                <a
                  key={r.label}
                  href={r.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-sm text-primary hover:underline"
                >
                  <ExternalLink className="w-3.5 h-3.5 flex-shrink-0" />
                  {r.label}
                </a>
              ))}
              {item.subCards && item.subCards.map((card, i) => (
                <SubCard key={card.title} card={card} index={i} />
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export function PortfolioGrid() {
  const [activeColumn, setActiveColumn] = useState("Program Development");

  return (
    <section id="portfolio" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">Portfolio</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            A curated collection of programs, curriculum, and initiatives in CS education.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
          {columns.map((column) => {
            const isActive = activeColumn === column.title;
            return (
              <div key={column.title} className="flex flex-col gap-3">
                <button
                  onClick={() => setActiveColumn(column.title)}
                  className={cn(
                    "w-full py-3 px-4 rounded-xl font-semibold text-sm text-center text-primary-foreground transition-all duration-200",
                    isActive
                      ? "bg-primary shadow-md"
                      : "bg-primary/50 hover:bg-primary/70 cursor-pointer"
                  )}
                >
                  {column.title}
                </button>
                <AnimatePresence initial={false}>
                  {isActive && (
                    <motion.div
                      key="cards"
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                      className="flex flex-col gap-3 overflow-hidden"
                    >
                      {column.items.map((item, i) => (
                        <PortfolioCard key={item.title} item={item} index={i} />
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

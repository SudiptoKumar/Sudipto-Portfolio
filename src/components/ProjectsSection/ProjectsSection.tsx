import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, ChevronDown, ChevronUp } from "lucide-react";

type Project = {
  title: string;
  category: string;
  status: string;
  role: string;
  period: string;
  description: string;
  chips: string[];
  image: string;
  imageAlt: string;
  contain?: boolean;
  href: string;
  screenshots?: { src: string; alt: string; caption: string; wide?: boolean }[];
};

const projects: Project[] = [
  {
    title: "Decks",
    category: "Android App",
    status: "Released v1.0.2",
    role: "Creator",
    period: "Dec 2026 – Present",
    description:
      "Offline PowerPoint viewer for Android — read slides, present full screen with auto-rotate, and export full slides as PDF, PNG or JPG. Files stay on the device.",
    chips: ["Presentation mode", "Full-slide PDF export", "Offline"],
    image: "/assets/projects/decks.png",
    imageAlt: "Decks logo",
    href: "https://github.com/SudiptoKumar/Decks/releases/latest",
    screenshots: [
      {
        src: "/assets/projects/decks/decks-home-real.webp",
        alt: "Decks home screen on Android with recently opened presentation",
        caption: "Home",
      },
      {
        src: "/assets/projects/decks/decks-viewer-real.webp",
        alt: "Decks slide viewer showing Present and Export controls with slides 7 to 9 of 19",
        caption: "Viewer",
      },
      {
        src: "/assets/projects/decks/decks-settings.webp",
        alt: "Decks settings with home-screen icon toggle, theme, About and developer section",
        caption: "Settings",
      },
      {
        src: "/assets/projects/decks/decks-present.webp",
        alt: "Decks full-screen presentation mode in landscape",
        caption: "Presentation mode",
        wide: true,
      },
    ],
  },
  {
    title: "RealContact",
    category: "Web Product",
    status: "Live",
    role: "Creator & Lead Developer",
    period: "Dec 2026 – Present",
    description:
      "Find real business and professional contacts by ZIP code — 4,053 categories, everything shown free with one-tap copy.",
    chips: ["4,053 categories", "ZIP search", "One-tap copy"],
    image: "/assets/projects/realcontact.png",
    imageAlt: "RealContact logo",
    href: "https://findrealcontact.vercel.app",
  },
  {
    title: "Smartlink",
    category: "Web Product",
    status: "Live",
    role: "Creator & Lead Developer",
    period: "2026 – Present",
    description:
      "Smart links that open the right app, plus a free URL shortener and a user-agent and IP checker.",
    chips: ["Smart links", "URL shortener", "UA + IP checker"],
    image: "/assets/projects/smartlink.png",
    imageAlt: "Smartlink logo",
    href: "https://youruseragent.vercel.app",
  },
  {
    title: "DummyContact",
    category: "Web Product",
    status: "Live",
    role: "Creator & Lead Developer",
    period: "Dec 2026 – Present",
    description:
      "Generate synthetic test contacts from real postal-area data, locally in the browser — with one-tap copy for every field.",
    chips: ["Synthetic contacts", "Runs in browser", "One-tap copy"],
    image: "/assets/projects/dummycontact.png",
    imageAlt: "DummyContact logo",
    href: "https://dummycontact.vercel.app",
  },
  {
    title: "EmailLift",
    category: "Web Product",
    status: "Live",
    role: "Creator & Lead Developer",
    period: "Dec 2026 – Present",
    description:
      "Extract email addresses from any text, remove duplicates and filter by provider — 100% in the browser, nothing uploaded.",
    chips: ["Email extractor", "8 provider filters", "No upload"],
    image: "/assets/projects/emaillift.png",
    imageAlt: "EmailLift logo",
    href: "https://emaillift.vercel.app",
  },
  {
    title: "AmarTool",
    category: "Web Product",
    status: "Live",
    role: "Creator & Lead Developer",
    period: "2026 – Present",
    description:
      "Free everyday toolkit that runs entirely in the browser — files are processed on the device, never uploaded.",
    chips: ["1,088 tools", "22 languages", "Bangla included"],
    image: "/assets/projects/amartool.png",
    imageAlt: "AmarTool logo",
    href: "https://amartool.vercel.app",
  },
  {
    title: "read.me",
    category: "Android App",
    status: "Released v1.0.3",
    role: "Creator",
    period: "Dec 2026",
    description:
      "Markdown reader for Android. Signed release build, and no internet permission — documents stay on the phone.",
    chips: ["Android", "No internet permission", "Open source"],
    image: "/assets/projects/read-me.png",
    imageAlt: "read.me logo",
    href: "https://github.com/SudiptoKumar/read.me",
  },
  {
    title: "Function Keyboard",
    category: "Android App",
    status: "Released",
    role: "Creator",
    period: "2026 – Present",
    description:
      "Privacy keyboard with a full function row — Esc, Tab, Ctrl, Alt, F1–F12 — plus macros and voice typing.",
    chips: ["No ads", "No internet permission", "Macros"],
    image: "/assets/projects/function-keyboard.png",
    imageAlt: "Function Keyboard icon",
    href: "https://github.com/SudiptoKumar/function-keyboard",
  },
  {
    title: "Newsroom Automation",
    category: "Automation",
    status: "Live",
    role: "Builder · Telegram News Network",
    period: "2025 – Present",
    description:
      "Automated Telegram news network with ranking, duplicate protection, image fallbacks and scheduled publishing.",
    chips: ["10 topic channels + hub", "Python", "GitHub Actions"],
    image: "/assets/projects/newsroom.png",
    imageAlt: "Newsroom logo",
    contain: true,
    href: "https://t.me/NewsroomHQ",
  },
  {
    title: "WORKSHOP Automation",
    category: "Automation",
    status: "Live",
    role: "Builder · Finance Club PSTU",
    period: "2026 – Present",
    description:
      "Workshop management system running registration, joining, certificates and email for Finance Club PSTU events.",
    chips: ["Google Apps Script", "Google Sheets", "Certificates"],
    image: "/assets/projects/finance-club.jpg",
    imageAlt: "Finance Club PSTU logo",
    contain: true,
    href: "https://github.com/SudiptoKumar/WORKSHOP-",
  },
  {
    title: "Campus Duty",
    category: "Web App",
    status: "Live",
    role: "Builder",
    period: "2025",
    description: "Student productivity web app built with TypeScript.",
    chips: ["TypeScript"],
    image: "/assets/project-1.webp",
    imageAlt: "Campus Duty preview",
    href: "https://campusduty.vercel.app/",
  },
  {
    title: "LetterShare",
    category: "Web Platform",
    status: "Live",
    role: "Builder",
    period: "2025",
    description: "Full-stack Next.js social platform backed by Firebase.",
    chips: ["Next.js", "Firebase"],
    image: "/assets/project-2.webp",
    imageAlt: "LetterShare preview",
    href: "https://shareletter.vercel.app/",
  },
  {
    title: "StudyMart BD",
    category: "E-commerce",
    status: "Live",
    role: "Builder",
    period: "2025 – Present",
    description: "Single-owner digital product e-shop built with Next.js.",
    chips: ["Next.js", "PostgreSQL"],
    image: "/assets/project-4.webp",
    imageAlt: "StudyMart BD preview",
    href: "https://studymartbd.vercel.app/",
  },
];

const VISIBLE_COUNT = 10;

export const ProjectsSection = () => {
  const [expanded, setExpanded] = useState(false);
  const visible = expanded ? projects : projects.slice(0, VISIBLE_COUNT);

  return (
    <section id="projects" className="scroll-mt-32 w-full max-w-7xl mx-auto px-4 sm:px-6 py-16 md:py-24">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{ duration: 0.8 }}
        className="mb-12 md:mb-16"
      >
        <p className="text-xs uppercase tracking-[0.25em] text-[#8b5cf6] font-bold mb-3">Portfolio</p>
        <h2 className="text-[clamp(2.05rem,8.5vw,3rem)] md:text-5xl font-bold tracking-tight mb-4 text-center md:text-left leading-[1.05]">
          Selected <span className="text-gradient-primary">Projects</span>
        </h2>
        <p className="text-muted-foreground text-center md:text-left max-w-2xl text-lg">
          Products and systems I have built and shipped — newest first. Every project opens its live product.
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.05 }}
        transition={{ duration: 0.7 }}
        className="glass-panel relative rounded-3xl border border-foreground/10 shadow-xl px-4 sm:px-6 py-2"
      >
        {/* Timeline line, centred under the logo tiles */}
        <span
          aria-hidden="true"
          className="absolute top-12 bottom-12 left-[calc(1rem+1.5rem)] sm:left-[calc(1.5rem+1.75rem)] w-0.5 -translate-x-1/2 rounded-full bg-gradient-to-b from-[#8b5cf6] to-[#8b5cf6]/10"
        />
        <ol className="relative">
          {visible.map((project, i) => (
            <motion.li
              key={project.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ delay: Math.min(i, VISIBLE_COUNT) * 0.05, duration: 0.5 }}
              className={i > 0 ? "border-t border-foreground/10" : ""}
            >
              <a
                href={project.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group -mx-2 flex gap-4 rounded-2xl px-2 py-5 transition-colors duration-300 hover:bg-foreground/[0.035] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8b5cf6] sm:gap-5 sm:py-6"
              >
                <img
                  src={project.image}
                  alt={project.imageAlt}
                  width={112}
                  height={112}
                  loading="lazy"
                  decoding="async"
                  className={`relative z-10 h-12 w-12 shrink-0 rounded-2xl shadow-[0_4px_16px_rgba(0,0,0,0.12)] sm:h-14 sm:w-14 ${
                    project.contain ? "bg-white object-contain p-1.5" : "object-cover"
                  }`}
                />
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
                    <h3 className="text-[1.0625rem] font-bold tracking-tight text-foreground">{project.title}</h3>
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-muted-foreground">
                      <span className="h-2 w-2 rounded-full bg-green-500 shadow-[0_0_0_3px_rgba(34,197,94,0.18)]" />
                      {project.status}
                    </span>
                  </div>
                  <p className="mt-1 text-[10px] font-bold uppercase tracking-[0.14em] text-[#8b5cf6]">
                    {project.category}
                  </p>
                  <p className="mt-1 text-sm text-foreground">{project.role}</p>
                  <p className="text-[13px] text-muted-foreground">{project.period}</p>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{project.description}</p>
                  <ul className="mt-3 flex flex-wrap gap-1.5" aria-label={`${project.title} highlights`}>
                    {project.chips.map((chip) => (
                      <li
                        key={chip}
                        className="rounded-full border border-[#8b5cf6]/30 bg-[#8b5cf6]/10 px-2.5 py-0.5 text-xs font-semibold text-[#8b5cf6]"
                      >
                        {chip}
                      </li>
                    ))}
                  </ul>
                </div>
                <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#8b5cf6]/25 bg-[#8b5cf6]/10 text-[#8b5cf6] transition-colors duration-300 group-hover:bg-[#8b5cf6] group-hover:text-white">
                  <ArrowUpRight size={16} />
                </span>
              </a>
              {project.screenshots && (
                <div className="pb-6 pl-16 pr-2 sm:pl-[4.75rem]">
                  <div className="grid grid-cols-3 gap-2 sm:gap-3">
                    {project.screenshots
                      .filter((shot) => !shot.wide)
                      .map((shot) => (
                        <figure key={shot.src} className="min-w-0">
                          <img
                            src={shot.src}
                            alt={shot.alt}
                            width={720}
                            height={1539}
                            loading="lazy"
                            decoding="async"
                            className="aspect-[720/1539] w-full rounded-xl border border-foreground/10 object-cover shadow-[0_8px_24px_rgba(0,0,0,0.16)]"
                          />
                          <figcaption className="mt-1.5 text-center text-[11px] font-semibold text-muted-foreground">
                            {shot.caption}
                          </figcaption>
                        </figure>
                      ))}
                  </div>
                  {project.screenshots
                    .filter((shot) => shot.wide)
                    .map((shot) => (
                      <figure key={shot.src} className="mt-3">
                        <img
                          src={shot.src}
                          alt={shot.alt}
                          width={1280}
                          height={592}
                          loading="lazy"
                          decoding="async"
                          className="aspect-[1280/592] w-full rounded-xl border border-foreground/10 object-cover shadow-[0_8px_24px_rgba(0,0,0,0.16)]"
                        />
                        <figcaption className="mt-1.5 text-center text-[11px] font-semibold text-muted-foreground">
                          {shot.caption}
                        </figcaption>
                      </figure>
                    ))}
                </div>
              )}
            </motion.li>
          ))}
        </ol>
      </motion.div>

      <div className="mt-8 text-center">
        <button
          type="button"
          onClick={() => setExpanded((value) => !value)}
          aria-expanded={expanded}
          className="glass-panel inline-flex h-12 items-center gap-2 rounded-full border border-foreground/10 px-7 font-semibold text-foreground transition-all hover:-translate-y-1 hover:bg-foreground/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8b5cf6]"
        >
          {expanded ? "Show less" : "Show all projects"}
          {expanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
        </button>
      </div>
    </section>
  );
};

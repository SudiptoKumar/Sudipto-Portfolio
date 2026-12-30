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
};

const projects: Project[] = [
  {
    title: "Tipdao",
    category: "Web Product",
    status: "Beta",
    role: "Creator & Lead Developer",
    period: "Dec 2026 – Present",
    description:
      "Creator support platform for Bangladesh - fans send featured-message support by mobile banking, creators sell digital products, locked posts and memberships from one page.",
    chips: ["Creator support", "Mobile banking", "Digital shop"],
    image: "/assets/projects/tipdao-white.png",
    imageAlt: "Tipdao logo",
    href: "https://github.com/SudiptoKumar/TipDao",
  },
  {
    title: "Study Buddy",
    category: "Web Product",
    status: "Live",
    role: "Creator & Lead Developer",
    period: "Dec 2026 – Present",
    description:
      "AI study app for BBA and MBA students - class, practice and memory modes over your own course files, with simple explanations, voice notes and answers cited from your Drive documents.",
    chips: ["6 courses", "Drive by default", "Voice notes"],
    image: "/assets/projects/study-buddy.png",
    imageAlt: "Study Buddy logo",
    href: "https://studybuddybba.vercel.app",
  },
  {
    title: "Reader",
    category: "Android App",
    status: "Beta",
    role: "Creator",
    period: "Dec 2026 – Present",
    description:
      "One offline Android app for every file - PDF, Word, Excel, PowerPoint, EPUB, Markdown, code and media, with full-screen Present mode and a built-in editor. No upload, files stay on your phone.",
    chips: ["All file formats", "Present mode", "Fully offline"],
    image: "/assets/projects/reader.png",
    imageAlt: "Reader logo",
    href: "https://github.com/SudiptoKumar/Reader",
  },
  {
    title: "Letter Share",
    category: "Web Product",
    status: "Live",
    role: "Creator & Lead Developer",
    period: "2024 – Present · Revived Dec 2026",
    description:
      "My oldest project, started in 2024 and revived in December 2026. Bengali letter platform - anonymous mailbox and public letter feed with 50 old stamp designs, Alpana borders, wax seals and writing replay, in Bangla and English.",
    chips: ["Anonymous mailbox", "50 stamp designs", "Writing replay"],
    image: "/assets/projects/letter-share-red-stamp-v2.png",
    imageAlt: "Letter Share logo",
    href: "https://lettershare.vercel.app/",
  },
  {
    title: "NearDrop",
    category: "Web Product",
    status: "Live",
    role: "Creator & Lead Developer",
    period: "Dec 2026 – Present",
    description:
      "Send files directly from one device to another in the browser — scan the QR, both devices appear in the circle with beautiful names, tap and send. Files travel peer to peer over WebRTC, never uploaded to a server.",
    chips: ["QR scanner", "Peer to peer", "No upload"],
    image: "/assets/projects/neardrop.png",
    imageAlt: "NearDrop logo",
    href: "https://ineardrop.vercel.app",
  },
  {
    title: "Android Testing Lab",
    category: "Web Product",
    status: "Live",
    role: "Creator & Lead Developer",
    period: "Dec 2026 – Present",
    description:
      "Test Android apps four ways: a cloud phone in your own GitHub Codespace streamed in the browser, Android in a desktop tab, your real phone mirrored locally, or 20 AI testers that explore your app and report bugs with screenshots. Install an APK, touch the screen, take screenshots.",
    chips: ["Cloud Android phone", "APK install", "Codespace scope only"],
    image: "/assets/projects/android-testing-lab-goggles-v2.png",
    imageAlt: "Android Testing Lab logo",
    href: "https://apptestlab.vercel.app",
  },
  {
    title: "PDF Viewer",
    category: "Android App",
    status: "Released v1.0.6",
    role: "Creator",
    period: "Dec 2026 – Present",
    description:
      "Fast, private PDF viewer for Android — continuous scroll or one page, full-screen Present mode, exact-word search and print. No permissions, no network, hidden after install; it only opens when you tap a PDF.",
    chips: ["Present mode", "Exact-word search", "No permissions"],
    image: "/assets/projects/pdf-viewer.png",
    imageAlt: "PDF Viewer logo",
    href: "https://github.com/SudiptoKumar/PDF-Viewer/releases/latest",
  },
  {
    title: "Decks",
    category: "Android App",
    status: "Released v1.0.6",
    role: "Creator",
    period: "Dec 2026 – Present",
    description:
      "Offline PowerPoint viewer for Android — read slides, present full screen with auto-rotate, and export full slides as PDF, PNG or JPG. Files stay on the device.",
    chips: ["Presentation mode", "Full-slide PDF export", "Offline"],
    image: "/assets/projects/decks.png",
    imageAlt: "Decks logo",
    href: "https://github.com/SudiptoKumar/Decks/releases/latest",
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
    chips: ["1,103 tools", "22 languages", "Bangla included"],
    image: "/assets/projects/amartool.png",
    imageAlt: "AmarTool logo",
    href: "https://amartool.vercel.app",
  },
  {
    title: "read.me",
    category: "Android App",
    status: "Released v1.0.8",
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
    status: "Released v1.2.5",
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
    image: "/assets/projects/campus-duty.png",
    imageAlt: "Campus Duty preview",
    href: "https://campusduty.vercel.app/",
  },
  {
    title: "CR Desk",
    category: "Web + Android App",
    status: "Released v1.0.10",
    role: "Creator",
    period: "Dec 2026 – Present",
    description:
      "Class routine announcement maker for Finance and Banking — pick the date, adjust teachers, cancel or extend classes, then copy or share the ready announcement straight to WhatsApp. Website and Android app always show the same timetable.",
    chips: ["WhatsApp share", "Offline Android app", "One-file timetable"],
    image: "/assets/projects/cr-desk.png",
    imageAlt: "CR Desk logo",
    href: "https://crdesk.netlify.app/",
  },
  {
    title: "StudyMart BD",
    category: "E-commerce",
    status: "Live",
    role: "Builder",
    period: "2025 – Present",
    description: "Single-owner digital product e-shop built with TanStack Start on Neon.",
    chips: ["TanStack Start", "Neon"],
    image: "/assets/projects/studymart.png",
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

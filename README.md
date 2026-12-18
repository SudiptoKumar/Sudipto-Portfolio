<div align="center">

<img src=".github/assets/logo.png" alt="Sudipto Kumar SK logo" width="128" height="128" />

# Sudipto Kumar — Portfolio

**Finance and Banking student building practical digital products.**

The personal portfolio of Sudipto Kumar (Karn), BBA student in Finance and Banking at
Patuakhali Science and Technology University (PSTU) and Co-Director of Marketing and
Branding at Finance Club PSTU. Projects, education, career, resume and contact — in one
clean, fast, animated site.

[![Live site](https://img.shields.io/badge/Live-sudiptokumar.vercel.app-111827?style=for-the-badge)](https://sudiptokumar.vercel.app)
[![React](https://img.shields.io/badge/React-19-149eca?style=for-the-badge&logo=react&logoColor=white)](#tech-stack)
[![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178c6?style=for-the-badge&logo=typescript&logoColor=white)](#tech-stack)
[![Vite](https://img.shields.io/badge/Vite-build-646cff?style=for-the-badge&logo=vite&logoColor=white)](#tech-stack)
[![Tailwind](https://img.shields.io/badge/Tailwind-CSS-38bdf8?style=for-the-badge&logo=tailwindcss&logoColor=white)](#tech-stack)
[![Vercel](https://img.shields.io/badge/Hosted%20on-Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white)](#tech-stack)

[**Visit the portfolio →**](https://sudiptokumar.vercel.app) · [Resume](https://sudiptokumar.vercel.app/resume.pdf) · [GitHub](https://github.com/SudiptoKumar) · [LinkedIn](https://www.linkedin.com/in/sudipto-kumar)

</div>

---

## Screenshots

<div align="center">

| Desktop | Phone |
| :---: | :---: |
| <img src=".github/assets/screenshot-desktop.png" alt="Sudipto Kumar portfolio home on desktop with profile card and QR code" width="640" /> | <img src=".github/assets/screenshot-phone.png" alt="Sudipto Kumar portfolio home on a phone" width="220" /> |

</div>

## Features

| Area | What you get |
| --- | --- |
| **Hero** | Animated name, profile ID card with QR code, open-to-opportunities status |
| **About** | Finance and Banking background, interests and what he builds |
| **Education** | PSTU BBA journey and academic focus |
| **Career** | Finance Club PSTU leadership and experience timeline |
| **Selected Projects** | LinkedIn-style project timeline with live links and screenshots |
| **Toolkit** | Scrolling marquee of technology marks |
| **Resume** | One-tap PDF resume download |
| **Contact** | Working contact form with spam honeypot and instant Telegram notification |
| **Dark mode** | Full light and dark themes |
| **SEO** | Canonical URLs, Open Graph cards, JSON-LD Person/ProfilePage, sitemap, llms.txt |

## How it works

1. **Visit** [sudiptokumar.vercel.app](https://sudiptokumar.vercel.app) on phone or desktop.
2. **Browse** About, Education, Career and Selected Projects from the top navigation.
3. **Download the resume** or open any live project directly from its card.
4. **Send a message** through the contact form — it is validated server-side and delivered
   instantly as a Telegram notification.

## Privacy and safety

- The contact form validates every field server-side and rejects honeypot spam submissions.
- Notification credentials live only in Vercel environment variables, never in source code.
- No account is needed to browse, download the resume, or send a message.

## Tech stack

| Layer | Technology |
| --- | --- |
| Framework | React 19, TypeScript, Vite |
| Styling | Tailwind CSS, Lightswind components |
| Motion | Framer Motion, GSAP, Lenis smooth scrolling |
| Icons | Lucide, Devicon technology marks |
| Contact API | Vercel Node Function with Telegram delivery |
| Hosting | Vercel |

## Run locally

```bash
npm install
npm run dev
```

Production build:

```bash
npm run build
```

Vercel uses `vercel.json` with `npm run build`, publishes `dist`, and exposes
`api/contact.js` as `/api/contact`. Set the Telegram notification variables named in
the deployment notes in your Vercel project settings — never commit real values.

## Project structure

```text
src/        Pages, components, hooks and styles
api/        Vercel contact-form function
public/     Logo, portrait, project images, resume, robots and sitemap
scripts/    Build and maintenance scripts
index.html  SEO, Open Graph and structured-data identity
```

## Author

**Sudipto Kumar (Karn)** — BBA Finance and Banking, PSTU

[Portfolio](https://sudiptokumar.vercel.app) · [GitHub](https://github.com/SudiptoKumar) · [LinkedIn](https://www.linkedin.com/in/sudipto-kumar) · [X](https://x.com/SudiptoKarn)

<div align="center">

# 🌐 Akash Garg — Developer Portfolio & CMS

**Interactive Next.js 16 Portfolio with Motion Choreography, AI/Agentic Showcase & Netlify Blobs Admin CMS**

🚀 **Deployed Live:** [akashgargdev.netlify.app](https://akashgargdev.netlify.app/)

<p>
  <a href="https://akashgargdev.netlify.app/">
    <img src="https://img.shields.io/badge/Live_Demo-akashgargdev.netlify.app-00C7B7?style=for-the-badge&logo=netlify&logoColor=white" alt="Live Site on Netlify" />
  </a>
  <img src="https://img.shields.io/badge/Next.js-16.5-000000?style=for-the-badge&logo=nextdotjs&logoColor=white" alt="Next.js 16.5" />
  <img src="https://img.shields.io/badge/React-19.3-61DAFB?style=for-the-badge&logo=react&logoColor=black" alt="React 19" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-4.x-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white" alt="Tailwind CSS v4" />
  <img src="https://img.shields.io/badge/GSAP_%2B_Framer_Motion-Animated-88CE02?style=for-the-badge" alt="GSAP & Framer Motion" />
</p>

[Live Site](https://akashgargdev.netlify.app/) • [Architecture](#-architecture) • [Sections & Pages](#-sections--pages) • [Tech Stack](#-tech-stack) • [Local Development](#-local-development)

</div>

---

## 🧭 Architecture

```mermaid
flowchart LR
    Visitor["Visitor Browser"] -->|SSR / Dynamic Routes| Next["Next.js 16 App Router"]
    Admin["/admin Dashboard"] -->|Auth + Edits| API["/api/auth • /api/admin • /api/media"]
    API <-->|Read / Write JSON & Media| Blobs["Netlify Blobs Store (lib/cms-store.ts)"]
    Next <-->|getPortfolioData| Blobs
```

---

## ✨ Highlights

- **Deployed on Netlify:** Live in production at [https://akashgargdev.netlify.app/](https://akashgargdev.netlify.app/).
- **Dynamic CMS Backed by Netlify Blobs:** Profile copy, experience, signature work, projects, and uploaded media are served dynamically via `lib/cms-store.ts` and managed through a protected `/admin` portal (`lib/admin-auth.ts`).
- **Smooth Motion & Scroll:** Combines **Lenis** smooth scrolling with **GSAP** and **Framer Motion** transitions across lazy-loaded page sections.
- **SEO Ready:** Includes dynamic `app/sitemap.ts` and `app/robots.ts` metadata routes.

---

## 🧩 Sections & Pages

| Route / Section | Purpose |
| :--- | :--- |
| **`/` (`app/page.tsx`)** | `HeroSection`, `ImpactStrip`, `AboutSection`, `ExperienceSection`, `SignatureWorkSection`, `ProjectsSection`, `SkillsSection`, `AiAgenticSection`, `CredentialsSection`, `ContactSection` |
| **`/projects`** | Dedicated project showcase & case-study views |
| **`/admin`** | Authenticated CMS editor & media management |
| **`/api/*`** | Server routes for `auth`, `admin` updates, and `media` uploads |

---

## 🛠️ Tech Stack

| Layer | Technologies |
| :--- | :--- |
| **Framework** | Next.js `16.5`, React `19.3`, TypeScript `5` |
| **Styling & Icons** | Tailwind CSS `4.3`, Lucide React |
| **Motion & Scroll** | Framer Motion `15`, GSAP `3.15`, Lenis |
| **Storage & Hosting** | `@netlify/blobs`, Netlify (`netlify.toml`, Node 22) |
| **Tooling** | ESLint, Playwright |

---

## 🚀 Local Development

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
npm run start
```

Open [http://localhost:3000](http://localhost:3000) to preview locally.

---

<div align="center">
<sub>Live at <a href="https://akashgargdev.netlify.app/">akashgargdev.netlify.app</a> • Crafted by <a href="https://github.com/akashgargsdps">Akash Garg</a></sub>
</div>

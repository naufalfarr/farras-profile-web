# naufal.dev — Personal Portfolio

A modern, dark-themed personal portfolio and blog built with Next.js, TypeScript, and Tailwind CSS. Designed for a Backend Engineer & Solution Architect aesthetic — enterprise-minimal with glassmorphism cards, gradient accents, and terminal-inspired details.

![Next.js](https://img.shields.io/badge/Next.js-15-black?logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3-38bdf8?logo=tailwindcss)
![Wisp CMS](https://img.shields.io/badge/Blog-Wisp_CMS-purple)

## Features

- **Portfolio Home** — Hero section with animated dot-grid background, expertise cards, and CTAs
- **About Page** — Career timeline, education, and skill badges organized by category
- **Blog** — Powered by [Wisp CMS](https://wisp.blog) with tag filters, reading time, date, and view counter
- **Dark-first design** — Deep navy palette with cyan/teal accents and glassmorphism
- **Separated data layer** — All personal content lives in `src/data/` files for easy updates
- **Responsive** — Mobile hamburger menu, adaptive layouts across all breakpoints
- **SEO-ready** — Proper meta tags, Open Graph, JSON-LD structured data, sitemap, RSS feed

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | Next.js 15 (App Router, Turbopack) |
| Language | TypeScript |
| Styling | Tailwind CSS 3 + shadcn/ui components |
| Blog CMS | Wisp CMS (`@wisp-cms/client`) |
| Fonts | Inter (sans) + JetBrains Mono (mono) |
| Icons | Lucide React |
| Theme | next-themes (dark/light toggle) |

## Project Structure

```
src/
├── app/
│   ├── page.tsx              # Home — Hero + Expertise
│   ├── about/page.tsx        # About — Timeline + Skills
│   ├── blog/
│   │   ├── page.tsx          # Blog listing with tag filters
│   │   └── [slug]/page.tsx   # Individual blog post
│   ├── tag/                  # Tag filtering pages
│   ├── layout.tsx            # Root layout (Navbar + Footer)
│   ├── globals.css           # Design system (variables, utilities, animations)
│   └── providers.tsx         # Theme + React Query providers
├── components/
│   ├── Hero.tsx              # Landing hero section
│   ├── ExpertiseSection.tsx   # Expertise cards grid
│   ├── Timeline.tsx          # Vertical career timeline
│   ├── SkillCard.tsx         # Skill category badges
│   ├── Header.tsx            # Sticky glassmorphism navbar
│   ├── Footer.tsx            # Footer with socials + theme toggle
│   ├── BlogPostPreview.tsx   # Blog card with date/time/views
│   ├── BlogPostContent.tsx   # Blog post renderer
│   └── ui/                   # shadcn/ui primitives
├── data/
│   ├── types.ts              # Shared TypeScript interfaces
│   ├── profile.ts            # Name, title, expertise, CTAs, socials
│   ├── experience.ts         # Career timeline + education
│   ├── skills.ts             # Skills by category
│   └── navigation.ts         # Nav menu items
└── lib/
    ├── utils.ts              # Tailwind merge utility
    ├── wisp.ts               # Wisp CMS client
    └── og-image.ts           # OG image signing
```

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) 18+ installed
- npm (comes with Node.js)
- A [Wisp CMS](https://wisp.blog) account and blog ID (for the blog feature)

### 1. Clone the repository

```bash
git clone https://github.com/naufalfarr/nextjs-blog-cms-wisp.git
cd nextjs-blog-cms-wisp
```

### 2. Install dependencies

```bash
npm install
```

### 3. Set up environment variables

Create a `.env` file in the root directory (or copy from `.env.example`):

```env
# Required — get this from https://wisp.blog after creating a blog
NEXT_PUBLIC_BLOG_ID=your-blog-id-here

# Display settings
NEXT_PUBLIC_BLOG_DISPLAY_NAME=Naufal Farras
NEXT_PUBLIC_BLOG_COPYRIGHT=Naufal Farras Trikusuma
NEXT_DEFAULT_METADATA_DEFAULT_TITLE="Naufal Farras — Backend Engineer & Solution Architect"
NEXT_PUBLIC_BLOG_DESCRIPTION="Building secure, scalable, and reliable systems through backend engineering, cloud infrastructure, and identity solutions."
NEXT_PUBLIC_BASE_URL="https://your-domain.com"
```

### 4. Run the development server

```bash
npm run dev
```

Open [http://localhost:8080](http://localhost:8080) in your browser.

### 5. Build for production

```bash
npm run build
npm run start
```

## Routes

| Route | Page |
|-------|------|
| `/` | Home — Hero + Expertise |
| `/about` | About — Timeline + Education + Skills |
| `/blog` | Blog listing with tag filters |
| `/blog/[slug]` | Individual blog post |
| `/tag` | All tags |
| `/tag/[slug]` | Posts filtered by tag |
| `/rss` | RSS feed |

## Customizing Content

All personal content is separated from components. To update the site, edit the files in `src/data/`:

| File | What to edit |
|------|-------------|
| `data/profile.ts` | Name, title, introduction, expertise areas, CTA buttons, social links, email |
| `data/experience.ts` | Career timeline entries, education |
| `data/skills.ts` | Skill categories and items |
| `data/navigation.ts` | Navigation menu items |

No component changes are needed for content updates.

### Adding a new experience entry

```ts
// src/data/experience.ts
{
  company: "Company Name",
  role: "Your Role",
  startDate: "Jan 2025",
  endDate: "Present",
  details: [
    "What you did.",
    "Another accomplishment.",
  ],
},
```

### Adding a new skill

```ts
// src/data/skills.ts
{
  category: "New Category",
  items: ["Skill A", "Skill B", "Skill C"],
},
```

### Managing blog posts

Blog posts are managed through the [Wisp CMS dashboard](https://wisp.blog). Create, edit, and publish posts there — they will automatically appear on the `/blog` page.

## Design System

The site uses CSS custom properties defined in `src/app/globals.css`:

- **Dark palette** — `--background: 224 71% 4%`, `--foreground: 213 31% 91%`
- **Accent colors** — `--accent-cyan: 192 91% 56%`, `--accent-teal: 173 80% 40%`
- **Utilities** — `.glass-card`, `.gradient-text`, `.gradient-border`, `.grid-bg`, `.accent-line`
- **Animations** — `fade-in-up`, `fade-in`, `pulse-slow`, `cursor-blink`

## Scripts

| Command | Description |
|---------|------------|
| `npm run dev` | Start dev server with Turbopack on port 8080 |
| `npm run build` | Create optimized production build |
| `npm run start` | Start production server |
| `npm run lint` | Run ESLint |

## License

MIT
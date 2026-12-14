# Oscar Ramirez — Full-Stack Engineer Portfolio

Personal portfolio built with **Astro 5**, **React 19**, **TypeScript**, and **Tailwind CSS v4**, showcasing full-stack experience, featured projects, and an integrated contact workflow.

**Live Site:** [oscar-ramirez-portfolio-astro.vercel.app](https://oscar-ramirez-portfolio-astro.vercel.app)

![Portfolio Preview](./docs/preview.png)

## Tech Stack & UI Architecture

| Layer | Technology |
| :--- | :--- |
| Framework | Astro 5 (`@astrojs/vercel` + `@astrojs/react`) |
| UI & Styling | React 19, TypeScript, Tailwind CSS v4, HeroUI |
| Motion & Icons | Framer Motion, Lucide React, React Icons |
| Contact Form | React Hook Form, Nodemailer (SMTP) |
| Deployment | Vercel |

### Design & Performance Notes
- **Scoped Glassmorphism:** Real `backdrop-filter` blur is reserved for the floating navigation dock/capsule, while cards use optical gradient surfaces (`.glass-card`) to keep scrolling smooth on mobile devices.
- **Studio Dark Theme:** Deep obsidian canvas (`#09090b`) paired with a single botanical green accent (`#7bc62d`) and AA-compliant contrast tokens.

## Project Structure

```text
├── public/                 # Static assets, project images, and CV PDF
├── docs/                   # Repository documentation assets
└── src/
    ├── components/         # Page-level React wrappers
    ├── constants/          # Profile, experience, skills, and project data
    ├── features/           # Feature-sliced UI modules
    │   ├── about/
    │   ├── contact/
    │   ├── experience/
    │   ├── hero/
    │   ├── layout/
    │   ├── profile_card/
    │   ├── projects/
    │   └── shared/
    ├── layouts/            # Base Astro layout
    ├── pages/              # Astro routes and API endpoints
    └── styles/             # Global tokens and glass primitives
```

## Local Development

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Configure environment variables** *(optional, required for the contact form)*
   ```bash
   cp .env.example .env
   ```
   Fill in `SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE`, `SMTP_USER`, `SMTP_PASS`, `FROM_EMAIL`, and `TO_EMAIL`.

3. **Run locally**
   ```bash
   npm run dev
   ```
   Open `http://localhost:4321`.

4. **Build & preview production**
   ```bash
   npm run build
   npm run preview
   ```

## Links

- **Portfolio:** [oscar-ramirez-portfolio-astro.vercel.app](https://oscar-ramirez-portfolio-astro.vercel.app)
- **LinkedIn:** [Oscar Ramirez Manzano](https://www.linkedin.com/in/oscar-ramirez-manzano-b65941226/)
- **GitHub:** [@OscarJRM](https://github.com/OscarJRM)

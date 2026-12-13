# Hassan Zahid — Personal Portfolio

A modern, interactive, project-first developer portfolio built for **Hassan Zahid** (Software Engineering Student · AI Engineering, RAGOps & DevOps · FAST-NUCES Islamabad). Designed so recruiters and hiring managers can scan projects, verified impact metrics, case studies, and engineering credentials in under 30 seconds.

---

## Preview

### Hero Section (Interactive 3D Spline Robot)
![Hassan Zahid Portfolio Hero Preview](./src/assets/images/portfolio_hero_preview_1797193852159.jpg)

### Projects & Case Study Showcase
![Hassan Zahid Portfolio Projects Preview](./src/assets/images/portfolio_projects_preview_1797193853500.jpg)

### Demo Video Walkthrough
> **How to embed your own screen recording directly on GitHub:**
> 1. Record a 15–30 second `.mp4` or `.webm` walkthrough of the live portfolio (showing the 3D robot following your cursor, opening a project's **More Details** modal, and expanding the **Case Study** section).
> 2. Open `README.md` on GitHub, click **Edit**, and drag-and-drop your `.mp4` file directly into the editor below this line — GitHub automatically hosts the video and renders a native video player.

<!-- Drop your GitHub-hosted portfolio walkthrough .mp4 URL right here -->

---

## Highlights & Features

- **Interactive 3D Robot Hero:** Full-viewport Spline 3D scene (`public/scene.splinecode`) with cursor tracking layered in front of a custom studio **HASSAN** backdrop, multilingual rotating greetings (`Hello`, `Hola`, `Ciao`, `سلام`), role rotator, and instant CTAs (**View My Work** & **View Resume**).
- **Scannable About & Experience:** Smooth GSAP scroll-reveal bio backed by `rough-notation` highlights and an interactive Radix folder-tree **Qualifications** explorer (FAST-NUCES, Qonkar Technologies internship, Google & 10Pearls certifications, volunteering, languages).
- **Dual-Row Velocity Skills Marquee:** Scroll-velocity-reactive skill marquee covering AI/ML, RAGOps, Kubernetes, Docker, CI/CD, and full-stack tooling.
- **Featured Projects + Detailed Modals:** Glare-hover project cards with architecture visuals, outcome badges, and click-to-expand **More Details** modals displaying the featured diagram, problem statement, role/contributions, step-by-step architecture, verified outcomes, and full tech stack.
- **Expandable Case Study:** Compact **Idea Generator with Go / No-Go** overview card that smoothly expands on **More Details** to reveal the full Context, Challenge, Strategy, interactive 5-module breakdown (`M11`, `M5 + Calico`, `M6 + M13`, `M14`, `M10t`), Before → After benchmark table, and Lessons Learned.
- **Smooth UX & Contact:** Lenis + GSAP ScrollTrigger smooth scrolling, desktop magnetic cursor, responsive mobile layout, direct contact form, and floating spring-magnification social dock.

---

## Featured Projects

| Project | Focus | Verified Impact | Repository |
| :--- | :--- | :--- | :--- |
| **Idea Generator with Go / No-Go** | Multi-Agent AI, Hybrid RAG, QLoRA, DevOps | Recall@5 `0.62 → 0.81`, Valid JSON `26.7% → 100%`, MAE `33.594 → 1.008`, `0` Trivy CRITICAL CVEs, `~$0.0074/run` | [Hassan-Zahid110/SCD_Project](https://github.com/Hassan-Zahid110/SCD_Project) |
| **RAHBAR — Grounded RAG on Kubernetes** | Kubernetes (`kind`), RAGOps, Container Security | `92.86%` Recall@5 (`≥90%` gate), `100%` citation validity & abstention accuracy, `166/166` automated checks passed | [Hassan-Zahid110/rahbar](https://github.com/Hassan-Zahid110/rahbar) |
| **Image Manipulation Detection System** | Computer Vision, Deep Learning, Web Forensics | Custom CNN + MobileNetV2 (CASIA v1.0 & v2.0) with visual Error Level Analysis (ELA) & downloadable forensic reports | [Salman-ahmed-2/image-manipulation-detection](https://github.com/Salman-ahmed-2/image-manipulation-detection) |

---

## Tech Stack

- **Frontend:** React 19, TypeScript, Vite, Tailwind CSS v4
- **3D & Motion:** `@splinetool/react-spline`, Three.js, Motion (`motion/react`), GSAP + ScrollTrigger, Lenis, Rough Notation
- **UI Primitives:** Radix UI (`accordion`, `scroll-area`, `separator`, `slot`, `tooltip`), Lucide Icons

---

## Run Locally

```bash
# 1. Clone the repository
git clone https://github.com/Hassan-Zahid110/portfolio.git
cd portfolio

# 2. Install dependencies
npm install

# 3. Start the development server (http://localhost:3000)
npm run dev

# 4. Type-check and build for production
npm run lint
npm run build
```

---

## Free Deployment & Custom Domain Guide

### Option 1: Vercel (Recommended — Fastest, Free Forever)
1. Push this project to a GitHub repository (e.g., `Hassan-Zahid110/portfolio`).
2. Sign in to [vercel.com](https://vercel.com) with your GitHub account.
3. Click **Add New → Project** and import your portfolio repository.
4. Keep the auto-detected settings:
   - **Framework Preset:** `Vite`
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
5. Click **Deploy** — you immediately get a live HTTPS URL like `https://hassan-zahid.vercel.app`. Every `git push` auto-redeploys.

### Option 2: Netlify (Free Subdomain)
1. Push the repo to GitHub and sign in to [app.netlify.com](https://app.netlify.com).
2. Choose **Add new site → Import an existing project → GitHub**.
3. Set **Build command** to `npm run build` and **Publish directory** to `dist`.
4. Deploy and customize your free subdomain (e.g., `hassanzahid.netlify.app`).

### Option 3: Free Custom Domain via GitHub Student Developer Pack
Because you are a university student (FAST-NUCES), you can claim a **free custom domain for 1 year** (such as `hassanzahid.me` on Namecheap or `.tech` / `.live` on Name.com):
1. Apply for the [GitHub Student Developer Pack](https://education.github.com/pack) using your university email / student ID.
2. Claim your free domain (e.g., `hassanzahid.me`).
3. In Vercel (**Project Settings → Domains**), add your custom domain and copy the `A` / `CNAME` DNS records into your domain registrar's DNS dashboard — SSL is provisioned automatically.

---

## Contact

- **Email:** [hassanabro2020@gmail.com](mailto:hassanabro2020@gmail.com)
- **LinkedIn:** [linkedin.com/in/hassan-zahid-b20350385](https://www.linkedin.com/in/hassan-zahid-b20350385/)
- **GitHub:** [github.com/Hassan-Zahid110](https://github.com/Hassan-Zahid110)

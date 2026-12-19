# C P Charan Sai — AI Portfolio Workspace

Futuristic AI universe portfolio website built with React, TypeScript, Vite, Tailwind CSS, Three.js (desktop only), and GSAP.

## Workspace Structure

```text
d:\charan portfolio\
├── frontend\                 # React + TypeScript + Vite web application
│   ├── public\
│   │   ├── images\
│   │   │   ├── certificates\ # Uploaded Anthropic, OpenAI & IBM credentials (WebP)
│   │   │   ├── projects\     # Project website preview screenshots (WebP)
│   │   │   └── resume\       # Full-page rendered resume sheets (WebP)
│   │   ├── favicon.svg
│   │   ├── resume.pdf        # Original PDF resume served at /resume.pdf
│   │   └── robots.txt
│   └── src\
│       ├── components\
│       │   ├── common\       # Shared UI headings
│       │   ├── layout\       # Navbar & galaxy backdrop
│       │   ├── modals\       # Project, Certificate & Full-Page Resume modals
│       │   ├── sections\     # Hero, About, Skills, Projects, Education, Experience, Certifications, Contact
│       │   └── visuals\      # Demand-rendered Three.js desktop planet & lightweight CSS fallback
│       ├── data\             # Single source-of-truth resume content
│       ├── hooks\            # Active section observer & device capability checks
│       └── styles\           # Tailwind & custom space theme CSS
├── docs\                     # Original source PDF resume and certificate images
├── package.json              # Root convenience scripts pointing to frontend/
└── .gitignore
```

## How to Run

### Option 1: From the workspace root (`d:\charan portfolio`)
```powershell
npm run dev
```

### Option 2: Directly inside `frontend`
```powershell
cd "d:\charan portfolio\frontend"
npm run dev
```

### Production Build & Preview
```powershell
npm run build
npm run preview
```

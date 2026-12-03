# Prabhath Kumar A — Developer Portfolio

A responsive, single-page portfolio built with React and Vite. It presents selected full-stack projects, technical skills, project contributions, and education in a clean editorial layout.

**Focus:** Python full-stack development · Django · FastAPI · React · REST APIs

[GitHub profile](https://github.com/prabhathkumar272-commits)

## Featured work

| Project | Overview | Stack |
| --- | --- | --- |
| [SubSentinel](https://github.com/prabhathkumar272-commits/Subsentinel) | Subscription tracking, renewal reminders, spending insights, and CSV statement import. | Python, Django, HTMX, Celery, Redis |
| [Clearpath](https://github.com/prabhathkumar272-commits/clearpath-resume-gap-analyzer) | Resume-to-job-description analysis with skill-gap feedback and recommendations. | Python, FastAPI, React |
| [MediInfo](https://github.com/prabhathkumar272-commits/Medinfo) | Health information team project; contributed backend API features. | Node.js, Express, MongoDB, React |
| [SkillSwap](https://github.com/prabhathkumar272-commits/skill-swap) | Skill exchange platform; contributed backend routes and API integration. | TypeScript, Angular, Express, MongoDB |

## Portfolio features

- Responsive single-page layout for desktop and mobile
- Expandable technical skills and project sections
- Direct links to project repositories
- Semantic sections and keyboard-visible focus states

## Built with

- React 19
- Vite 6
- JavaScript and CSS
- Node.js test runner for Sites worker checks

## Run locally

Install the locked dependencies and start the development server:

```bash
npm ci
npm run dev
```

Create and preview a production build:

```bash
npm run build
npm run preview
```

Run the Sites packaging checks:

```bash
npm run test:sites
```

## Deploy

### Vercel

Import this repository and use:

- **Framework preset:** Vite
- **Build command:** `npm run build`
- **Output directory:** `dist/client`
- **Root directory:** `./`

### OpenAI Sites

The build script also prepares the worker and hosting configuration used by the Sites handoff. Keep `.openai/hosting.json`, `worker/index.js`, and `scripts/prepare-sites-build.mjs` in place for that deployment path.

## Project structure

```text
src/                  Portfolio UI and styles
worker/index.js       Sites static asset and route fallback
scripts/              Sites build preparation
tests/                Sites worker and packaging checks
.openai/hosting.json  Sites hosting configuration
```

## Personalize the content

Portfolio content is maintained in `src/App.jsx`. Profile details, skills, projects, experience, and education are defined near the top of the file.

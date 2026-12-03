import { useState } from "react";

const currentYear = new Date().getFullYear();

const profile = {
  initials: "PK",
  name: "Prabhath Kumar A",
  role: "Python Full-Stack Developer · Internship Seeker",
  availability: "Open to Python full-stack internships.",
  github: "https://github.com/prabhathkumar272-commits",
  githubLabel: "github.com/prabhathkumar272-commits",
  intro:
    "I’m a final-year undergraduate at Parul Institute of Engineering and Technology, Parul University, focused on Python full-stack development. I enjoy turning practical problems into useful web applications, working across backend APIs, databases, and user interfaces, and improving projects through careful debugging and iteration. I’m seeking a Python full-stack internship where I can contribute to real product work and keep growing as a developer.",
  note: "Curious about how useful things work. Always building toward better ones.",
  skills: ["Python", "Django", "FastAPI", "React", "REST APIs"],
};

const skillGroups = [
  { label: "Languages", items: "Python, JavaScript, TypeScript, SQL" },
  { label: "Backend", items: "Django, FastAPI, Node.js, Express.js, REST APIs, authentication" },
  { label: "Frontend", items: "React, Angular, HTML, CSS, Tailwind CSS, HTMX" },
  { label: "Data", items: "PostgreSQL, SQLite, MongoDB, Mongoose" },
  { label: "Tools", items: "Git, GitHub, Celery, Redis" },
  { label: "Practices", items: "CRUD application development, CSV data import, API integration, debugging, testing" },
  { label: "Currently learning", items: "Flask, AI/ML" },
];

const projects = [
  {
    number: "01",
    name: "SubSentinel — Subscription Tracker",
    type: "Full-stack web application",
    stack: ["Python", "Django", "HTMX", "Tailwind CSS", "Celery", "Redis"],
    description:
      "A full-stack application for tracking recurring payments and free trials, featuring subscription management, a renewal calendar, spending insights, reminders, CSV statement import for identifying recurring charges, user-scoped data, and printable PDF reports.",
    repo: "https://github.com/prabhathkumar272-commits/Subsentinel",
  },
  {
    number: "02",
    name: "Clearpath — Resume and Job Match Analyzer",
    type: "Python and web application",
    stack: ["Python", "FastAPI", "React", "JavaScript"],
    description:
      "Accepts resumes in PDF, DOCX, or TXT format and compares them against job descriptions to report keyword-based matches and skill gaps, explain the results, and suggest prioritized recommendations and learning resources.",
    repo: "https://github.com/prabhathkumar272-commits/clearpath-resume-gap-analyzer",
  },
  {
    number: "03",
    name: "MediInfo — Health Information Platform",
    type: "College team project · Backend contribution",
    stack: ["React", "Express.js", "Node.js", "MongoDB", "Mongoose"],
    description:
      "A group project for sharing medicine and home-remedy information. Contributed backend development for API features covering medicine and home-remedy data, user accounts, and platform statistics.",
    repo: "https://github.com/prabhathkumar272-commits/Medinfo",
  },
];

const additionalProject = {
  name: "SkillSwap — Skill Exchange Platform",
  type: "Team / collaborative project · Backend & API integration",
  stack: ["Angular 17", "TypeScript", "Express 4", "MongoDB", "Mongoose", "JWT"],
  description:
    "A skill exchange platform with user profiles, skill matching, and session and request flows. Contributed backend routes for users, authentication, sessions, and requests alongside frontend/API integration.",
  repo: "https://github.com/prabhathkumar272-commits/skill-swap",
};

const experience = [
  {
    label: "PROJECT WORK",
    title: "Full-stack project development",
    company: "Built and iterated on SubSentinel and Clearpath.",
  },
  {
    label: "COLLEGE TEAM PROJECT",
    title: "Backend contributor",
    company: "MediInfo college team project; contributed backend API features.",
  },
];

const education = [
  {
    qualification: "Final-year undergraduate",
    institution: "Parul Institute of Engineering and Technology, Parul University",
  },
];

function SectionLabel({ children, id }) {
  return (
    <h2 className="section-label" id={id}>
      {children}
    </h2>
  );
}

export function App() {
  const [showMoreWork, setShowMoreWork] = useState(false);
  const [showAllSkills, setShowAllSkills] = useState(false);

  return (
    <div className="portfolio" id="top">
      <header className="masthead">
        <a className="wordmark" href="#top" aria-label="Back to top">
          {profile.initials}
        </a>
        <span className="masthead-note">
          PORTFOLIO <span>·</span> {currentYear}
        </span>
        <a className="availability" href="#say-hello">
          <span className="availability-dot" aria-hidden="true" />
          {profile.availability}
        </a>
      </header>

      <main className="layout">
        <aside className={showAllSkills ? "sidebar sidebar-expanded" : "sidebar"}>
          <div className="identity">
            <p className="eyebrow">A little introduction</p>
            <p className="hello">
              Hello<span>!</span>
            </p>
            <h1>{profile.name}</h1>
            <p className="role">{profile.role}</p>
          </div>

          <div className="contact-block" id="say-hello">
            <SectionLabel>Say hello</SectionLabel>
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub profile: prabhathkumar272-commits"
            >
              {profile.githubLabel} <span aria-hidden="true">↗</span>
            </a>
          </div>

          <div className="skill-block">
            <SectionLabel>Things I do</SectionLabel>
            <ul className="skill-list">
              {profile.skills.map((skill) => (
                <li key={skill}>{skill}</li>
              ))}
            </ul>
            <button
              type="button"
              className="skills-toggle"
              aria-expanded={showAllSkills}
              onClick={() => setShowAllSkills((open) => !open)}
            >
              {showAllSkills ? "Hide full technical stack −" : "Full technical stack +"}
            </button>
            {showAllSkills && (
              <dl className="skill-breakdown">
                {skillGroups.map((group) => (
                  <div className="skill-group" key={group.label}>
                    <dt>{group.label}</dt>
                    <dd>{group.items}</dd>
                  </div>
                ))}
              </dl>
            )}
          </div>

          <a className="resume-link" href="#experience">
            A little more about me <span aria-hidden="true">↘</span>
          </a>
        </aside>

        <div className="content">
          <section className="about section-grid">
            <SectionLabel>About me</SectionLabel>
            <div>
              <p className="about-copy">{profile.intro}</p>
              <p className="about-note">{profile.note}</p>
            </div>
          </section>

          <section className="work-section">
            <div className="work-heading">
              <SectionLabel id="work">Selected work</SectionLabel>
              <span className="work-count">
                A FEW THINGS I’VE MADE <span>↘</span>
              </span>
            </div>
            <div className="project-list">
              {projects.map((project) => (
                <article className="project" key={project.number}>
                  <div className="project-copy">
                    <p className="project-type">{project.type}</p>
                    <h3>{project.name}</h3>
                    <p className="project-description">{project.description}</p>
                    <div className="project-meta">
                      <span className="project-stack">{project.stack.join(" · ")}</span>
                      <a
                        className="project-link"
                        href={project.repo}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`View ${project.name} on GitHub`}
                      >
                        GitHub <span aria-hidden="true">↗</span>
                      </a>
                    </div>
                  </div>
                  <span className="project-number">{project.number}</span>
                </article>
              ))}
            </div>

            <div className="more-work">
              <button
                type="button"
                className="more-work-toggle"
                aria-expanded={showMoreWork}
                onClick={() => setShowMoreWork((open) => !open)}
              >
                {showMoreWork ? "Hide additional project −" : "More work: SkillSwap — Skill Exchange Platform +"}
              </button>

              {showMoreWork && (
                <article className="project project-additional">
                  <div className="project-copy">
                    <p className="project-type">{additionalProject.type}</p>
                    <h3>{additionalProject.name}</h3>
                    <p className="project-description">{additionalProject.description}</p>
                    <div className="project-meta">
                      <span className="project-stack">{additionalProject.stack.join(" · ")}</span>
                      <a
                        className="project-link"
                        href={additionalProject.repo}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`View ${additionalProject.name} on GitHub`}
                      >
                        GitHub <span aria-hidden="true">↗</span>
                      </a>
                    </div>
                  </div>
                  <span className="project-number">04</span>
                </article>
              )}
            </div>
          </section>

          <section className="experience-section">
            <SectionLabel id="experience">Experience</SectionLabel>
            <div className="timeline">
              {experience.map((item) => (
                <div className="timeline-row" key={`${item.title}-${item.company}`}>
                  <span className="timeline-years">{item.label}</span>
                  <div>
                    <h3>{item.title}</h3>
                    <p>{item.company}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="education-section section-grid">
            <SectionLabel>Education</SectionLabel>
            <div className="education-list">
              {education.map((item) => (
                <div className="education-row" key={item.institution}>
                  <h3>{item.qualification}</h3>
                  <p>{item.institution}</p>
                </div>
              ))}
            </div>
          </section>

          <footer className="footer">
            <p>Have something good in mind?</p>
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              aria-label="Let’s talk on GitHub"
            >
              Let’s talk <span aria-hidden="true">↗</span>
            </a>
            <span className="footer-mark">
              {profile.name} · {currentYear}
            </span>
          </footer>
        </div>
      </main>
    </div>
  );
}

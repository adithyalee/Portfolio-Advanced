import { useEffect } from "react";
import { FeaturedList, FollowText, Loader, Magnetic, MoreProjects, type Project } from "./fx";

// Facts come from the resume in public/files and from each repository's README.
const EMAIL = "thaninkiadithya@gmail.com";
const GITHUB = "https://github.com/adithyalee";
const LINKEDIN = "https://linkedin.com/in/adithyathaninki";
const RESUME = "/files/Adithya-Thaninki-Resume.pdf";

const nav = [
  ["work", "Work"],
  ["experience", "Experience"],
  ["skills", "Skills"],
  ["contact", "Contact"],
];

const proof = [
  ["80%", "less processing runtime (10 hours to 2) at Statistics Canada"],
  ["2M+", "daily transactions powered by services I developed at TCS"],
  ["99.9%", "SLA I contributed to through production releases"],
  ["91%", "accuracy in computer vision research, 12% above baseline"],
];

const featured: Project[] = [
  {
    title: "DevPulse",
    summary: "GitHub activity analytics platform",
    points: [
      "Under 50ms webhook responses by offloading GitHub events to a BullMQ and Redis queue.",
      "About 85% cache hits and under 10ms cached p99 latency with Redis cache-aside.",
      "12 REST endpoints secured with JWT, bcrypt and HMAC webhook verification.",
      "4-service Docker stack released to AWS EC2 through GitHub Actions.",
    ],
    stack: ["Angular", "TypeScript", "Express", "PostgreSQL", "MongoDB", "Redis", "AWS"],
    flow: ["GitHub webhook", "BullMQ + Redis queue", "Database", "Angular dashboard"],
  },
  {
    title: "Vediomax",
    summary: "Generative AI video SaaS, built solo",
    points: [
      "3-tier product with React, TypeScript and 10+ REST endpoints.",
      "6 AI services in an 8-stage workflow using Inngest and AWS Lambda.",
      "Duplicate processing prevented with O(1) hash-based event deduplication.",
    ],
    stack: ["React", "Next.js", "TypeScript", "FastAPI", "Django", "GraphQL", "AWS Lambda"],
    flow: ["Script", "Voiceover", "Captions", "AI images", "Video"],
    repo: "https://github.com/adithyalee/Vediomax-AI-video-generator-scheduler",
  },
  {
    title: "WatchAgent",
    summary: "Real-time event-driven weather data pipeline",
    points: [
      "8 anomaly detectors with 2-sigma rolling windows across 3 cities.",
      "Duplicate events eliminated with O(1) lookups keyed on city and timestamp.",
      "2 to 32 second exponential backoff in a 3-service Docker Compose stack.",
    ],
    stack: ["Python", "FastAPI", "SQLAlchemy", "SQLite", "Docker"],
    flow: ["Open-Meteo", "Poller", "SQLite", "8 detectors", "API"],
    repo: "https://github.com/adithyalee/WatchAgent-Weather-Monitor",
  },
];

// [name, category, description, stack, repository], best first
const more = [
  ["Project Aether", "AI", "A personal assistant that controls the OS, remembers between sessions and learns new skills.", "Python · Gemini · Ollama · RAG", "Project-Aether"],
  ["6-DOF Pose Benchmarking", "AI", "Camera calibration, pose estimation and an automated benchmarking and export pipeline.", "Python · OpenCV · PyTorch · ONNX", "6-DOF-Pose-Estimation-Benchmarking-Pipeline"],
  ["Secure Transaction Monitor", "Backend", "Three-node peer-to-peer transaction monitor with layered cryptography. Graduate coursework.", "Python · Cryptography", "Secure-Engineering-Project"],
  ["CloudCoder IDE", "Web", "Browser code editor where several people edit the same file at once.", "React · Monaco · Yjs · Socket.IO", "CloudCoder-IDE"],
  ["AI UI/UX Mockup Generator", "AI", "Generates UI and UX design mockups with AI, with sign-in and a serverless database.", "Next.js · Clerk · Neon", "uiuxmockup"],
  ["Spring Boot REST API", "Backend", "Student CRUD API with controller, JPA entity and repository layers.", "Java · Spring Boot · MySQL", "Springboot"],
  ["Support Ticket System", "Web", "Triage app with queues, teams and internal notes. Internship project.", "React · Vite", "Ticket-System"],
  ["Carpet Business Website", "Web", "Client website for carpet installation and repair in Ottawa.", "HTML · CSS", "Carpetwebiste---For-Client"],
];

const jobs = [
  {
    role: "Statistical Programmer",
    org: "Statistics Canada",
    place: "Ottawa, Hybrid",
    dates: "May 2026 – Dec 2026",
    points: [
      "Cut processing runtime 80% (10 hours to 2) by rebuilding SAS workflows as Python pipelines in Microsoft Fabric.",
      "Accelerated execution 78% (45 to under 10 minutes) by migrating 500+ lines of SAS to Python and DuckDB.",
      "Automated testing and deployment of 5 reusable Python modules with GitLab CI/CD and peer review.",
      "Partitioned 1.5GB+ of data with zero data loss using Parquet storage and unified DuckDB views.",
      "Enabled analytics on data from 1995 to present with Oracle-to-Delta Lake pipelines, PySpark and Power BI.",
    ],
  },
  {
    role: "Software Engineer · United Airlines Bag Manager platform",
    org: "Tata Consultancy Services",
    place: "Remote",
    dates: "May 2024 – Aug 2025",
    points: [
      "Powered 2M+ daily transactions with backend features in 4+ Java Spring Boot microservices.",
      "Improved response times 20% by debugging root causes with Datadog monitoring and log analysis.",
      "Delivered 3+ enterprise specifications through business logic and REST API changes.",
      "Contributed to a 99.9% SLA by supporting releases through a 3-stage Jenkins CI/CD pipeline.",
      "Raised code quality in an 8-member Agile team with unit, integration and regression testing.",
    ],
  },
  {
    role: "Computer Vision Research Intern",
    org: "CSIR-CEERI",
    place: "Pilani, India",
    dates: "Dec 2022 – Mar 2023",
    points: ["Reached 91% accuracy, 12% above baseline, on 10,000+ images using OpenCV and Scikit-learn."],
  },
];

const skills = [
  ["Languages", "Java, Python, TypeScript, JavaScript, SQL, HTML5, Swift, Kotlin, SAS, Go, Scala, C, C++"],
  ["Frameworks", "Spring, Spring Boot, Angular, React, Next.js, Express, FastAPI, Django, REST, GraphQL"],
  ["AI & agents", "Generative AI, AI Agents, GitHub Copilot, Devin.AI, Claude Code, Gemini, Prompt Engineering"],
  ["Data & cloud", "Splunk, Tableau, Adobe Analytics, Power BI, Datadog, AWS"],
  ["Delivery", "Docker, Jenkins, GitHub Actions"],
  ["Practices", "Workflow Design, GenAI Optimization, Back-End, Front-End, Data Analytics, Agile"],
];

const certs = [
  "Azure Fundamentals (AZ-900)",
  "Azure AI Fundamentals (AI-900)",
  "AWS Certified Cloud Practitioner",
  "IBM Machine Learning",
  "Power Platform Fundamentals",
];

const ext = { target: "_blank", rel: "noreferrer" } as const;

export default function App() {
  const sent = new URLSearchParams(window.location.search).has("sent");

  // The page renders after load, so the browser misses the #section jump.
  useEffect(() => {
    document.getElementById(window.location.hash.slice(1))?.scrollIntoView();
  }, []);

  return (
    <>
      <Loader />
      <a className="skip" href="#main">Skip to content</a>

      <svg width="0" height="0" aria-hidden="true" className="defs">
        <filter id="lens" x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency="0.008 0.012" numOctaves="1" result="n" />
          <feDisplacementMap in="SourceGraphic" in2="n" scale="38" xChannelSelector="R" yChannelSelector="G" />
        </filter>
      </svg>

      <header className={"chrome" in window ? "bar bend" : "bar"}>
        <a className="brand" href="#top">AT<span>.</span></a>
        <nav aria-label="Sections">
          <ul>
            {nav.map(([id, label]) => (
              <li key={id}><a href={`#${id}`}>{label}</a></li>
            ))}
          </ul>
        </nav>
        <a className="pill pill-solid" href={RESUME} {...ext}>Resume</a>
      </header>

      <main id="main">
        <section className="hero" id="top" aria-label="Introduction">
          <div className="halo" aria-hidden="true" />
          <img className="me" src="/images/adithya.webp" alt="Adithya Thaninki, smiling" width="1100" height="1500" />

          <p className="place">
            <span>Based in<br />Canada</span>
            <i aria-hidden="true">
              <svg className="globe" viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="10" />
                <path d="M2 12h20M4 7h16M4 17h16" />
                <ellipse cx="12" cy="12" rx="10" ry="10" />
                <ellipse cx="12" cy="12" rx="10" ry="10" />
                <ellipse cx="12" cy="12" rx="10" ry="10" />
              </svg>
            </i>
          </p>

          <div className="who">
            <span className="arrow" aria-hidden="true">↘</span>
            <p className="who-role">Software Engineer<br />AI &amp; Cloud</p>
            <p>Java microservices, Python data pipelines and AI products.</p>
            <div className="who-links">
              <a className="pill pill-lime" href={RESUME} {...ext}>View resume</a>
              <a className="pill" href={GITHUB} {...ext}>GitHub</a>
              <a className="pill" href={LINKEDIN} {...ext}>LinkedIn</a>
            </div>
          </div>

          <h1 className="marquee" aria-label="Adithya Thaninki">
            <span className="track" aria-hidden="true">
              <span><b>Adithya Thaninki</b><i> — Software Engineer — AI — Cloud —&nbsp;</i></span>
              <span><b>Adithya Thaninki</b><i> — Software Engineer — AI — Cloud —&nbsp;</i></span>
            </span>
          </h1>
          <label className="pause">
            <input type="checkbox" /> Pause motion
          </label>
        </section>

        <section className="wrap intro" aria-label="About">
          <p className="statement">
            I build <em>backend services</em>, <em className="blue">data pipelines</em> and{" "}
            <em className="coral">AI products</em>: at Statistics Canada, at Tata Consultancy Services and on my own.
          </p>
          <ul className="proof" aria-label="Highlights">
            {proof.map(([n, label]) => (
              <li key={n}><strong>{n}</strong><span>{label}</span></li>
            ))}
          </ul>
        </section>

        <section className="wrap section" id="work" aria-labelledby="work-h">
          <h2 id="work-h" className="kicker">Selected work</h2>
          <FeaturedList items={featured} />
          <h2 className="big more-h">More projects</h2>
          <MoreProjects items={more} />
          <article className="paper">
            <p className="kicker">Publication · ICRTC 2023 · Peer-reviewed</p>
            <h3>Feature Over Exemplification-Based Classification for Revelation of Hypothyroid</h3>
            <p>
              Co-author. Springer LNNS 600. Hypothyroid classification using Random Forest with ADASYN.
            </p>
            <div className="who-links">
              <a className="pill pill-ink" href="/files/FeatureHypothyroid_MSD.pdf" {...ext}>Read the paper</a>
              <a className="pill pill-ink" href="https://www.researchgate.net/publication/369407939_Feature_Over_Exemplification-Based_Classification_for_Revelation_of_Hypothyroid" {...ext}>ResearchGate</a>
            </div>
          </article>
        </section>

        <section className="wrap section" id="experience" aria-labelledby="experience-h">
          <h2 id="experience-h" className="big">Experience</h2>
          {jobs.map((j) => (
            <article className="job" key={j.org}>
              <div>
                <h3>{j.org}</h3>
                <p>{j.role}</p>
                <p className="muted">{j.dates} · {j.place}</p>
              </div>
              <ul>{j.points.map((t) => <li key={t}>{t}</li>)}</ul>
            </article>
          ))}
        </section>

        <section className="wrap section" id="skills" aria-labelledby="skills-h">
          <h2 id="skills-h" className="big">Skills</h2>
          <dl className="skills">
            {skills.map(([k, v]) => (
              <div key={k}><dt>{k}</dt><dd>{v}</dd></div>
            ))}
          </dl>
          <div className="school">
            <div>
              <h3>MEng, Software Engineering (Co-op)</h3>
              <p>Carleton University, Ottawa</p>
              <p className="muted">Sept 2025 – May 2027 (expected)</p>
            </div>
            <div>
              <h3>B.Tech, Computer Science and Engineering</h3>
              <p>Vel Tech Rangarajan Dr. Sagunthala R&amp;D Institute, Chennai</p>
              <p className="muted">2019 – 2023</p>
            </div>
            <div>
              <h3>Certifications</h3>
              <ul>{certs.map((c) => <li key={c}>{c}</li>)}</ul>
            </div>
          </div>
        </section>

        <section className="contact" id="contact" aria-labelledby="contact-h">
          <div className="liquid" aria-hidden="true"><i /><i /></div>
          <div className="wrap">
            <FollowText id="contact-h" lines={["Let's work", "together"]} />
            <div className="contact-row">
              <Magnetic href={`mailto:${EMAIL}`}>Email me</Magnetic>
              {sent ? (
                <p role="status" className="thanks">Thanks, your message was sent. I will reply by email.</p>
              ) : (
                <form className="form" action={`https://formsubmit.co/${EMAIL}`} method="POST">
                  <input type="hidden" name="_subject" value="Portfolio contact form" />
                  <input type="hidden" name="_next" value={`${window.location.origin}${window.location.pathname}?sent=1#contact`} />
                  <label>Name<input type="text" name="name" autoComplete="name" required /></label>
                  <label>Email<input type="email" name="email" autoComplete="email" required /></label>
                  <label>Message<textarea name="message" rows={4} required /></label>
                  <button className="pill pill-lime" type="submit">Send message</button>
                </form>
              )}
            </div>
            <footer>
              <span>© 2026 Adithya Thaninki. All rights reserved.</span>
              <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
              <a href={GITHUB} {...ext}>GitHub</a>
              <a href={LINKEDIN} {...ext}>LinkedIn</a>
            </footer>
          </div>
        </section>
      </main>
    </>
  );
}

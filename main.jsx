import React, { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  Sun,
  Moon,
  Menu,
  X,
  ArrowUpRight,
  ArrowRight,
  Download,
  MapPin,
  Github,
  Linkedin,
  Mail,
  Phone,
  CodeXml,
  Layers,
  Database,
  Terminal,
  Trophy,
  Award,
  CalendarDays,
  ShoppingBag,
  ArrowUp,
  Send,
} from "lucide-react";
import "@fontsource-variable/inter/index.css";
import "@fontsource-variable/space-grotesk/index.css";
import "./style.css";
import Art from "./Art";

const email = "prakashchandora18@gmail.com";
const socials = [
  [Github, "GitHub", "https://github.com/prakash182"],
  [Linkedin, "LinkedIn", "https://www.linkedin.com/in/prakashprajapat15"],
  [Mail, "Email", "mailto:" + email],
];
const nav = [
  "Home",
  "About",
  "Skills",
  "Experience",
  "Projects",
  "Achievements",
  "Contact",
];
const skills = [
  [
    CodeXml,
    "Languages",
    "JavaScript (ES6+), TypeScript, C++, Java, Python, SQL",
  ],
  [
    Layers,
    "Frontend & State",
    "React.js, HTML5, CSS3, Tailwind CSS, Redux Toolkit, Context API, React Hooks, Vite, Responsive Web Design, Jest, React Testing Library",
  ],
  [
    Database,
    "Backend & Databases",
    "Node.js, Express.js, REST APIs, MongoDB, Mongoose, MySQL, JWT, bcrypt, RBAC, OTP Verification",
  ],
  [
    Terminal,
    "Tools & CS Fundamentals",
    "Git, GitHub, Postman, Chrome DevTools, VS Code, Linux, OOP, OS, DBMS, DSA, Computer Networks",
  ],
];
const projects = [
  {
    icon: CalendarDays,
    title: "Placement Drive Scheduler",
    date: "Aug 2026 – Present",
    description:
      "Built a dashboard for coordinators to schedule 800+ students across 35+ companies. Connected 12+ REST endpoints for schedule generation, analytics and conflict tracking, cutting manual scheduling effort by 60%.",
    stack: "React, Node.js, Express.js, MongoDB, Vite",
  },
  {
    icon: ShoppingBag,
    title: "ShopMint",
    date: "May 2026 – July 2026",
    description:
      "Built a full-stack e-commerce app with two user roles and separate dashboard views for products, orders and users. Integrated email OTP verification, JWT authentication, Razorpay checkout and Cloudinary media storage.",
    stack:
      "React, Redux Toolkit, Node.js, Express.js, MongoDB, JWT, Razorpay, Cloudinary",
  },
];
function Tags({ list }) {
  return (
    <div className="flex flex-wrap gap-2">
      {list.split(", ").map((x) => (
        <span className="tag" key={x}>
          {x}
        </span>
      ))}
    </div>
  );
}
function Socials() {
  return (
    <div className="flex gap-5">
      {socials.map(([Icon, name, url]) => (
        <a key={name} aria-label={name} href={url}>
          <Icon size={21} />
        </a>
      ))}
    </div>
  );
}
function Section({ index, title, children }) {
  return (
    <section id={nav[index].toLowerCase()}>
      <div className="wrap reveal">
        <small>
          0{index} / {nav[index]}
        </small>
        <h2>
          {title}
          <b>.</b>
        </h2>
        {children}
      </div>
    </section>
  );
}
function App() {
  const [light, toggle] = useState(localStorage.theme === "light"),
    [open, menu] = useState(false),
    [active, set] = useState("Home");
  useEffect(() => {
    document.documentElement.classList.toggle("light", light);
    localStorage.theme = light ? "light" : "dark";
  }, [light]);
  useEffect(() => {
    const observer = new IntersectionObserver((entries) =>
      entries.forEach((e) => {
        if (e.isIntersecting) e.target.classList.add("visible");
      }),
    );
    document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
    function track() {
      set(
        innerHeight + scrollY >= document.documentElement.scrollHeight - 3
          ? "Contact"
          : nav
              .filter(
                (n) =>
                  document
                    .getElementById(n.toLowerCase())
                    .getBoundingClientRect().top <
                  innerHeight * 0.36,
              )
              .pop() || "Home",
      );
    }
    track();
    window.addEventListener("scroll", track);
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", track);
    };
  }, []);
  function draft(e) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    location.href =
      "mailto:" +
      email +
      "?subject=" +
      encodeURIComponent("Portfolio inquiry from " + f.get("name")) +
      "&body=" +
      encodeURIComponent(
        f.get("message") + "\n\n" + f.get("name") + "\n" + f.get("email"),
      );
  }
  return (
    <>
      <header onKeyDown={(e) => e.key === "Escape" && menu(false)}>
        <div className="wrap flex items-center justify-between">
          <a href="#home" className="logo" onClick={() => menu(false)}>
            <b>&lt;</b>PP<b>/&gt;</b>
          </a>
          <nav className={open ? "open" : ""}>
            {nav.map((n) => (
              <a
                key={n}
                aria-current={active === n ? "location" : undefined}
                onClick={() => menu(false)}
                href={"#" + n.toLowerCase()}
              >
                {n}
              </a>
            ))}
          </nav>
          <div className="flex gap-3">
            <button
              className="round"
              aria-label="Toggle theme"
              aria-pressed={light}
              onClick={() => toggle(!light)}
            >
              {light ? <Moon size={19} /> : <Sun size={20} />}
            </button>
            <button
              className="lg:hidden"
              aria-expanded={open}
              aria-label="Navigation menu"
              onClick={() => menu(!open)}
            >
              {open ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </header>
      <main onClick={() => menu(false)}>
        <section id="home">
          <div className="wrap hero">
            <div>
              <div className="intro">
                <i />
                Hello, I'm
              </div>
              <h1>
                Prakash
                <br />
                Prajapat<b>.</b>
              </h1>
              <h3>Software Developer</h3>
              <p className="specialty">Frontend &amp; Full-Stack Developer</p>
              <p className="flex items-center gap-2 mt-4 text-sm">
                <MapPin size={16} /> Jaipur, Rajasthan, India
              </p>
              <div className="actions flex flex-wrap gap-3">
                <a className="btn primary" href="#projects">
                  View Projects <ArrowUpRight />
                </a>
                <a className="btn" href="./Prakash-Prajapat.pdf" download>
                  <Download /> Download Resume
                </a>
              </div>
              <Socials />
            </div>
            <Art />
          </div>
        </section>
        <Section index={1} title="About me">
          <div className="flex flex-col md:flex-row gap-9 items-center">
            <div className="grid gap-8 md:grid-cols-2">
              <p>
                I'm a Computer Science graduate from Chandigarh University. I
                work with JavaScript, TypeScript and React.js, drawing on a
                strong foundation in data structures and algorithms.
              </p>
              <p>
                I build responsive, data-driven web applications, from reusable
                UI components to interactive dashboards. I also develop and
                integrate REST APIs to connect those interfaces to backend
                services.
              </p>
            </div>
          </div>
        </Section>
        <Section index={2} title="Technical skills">
          <div className="cards">
            {skills.map(([Icon, title, list]) => (
              <article key={title}>
                <Icon />
                <h3>{title}</h3>
                <Tags list={list} />
              </article>
            ))}
          </div>
        </Section>
        <Section index={3} title="Experience & education">
          <div className="timeline">
            <article>
              <time>May 2024 – July 2024</time>
              <h3>Summer Intern • Advanced Data Structures &amp; Algorithms</h3>
              <strong>Chandigarh University</strong>
              <p>
                Completed six weeks of intensive C++ training covering arrays,
                linked lists, stacks, queues, trees, graphs, searching, sorting
                and recursion.
              </p>
            </article>
            <article>
              <time>Aug 2022 – June 2026</time>
              <h3>B.E. in Computer Science</h3>
              <strong>Chandigarh University</strong>
              <p>CGPA 7.3</p>
            </article>
          </div>
        </Section>
        <Section index={4} title="Featured projects">
          <div className="cards">
            {projects.map(
              ({ icon: Icon, title, date, description, stack, live, code }) => (
                <article key={title} className="project flex flex-col gap-5">
                  <div className="flex items-center justify-between">
                    <Icon />
                    <time>{date}</time>
                  </div>
                  <h3>{title}</h3>
                  <p>{description}</p>
                  <Tags list={stack} />
                  <div className="mt-auto pt-4 flex flex-wrap gap-3">
                    {[
                      [live, "Live demo", ArrowUpRight],
                      [code, "Code", Github],
                    ].map(([url, label, Symbol]) => (
                      <a
                        key={label}
                        className="btn"
                        href={
                          url ||
                          "mailto:" +
                            email +
                            "?subject=" +
                            encodeURIComponent(
                              title + " — " + label + " request",
                            )
                        }
                      >
                        {url ? label : "Request " + label.toLowerCase()}
                        <Symbol />
                      </a>
                    ))}
                  </div>
                </article>
              ),
            )}
          </div>
        </Section>
        <Section index={5} title="Achievements & certifications">
          <div className="cards">
            <article>
              <Trophy />
              <h3>400+ DSA problems solved</h3>
              <p>Across LeetCode, GeeksforGeeks and HackerRank.</p>
            </article>
            <article>
              <Award />
              <h3>NPTEL SWAYAM</h3>
              <strong>Cloud Computing, IoT &amp; Edge ML</strong>
              <p>IIT Kanpur</p>
              <strong>Computer Organization &amp; Architecture</strong>
              <p>IIT Guwahati</p>
            </article>
          </div>
        </Section>
        <Section index={6} title="Get in touch">
          <div className="cards">
            <div className="flex flex-col items-start gap-6">
              <a href={"mailto:" + email}>
                <Mail />
                {email}
              </a>
              <a href="tel:+919024913244">
                <Phone />
                +91-9024913244
              </a>
              <Socials />
            </div>
            <form onSubmit={draft} className="grid gap-4">
              <label>
                Name
                <input
                  name="name"
                  autoComplete="name"
                  required
                  maxLength="100"
                />
              </label>
              <label>
                Email
                <input
                  type="email"
                  name="email"
                  autoComplete="email"
                  required
                />
              </label>
              <label>
                Message
                <textarea name="message" required rows="5" maxLength="1200" />
              </label>
              <button className="btn primary">
                Open email draft <Send />
              </button>
              <p className="text-sm">
                Review and send your message in your email app.
              </p>
            </form>
          </div>
        </Section>
      </main>
      <footer className="wrap flex flex-wrap gap-4 justify-between py-8 text-sm">
        © {new Date().getFullYear()} Prakash Prajapat
        <a href="#home">
          Back to top <ArrowUp size={16} />
        </a>
      </footer>
    </>
  );
}
createRoot(document.getElementById("root")).render(<App />);

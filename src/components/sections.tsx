import { useState } from "react";
import {
  Accordion,
  AccordionHeader,
  AccordionItem,
  AccordionPanel,
  AccordionTrigger,
} from "@ui-sdk/react/accordion";
import { Button } from "@ui-sdk/react/button";
import { ArrowUp, ArrowUpRight, Check, Copy, Download, Plus } from "lucide-react";
import {
  email,
  github,
  jobs,
  linkedin,
  principleIds,
  principles,
  projects,
  xeoPerformance,
} from "@/content/portfolio";
import { Spark } from "./hero";
import { Mark } from "./mark";
import { Example, type DemoProps } from "./project-diagrams";

export function Work({
  selected,
  onChange,
  demo,
  onDemo,
}: { selected: string[]; onChange: (value: string[]) => void } & DemoProps) {
  return (
    <section className="work section" id="work" aria-labelledby="work-heading">
      <h2 id="work-heading">
        Selected work<sup>04</sup>
      </h2>
      <Accordion
        className="projects"
        aria-label="Selected projects"
        value={selected}
        onValueChange={onChange}
      >
        {projects.map((p, index) => (
          <AccordionItem key={p.id} value={p.id} className="project">
            <AccordionHeader className="project-head" id={p.id}>
              <AccordionTrigger aria-label={p.title} className="project-link">
                <span className="micro">0{index + 1}</span>
                <span>{p.title}</span>
                <span className="discipline">{p.discipline}</span>
                <span className="micro">{p.company}</span>
                <Plus aria-hidden="true" strokeWidth={1.4} />
              </AccordionTrigger>
            </AccordionHeader>
            <AccordionPanel className="project-body">
              <div className="case">
                <div>
                  <h4>{p.heading}</h4>
                  <p>{p.intro}</p>
                  <p>{p.detail}</p>
                  {"outcome" in p && <p>{p.outcome}</p>}
                  {p.id === "planner" && (
                    <a className="out" href="/joao-costa-ai-planner.pdf" target="_blank" rel="noreferrer">
                      Read the case study (PDF) <ArrowUpRight />
                    </a>
                  )}
                </div>
                <Example project={p.id} demo={demo} onDemo={onDemo} />
              </div>
            </AccordionPanel>
          </AccordionItem>
        ))}
      </Accordion>
    </section>
  );
}

export function About({ current }: { current: string }) {
  return (
    <section className="about section" id="about" aria-labelledby="about-heading">
      <div className="kicker micro">
        <Spark /> About me
      </div>
      <h2 id="about-heading">
        I build AI products and the systems that let coding agents <em>work autonomously.</em>
      </h2>
      <section id="principles" aria-labelledby="principles-heading">
        <div className="principle-intro">
          <h3 id="principles-heading" className="micro">
            Five principles
          </h3>
          <p>What would I need to see to trust a change I didn’t watch being made?</p>
        </div>
        <ol>
          {principleIds.map((id, index) => (
            <li key={id} id={id}>
              <span className="micro" aria-hidden="true">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h4>
                <a href={"#" + id} aria-current={current === id ? "location" : undefined}>
                  {principles[id].title}
                </a>
              </h4>
              <p>{principles[id].description}</p>
            </li>
          ))}
        </ol>
      </section>
      <div className="bio" id="xeo360">
        <div>
          <p>
            At XEO360, I took an AI content planner and an AI writer <strong>from concept to production.</strong>{" "}
            XEO360 helps marketing teams understand how their brands appear in AI search.
          </p>
          <p>
            As a founding engineer, I own the customer-facing app’s design, frontend architecture and
            performance. I led a full frontend migration, rebuilt navigation and sign-in, and turned the
            design standards I set into shared components and automated checks.
          </p>
          <p>{xeoPerformance}</p>
        </div>
        <div>
          <p>
            <strong>I give agents as much autonomy as I can verify.</strong> I designed and built the
            autonomous development systems I used to ship both products.
          </p>
          <p>
            Coding agents take a brief, work in parallel and open pull requests on their own. A separate
            agent tests each change against the brief in the running app. I review the evidence.{" "}
            <strong>I decide what gets merged.</strong>
          </p>
          <p>
            Before XEO360, I built parts of DataChat’s AI assistant and led five developers at MIGSO-PCUBED.
            I work remotely from Porto, Portugal, with international teams. I’m drawn to AI engineering and
            product roles where I can shape what we build and stay hands-on with the code.
          </p>
        </div>
      </div>
      <div id="experience">
        <div className="career-heading">
          <h3 className="micro">Experience</h3>
          <a className="out" href="/Resume_JoaoCosta.pdf" download="Joao-Costa-Resume.pdf">
            Download résumé <Download />
          </a>
        </div>
        <ol>
          {jobs.map(([company, title, dates]) => (
            <li key={company}>
              <strong>{company}</strong>
              <span>{title}</span>
              <span className="micro">{dates}</span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function Contact() {
  const [copied, setCopied] = useState("");
  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(email);
      setCopied("Copied");
    } catch {
      setCopied("Select the email to copy it");
    }
    setTimeout(() => setCopied(""), 3000);
  }
  return (
    <footer id="contact" className="section">
      <div className="kicker micro">
        <Mark /> Contact
      </div>
      <h2>
        <a href={"mailto:" + email}>
          Get in touch
          <ArrowUpRight strokeWidth={1.55} />
        </a>
      </h2>
      <div className="address">
        <a href={"mailto:" + email}>{email}</a>
        <Button onClick={copyEmail} aria-label="Copy email address">
          {copied === "Copied" ? <Check /> : <Copy />}
        </Button>
        <span className="micro" aria-live="polite">
          {copied}
        </span>
      </div>
      <div className="elsewhere">
        <a className="out" href={linkedin} target="_blank" rel="noreferrer">
          LinkedIn <ArrowUpRight />
        </a>
        <a className="out" href={github} target="_blank" rel="noreferrer">
          GitHub <ArrowUpRight />
        </a>
        <a href="#home" className="out">
          Back to top <ArrowUp />
        </a>
      </div>
    </footer>
  );
}

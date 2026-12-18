import { ArrowDown, ArrowUpRight } from "lucide-react";
import { useEffect, useState } from "react";
import { Mark } from "./mark";
import { Portrait } from "./portrait";

function Porto() {
  const [time, setTime] = useState("--:--:--");
  useEffect(() => {
    const clock = new Intl.DateTimeFormat("en-GB", { timeZone: "Europe/Lisbon", timeStyle: "medium" });
    function update() {
      setTime(clock.format(new Date()));
    }
    update();
    const timer = setInterval(update, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="porto micro">
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.45"
        width="19"
        height="19"
        aria-hidden="true"
      >
        <circle cx="12" cy="12" r="10.6" />
        <ellipse cx="12" cy="12" rx="5.1" ry="10.6" />
        <path d="M1.5 12h21M3.3 6.1Q12 10 20.7 6.1M3.3 17.9Q12 14 20.7 17.9" />
      </svg>
      Porto, PT <time>{time}</time>
    </div>
  );
}

export function Spark() {
  return (
    <svg className="spark" viewBox="0 0 100 100" aria-hidden="true">
      {Array.from({ length: 6 }, (_, index) => (
        <path
          key={index}
          d="M50 0v100"
          stroke="currentColor"
          strokeWidth="10"
          transform={`rotate(${index * 30} 50 50)`}
        />
      ))}
    </svg>
  );
}

export default function Hero({ active }: { active: boolean }) {
  return (
    <section className="hero" id="home" aria-label="Introduction">
      <header>
        <a className="brand" href="#home" aria-label="João Costa, home">
          <Mark interactive />
        </a>
        <Porto />
        <nav aria-label="Main">
          <a href="#work">
            Work<sup>04</sup>
          </a>
          <a href="#about">About</a>
          <a href="#contact">
            Contact <ArrowUpRight size={17} strokeWidth={2.2} />
          </a>
        </nav>
      </header>
      <Portrait active={active} />
      <div className="identity">
        <h1>
          João
          <Spark />
          <br />
          Costa
        </h1>
        <div className="role">
          <p>AI Product Engineer</p>
          <p>
            Founding Engineer at{" "}
            <a href="https://xeo360.com" target="_blank" rel="noreferrer">
              XEO360
              <ArrowUpRight aria-hidden="true" />
            </a>
          </p>
          <a className="specialty micro" href="#principles">
            Autonomous software development &amp; AI agents <ArrowDown aria-hidden="true" />
          </a>
        </div>
      </div>
      <a className="scroll micro" href="#work">
        <ArrowDown size={18} strokeWidth={1.7} />
        Scroll to explore
      </a>
    </section>
  );
}

"use client";

import { useCallback, useEffect, useState } from "react";
import Hero from "@/components/hero";
import { Work, About, Contact } from "@/components/sections";
import { Conversation } from "@/components/conversation";
import { type Destination, type Demo, projects } from "@/content/portfolio";

export default function Portfolio() {
  const [selected, setSelected] = useState<string[]>([]);
  const [demo, setDemo] = useState<Demo>();
  const [active, setActive] = useState(false);
  const [current, setCurrent] = useState("");

  const navigate = useCallback((target: Destination, demo?: Demo) => {
    const project = projects.find(({ id }) => id === target);
    if (project || target === "work") setSelected(project ? [target] : []);
    setDemo(demo);
    setCurrent(target);
    if (location.hash !== "#" + target) history.replaceState(null, "", "#" + target);
    requestAnimationFrame(() => {
      const heading = document.getElementById(target);
      if (!heading) return;
      const diagram = project && document.getElementById(target + "-demo");
      const panel = document.querySelector<HTMLElement>(".panel");
      let destination = heading;
      if (diagram && panel) {
        const margin = parseFloat(getComputedStyle(heading).scrollMarginTop);
        const height = diagram.getBoundingClientRect().bottom - heading.getBoundingClientRect().top;
        if (demo || height + margin > panel.offsetTop) destination = diagram;
      }
      destination.scrollIntoView({ block: "start" });
    });
  }, []);

  useEffect(() => {
    function restore() {
      const match = projects.find(({ id }) => "#" + id === location.hash);
      if (match) navigate(match.id);
      else setCurrent(location.hash.slice(1));
    }
    restore();
    window.addEventListener("hashchange", restore);
    return () => window.removeEventListener("hashchange", restore);
  }, [navigate]);

  return (
    <>
      <main>
        <Hero active={active} />
        <Work
          selected={selected}
          demo={demo}
          onDemo={setDemo}
          onChange={(value) => {
            setDemo(undefined);
            setCurrent("");
            setSelected(value);
            history.replaceState(null, "", "#" + (value[0] ?? "work"));
          }}
        />
        <About current={current} />
      </main>
      <Contact />
      <Conversation onNavigate={navigate} onActive={setActive} />
    </>
  );
}

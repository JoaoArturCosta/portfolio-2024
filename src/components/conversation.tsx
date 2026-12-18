import { useEffect, useEffectEvent, useLayoutEffect, useRef, useState } from "react";
import { ArrowUp, Keyboard, Mic, X } from "lucide-react";
import { Button } from "@ui-sdk/react/button";
import { Field, FieldLabel } from "@ui-sdk/react/field";
import { Input } from "@ui-sdk/react/input";
import { type Destination, type Demo, principleIds, projects } from "@/content/portfolio";
import { answer, opening, prepareGuide, type Answer } from "@/lib/guide";
import { voiceSession, type VoicePhase } from "@/lib/voice";

const phases = {
  starting: "Connecting…",
  listening: "Listening…",
  thinking: "Thinking…",
  speaking: "Speaking…",
};

function Wave() {
  return (
    <span className="wave" aria-hidden="true">
      {[6, 14, 23, 12, 32, 21, 13, 26, 18, 9, 5].map((height, index) => (
        <i key={height} style={{ height, animationDelay: -index * 0.43 + "s" }} />
      ))}
    </span>
  );
}

function currentSection(): Destination {
  const anchors: Destination[] = [
    "work",
    "about",
    "principles",
    ...principleIds,
    "xeo360",
    "experience",
    "contact",
  ];
  const project = projects.find(({ id }) =>
    document.getElementById(id)?.querySelector('[aria-expanded="true"]'),
  );
  if (project) anchors.splice(1, 0, project.id);
  return (
    anchors.reverse().find((id) => {
      const row = principleIds.some((principle) => principle === id);
      return (
        (document.getElementById(id)?.getBoundingClientRect().top ?? Infinity) <
        innerHeight * (row ? 0.1 : 0.4)
      );
    }) ?? "home"
  );
}

type Mode = "closed" | "voice" | "keyboard";

export function Conversation({
  onNavigate,
  onActive,
}: {
  onNavigate: (target: Destination, demo?: Demo) => void;
  onActive: (active: boolean) => void;
}) {
  const [mode, setMode] = useState<Mode>("closed");
  const [phase, setPhase] = useState<VoicePhase>("starting");
  const [input, setInput] = useState("");
  const [caption, setCaption] = useState("");
  const [notice, setNotice] = useState("");
  const [reply, setReply] = useState<Answer>(opening);
  const [question, setQuestion] = useState("");
  const [pending, setPending] = useState(false);
  const launch = useRef<HTMLButtonElement>(null);
  const editor = useRef<HTMLInputElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLElement>(null);
  const session = useRef<ReturnType<typeof voiceSession> | null>(null);
  const generation = useRef(0);
  const destination = useRef<Destination | null>(null);
  const previousMode = useRef<Mode>("closed");

  useLayoutEffect(() => {
    if (mode === previousMode.current) return;
    previousMode.current = mode;
    const target = mode === "closed" ? launch : mode === "keyboard" ? editor : closeButton;
    target.current?.focus({ preventScroll: true });
  }, [mode]);

  function stop() {
    generation.current++;
    destination.current = null;
    session.current?.cancel();
    session.current = null;
    onActive(false);
    setCaption("");
    setPending(false);
  }

  function close() {
    stop();
    setMode("closed");
  }

  function keyboard(reason = "") {
    stop();
    setMode("keyboard");
    setNotice(reason);
    void prepareGuide();
  }

  function talk() {
    stop();
    setMode("voice");
    setNotice("");
    onActive(true);
    void prepareGuide();
    session.current = voiceSession({
      phase: setPhase,
      caption: setCaption,
      submit: ask,
      fallback: keyboard,
      volume: (level) => panel.current?.style.setProperty("--volume", String(level)),
    });
    session.current.listen();
  }

  async function ask(value: string) {
    const text = value.trim();
    if (!text) return;
    if (/^(stop( listening)?|close( chat)?|goodbye|bye|exit)[.?!]?$/i.test(text)) {
      close();
      return;
    }
    const turn = ++generation.current;
    session.current?.cancel();
    setInput("");
    setCaption("");
    setQuestion(text);
    setNotice("");
    setPending(true);
    setPhase("thinking");
    const result = await answer(text, destination.current ?? currentSection());
    if (generation.current !== turn) return;
    if (result.target) {
      destination.current = result.target;
      onNavigate(result.target, result.demo);
    }
    setReply(result);
    setPending(false);
    session.current?.speak(result.text);
  }

  const keys = useEffectEvent((event: KeyboardEvent) => {
    if (event.ctrlKey || event.metaKey || event.altKey || event.isComposing) return;
    if (event.key === "Escape" && mode !== "closed") close();
    if (event.key === "/" && mode === "closed") {
      event.preventDefault();
      keyboard();
    }
  });
  const hide = useEffectEvent(() => {
    if (document.hidden && session.current) close();
  });
  const dispose = useEffectEvent(() => {
    generation.current++;
    session.current?.cancel();
  });

  useEffect(() => {
    function manualNavigation() {
      destination.current = null;
    }
    window.addEventListener("wheel", manualNavigation, { passive: true });
    window.addEventListener("touchmove", manualNavigation, { passive: true });
    window.addEventListener("hashchange", manualNavigation);
    document.querySelector("main")?.addEventListener("click", manualNavigation);
    window.addEventListener("keydown", keys);
    document.addEventListener("visibilitychange", hide);
    return () => {
      window.removeEventListener("wheel", manualNavigation);
      window.removeEventListener("touchmove", manualNavigation);
      window.removeEventListener("hashchange", manualNavigation);
      document.querySelector("main")?.removeEventListener("click", manualNavigation);
      window.removeEventListener("keydown", keys);
      document.removeEventListener("visibilitychange", hide);
      dispose();
    };
  }, []);

  useEffect(() => {
    const viewport = window.visualViewport;
    const element = panel.current;
    if (!viewport || !element || mode !== "keyboard") return;
    function fitPanel() {
      if (!viewport || !element) return;
      const inset = window.innerHeight - viewport.height - viewport.offsetTop;
      element.style.setProperty("--keyboard", Math.max(0, inset) + "px");
      element.style.setProperty("--visible-height", viewport.height + "px");
    }
    fitPanel();
    viewport.addEventListener("resize", fitPanel);
    viewport.addEventListener("scroll", fitPanel);
    return () => {
      viewport.removeEventListener("resize", fitPanel);
      viewport.removeEventListener("scroll", fitPanel);
    };
  }, [mode]);

  if (mode === "closed") {
    return (
      <div className="dock" data-mode={mode}>
        <Button
          className="talk"
          ref={launch}
          onClick={talk}
          data-agent-confirm="Start voice input through the browser microphone"
        >
          <Wave /> Talk to me
        </Button>
        <Button
          className="type"
          title="Type a question (/)"
          aria-keyshortcuts="/"
          aria-label="Type a question"
          onClick={() => keyboard()}
        >
          <Keyboard size={22} strokeWidth={1.6} />
        </Button>
      </div>
    );
  }

  const voice = mode === "voice";
  return (
    <section className="dock panel" ref={panel} data-mode={mode} aria-label="Portfolio conversation">
      <div className="panel-top">
        <Wave />
        <span className="micro" aria-live="polite">
          {voice ? phases[phase] : "João’s AI guide"}
        </span>
        <div className="panel-controls">
          {voice && (
            <Button aria-label="Switch to typing" onClick={() => keyboard()}>
              <Keyboard />
            </Button>
          )}
          <Button aria-label="Close conversation" onClick={close} ref={closeButton}>
            <X />
          </Button>
        </div>
      </div>
      <div className="response">
        {question && !caption && <p className="asked">{question}</p>}
        <div aria-live="polite">
          {caption ||
            (pending ? (
              "Looking through my work…"
            ) : (
              <p key={reply.text} className="answer">
                {reply.text.split(" ").map((word, i) => (
                  <span key={i} style={{ animationDelay: i * 19 + "ms" }}>
                    {word}{" "}
                  </span>
                ))}
              </p>
            ))}
        </div>
      </div>
      {notice && (
        <p className="notice" role="status">
          {notice}
        </p>
      )}
      <div className="prompts">
        {reply.prompts?.map((prompt) => (
          <Button key={prompt} onClick={() => ask(prompt)}>
            {prompt}
          </Button>
        ))}
      </div>
      {voice ? (
        <div className="voice-foot">
          <span>
            {phase === "speaking" ? "I’ll listen again after this." : "Say “stop” to end voice mode."}
          </span>
          {phase === "speaking" && <Button onClick={() => session.current?.listen()}>Interrupt</Button>}
        </div>
      ) : (
        <form
          onSubmit={(event) => {
            event.preventDefault();
            void ask(input);
            editor.current?.focus({ preventScroll: true });
          }}
        >
          <Field className="question">
            <FieldLabel className="sr-only">Ask about João</FieldLabel>
            <Input
              placeholder="Ask about my work…"
              ref={editor}
              value={input}
              onValueChange={setInput}
              autoComplete="off"
              maxLength={400}
            />
          </Field>
          <Button
            aria-label="Start voice input"
            data-agent-confirm="Start voice input through the browser microphone"
            onClick={talk}
          >
            <Mic />
          </Button>
          <Button
            aria-label="Send question"
            className="send"
            type="submit"
            disabled={!input.trim() || pending}
          >
            <ArrowUp />
          </Button>
        </form>
      )}
    </section>
  );
}

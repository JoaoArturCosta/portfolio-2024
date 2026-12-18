import type Search from "mini-semantic-search";
import {
  principles,
  principleIds,
  projects,
  xeoPerformance,
  type Demo,
  type Destination,
  type Principle,
} from "../content/portfolio";

export type Answer = {
  target?: Destination;
  demo?: Demo;
  text: string;
  prompts?: string[];
};

export const opening: Answer = {
  text: "What would you like to know about my work?",
  prompts: ["Show me your work", "How do you use AI?", "Get in touch"],
};

const chapters = {
  home: "I’m João, an AI product engineer in Porto. I build AI products and systems for autonomous software development. Want a tour of my work?",
  work: "At XEO360, I took an AI content planner and an AI writer from concept to production for marketing teams. Say “next” to see how the planner works.",
  planner:
    "I took XEO360’s AI content planner from concept to production. When AI search gives incomplete answers, the planner groups questions by what readers want to do and suggests articles. Editors decide what to write.",
  writer:
    "I took XEO360’s AI writer from concept to production. It drafts in the brand’s voice, checks sources with a research agent and revises the article based on feedback from a review agent and the editor.",
  track:
    "The planner proposes articles. Editors decide which are worth writing. After product demos, I worked with the founders to let editors reshape the plan before the writer starts.",
  datachat:
    "I built parts of DataChat’s AI assistant. You could ask a question in plain English and share the answer as a chart or dashboard. But what if your team defines sales differently?",
  about:
    "I’m João Costa, a founding engineer at XEO360. I shipped an AI content planner and writer for marketing teams and built the systems that let coding agents work autonomously.",
  principles:
    "I use five principles. Design the environment, verify changes independently, turn feedback into shared knowledge, run independent work in parallel and keep product decisions human.",
  ...principles,
  xeo360:
    "I took XEO360’s AI content planner and writer from concept to production for marketing teams. I designed and built the autonomous development systems I used to ship both.",
  experience:
    "I’m a founding engineer at XEO360, where I shipped an AI content planner and writer. Before that, I worked on DataChat’s AI assistant and a marketplace at RealFevr, and led five developers at MIGSO-PCUBED.",
  contact: "You can email me or send me a message on LinkedIn. Both links are here.",
} satisfies Record<Destination, string | (typeof principles)[Principle]>;

const dictionary: Answer = {
  target: "datachat",
  demo: "gross",
  text: "I helped bring the Data Assistant Dictionary out of beta. It lets people edit dataset and column definitions in chat. Try saying “show net sales.”",
  prompts: ["Show net sales", "Pivot tables", "Next"],
};

const development: Answer = {
  target: "xeo360",
  text: "I designed and built the workflow. Agents work in parallel and automatically open a GitHub pull request. A separate agent tests each change against the brief in the running app. I review the evidence and decide what to merge.",
  prompts: ["Who merges?", "Five principles"],
};

const more: Partial<Record<Destination, string>> = {
  planner:
    "Here’s a fictional example. One reader wants to buy a coffee grinder. Two need to fix one. If the repair guide already exists, the editor could update it and commission just the buying guide.",
  writer:
    "One writer stays with the article from brief to final edit. I built tools to check claims against sources, apply brand guidelines and revise drafts in response to editorial feedback.",
  track:
    "With Track only, editors can keep monitoring a question without commissioning an article. I made the job check their latest choice just before writing, even if a draft was already queued.",
  datachat: dictionary.text,
  xeo360: development.text,
  experience:
    "At MIGSO-PCUBED I led five developers building project planning tools. I also built a shared state management library and maintained our Storybook component library.",
};

const tour: Destination[] = ["home", "work", ...projects.map((p) => p.id), "about", "experience", "contact"];
const approach: Destination[] = ["principles", ...principleIds, "xeo360"];
const followUps: Partial<Record<Destination, string[]>> = {
  work: ["Show planner", "Show writer", "Editors", "DataChat"],
  about: ["Five principles", "XEO360 example", "Experience"],
  principles: ["First principle", "Verification", "XEO360 example"],
  xeo360: ["How did you ship?", "App ownership", "Performance"],
  planner: ["Group by intent", "Planner tests", "Next project"],
  writer: ["Ask for review", "How did you ship?", "Next project"],
  track: ["Skip the draft", "Tell me more", "Next project"],
  datachat: ["Dictionary", "Pivot tables", "Performance"],
  experience: ["Leadership", "Show projects", "Get in touch"],
  contact: ["Back home", "Show projects"],
  home: opening.prompts,
};

function chapter(target: Destination, text?: string): Answer {
  const entry = chapters[target];
  if (typeof entry !== "string") {
    return {
      target,
      text: text ?? entry.title + ". " + entry.spoken,
      prompts:
        target === "judgement"
          ? ["XEO360 example", "Previous principle", "Contact"]
          : ["Next principle", "All five", "XEO360"],
    };
  }
  return {
    target,
    text: text ?? entry,
    prompts: followUps[target] ?? ["Tell me more", "Next project", "All work"],
  };
}

const principleQuestions: Record<Principle, string[]> = {
  environment: [
    "environment",
    "agent tooling",
    "structure the codebase",
    "set up the codebase",
    "give agents context",
    "run the app independently",
  ],
  verification: [
    "verification",
    "independent verification",
    "trust a change",
    "trust coding agents",
    "verify a change",
    "verify changes",
    "separate agent",
    "test agent work",
    "test the running product",
  ],
  knowledge: [
    "engineering knowledge",
    "compounding knowledge",
    "repeat feedback",
    "repeated feedback",
    "same feedback twice",
    "recurring feedback",
    "automated checks",
    "shared components",
  ],
  parallel: [
    "parallel execution",
    "parallel work",
    "in parallel",
    "two prototypes",
    "second idea",
    "how do you prototype",
    "split work across agents",
  ],
  judgement: [
    "human judgment",
    "human judgement",
    "product judgement",
    "human decisions",
    "who decides what to build",
    "talk to users",
    "trade offs",
    "choose what to build",
  ],
};

type Topic = { target: Destination; questions: string[]; answer?: string; prompts?: string[] };
const topics: Topic[] = [
  {
    target: "work",
    questions: [
      "show me your work",
      "portfolio projects",
      "what have you built",
      "selected work",
      "all work",
      "what have you shipped",
      "give me a tour",
      "what did you work on",
      "projects",
      "show projects",
      "work",
      "do you have some examples",
    ],
  },
  {
    target: "about",
    questions: [
      "about me",
      "who are you",
      "what is your name",
      "what kind of engineer are you",
      "biography",
      "tell me about yourself",
      "who is joao costa",
      "introduce yourself",
      "what do you do",
    ],
  },
  {
    target: "xeo360",
    questions: [
      "xeo360",
      "xeo",
      "xeo360 example",
      "current company",
      "founding engineer",
      "current role",
      "what did you ship at xeo360",
      "what went to production",
      "did you ship both",
      "were they prototypes",
      "planner and writer",
      "planner and the writer",
      "did both ship",
    ],
  },
  {
    target: "xeo360",
    questions: ["what does xeo do", "what does xeo360 do", "marketing teams", "ai search"],
    answer:
      "XEO360 helps marketing teams see how their brands appear in AI search. When an answer is incomplete or out of date, the planner suggests what to publish and the writer drafts it for an editor.",
    prompts: ["Show planner", "Show writer", "App ownership"],
  },
  {
    target: "xeo360",
    questions: [
      "how did you ship",
      "how did you build both",
      "who built the systems",
      "who built the autonomous systems",
      "autonomous development systems",
      "who designed the systems",
      "agent workflow",
      "autonomous workflow",
      "development systems",
      "autonomous development",
    ],
    answer: development.text,
    prompts: development.prompts,
  },
  {
    target: "xeo360",
    questions: [
      "app ownership",
      "what do you own",
      "what did you own",
      "role at xeo360",
      "responsible for",
      "app design",
      "customer facing app",
      "product design",
      "design standards",
      "frontend architecture",
      "frontend migration",
      "navigation and sign in",
    ],
    answer:
      "I own product design, frontend architecture and performance for the customer-facing app. I led a full frontend migration, rebuilt navigation and sign-in, and set design standards we enforce with shared components and automated checks.",
    prompts: ["Performance", "How did you ship?"],
  },
  {
    target: "xeo360",
    questions: [
      "xeo360 performance",
      "application performance",
      "median page load times",
      "redundant requests",
      "local benchmark",
      "local benchmarks",
      "64 percent",
      "sixty four percent",
    ],
    answer: xeoPerformance,
    prompts: ["App ownership", "How did you ship?", "Experience"],
  },
  {
    target: "xeo360",
    questions: [
      "who merges",
      "who decides what gets merged",
      "what gets merged",
      "pull requests",
      "pull request",
      "merge automatically",
      "automatic merges",
      "automatic deployments",
      "deploy to production",
      "production deployment",
    ],
    answer:
      "Coding agents can open a GitHub pull request automatically. A separate agent tests the change against the brief in the running app. I review the evidence. I decide what gets merged. Production deployment is a separate step.",
    prompts: ["Verification", "Human judgement", "Show projects"],
  },
  {
    target: "xeo360",
    questions: [
      "what roles are you looking for",
      "ideal role",
      "what kind of roles",
      "next role",
      "what are you looking for",
    ],
    answer:
      "I’m drawn to AI engineering and product roles where I can help shape what we build and stay hands-on with the code. I work remotely from Porto with international teams.",
    prompts: ["Experience", "Your stack", "Contact"],
  },
  {
    target: "about",
    questions: [
      "location",
      "where are you based",
      "where do you live",
      "portugal",
      "remote work",
      "time zone",
      "porto",
    ],
    answer: "I’m based in Porto, Portugal, and work remotely with international teams.",
  },
  {
    target: "principles",
    questions: [
      "five principles",
      "5 principles",
      "all five",
      "your principles",
      "principles",
      "engineering principles",
      "autonomous software development",
      "autonomous systems",
      "autonomous agents",
      "approach to ai",
      "how do you work with ai",
      "how do you work",
      "thoughts on ai",
      "how do you use ai",
      "what is your process",
      "coding agents",
      "workflow",
      "product philosophy",
    ],
  },
  ...principleIds.map((id) => ({
    target: id,
    questions: [principles[id].title.toLowerCase(), ...principleQuestions[id]],
  })),
  {
    target: "about",
    questions: [
      "coding tools",
      "codex and claude code",
      "tech",
      "skills",
      "languages",
      "stack",
      "programming",
      "tech stack",
      "programming frameworks",
      "technologies",
      "typescript react node",
      "backend database frontend infrastructure",
      "which tools do you use",
    ],
    answer:
      "I work across TypeScript, React, Node.js, PostgreSQL and AWS. I use Codex and Claude Code to build and compare working prototypes.",
  },
  {
    target: "knowledge",
    questions: ["coding agent instructions", "ci safeguards", "blind comparisons", "model tracing"],
    answer:
      "I ran blind comparisons to see which instructions helped our coding agents. I cut ones that made no measurable difference and turned recurring issues, like missing model traces, into automated checks in CI.",
  },
  {
    target: "experience",
    questions: [
      "resume",
      "professional history",
      "experience",
      "experience timeline",
      "work experience",
      "employment history",
      "previous jobs",
      "where have you worked",
      "career",
      "background",
      "cv",
      "before xeo360",
    ],
  },
  {
    target: "experience",
    questions: [
      "leadership",
      "how many people have you managed",
      "leading developers",
      "mentor a team",
      "migso pcubed",
      "storybook",
    ],
    answer: more.experience,
  },
  {
    target: "experience",
    questions: ["web3", "realfevr", "nft marketplace", "blockchain"],
    answer:
      "At RealFevr I worked on a multi-chain NFT marketplace and a liquidity and staking platform. I also mentored developers and worked on frontend performance.",
  },
  {
    target: "experience",
    questions: ["education", "university", "degree", "what did you study"],
    answer: "I studied electronics and computers at the Instituto Superior de Engenharia do Porto.",
  },
  {
    target: "planner",
    questions: [
      "planner",
      "ai planner",
      "article planning",
      "content planner",
      "planning content",
      "case study",
      "how many articles should ai write",
    ],
  },
  {
    target: "planner",
    questions: [
      "coffee grinder",
      "fictional example",
      "real customer",
      "group questions",
      "reader intent",
      "buying guide",
      "give me an example",
      "clogged grinder",
    ],
    answer: more.planner,
  },
  {
    target: "planner",
    questions: [
      "how did you test it",
      "planner tests",
      "test the planner",
      "test a model",
      "llm evaluation",
      "how do you evaluate an llm",
      "weaker model",
      "pricing and login",
      "evaluation tests",
    ],
    answer:
      "I built evaluations to test the planner’s editorial judgement. When I deliberately weakened its instructions, the tests caught a perfectly formatted plan that put pricing advice and login help in the same article.",
    prompts: ["Group by intent", "Editors", "Next project"],
  },
  {
    target: "writer",
    questions: [
      "content generation",
      "ai writing",
      "ai writer",
      "writer",
      "editorial team",
      "multi agent",
      "research and review",
      "ai agents",
      "specialist agents",
    ],
  },
  {
    target: "writer",
    questions: ["brand guidelines", "checking sources", "editorial feedback", "check claims"],
    answer: more.writer,
  },
  {
    target: "track",
    questions: [
      "track only",
      "editorial control",
      "editors",
      "who decides what to write",
      "product demos",
      "reshape the plan",
      "monitor questions",
      "less automation",
      "stop writing",
      "product decision",
      "skip an article",
    ],
  },
  {
    target: "track",
    questions: ["job queue", "change their mind", "background jobs", "queued draft"],
    answer: more.track,
  },
  {
    target: "datachat",
    questions: [
      "datachat",
      "analytics",
      "chat interface",
      "conversational analytics",
      "data analysis",
      "data assistant",
      "datachat ai assistant",
    ],
  },
  {
    target: "datachat",
    questions: [
      "performance",
      "rendering speed",
      "test coverage",
      "testing",
      "bundle size",
      "code splitting",
      "load times",
      "jest",
      "react testing library",
    ],
    answer:
      "I cut the frontend bundle size by 45% and improved load times with code splitting and caching. I also helped raise test coverage from 45% to 65% with Jest and React Testing Library.",
    prompts: ["Reliability", "Mentoring", "All work"],
  },
  {
    target: "datachat",
    questions: [
      "pivot tables",
      "pivot table",
      "pivots",
      "database queries",
      "dashboard performance",
      "1 000 row preview",
      "1000 row preview",
    ],
    answer:
      "I redesigned pivot tables from the editor down to the database queries. I sped up calculations and changed the API so dashboards stopped downloading a 1,000-row preview only the editor needed.",
    prompts: ["Integrations", "Chart service", "Performance"],
  },
  {
    target: "datachat",
    questions: [
      "integrations",
      "redshift",
      "red shift",
      "snowflake",
      "snow flake",
      "oauth",
      "data warehouses",
    ],
    answer:
      "I added Amazon Redshift support to the web app and Python backend. For Snowflake, I built the OAuth sign-in flow.",
    prompts: ["Chart service", "Pivot tables", "All work"],
  },
  {
    target: "datachat",
    questions: [
      "reliability",
      "race condition",
      "concurrent queries",
      "blank replies",
      "blank reply",
      "rate limit",
      "rate limits",
      "overlapping questions",
    ],
    answer:
      "When several questions ran at once, a race condition could leave someone with a blank reply. I fixed that. If a query hit a rate limit, the assistant cancelled the task and explained what happened.",
    prompts: ["Chart service", "Performance", "All work"],
  },
  {
    target: "datachat",
    questions: [
      "chart service",
      "charting service",
      "render charts",
      "chart rendering",
      "chart metadata",
      "redis",
      "amazon s3",
      "failover",
    ],
    answer:
      "I helped build the TypeScript service that rendered charts. I added checks for invalid chart metadata and designed a fallback that would serve saved charts from Amazon S3 during a Redis outage.",
    prompts: ["Reliability", "Integrations", "All work"],
  },
  {
    target: "datachat",
    questions: [
      "mentoring",
      "junior engineers",
      "code review process",
      "code reviews",
      "datachat leadership",
    ],
    answer: "At DataChat, I mentored junior engineers and established a code review process.",
    prompts: ["Performance", "DataChat role", "All work"],
  },
  {
    target: "datachat",
    questions: [
      "datachat role",
      "role at datachat",
      "datachat experience",
      "datachat contract",
      "datachat stack",
      "datachat tech stack",
      "stack at datachat",
      "python backend",
      "when did you work at datachat",
    ],
    answer:
      "From May 2024 to July 2025, I worked remotely as a senior software engineer on contract at DataChat. I worked across the React and TypeScript interface, the charting service and the Python backend.",
  },
  {
    target: "home",
    questions: [
      "this site",
      "this website",
      "this portfolio",
      "how does this work",
      "how are you built",
      "this ai guide",
    ],
    answer:
      "This site uses UI SDK and React. A small language model in your browser matches questions to answers based on my work. You can speak or type to open a project, then ask for more detail.",
  },
  {
    target: "contact",
    questions: [
      "contact",
      "get in touch",
      "email address",
      "how can i reach you",
      "linkedin",
      "github",
      "hire you",
      "work with you",
      "email",
      "work together",
      "open to new opportunities",
      "collaboration",
      "schedule a call",
      "availability",
    ],
  },
];

const phrases = topics
  .flatMap((topic) => topic.questions.map((phrase) => ({ topic, phrase })))
  .filter(
    ({ phrase }) =>
      phrase.length > 3 &&
      !["work", "experience", "programming", "projects", "about me", "testing"].includes(phrase),
  )
  .sort((a, b) => b.phrase.length - a.phrase.length);

async function loadIndex() {
  const { default: Search } = await import("mini-semantic-search");
  const index = await Search.create({ fields: ["question"] });
  topics.forEach(({ questions }, id) => index.add({ id, question: questions }));
  return index;
}

let index: Promise<Search | undefined> | undefined;
export function prepareGuide() {
  index ??= loadIndex().catch(() => undefined);
  return index;
}

export async function answer(question: string, context: Destination = "home"): Promise<Answer> {
  const q = question
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/(\d)%/g, "$1 percent")
    .replace(/[^a-z0-9 ]/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .replace(/\bdata chat\b/, "datachat")
    .replace(/\bprincipal(s?)\b/g, "principle$1")
    .replace(/\b(?:x e o|seo|zeo|xeo|ceo) ?(?:three sixty|3 60|360)\b/, "xeo360");
  if (q === "about") return chapter("about");
  if (/^(hi|hello|hey|hi there|hello there|help|what can i ask|what can you do|start)$/.test(q))
    return opening;
  if (/^(thank you|thanks|great|cool)$/.test(q))
    return { ...opening, text: "You’re welcome. Want to see another project?" };
  if (/^(?:go |take me |back |to |the )*(home|top|start over|beginning)$/.test(q)) return chapter("home");
  const step = approach.indexOf(context);
  if (/\b(next|previous) principle\b/.test(q)) {
    if (q.includes("previous")) return chapter(approach[step - 1] ?? "principles");
    return chapter(approach[step < 0 ? 1 : step + 1] ?? "experience");
  }
  const ordinal = [
    "first|one|1|1st",
    "second|two|2|2nd",
    "third|three|3|3rd",
    "fourth|four|4|4th",
    "last|fifth|five|5|5th",
  ].findIndex((word) =>
    new RegExp(`\\b(?:(?:${word}) principle|principle (?:number )?(?:${word}))\\b`).test(q),
  );
  if (ordinal >= 0) return chapter(principleIds[ordinal]);
  if (step >= 0 && /^(next|continue|go on|keep going|tell me more|previous|back)( please)?$/.test(q)) {
    const back = /^(previous|back)/.test(q);
    if (context !== "xeo360" || !q.startsWith("tell me more")) {
      return chapter(approach[step + (back ? -1 : 1)] ?? (back ? "about" : "experience"));
    }
  }
  if (context === "about" && /^(tell me more|go deeper|more( details)?|how does (it|that) work)$/.test(q)) {
    return chapter("principles");
  }
  if (
    /\b(ask for (a )?review|ask the reviewer|review the draft|send (it|the draft) for review)\b/.test(q) ||
    (context === "writer" && /^(review|reviewer|show (me )?(the )?reviewer)$/.test(q))
  ) {
    return {
      target: "writer",
      demo: "review",
      text: "The reviewer challenges the draft and flags weak claims. The writer takes that feedback and makes the final edit.",
      prompts: ["Ask for research", "Tell me more", "Next project"],
    };
  }
  if (
    /\b(ask for research|ask the researcher|research the article)\b/.test(q) ||
    (context === "writer" &&
      /^(research|researcher|check (the )?sources|show (me )?(the )?researcher)$/.test(q))
  ) {
    return {
      target: "writer",
      demo: "research",
      text: "The researcher looks for sources and sends them back to the writer. That way, one agent stays with the article from brief to final edit.",
      prompts: followUps.writer,
    };
  }
  if (/\b(net sales|subtract returns|deduct returns|after returns)\b/.test(q)) {
    return {
      target: "datachat",
      demo: "net",
      text: "After subtracting returns, December drops behind November. Same question, different definition of sales.",
      prompts: ["Show gross sales", "Performance", "Next"],
    };
  }
  if (/\b(gross sales|before returns)\b/.test(q)) {
    return {
      target: "datachat",
      demo: "gross",
      text: "Before subtracting returns, December has the highest sales of the year in this example.",
      prompts: dictionary.prompts,
    };
  }
  if (
    /\b(dictionary|business terms|business definitions|column definitions?|dataset definitions?|what counts as a sale)\b/.test(
      q,
    )
  )
    return dictionary;
  if (/\b(group by (reader )?intent|split (the |these )?questions|separate (the )?guides)\b/.test(q)) {
    return {
      target: "planner",
      demo: "intent",
      text: "In this fictional example, the buyer needs help choosing a coffee grinder. Both owners need the same repair advice. That gives us two guides.",
      prompts: ["Group by topic", "Planner tests", "Next project"],
    };
  }
  if (/\b(group by topic|combine (the )?questions)\b/.test(q)) {
    return {
      target: "planner",
      demo: "topic",
      text: "In this fictional example, all three questions go into one article about coffee grinders. See how the buyer ends up reading repair advice?",
      prompts: ["Group by intent", "Next project"],
    };
  }
  if (/\b(skip the draft|turn on track only|skip the queued draft|stop the draft)\b/.test(q)) {
    return {
      target: "track",
      demo: "skip",
      text: "In this fictional example, the team is still monitoring the question. The job will skip the draft.",
      prompts: ["Queue the draft", "Tell me more", "Next project"],
    };
  }
  if (/\b(queue the draft|turn off track only|write the draft)\b/.test(q)) {
    return {
      target: "track",
      demo: "draft",
      text: "The draft is back in the fictional queue. The editor can still change their mind before the job starts.",
      prompts: ["Skip the draft", "Next project"],
    };
  }
  if (
    /^(tell me more|go deeper|more( details)?|why|continue|expand|how does (it|that) work|what happened next|explain( this| that| it)?)( please)?$/.test(
      q,
    ) &&
    more[context]
  ) {
    if (context === "datachat") return dictionary;
    if (context === "xeo360") return development;
    const demo = context === "planner" ? "intent" : context === "track" ? "skip" : undefined;
    return { ...chapter(context, more[context]), demo, prompts: ["Next", "Show all work", "Contact"] };
  }
  if (/^(yes|sure|let s go|take me on a tour)$/.test(q) && context === "home") return chapter("work");
  if (
    /^(?:show me |go |what s |the )*(next|previous|continue|back|forward|keep going|move on|another project)( (one|please|project|section|case study))*$/.test(
      q,
    )
  ) {
    const delta = /previous|back/.test(q) ? -1 : 1;
    return chapter(tour[(tour.indexOf(step >= 0 ? "about" : context) + delta + tour.length) % tour.length]);
  }
  const position = ["first|one|1", "second|two|2", "third|three|3", "last|fourth|four|4"].findIndex((word) =>
    new RegExp(`\\b(?:(?:${word}) (?:project|one)|project (?:number )?(?:${word}))\\b`).test(q),
  );
  if (position >= 0) return chapter(projects[position].id);

  const subject = q
    .replace(
      /^(?:(?:can|could|would) you |(?:tell|show|give|walk) me |i want to (?:hear |talk )?|about |through |please |the |your )+/,
      "",
    )
    .replace(/\bai (rider|righter)\b/, "ai writer");
  const mentionsDataChat = /\bdatachat\b/.test(q);
  const mentionsXeo = /\bxeo(?:360)?\b/.test(q);
  const atXeo = mentionsXeo || ["xeo360", "planner", "writer", "track"].includes(context);
  let lookup = subject;
  if (mentionsDataChat || (context === "datachat" && !mentionsXeo)) {
    if (/^(role|stack|tech stack|what was your role|what stack did you use)$/.test(subject))
      lookup = "datachat role";
    if (/^(how did you test it|how did you test the assistant|datachat testing)$/.test(subject))
      lookup = "test coverage";
  } else if (/^how did you ship\b/.test(subject)) {
    return development;
  } else if (atXeo) {
    if (/\b(performance|load times?|speed|faster|slowdown)\b/.test(q)) lookup = "xeo360 performance";
    if (/^(role|what was your role|what do you own)$/.test(subject)) lookup = "app ownership";
  }
  const exact = topics.find(
    ({ questions }) => questions.includes(lookup) || (lookup === subject && questions.includes(q)),
  );
  if (exact) return fromTopic(exact);

  const named = phrases.find(({ phrase, topic }) => {
    if (mentionsDataChat && (topic.target !== "datachat" || !topic.answer)) return false;
    if (mentionsXeo && !["xeo360", "planner", "writer", "track", "experience"].includes(topic.target))
      return false;
    if (phrase === "xeo360") return false;
    return (" " + q + " ").includes(" " + phrase + " ");
  });
  if (named) return fromTopic(named.topic);
  if (mentionsDataChat) return chapter("datachat");
  if (mentionsXeo) return chapter("xeo360");

  const search = await prepareGuide();
  const match = search?.search(subject || q, { keywordWeight: 0.3, minScore: 0.36 })[0];
  const topic = match
    ? topics[match.id]
    : topics.find(({ questions }) =>
        questions.some((phrase) => phrase.length >= 5 && (" " + q + " ").includes(" " + phrase + " ")),
      );
  if (topic) return fromTopic(topic);
  return {
    ...opening,
    text: "I can help with João’s projects, experience or contact details. Try asking about the AI writer.",
  };
}

function fromTopic(topic: Topic): Answer {
  const page = chapter(topic.target, topic.answer);
  return topic.prompts ? { ...page, prompts: topic.prompts } : page;
}

export const email = "joaoartursilvacosta@gmail.com";
export const linkedin = "https://www.linkedin.com/in/jo%C3%A3o-costa-8b112110b/";
export const github = "https://github.com/JoaoArturCosta";

export const xeoPerformance =
  "I improved application performance by eliminating redundant requests and optimising database queries, reducing median page load times by up to 64% in local benchmarks.";

export const principles = {
  environment: {
    title: "Designing the environment",
    description:
      "I structure the codebase and build tools so agents can find the context they need, run the app and test changes independently.",
    spoken:
      "I give agents a codebase they can navigate and tools to run the app and test changes on their own.",
  },
  verification: {
    title: "Trust through verification",
    description:
      "Before work starts, I define what a user should be able to do. A separate agent takes the original brief, tries the change in the running product and looks for ways to break it.",
    spoken:
      "I define what the user should be able to do. A separate agent takes the original brief and tries to break the change in the running product.",
  },
  knowledge: {
    title: "Compounding engineering knowledge",
    description:
      "When I give the same feedback twice, I look for a way to turn it into a test, a shared component or an automated check that helps the next engineer or agent.",
    spoken:
      "When I give the same feedback twice, I look for a test, shared component or automated check that can help everyone who comes next.",
  },
  parallel: {
    title: "Parallel execution",
    description:
      "I split independent work across agents. My favourite part is having time to try the second idea. When the direction is unclear, I can put two working prototypes in front of people and see where each one falls short.",
    spoken:
      "I split independent work across agents. That gives me time to try a second idea and see how people use two working prototypes.",
  },
  judgement: {
    title: "Human judgement",
    description:
      "I talk to users, decide which problems are worth solving and make the trade-offs that shape how the product feels to use.",
    spoken:
      "I talk to users and choose the problems worth solving. I make the product trade-offs and decide what gets merged.",
  },
} as const;

export type Principle = keyof typeof principles;
export const principleIds = Object.keys(principles) as Principle[];

export const projects = [
  {
    id: "planner",
    title: "AI content planner",
    company: "XEO360",
    discipline: "LLM evaluation",
    heading: "How many articles should an AI write?",
    intro:
      "I took XEO360’s AI content planner from concept to production. When AI assistants give incomplete or outdated answers about a product, it helps marketing teams decide what to publish. It groups questions by what readers are trying to do and proposes articles.",
    detail:
      "I built evaluations to test that judgement. Then I deliberately weakened the instructions. The planner returned a perfectly formatted plan, but my tests caught it putting pricing advice and login help in the same article.",
  },
  {
    id: "writer",
    title: "AI writer",
    company: "XEO360",
    discipline: "Research & review",
    heading: "Who checks the writer’s claims?",
    intro:
      "I took XEO360’s AI writer from concept to production. It turns an editor’s brief into an article in the brand’s voice. One agent stays with the piece from the first draft to the final edit.",
    detail:
      "I gave the writer two ways to ask for help. A research agent checks sources. A review agent challenges claims the evidence doesn’t support. The writer revises the draft in response to that review and the editor’s feedback.",
  },
  {
    id: "track",
    title: "Editorial control",
    company: "XEO360",
    discipline: "Product engineering",
    heading: "Sometimes the right draft is no draft.",
    intro:
      "The planner can propose an article. An editor decides whether it’s worth writing. After product demos, I worked with the founders to let editors reshape the plan before the AI writes a single paragraph.",
    detail:
      "What if a draft is already queued? I made the job check the editor’s latest decision just before writing. With “Track only”, the team keeps monitoring the question and the writer skips the draft.",
  },
  {
    id: "datachat",
    title: "Conversational analytics",
    company: "DataChat",
    discipline: "AI assistant",
    heading: "What counts as a sale?",
    intro:
      "Ask for monthly sales. Should the chart subtract returns? A column called “sales” won’t tell you. I helped bring the Data Assistant Dictionary out of beta so people could read and edit dataset and column definitions without leaving the conversation.",
    detail:
      "I built parts of the AI assistant that turned a plain English question into a shareable chart or dashboard. My work spanned the React and TypeScript interface, the charting service and the Python backend.",
    outcome:
      "I also redesigned pivot tables from the editor down to the database queries. Dashboards stopped downloading a 1,000-row preview that only the editor needed.",
  },
] as const;

export const jobs = [
  ["XEO360", "Lead Software Engineer · Founding Engineer", "Jul 2025 – Present"],
  ["DataChat", "Senior Software Engineer · Contract · Remote", "May 2024 – Jul 2025"],
  ["Tidepool Labs", "Senior Software Engineer", "Apr 2024 – Jul 2025"],
  ["RealFevr", "Senior Software Engineer", "May 2023 – Apr 2024"],
  ["MIGSO-PCUBED", "Lead Software Engineer", "Jan 2021 – May 2023"],
] as const;

export type Project = (typeof projects)[number]["id"];
export type Destination =
  | Project
  | Principle
  | "home"
  | "work"
  | "about"
  | "principles"
  | "xeo360"
  | "experience"
  | "contact";
export type Demo = "intent" | "topic" | "research" | "review" | "skip" | "draft" | "gross" | "net";

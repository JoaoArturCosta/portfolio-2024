import { expect, test } from "vitest";
import { answer, prepareGuide } from "@/lib/guide";
import { principles, principleIds, type Destination } from "@/content/portfolio";

test("the bundled model can match a paraphrase without a project name", async () => {
  const index = await prepareGuide();
  expect(index?.documentCount).toBeGreaterThan(10);
  expect((await answer("Where are you located?")).text).toContain("Porto");
  expect((await answer("What tech do you build with?")).text).toContain("TypeScript");
  expect((await answer("What is the capital of Italy?")).target).toBeUndefined();
});

test.each([
  ["Show me your work", "work"],
  ["Tell me about XEO360", "xeo360"],
  ["Can you walk me through your experience?", "experience"],
  ["Tell me about the editorial team", "writer"],
  ["Show me the AI rider.", "writer"],
  ["What did you build at Data Chat?", "datachat"],
  ["Track only", "track"],
  ["How do you evaluate an LLM?", "planner"],
  ["What’s the third project?", "track"],
  ["Get in touch", "contact"],
  ["Take me back to the top", "home"],
])("%s opens %s", async (question, target) => {
  expect((await answer(question)).target).toBe(target);
});

test("voice follow-ups stay on the same project or advance the tour", async () => {
  let context: Destination = "work";
  for (const id of ["planner", "writer", "track", "datachat", "about", "experience", "contact"]) {
    const next = await answer("Next", context);
    expect(next.target).toBe(id);
    context = next.target!;
    if (context !== "contact") {
      const detail = await answer("Tell me more", context);
      expect(detail.target).toBe(id === "about" ? "principles" : id);
      expect(detail.text).not.toBe(next.text);
    }
  }
  expect((await answer("previous", context)).target).toBe("experience");
});

test("the guide walks through all five principles and ends with the XEO360 example", async () => {
  let step = await answer("How do you use AI?");
  expect(step.target).toBe("principles");
  for (const id of principleIds) {
    step = await answer(step.prompts![0], step.target);
    expect(step.target).toBe(id);
    expect(step.text).toContain(principles[id].title);
    expect(step.text).toContain(principles[id].spoken);
  }
  const example = await answer(step.prompts![0], step.target);
  expect(example.target).toBe("xeo360");
  expect(example.text).toContain("from concept to production");
  expect(example.text).toContain("I designed and built the autonomous development systems");
  const workflow = await answer(example.prompts![0], example.target);
  expect(workflow).toEqual(await answer("Tell me more", example.target));
  expect(workflow.text).toContain("work in parallel and automatically open a GitHub pull request");
  expect(workflow.text).toContain("against the brief in the running app");
  expect(workflow.text).toContain("review the evidence and decide what to merge");
  expect((await answer(workflow.prompts![0], workflow.target)).text).toContain("I decide what gets merged");
  expect((await answer("Previous principle", "xeo360")).target).toBe("judgement");
  expect((await answer("Next", "xeo360")).target).toBe("experience");
});

test.each([
  ["What did you work on at XEO360?", "xeo360", "marketing teams"],
  ["What did you ship at X E O three sixty?", "xeo360", "from concept to production"],
  ["Show me the XEO360 writer", "writer", "AI writer from concept to production"],
  ["Show me the planner", "planner", "AI content planner from concept to production"],
  ["Who designed the systems?", "xeo360", "I designed and built"],
  ["How did you ship both products?", "xeo360", "decide what to merge"],
  ["How did you ship the planner and writer?", "xeo360", "work in parallel"],
  ["What’s your role at XEO360?", "xeo360", "product design, frontend architecture and performance"],
  ["Frontend migration", "xeo360", "navigation and sign-in"],
  ["Who decides what to write?", "track", "Editors decide"],
  ["Planner tests", "planner", "pricing advice and login help"],
  ["Is the coffee grinder a real customer?", "planner", "fictional example"],
  ["Group by topic", "planner", "fictional example"],
  ["Group by intent", "planner", "fictional example"],
])("%s explains the XEO360 work", async (question, target, phrase) => {
  const reply = await answer(question);
  expect(reply.target).toBe(target);
  expect(reply.text).toContain(phrase);
});

test("performance answers keep the local XEO360 benchmark separate from DataChat results", async () => {
  const benchmark = await answer("How did you improve performance at XEO360?", "datachat");
  expect(benchmark.target).toBe("xeo360");
  expect(benchmark.text).toContain("eliminating redundant requests and optimising database queries");
  expect(benchmark.text).toContain("median page load times by up to 64% in local benchmarks");
  expect(await answer("How did you get that 64% reduction?")).toEqual(benchmark);
  expect(await answer("What was sixty-four percent faster?")).toEqual(benchmark);
  for (const context of ["xeo360", "planner", "writer", "track"] as const) {
    expect(await answer("Performance", context)).toEqual(benchmark);
    expect((await answer("DataChat performance", context)).text).toContain("by 45%");
  }
  expect((await answer("Performance", "datachat")).text).toContain("by 45%");
});

test.each([
  ["How do you use coding agents?", "principles"],
  ["How do you structure the codebase?", "environment"],
  ["How do you verify a change?", "verification"],
  ["What is your third principle?", "knowledge"],
  ["Tell me about principle number four", "parallel"],
  ["What was the second idea?", "parallel"],
  ["Who decides what to build?", "judgement"],
  ["What roles are you looking for?", "xeo360"],
])("%s finds the relevant part of João’s approach", async (question, target) => {
  expect((await answer(question)).target).toBe(target);
});

test("voice homophones and the merge decision keep the correct meaning", async () => {
  expect((await answer("Next principal please", "principles")).target).toBe("environment");
  const merge = await answer("Who decides what gets merged?");
  expect(merge.text).toContain("pull request automatically");
  expect(merge.text).toContain("I decide what gets merged.");
  expect((await answer("Do agents deploy to production?")).text).toBe(merge.text);
});

test.each([
  ["Group by intent", "planner", "intent"],
  ["Group by topic", "planner", "topic"],
  ["Skip the draft", "track", "skip"],
  ["Queue the draft", "track", "draft"],
  ["Ask for a review", "writer", "review"],
  ["Ask for research", "writer", "research"],
])("%s changes the relevant illustration", async (question, target, demo) => {
  expect(await answer(question)).toMatchObject({ target, demo });
});

test.each([
  ["What did you work on at Data Chat?", "share the answer"],
  ["Tell me about the Data Assistant Dictionary", "out of beta"],
  ["Did you work on pivot tables at DataChat?", "1,000-row preview"],
  ["DataChat performance", "by 45%"],
  ["What about test coverage?", "45% to 65%"],
  ["DataChat’s Snowflake integration", "OAuth"],
  ["Redshift at Data Chat", "Python backend"],
  ["How did you fix blank replies?", "race condition"],
  ["Tell me about rate limits", "cancelled the task"],
  ["What was your role in the DataChat Redis fallback?", "designed a fallback that would"],
  ["Mentoring", "code review process"],
  ["When did you work at DataChat?", "May 2024 to July 2025"],
])("DataChat guide answers %s", async (question, text) => {
  const reply = await answer(question);
  expect(reply.target).toBe("datachat");
  expect(reply.text).toContain(text);
});

test("the dictionary demo follows the question about sales through both definitions", async () => {
  const detail = await answer("Tell me more", "datachat");
  expect(detail).toEqual(await answer("Dictionary"));
  expect(detail.demo).toBe("gross");
  const net = await answer(detail.prompts![0], "datachat");
  expect(net).toMatchObject({ target: "datachat", demo: "net" });
  expect(net.text).toContain("behind November");
  expect(await answer(net.prompts![0], "datachat")).toMatchObject({ target: "datachat", demo: "gross" });
});

test("DataChat follow-ups keep the right stack and testing context", async () => {
  expect((await answer("Your stack", "datachat")).text).toContain("Python backend");
  expect((await answer("How did you test it?", "datachat")).text).toContain("Jest");
  expect((await answer("How did you test it?", "planner")).target).toBe("planner");
});

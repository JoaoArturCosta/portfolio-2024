// @vitest-environment jsdom
import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { createAgent } from "@ui-sdk/react/agent";
import { afterEach, expect, test, vi } from "vitest";
import Portfolio from "@/app/page";

Element.prototype.scrollIntoView = vi.fn();
Element.prototype.getAnimations = () => [];
Element.prototype.checkVisibility = () => true;
document.elementFromPoint = () => null;
document.elementsFromPoint = () => [];
const agent = createAgent();

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
  history.replaceState(null, "", "/");
});

test("the UI SDK bridge finds the controls and can ask about a project", async () => {
  render(<Portfolio />);
  const labels = () =>
    agent
      .snapshot()
      .filter((entry) => !entry.offPage && entry.component !== "closed")
      .map((entry) => entry.label);
  expect(labels().every(Boolean)).toBe(true);
  expect(labels()).toEqual(
    expect.arrayContaining([
      "Selected projects",
      "Portrait effects",
      "Talk to me",
      "Type a question",
      "Copy email address",
    ]),
  );
  const mic = { steps: [{ ref: "Talk to me", action: "press" }] };
  expect((await agent.act(mic)).ok).toBe(false);
  async function step(ref: string, action: string, args: string[] = []) {
    const result = await agent.act({ steps: [{ ref, action, args }] });
    expect(result.ok, result.error?.message).toBe(true);
  }
  await step("Type a question", "press");
  expect(labels()).toEqual(
    expect.arrayContaining(["Ask about João", "Close conversation", "Start voice input", "Send question"]),
  );
  await step("Ask about João", "setValue", ["Show me the writer"]);
  expect(screen.getByRole<HTMLInputElement>("textbox").value).toBe("Show me the writer");
  await step("Send question", "press");
  expect(await screen.findByText("Who checks the writer’s claims?")).toBeTruthy();
  expect(screen.getByRole("button", { name: "AI writer" }).getAttribute("aria-expanded")).toBe("true");
  await step("How did you ship?", "press");
  expect(location.hash).toBe("#xeo360");
  await step("Who merges?", "press");
  expect(screen.getByRole("region", { name: "Portfolio conversation" }).textContent).toContain(
    "I decide what gets merged.",
  );
  await step("Close conversation", "press");
});

test("keyboard and microphone fallback leave every project accessible", async () => {
  const user = userEvent.setup();
  render(<Portfolio />);
  await user.click(screen.getByText("Talk to me"));
  expect(screen.getByText(/Voice input isn’t available/)).toBeTruthy();
  await user.keyboard("{Escape}");
  expect(document.activeElement).toBe(screen.getByRole("button", { name: "Talk to me" }));
  await user.click(screen.getByRole("button", { name: "Portrait effects" }));
  expect(screen.getByText("FX OFF")).toBeTruthy();
  await user.keyboard("[Space]");
  expect(screen.getByText("FX ON")).toBeTruthy();
  await user.click(screen.getByText("AI content planner"));
  expect(screen.getByText("Fictional example")).toBeTruthy();
  expect(screen.getByRole("link", { name: "Read the case study (PDF)" }).getAttribute("href")).toBe(
    "/joao-costa-ai-planner.pdf",
  );
  await user.click(screen.getByText(/Group by reader intent/));
  expect(screen.getByText("Buying guide")).toBeTruthy();
  await user.click(screen.getByText("Editorial control"));
  await user.click(screen.getByRole("button", { name: "Track only example" }));
  expect(screen.getByText(/Skip the queued draft/)).toBeTruthy();
  await user.keyboard("/");
  expect(screen.getByRole("textbox")).toBeTruthy();
  await user.click(screen.getByRole("button", { name: "Get in touch" }));
  expect(location.hash).toBe("#contact");
});

test("the DataChat illustration and guide use the same definition of sales", async () => {
  const user = userEvent.setup();
  render(<Portfolio />);
  await user.click(screen.getByText("Conversational analytics"));
  expect(screen.getByText("What counts as a sale?")).toBeTruthy();
  await user.click(screen.getByRole("button", { name: "Show net sales" }));
  expect(screen.getByText(/December fell behind November/)).toBeTruthy();
  await user.keyboard("/");
  await user.type(screen.getByRole("textbox"), "Show gross sales{Enter}");
  expect(await screen.findByText(/December led the year/)).toBeTruthy();
  expect(location.hash).toBe("#datachat");
});

test("the editorial diagram switches specialists by button, keyboard and guide", async () => {
  const user = userEvent.setup();
  render(<Portfolio />);
  await user.click(screen.getByText("AI writer"));
  const diagram = screen.getByRole("img", { name: /brief through to the final edit/ });
  expect(diagram).toBeTruthy();
  expect(screen.getByText("Finding sources")).toBeTruthy();
  const result = await agent.act({ steps: [{ ref: "Ask for review", action: "press", args: [] }] });
  expect(result.ok, result.error?.message).toBe(true);
  expect(await screen.findByText("Reviewing the draft")).toBeTruthy();
  screen.getByRole("button", { name: "Ask for research" }).focus();
  await user.keyboard(" ");
  expect(screen.getByText("Finding sources")).toBeTruthy();
  await user.keyboard("/");
  await user.type(screen.getByRole("textbox"), "Review the draft{Enter}");
  expect(await screen.findByText("Reviewing the draft")).toBeTruthy();
  expect(location.hash).toBe("#writer");
});

test("the guide highlights the principle it is describing and links to the human decision", async () => {
  const user = userEvent.setup();
  render(<Portfolio />);
  expect(screen.getByRole("link", { name: /Autonomous software development/ }).getAttribute("href")).toBe(
    "#principles",
  );
  await user.keyboard("/");
  await user.click(screen.getByRole("button", { name: "How do you use AI?" }));
  await user.click(await screen.findByRole("button", { name: "First principle" }));
  expect(location.hash).toBe("#environment");
  await user.click(await screen.findByRole("button", { name: "Next principle" }));
  expect(screen.getByRole("link", { name: "Trust through verification", current: "location" })).toBeTruthy();
  await user.click(screen.getByRole("button", { name: "XEO360" }));
  expect(location.hash).toBe("#xeo360");
  expect(screen.getByText("I decide what gets merged.")).toBeTruthy();
});

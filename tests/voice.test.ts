// @vitest-environment jsdom
import { afterEach, expect, test, vi } from "vitest";
import { voiceSession } from "@/lib/voice";

afterEach(() => {
  vi.useRealTimers();
  vi.unstubAllGlobals();
});

function fixture() {
  vi.useFakeTimers();
  const starts = vi.fn();
  const aborts = vi.fn();
  const submit = vi.fn();
  const fallback = vi.fn();
  let current: SpeechRecognition;
  let line: SpeechSynthesisUtterance;
  class Recognition {
    start = starts;
    abort = aborts;
    constructor() {
      current = this as unknown as SpeechRecognition;
    }
  }
  vi.stubGlobal("SpeechRecognition", Recognition);
  vi.stubGlobal(
    "SpeechSynthesisUtterance",
    class {
      constructor() {
        line = this as unknown as SpeechSynthesisUtterance;
      }
    },
  );
  vi.stubGlobal("speechSynthesis", { getVoices: () => [], speak: vi.fn(), cancel: vi.fn() });
  const session = voiceSession({ phase: vi.fn(), caption: vi.fn(), volume: vi.fn(), fallback, submit });
  return { session, starts, aborts, submit, fallback, current: () => current, line: () => line };
}

test("a reply waits for speech to finish before listening again, then closing stops the mic", async () => {
  const { session, current, line, starts, aborts, submit, fallback } = fixture();
  await session.listen();
  const recognition = current();
  const final = Object.assign([{ transcript: "next project" }], { isFinal: true });
  const event = { results: [final] } as unknown as SpeechRecognitionEvent;
  recognition.onresult!(event);
  recognition.onresult!(event);
  expect(submit).toHaveBeenCalledExactlyOnceWith("next project");
  session.speak("Here’s the writer.");
  recognition.onend!(new Event("end"));
  expect(fallback).not.toHaveBeenCalled();
  expect(starts).toHaveBeenCalledTimes(1);
  line().onend!(new Event("end") as SpeechSynthesisEvent);
  vi.advanceTimersByTime(600);
  expect(starts).toHaveBeenCalledTimes(2);
  session.cancel();
  expect(aborts).toHaveBeenCalledTimes(2);
  vi.runAllTimers();
  expect(fallback).not.toHaveBeenCalled();
});

test("cancel while awaiting permission releases even a late microphone stream", async () => {
  const { session, starts } = fixture();
  const stream = Promise.withResolvers<MediaStream>();
  const stop = vi.fn();
  vi.stubGlobal("navigator", {
    userAgent: "Chrome/146",
    mediaDevices: { getUserMedia: () => stream.promise },
  });
  const result = session.listen();
  session.cancel();
  stream.resolve({ getTracks: () => [{ stop }] } as unknown as MediaStream);
  await result;
  expect(stop).toHaveBeenCalledOnce();
  expect(starts).not.toHaveBeenCalled();
});

test.each(["next", "previous principle", "next principal", "next time I", "who decides"])(
  "recognition ending after the interim transcript %s accepts only complete navigation commands",
  async (transcript) => {
    const { session, current, submit, fallback } = fixture();
    await session.listen();
    const recognition = current();
    const interim = Object.assign([{ transcript }], { isFinal: false });
    recognition.onresult!({ results: [interim] } as unknown as SpeechRecognitionEvent);
    expect(submit).not.toHaveBeenCalled();
    recognition.onend!(new Event("end"));
    if (transcript === "next time I" || transcript === "who decides") {
      expect(submit).not.toHaveBeenCalled();
      expect(fallback).toHaveBeenCalledOnce();
    } else {
      expect(submit).toHaveBeenCalledExactlyOnceWith(transcript);
      expect(fallback).not.toHaveBeenCalled();
    }
    session.cancel();
  },
);

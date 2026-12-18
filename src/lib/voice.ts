export type VoicePhase = "starting" | "listening" | "thinking" | "speaking";

const errors: Record<string, string> = {
  "not-allowed": "Microphone access is blocked. Allow it in your browser or type below.",
  "service-not-allowed": "Your browser blocked voice recognition. You can type instead.",
  "audio-capture": "No microphone was found. You can type below.",
  "no-speech": "I didn’t hear anything. Tap the microphone to try again.",
  network: "The browser’s speech service couldn’t connect. Try typing instead.",
};

type VoiceEvents = {
  phase: (state: VoicePhase) => void;
  caption: (text: string) => void;
  submit: (text: string) => void;
  fallback: (reason: string) => void;
  volume: (level: number) => void;
};

export function voiceSession(events: VoiceEvents) {
  let recognition: SpeechRecognition | undefined;
  let utterance: SpeechSynthesisUtterance | undefined;
  let track: MediaStreamTrack | undefined;
  let audio: AudioContext | undefined;
  let meter: number | undefined;
  let timeout: ReturnType<typeof setTimeout>;
  function cancel() {
    clearTimeout(timeout);
    if (meter) cancelAnimationFrame(meter);
    events.volume(0);
    track?.stop();
    track = undefined;
    void audio?.close();
    audio = undefined;
    const previous = recognition;
    recognition = undefined;
    previous?.abort();
    if (utterance) {
      utterance = undefined;
      window.speechSynthesis.cancel();
    }
  }

  function watchVolume(stream: MediaStream) {
    if (!window.AudioContext || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    audio = new AudioContext();
    const analyser = audio.createAnalyser();
    analyser.fftSize = 512;
    audio.createMediaStreamSource(stream).connect(analyser);
    const samples = new Float32Array(analyser.fftSize);
    function measure() {
      analyser.getFloatTimeDomainData(samples);
      let sum = 0;
      for (const amplitude of samples) sum += amplitude * amplitude;
      events.volume(Math.min(1, 8 * Math.sqrt(sum / samples.length)));
      meter = requestAnimationFrame(measure);
    }
    measure();
  }

  async function listen() {
    cancel();
    const Recognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!Recognition) {
      events.fallback("Voice input isn’t available in this browser. You can type below.");
      return;
    }
    events.caption("");
    events.phase("starting");
    try {
      const current = new Recognition();
      let heard = "";
      recognition = current;
      current.lang = "en-US";
      current.interimResults = true;
      current.continuous = false;
      current.onstart = () => {
        if (recognition === current) events.phase("listening");
      };
      current.onresult = ({ results }) => {
        if (recognition !== current) return;
        const result = results[results.length - 1];
        const transcript = result[0].transcript.trim();
        heard = transcript;
        events.caption(transcript);
        if (result.isFinal && transcript) {
          cancel();
          events.submit(transcript);
        }
      };
      current.onerror = ({ error }) => {
        if (recognition === current)
          events.fallback(errors[error] || "Voice input stopped. Try again or type below.");
      };
      current.onend = () => {
        if (recognition !== current) return;
        // Chrome can end after an interim "next" without sending a final transcript.
        if (/^(next|previous)( principle| principal)?[.!?]?$/i.test(heard)) {
          cancel();
          events.submit(heard);
        } else {
          events.fallback(errors["no-speech"]);
        }
      };
      // Older and mobile engines may ignore the track argument and open a second mic.
      const desktopChrome =
        !/Android/.test(navigator.userAgent) &&
        Number(navigator.userAgent.match(/Chrome\/(\d+)/)?.[1]) >= 135;
      if (desktopChrome && navigator.mediaDevices?.getUserMedia) {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        if (recognition !== current) {
          stream.getTracks().forEach((t) => t.stop());
          return;
        }
        track = stream.getAudioTracks()[0];
        current.start(track);
        watchVolume(stream);
      } else {
        current.start();
      }
      timeout = setTimeout(() => events.fallback("Voice input paused. Tap the microphone to resume."), 30000);
    } catch (error) {
      if (!recognition) return;
      events.fallback(
        error instanceof DOMException && error.name === "NotAllowedError"
          ? errors["not-allowed"]
          : "I couldn’t start the microphone. Try typing instead.",
      );
    }
  }

  function speak(text: string) {
    cancel();
    if (!window.speechSynthesis || !window.SpeechSynthesisUtterance) {
      events.fallback("Spoken replies aren’t available. You can continue by typing.");
      return;
    }
    events.phase("speaking");
    const line = new SpeechSynthesisUtterance(text.replaceAll("XEO360", "X E O three sixty"));
    utterance = line;
    line.lang = "en-GB";
    const voice = window.speechSynthesis
      .getVoices()
      .find((v) => v.lang.startsWith("en") && /Daniel|Oliver|Natural|Premium/.test(v.name));
    if (voice) line.voice = voice;
    line.onend = () => {
      if (utterance !== line) return;
      clearTimeout(timeout);
      utterance = undefined;
      timeout = setTimeout(listen, 350);
    };
    line.onerror = () => {
      if (utterance === line) events.fallback("Audio playback stopped. Tap the microphone to resume.");
    };
    timeout = setTimeout(() => events.fallback("Audio paused. Tap the microphone to resume."), 40000);
    window.speechSynthesis.speak(line);
  }

  return { listen, speak, cancel };
}

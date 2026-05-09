"use client";

import { useEffect, useMemo, useState } from "react";

const lines = [
  "Romaisa,",
  "I know I messed up, and I’m really sorry.",
  "You mean so much to me, and it hurts knowing I made you upset.",
  "I never wanted to hurt you.",
  "I just want to fix things and make things right again.",
  "Please forgive me… ❤️",
];

export default function Message() {
  const fullMessage = useMemo(() => lines.join("\n"), []);
  const [visibleText, setVisibleText] = useState("");
  const isComplete = visibleText.length === fullMessage.length;

  useEffect(() => {
    if (visibleText.length >= fullMessage.length) {
      return;
    }

    const nextCharacter = fullMessage[visibleText.length];
    const delay = nextCharacter === "\n" ? 320 : nextCharacter === "," ? 120 : 44;

    const timeout = window.setTimeout(() => {
      setVisibleText(fullMessage.slice(0, visibleText.length + 1));
    }, delay);

    return () => window.clearTimeout(timeout);
  }, [fullMessage, visibleText]);

  return (
    <article className="mx-auto rounded-[2rem] border border-white/70 bg-white/58 px-6 py-8 text-left shadow-[0_28px_90px_rgba(129,83,104,0.18)] backdrop-blur-xl sm:px-10 sm:py-11">
      <div
        className={`whitespace-pre-line font-serif text-[clamp(1.7rem,4vw,3.25rem)] font-semibold leading-[1.22] text-[#563348] ${
          isComplete ? "" : "typing-caret"
        }`}
        aria-live="polite"
      >
        {visibleText}
      </div>

      {isComplete && (
        <p className="final-line soft-pulse mt-8 text-center font-serif text-4xl font-bold text-[#9d5b73] sm:text-5xl">
          I miss us.
        </p>
      )}
    </article>
  );
}

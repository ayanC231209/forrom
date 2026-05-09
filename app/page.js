"use client";

import { useState } from "react";
import Button from "../components/Button";
import Message from "../components/Message";

const hearts = [
  { left: "8%", delay: "0s", duration: "18s", size: "text-xl" },
  { left: "18%", delay: "5s", duration: "22s", size: "text-sm" },
  { left: "32%", delay: "2s", duration: "20s", size: "text-lg" },
  { left: "48%", delay: "7s", duration: "24s", size: "text-base" },
  { left: "64%", delay: "1s", duration: "19s", size: "text-xl" },
  { left: "78%", delay: "4s", duration: "23s", size: "text-sm" },
  { left: "90%", delay: "8s", duration: "21s", size: "text-lg" },
];

export default function Home() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <main className="relative flex min-h-screen overflow-hidden bg-[#fff7f0] text-[#4a313b]">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,#f7c9da_0%,transparent_32%),radial-gradient(circle_at_bottom_right,#ddd0ff_0%,transparent_34%),linear-gradient(135deg,#fff8f1_0%,#fbe4ec_48%,#eee3ff_100%)]" />
      <div className="absolute inset-0 opacity-55 [background-image:linear-gradient(rgba(255,255,255,.55)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.45)_1px,transparent_1px)] [background-size:44px_44px]" />

      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        {hearts.map((heart, index) => (
          <span
            key={index}
            className={`floating-heart absolute bottom-[-3rem] ${heart.size} text-[#d9829d]/30`}
            style={{
              left: heart.left,
              animationDelay: heart.delay,
              animationDuration: heart.duration,
            }}
          />
        ))}
      </div>

      <section className="relative z-10 mx-auto flex w-full max-w-4xl flex-col items-center justify-center px-6 py-16 text-center sm:px-10">
        <div
          className={`transition-all duration-700 ease-out ${
            isOpen
              ? "pointer-events-none -translate-y-8 scale-95 opacity-0"
              : "translate-y-0 scale-100 opacity-100"
          }`}
        >
          <p className="mb-5 text-sm font-medium uppercase tracking-[0.32em] text-[#a76578]">
            A little note
          </p>
          <h1 className="font-serif text-5xl font-semibold leading-tight text-[#513142] drop-shadow-[0_0_28px_rgba(224,148,174,0.42)] sm:text-7xl">
            Hey Romaisa...
          </h1>
          <div className="mt-10 flex justify-center">
            <Button onClick={() => setIsOpen(true)}>Please click this ❤️</Button>
          </div>
        </div>

        <div
          className={`absolute inset-x-6 top-1/2 mx-auto max-w-3xl -translate-y-1/2 transition-all duration-700 ease-out sm:inset-x-10 ${
            isOpen
              ? "translate-y-[-50%] scale-100 opacity-100"
              : "pointer-events-none translate-y-[-45%] scale-95 opacity-0"
          }`}
        >
          {isOpen && <Message />}
        </div>
      </section>
    </main>
  );
}

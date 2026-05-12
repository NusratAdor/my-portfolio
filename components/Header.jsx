'use client'

import { useEffect, useState } from "react";

export default function Header() {
  const fullText = "Nusrat Jahan";
  const [text, setText] = useState("");

  useEffect(() => {
    let i = 0;

    const typing = setInterval(() => {
      setText(fullText.slice(0, i + 1));
      i++;

      if (i === fullText.length) {
        clearInterval(typing);
      }
    }, 120);

    return () => clearInterval(typing);
  }, []);

  return (
    <section
      id="top"
      className="w-11/12 max-w-4xl mx-auto min-h-screen flex flex-col items-center justify-center text-center gap-6"
    >
      {/* Typing Name */}
      <p className="flex items-center gap-2 text-[20px] text-gray-600 dark:text-white/60">
        Hi, I&apos;m{" "}
        <span className="text-indigo-500 font-semibold">
          {text}
          <span className="typing-cursor "></span>
        </span>

        
      </p>

      {/* Heading */}
      <h1 className="text-4xl sm:text-6xl lg:text-[72px] leading-[1.02] font-semibold tracking-tight">
        Full Stack Developer building

        <span className="block bg-gradient-to-r from-indigo-500 to-violet-500 bg-clip-text text-transparent">
          scalable web applications
        </span>
      </h1>

      {/* Description */}
      <p className="max-w-2xl text-[15px] leading-relaxed text-gray-600 dark:text-white/60">
        I turn ideas into production-ready products. Full-stack, end-to-end — authentication, payments, real-time systems, and clean UI all handled.
      </p>

      {/* Buttons */}
      <div className="flex flex-col sm:flex-row gap-4 pt-2">
        <a
          href="#work"
          className="px-8 py-3 rounded-full bg-gradient-to-r from-indigo-500 to-violet-500 text-white text-sm font-medium"
        >
          View Projects
        </a>

        <a
  href="/resume/Nusrat-Ador-Resume.pdf"
  target="_blank"
  rel="noopener noreferrer"
  className="px-8 py-3 rounded-full border border-gray-300 dark:border-white/15 text-sm font-medium hover:bg-gray-100 dark:hover:bg-white/10 transition"
>
  Resume
</a>
      </div>

      {/* Status */}
      <div className="flex items-center gap-2 text-sm text-green-500">
        <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
        Available for full-stack developer roles
      </div>
    </section>
  );
}
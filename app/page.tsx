"use client";

import Link from "next/link";
import type { PointerEvent } from "react";

export default function Home() {
  function updateColor(event: PointerEvent<HTMLElement>) {
    const bounds = event.currentTarget.getBoundingClientRect();
    const x = Math.min(Math.max((event.clientX - bounds.left) / bounds.width, 0), 1);
    const y = Math.min(Math.max((event.clientY - bounds.top) / bounds.height, 0), 1);
    const hue = 218 + x * 112;

    event.currentTarget.style.setProperty("--pointer-x", `${x * 100}%`);
    event.currentTarget.style.setProperty("--pointer-y", `${y * 100}%`);
    event.currentTarget.style.setProperty("--accent", `hsl(${hue} 92% 68%)`);
  }

  function resetColor(event: PointerEvent<HTMLElement>) {
    event.currentTarget.style.removeProperty("--pointer-x");
    event.currentTarget.style.removeProperty("--pointer-y");
    event.currentTarget.style.removeProperty("--accent");
  }

  return (
    <main
      className="hello-page"
      onPointerMove={updateColor}
      onPointerLeave={resetColor}
    >
      <div className="ambient-grid" aria-hidden="true" />
      <header className="topbar">
        <Link className="wordmark" href="/" aria-label="Hello World home">
          <span className="wordmark-dot" />
          little things
        </Link>
        <span className="edition">A COLOR STUDY&nbsp; / &nbsp;NO. 001</span>
      </header>

      <section className="hero" aria-labelledby="hello-heading">
        <div className="orbit orbit-one" aria-hidden="true" />
        <div className="orbit orbit-two" aria-hidden="true" />
        <span className="sparkle sparkle-one" aria-hidden="true">✳</span>
        <span className="sparkle sparkle-two" aria-hidden="true">✳</span>

        <div className="hero-copy">
          <p className="eyebrow"><span /> A little moment of joy</p>
          <h1 id="hello-heading">
            <span className="hello-word">Hello</span>
            <span className="world-word">World<span className="period">.</span></span>
          </h1>
          <p className="subtitle">The internet looks a little brighter with you in it.</p>
        </div>

        <div className="color-note" aria-hidden="true">
          <span className="note-line" />
          <span>Follow the feeling</span>
        </div>
      </section>

      <footer className="bottombar">
        <span className="footer-note">Made of pixels & good feelings</span>
        <span className="cursor-hint"><span className="hint-dot" /> MOVE YOUR CURSOR TO PLAY</span>
        <span className="color-key"><i className="key-blue" /> blue <i className="key-pink" /> pink</span>
      </footer>
    </main>
  );
}

"use client";

import React, { useState } from "react";

interface BackgroundLayerProps {
  url: string;
  transparency: number;
}

export default function BackgroundLayer({ url, transparency }: BackgroundLayerProps) {
  const [loaded, setLoaded] = useState(false);

  return (
    <div className="fixed inset-0 -z-10">
      {/* Base dark background */}
      <div className="absolute inset-0 bg-[rgb(var(--bg))]" />

      {/* Background image */}
      <div
        className={`absolute inset-0 bg-transition ${loaded ? "opacity-100" : "opacity-0"}`}
        style={{
          backgroundImage: `url(${url})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
        }}
      >
        {/* Hidden img to trigger onLoad */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={url}
          alt=""
          className="hidden"
          onLoad={() => setLoaded(true)}
        />
      </div>

      {/* Dark overlay */}
      <div
        className="absolute inset-0"
        style={{
          backgroundColor: `rgba(var(--bg), ${transparency})`,
        }}
      />

      {/* Gradient overlay top */}
      <div
        className="absolute inset-0"
        style={{
          background: `linear-gradient(180deg, rgba(var(--bg), 0.7) 0%, rgba(var(--bg), 0.3) 30%, rgba(var(--bg), 0.5) 70%, rgba(var(--bg), 0.8) 100%)`,
        }}
      />

      {/* Radial gradient center glow */}
      <div
        className="absolute inset-0"
        style={{
          background: "radial-gradient(ellipse at 50% 30%, rgba(var(--accent), 0.04) 0%, transparent 70%)",
        }}
      />
    </div>
  );
}

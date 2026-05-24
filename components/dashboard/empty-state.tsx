"use client";

import React from "react";

interface EmptyStateProps {
  title: string;
  description: string;
  imageUrl?: string;
}

export default function EmptyState({
  title,
  description,
  imageUrl = "https://i.imgur.com/gykWRac.png",
}: EmptyStateProps) {
  return (
    <div className="glass rounded-xl p-12 text-center">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={imageUrl}
        alt=""
        className="w-20 h-20 mx-auto mb-4 opacity-60 object-contain"
      />
      <h3
        className="text-lg font-semibold mb-2"
        style={{ color: "rgb(var(--text-primary))" }}
      >
        {title}
      </h3>
      <p className="text-sm" style={{ color: "rgb(var(--text-muted))" }}>
        {description}
      </p>
    </div>
  );
}

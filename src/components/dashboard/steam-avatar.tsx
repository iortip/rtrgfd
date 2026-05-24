"use client";

import React, { useState, useEffect } from "react";
import { getInitials } from "@/lib/utils";

interface SteamAvatarProps {
  steam64Id: string;
  name: string;
  size?: "sm" | "md" | "lg" | "xl";
  isSenior?: boolean;
  className?: string;
}

const SIZE_MAP = {
  sm: "w-8 h-8",
  md: "w-12 h-12",
  lg: "w-16 h-16",
  xl: "w-24 h-24",
};

const RING_SIZE_MAP = {
  sm: "w-9 h-9",
  md: "w-14 h-14",
  lg: "w-[68px] h-[68px]",
  xl: "w-[100px] h-[100px]",
};

const TEXT_SIZE_MAP = {
  sm: "text-xs",
  md: "text-sm",
  lg: "text-base",
  xl: "text-xl",
};

const FALLBACK_URL = "https://i.imgur.com/7jx4MKF.png";

export default function SteamAvatar({
  steam64Id,
  name,
  size = "md",
  isSenior = false,
  className = "",
}: SteamAvatarProps) {
  const [avatarUrl, setAvatarUrl] = useState<string | null>(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    if (!steam64Id) {
      setAvatarUrl(FALLBACK_URL);
      return;
    }

    let cancelled = false;

    async function loadAvatar() {
      try {
        const res = await fetch(`/api/steam-avatar/${steam64Id}`);
        if (!res.ok) {
          setAvatarUrl(FALLBACK_URL);
          return;
        }
        const data = await res.json();
        if (!cancelled) {
          setAvatarUrl(data.url || FALLBACK_URL);
        }
      } catch {
        if (!cancelled) {
          setAvatarUrl(FALLBACK_URL);
        }
      }
    }

    loadAvatar();
    return () => { cancelled = true; };
  }, [steam64Id]);

  const initials = getInitials(name);
  const ringClass = isSenior ? "avatar-ring-senior" : "avatar-ring";

  return (
    <div className={`${RING_SIZE_MAP[size]} rounded-full ${ringClass} flex items-center justify-center shrink-0 ${className}`}>
      {avatarUrl && !error ? (
        /* eslint-disable-next-line @next/next/no-img-element */
        <img
          src={avatarUrl}
          alt={name}
          className={`${SIZE_MAP[size]} rounded-full object-cover`}
          onError={() => setError(true)}
        />
      ) : error || !avatarUrl ? (
        <div
          className={`${SIZE_MAP[size]} rounded-full flex items-center justify-center ${TEXT_SIZE_MAP[size]} font-bold`}
          style={{
            background: "linear-gradient(135deg, rgba(var(--secondary), 1), rgba(var(--tertiary), 1))",
            color: "rgb(var(--text-secondary))",
          }}
        >
          {initials}
        </div>
      ) : (
        <div className={`${SIZE_MAP[size]} rounded-full shimmer`} />
      )}
    </div>
  );
}

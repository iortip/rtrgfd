"use client";

import React, { useRef, useEffect } from "react";
import { motion } from "framer-motion";
import { Admin } from "@/lib/types";
import SteamAvatar from "./steam-avatar";

interface SeniorTabsProps {
  seniors: Admin[];
  selectedId: string | null;
  onSelect: (id: string) => void;
  animationsEnabled: boolean;
}

export default function SeniorTabs({
  seniors,
  selectedId,
  onSelect,
  animationsEnabled,
}: SeniorTabsProps) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const activeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (activeRef.current && scrollRef.current) {
      const container = scrollRef.current;
      const active = activeRef.current;
      const left = active.offsetLeft - container.offsetWidth / 2 + active.offsetWidth / 2;
      container.scrollTo({ left, behavior: "smooth" });
    }
  }, [selectedId]);

  if (seniors.length === 0) return null;

  return (
    <div className="w-full">
      <div
        ref={scrollRef}
        className="flex gap-3 sm:gap-4 overflow-x-auto hide-scrollbar py-2 px-1"
      >
        {seniors.map((senior) => {
          const isActive = selectedId === senior.steam64Id;
          return (
            <motion.button
              key={senior.steam64Id}
              ref={isActive ? activeRef : undefined}
              onClick={() => onSelect(senior.steam64Id)}
              className={`flex items-center gap-0 shrink-0 rounded-full transition-all duration-300 ${
                isActive
                  ? "glass-strong glow-purple pr-4"
                  : "glass hover:glass-strong pr-0 hover:pr-4"
              }`}
              style={{
                padding: isActive ? undefined : undefined,
              }}
              initial={false}
              animate={
                animationsEnabled
                  ? {
                      paddingRight: isActive ? 16 : 0,
                    }
                  : undefined
              }
              whileHover={animationsEnabled ? { paddingRight: 16 } : undefined}
              layout={animationsEnabled}
            >
              <SteamAvatar
                steam64Id={senior.steam64Id}
                name={senior.realName}
                size="md"
                isSenior={true}
              />
              <motion.span
                className="whitespace-nowrap text-sm font-medium overflow-hidden"
                style={{ color: "rgb(var(--text-primary))" }}
                initial={false}
                animate={
                  animationsEnabled
                    ? {
                        width: isActive ? "auto" : 0,
                        opacity: isActive ? 1 : 0,
                        marginLeft: isActive ? 8 : 0,
                      }
                    : {
                        width: isActive ? "auto" : 0,
                        opacity: isActive ? 1 : 0,
                        marginLeft: isActive ? 8 : 0,
                      }
                }
              >
                {senior.realName || senior.profileName}
              </motion.span>
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}

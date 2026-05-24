"use client";

import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { DashboardSettings } from "@/lib/types";
import { BG_OPTIONS } from "@/lib/backgrounds";
import { CloseIcon } from "@/components/icons";

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  settings: DashboardSettings;
  onSettingsChange: (settings: DashboardSettings) => void;
}

export default function SettingsModal({
  isOpen,
  onClose,
  settings,
  onSettingsChange,
}: SettingsModalProps) {
  const update = (partial: Partial<DashboardSettings>) => {
    onSettingsChange({ ...settings, ...partial });
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            className="fixed inset-0 z-[100] bg-black/60 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />

          {/* Modal */}
          <motion.div
            className="fixed inset-0 z-[101] flex items-center justify-center p-4"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.2 }}
          >
            <div
              className="glass-strong rounded-2xl w-full max-w-lg max-h-[85vh] overflow-y-auto gradient-border"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Header */}
              <div className="flex items-center justify-between p-6 border-b border-white/5">
                <div className="flex items-center gap-3">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src="https://i.imgur.com/lkF9CE5.png" alt="" className="w-8 h-8 object-contain" />
                  <h2 className="text-lg font-bold" style={{ color: "rgb(var(--text-primary))" }}>
                    Настройки
                  </h2>
                </div>
                <button
                  onClick={onClose}
                  className="p-2 rounded-xl transition-all hover:scale-105"
                  style={{ background: "rgba(var(--secondary), 0.5)" }}
                >
                  <CloseIcon size={18} />
                </button>
              </div>

              {/* Content */}
              <div className="p-6 space-y-6">
                {/* Background selection */}
                <div>
                  <h3 className="text-sm font-semibold mb-3" style={{ color: "rgb(var(--text-primary))" }}>
                    Фон
                  </h3>
                  <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
                    {BG_OPTIONS.map((bg) => (
                      <button
                        key={bg.id}
                        onClick={() => update({ backgroundId: bg.id })}
                        className={`relative rounded-xl overflow-hidden aspect-video transition-all hover:scale-105 ${
                          settings.backgroundId === bg.id
                            ? "ring-2 ring-purple-500 ring-offset-2 ring-offset-transparent"
                            : "opacity-60 hover:opacity-100"
                        }`}
                      >
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={bg.url}
                          alt={bg.name}
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-black/20" />
                        <span className="absolute bottom-1 left-1 text-[10px] font-medium" style={{ color: "rgba(255,255,255,0.8)" }}>
                          {bg.name}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Blur intensity */}
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-sm font-semibold" style={{ color: "rgb(var(--text-primary))" }}>
                      Интенсивность размытия
                    </h3>
                    <span className="text-xs" style={{ color: "rgb(var(--text-muted))" }}>
                      {settings.blurIntensity}px
                    </span>
                  </div>
                  <input
                    type="range"
                    min={0}
                    max={32}
                    value={settings.blurIntensity}
                    onChange={(e) => update({ blurIntensity: Number(e.target.value) })}
                    className="w-full accent-purple-500"
                  />
                </div>

                {/* Transparency */}
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-sm font-semibold" style={{ color: "rgb(var(--text-primary))" }}>
                      Затемнение фона
                    </h3>
                    <span className="text-xs" style={{ color: "rgb(var(--text-muted))" }}>
                      {Math.round(settings.transparency * 100)}%
                    </span>
                  </div>
                  <input
                    type="range"
                    min={0}
                    max={100}
                    value={Math.round(settings.transparency * 100)}
                    onChange={(e) => update({ transparency: Number(e.target.value) / 100 })}
                    className="w-full accent-purple-500"
                  />
                </div>

                {/* Animations */}
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-semibold" style={{ color: "rgb(var(--text-primary))" }}>
                    Анимации
                  </h3>
                  <button
                    onClick={() => update({ animationsEnabled: !settings.animationsEnabled })}
                    className={`w-12 h-6 rounded-full transition-all duration-200 ${
                      settings.animationsEnabled
                        ? "bg-purple-600"
                        : "bg-gray-600"
                    }`}
                  >
                    <div
                      className={`w-5 h-5 bg-white rounded-full transition-transform duration-200 ${
                        settings.animationsEnabled ? "translate-x-6" : "translate-x-0.5"
                      }`}
                    />
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

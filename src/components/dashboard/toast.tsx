"use client";

import React, { useEffect, useState } from "react";
import { CheckIcon } from "@/components/icons";

interface ToastProps {
  message: string;
  isVisible: boolean;
  onHide: () => void;
}

export default function Toast({ message, isVisible, onHide }: ToastProps) {
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (isVisible) {
      setShow(true);
      const timer = setTimeout(() => {
        setShow(false);
        setTimeout(onHide, 300);
      }, 2000);
      return () => clearTimeout(timer);
    }
  }, [isVisible, onHide]);

  if (!isVisible && !show) return null;

  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[200]">
      <div
        className={`glass-strong rounded-xl px-5 py-3 flex items-center gap-2 ${
          show ? "toast-enter" : "toast-exit"
        }`}
      >
        <CheckIcon size={16} className="text-emerald-400" />
        <span className="text-sm font-medium" style={{ color: "rgb(var(--text-primary))" }}>
          {message}
        </span>
      </div>
    </div>
  );
}

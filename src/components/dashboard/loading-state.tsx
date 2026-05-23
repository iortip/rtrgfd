"use client";

import React from "react";

export default function LoadingState() {
  return (
    <div className="space-y-6">
      {/* Header shimmer */}
      <div className="glass rounded-2xl p-6 sm:p-8">
        <div className="flex flex-col sm:flex-row gap-6">
          <div className="w-24 h-24 rounded-full shimmer shrink-0" />
          <div className="flex-1 space-y-3">
            <div className="h-6 w-48 rounded-lg shimmer" />
            <div className="h-4 w-32 rounded-lg shimmer" />
            <div className="flex gap-2">
              <div className="h-6 w-20 rounded-full shimmer" />
              <div className="h-6 w-20 rounded-full shimmer" />
            </div>
          </div>
        </div>
      </div>

      {/* Summary shimmer */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
        {Array.from({ length: 10 }).map((_, i) => (
          <div key={i} className="glass rounded-xl p-5">
            <div className="h-3 w-16 rounded shimmer mb-3" />
            <div className="h-7 w-12 rounded shimmer" />
          </div>
        ))}
      </div>

      {/* Cards shimmer */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="glass rounded-xl p-5 space-y-4">
            <div className="flex gap-3">
              <div className="w-12 h-12 rounded-full shimmer shrink-0" />
              <div className="flex-1 space-y-2">
                <div className="h-4 w-32 rounded shimmer" />
                <div className="h-3 w-24 rounded shimmer" />
              </div>
            </div>
            <div className="grid grid-cols-3 gap-2">
              <div className="h-14 rounded-lg shimmer" />
              <div className="h-14 rounded-lg shimmer" />
              <div className="h-14 rounded-lg shimmer" />
            </div>
            <div className="space-y-2">
              <div className="h-3 w-full rounded shimmer" />
              <div className="h-3 w-3/4 rounded shimmer" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

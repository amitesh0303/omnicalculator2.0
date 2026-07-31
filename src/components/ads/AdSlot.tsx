"use client";

import { useEffect, useRef } from "react";
import { site } from "@/lib/site";

declare global {
  interface Window {
    adsbygoogle?: unknown[];
  }
}

interface AdSlotProps {
  /** Visual variant controls sizing/aspect ratio */
  variant?: "leaderboard" | "rectangle" | "in-article" | "sidebar";
  className?: string;
  /** data-ad-slot id from your AdSense unit, optional */
  slotId?: string;
}

const variantClass: Record<Required<AdSlotProps>["variant"], string> = {
  leaderboard: "min-h-[90px] w-full max-w-[728px]",
  rectangle: "min-h-[250px] w-full max-w-[336px]",
  "in-article": "min-h-[120px] w-full",
  sidebar: "min-h-[600px] w-full max-w-[300px]",
};

/**
 * Reserved ad placement. When NEXT_PUBLIC_ADSENSE_CLIENT_ID is configured, this
 * renders a real Google AdSense <ins> unit (auto ads / display ads). Otherwise it
 * renders a lightweight labeled placeholder so layout spacing stays consistent
 * during development and before AdSense approval.
 */
export function AdSlot({ variant = "in-article", className = "", slotId }: AdSlotProps) {
  const isConfigured = Boolean(site.adsenseClientId);
  const insertedRef = useRef(false);

  useEffect(() => {
    if (!isConfigured || insertedRef.current) return;
    try {
      (window.adsbygoogle = window.adsbygoogle || []).push({});
      insertedRef.current = true;
    } catch {
      // AdSense script not ready yet; safe to ignore.
    }
  }, [isConfigured]);

  return (
    <div
      className={`mx-auto flex items-center justify-center rounded-md border border-dashed border-slate-200 bg-slate-50 text-xs text-slate-400 ${variantClass[variant]} ${className}`}
      aria-hidden={!isConfigured}
      data-ad-region={variant}
    >
      {isConfigured ? (
        <ins
          className="adsbygoogle"
          style={{ display: "block", width: "100%", height: "100%" }}
          data-ad-client={site.adsenseClientId}
          data-ad-slot={slotId}
          data-ad-format="auto"
          data-full-width-responsive="true"
        />
      ) : (
        <span>Advertisement</span>
      )}
    </div>
  );
}

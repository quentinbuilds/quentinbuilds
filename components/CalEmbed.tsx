"use client";
import Cal, { getCalApi } from "@calcom/embed-react";
import { useEffect } from "react";

/** Cal.com inline booking, themed to the blue-hour palette. */
export default function CalEmbed({ calLink, lang }: { calLink: string; lang: string }) {
  useEffect(() => {
    (async () => {
      const cal = await getCalApi({ namespace: "chat" });
      cal("ui", {
        theme: "dark",
        hideEventTypeDetails: false,
        layout: "month_view",
        cssVarsPerTheme: { dark: { "cal-brand": "#ff8a3d", "cal-bg": "#0a1030", "cal-bg-muted": "#121c48", "cal-border": "#27357a", "cal-text": "#f6ecd9" } } as never,
      });
    })();
  }, []);

  return (
    <Cal
      namespace="chat"
      calLink={calLink}
      style={{ width: "100%", height: "100%", minHeight: 640, overflow: "auto" }}
      config={{ layout: "month_view", theme: "dark", locale: lang } as never}
    />
  );
}

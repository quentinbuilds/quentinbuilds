"use client";
import Cal, { getCalApi } from "@calcom/embed-react";
import { useEffect } from "react";

export default function CalEmbed({ link, lang }: { link: string; lang: string }) {
  useEffect(() => {
    getCalApi({ namespace: "chat" }).then((cal) => cal("ui", {
      theme: "light", layout: "month_view", hideEventTypeDetails: false,
      cssVarsPerTheme: { light: { "cal-brand": "#2a0a3f", "cal-bg": "#fff6ea", "cal-bg-muted": "#ffe3c7", "cal-border": "#ecc6a0", "cal-text": "#2a0a3f" }, dark: {} },
    } as never));
  }, []);
  return <Cal namespace="chat" calLink={link} style={{ width: "100%", minHeight: 620, overflow: "auto" }} config={{ layout: "month_view", theme: "light", locale: lang } as never} />;
}

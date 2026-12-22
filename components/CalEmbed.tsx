"use client";
import Cal, { getCalApi } from "@calcom/embed-react";
import { useEffect } from "react";

export default function CalEmbed({ link, lang }: { link: string; lang: string }) {
  useEffect(() => {
    getCalApi({ namespace: "chat" }).then((cal) => cal("ui", {
      theme: "light", layout: "month_view", hideEventTypeDetails: false,
      cssVarsPerTheme: { light: { "cal-brand": "#0b1a5e", "cal-bg": "#fff8e8", "cal-bg-muted": "#ffe9c0", "cal-border": "#ecd3a3", "cal-text": "#0b1a5e" }, dark: {} },
    } as never));
  }, []);
  return <Cal namespace="chat" calLink={link} style={{ width: "100%", minHeight: 620, overflow: "auto" }} config={{ layout: "month_view", theme: "light", locale: lang } as never} />;
}

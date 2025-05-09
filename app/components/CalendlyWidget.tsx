// components/CalendlyWidget.tsx
"use client";

import { useEffect } from "react";

export default function CalendlyWidget() {
  useEffect(() => {
    const script = document.createElement("script");
    script.src = "https://assets.calendly.com/assets/external/widget.js";
    script.async = true;
    document.body.appendChild(script);

    return () => {
      document.body.removeChild(script);
    };
  }, []);

  return (
    <div
      className="calendly-inline-widget w-full min-w-[320px] h-[700px]"
      data-url="https://calendly.com/connect-axiomsolinc/30min"
    />
  );
}
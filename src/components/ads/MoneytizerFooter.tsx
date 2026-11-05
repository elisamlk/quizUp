
"use client";

import { useEffect } from "react";

export default function MoneytiserFooter() {
  useEffect(() => {
    const container = document.getElementById("143502-6");
    if (!container) return;

    const scripts = [
      "https://ads.themoneytizer.com/s/gen.js?type=6",
      "https://ads.themoneytizer.com/s/requestform.js?siteId=143502&formatId=6",
    ];

    scripts.forEach((src) => {
      const script = document.createElement("script");
      script.src = src;
      script.async = false;
      container.appendChild(script);
    });

    return () => {
      container.replaceChildren();
    };
  }, []);

  return <div id="143502-6" />;
}

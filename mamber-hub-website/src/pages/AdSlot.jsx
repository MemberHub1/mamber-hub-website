import React from "react";
import { ADS_CLIENT, ADS_ENABLED, ADS_SLOT } from "../ads";

const ON = ADS_ENABLED && Boolean(ADS_SLOT);

/** One responsive AdSense ad. Shows nothing, and loads nothing from Google, while ads are off. */
export default function AdSlot() {
  React.useEffect(() => {
    if (!ON) return;
    if (!document.getElementById("adsense-js")) {
      const s = document.createElement("script");
      s.id = "adsense-js";
      s.async = true;
      s.crossOrigin = "anonymous";
      s.src = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADS_CLIENT}`;
      document.head.appendChild(s);
    }
    try {
      (window.adsbygoogle = window.adsbygoogle || []).push({});
    } catch {
      // An ad blocker or a slot that is already filled must not break the page.
    }
  }, []);

  if (!ON) return null;
  return (
    <aside className="ad-slot" aria-label="Advertisement">
      <small>Advertisement</small>
      <ins
        className="adsbygoogle"
        style={{ display: "block" }}
        data-ad-client={ADS_CLIENT}
        data-ad-slot={ADS_SLOT}
        data-ad-format="auto"
        data-full-width-responsive="true"
      />
    </aside>
  );
}

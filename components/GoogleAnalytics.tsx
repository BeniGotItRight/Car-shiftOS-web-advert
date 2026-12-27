import Script from "next/script";
import { GA_MEASUREMENT_ID, buildBootstrapScript } from "@/lib/analytics";

export function GoogleAnalytics() {
  return (
    <>
      <Script
        id="ga-bootstrap"
        strategy="beforeInteractive"
        dangerouslySetInnerHTML={{ __html: buildBootstrapScript(GA_MEASUREMENT_ID) }}
      />
      <Script
        id="ga-gtag"
        strategy="afterInteractive"
        src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
      />
    </>
  );
}

import Script from "next/script";
import { CLARITY_PROJECT_ID, buildClarityScript } from "@/lib/analytics";

export function MicrosoftClarity() {
  return (
    <Script
      id="ms-clarity"
      strategy="afterInteractive"
      dangerouslySetInnerHTML={{ __html: buildClarityScript(CLARITY_PROJECT_ID) }}
    />
  );
}

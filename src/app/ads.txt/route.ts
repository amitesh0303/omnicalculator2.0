import { site } from "@/lib/site";

// AdSense requires an ads.txt file at the site root listing authorized sellers.
// Once you have your AdSense publisher ID, set NEXT_PUBLIC_ADSENSE_CLIENT_ID and
// this route will automatically include the correct entry.
export async function GET() {
  const clientId = site.adsenseClientId; // e.g. "ca-pub-1234567890123456"
  const pubId = clientId.replace("ca-pub-", "pub-");

  const body = clientId
    ? `google.com, ${pubId}, DIRECT, f08c47fec0942fa0\n`
    : "# Add your Google AdSense publisher ID via NEXT_PUBLIC_ADSENSE_CLIENT_ID to populate this file.\n";

  return new Response(body, {
    headers: { "Content-Type": "text/plain" },
  });
}

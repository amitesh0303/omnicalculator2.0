export const site = {
  name: "OmniCalculator",
  tagline: "Free online calculators for finance, health, math & everyday life",
  description:
    "OmniCalculator gives you fast, free, and accurate calculators for loans, mortgages, BMI, calories, percentages, unit conversions and more. No sign-up required.",
  // Update this to your real production domain before going live.
  url: "https://omnicalculator.example.com",
  twitter: "@omnicalculator",
  // Set NEXT_PUBLIC_ADSENSE_CLIENT_ID in your environment (e.g. ca-pub-XXXXXXXXXXXXXXXX)
  // to automatically enable the Google AdSense script and ad slots site-wide.
  adsenseClientId: process.env.NEXT_PUBLIC_ADSENSE_CLIENT_ID ?? "",
};

export type SiteType = typeof site;

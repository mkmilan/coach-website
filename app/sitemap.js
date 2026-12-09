import { ENERGY_CALCULATOR_URL } from "@/energy-lab/route";

const SITE_URL = "https://milanendurancelab.com";
const locales = ["en", "sr"];
const routes = ["", "/resources", "/resources/threshold-training", "/contact", "/privacy"];

export default function sitemap() {
  const now = new Date();

  const localized = locales.flatMap((locale) =>
    routes.map((route) => ({
      url: `${SITE_URL}/${locale}${route}`,
      lastModified: now,
      changeFrequency: route === "" ? "weekly" : "monthly",
      priority: route === "" ? 1 : 0.7,
    }))
  );
  return [...localized, { url: `${SITE_URL}${ENERGY_CALCULATOR_URL}` }];
}

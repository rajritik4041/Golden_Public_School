import { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://goldenfuturemadhupur.edu.in";

  const routes = [
    "",
    "/about",
    "/about/vision-mission",
    "/about/management",
    "/about/principal-message",
    "/about/faculty",
    "/academics",
    "/academics/pre-primary",
    "/academics/primary",
    "/academics/upper-primary",
    "/admissions",
    "/admissions/procedure",
    "/admissions/eligibility",
    "/admissions/fee-structure",
    "/facilities",
    "/activities",
    "/achievements",
    "/gallery",
    "/notices",
    "/contact",
    "/privacy",
    "/terms",
  ];

  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "" || route === "/notices" ? "daily" : "weekly",
    priority: route === "" ? 1.0 : route.startsWith("/admissions") ? 0.9 : 0.8,
  }));
}


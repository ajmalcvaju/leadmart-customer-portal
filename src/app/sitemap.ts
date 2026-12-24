import type { MetadataRoute } from "next";
import { SEED_PRODUCTS } from "@/lib/seed";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";
  const staticRoutes = [
    "",
    "/products",
    "/services/request",
    "/about",
    "/contact",
    "/support",
    "/support/faqs",
    "/legal/privacy",
    "/legal/terms",
    "/legal/shipping",
    "/legal/cancellations",
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
  }));

  const productRoutes = SEED_PRODUCTS.map((p) => ({
    url: `${baseUrl}/products/${p.slug}`,
    lastModified: new Date(),
  }));

  return [...staticRoutes, ...productRoutes];
}

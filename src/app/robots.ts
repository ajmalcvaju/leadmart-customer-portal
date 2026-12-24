import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: ["/", "/products", "/about", "/contact", "/support/faqs", "/legal/"],
        disallow: [
          "/account/",
          "/dashboard",
          "/orders/",
          "/checkout/",
          "/cart",
          "/auth/",
          "/returns",
          "/refunds",
          "/services/requests/",
          "/services/quotations",
          "/services/appointments",
          "/support/tickets/",
        ],
      },
    ],
    sitemap: "http://localhost:3000/sitemap.xml",
  };
}

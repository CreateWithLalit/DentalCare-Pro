import { MetadataRoute } from "next";
import { services } from "@/lib/dummy-data/services";

export default function sitemap(): MetadataRoute.Sitemap {
    const baseUrl = "https://dentalcare-pro.vercel.app"; // Replace with actual production URL

    // 1. Static Routes
    const staticRoutes = ["", "/services", "/about", "/booking"].map((route) => ({
        url: `${baseUrl}${route}`,
        lastModified: new Date(),
        changeFrequency: "monthly" as const,
        priority: route === "" ? 1 : 0.8,
    }));

    // 2. Dynamic Service Routes
    const serviceRoutes = services.map((service) => ({
        url: `${baseUrl}/services/${service.slug}`,
        lastModified: new Date(),
        changeFrequency: "weekly" as const,
        priority: 0.7,
    }));

    return [...staticRoutes, ...serviceRoutes];
}

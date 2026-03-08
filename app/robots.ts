import { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
    return {
        rules: {
            userAgent: "*",
            allow: "/",
            disallow: ["/admin/", "/auth/", "/api/"],
        },
        sitemap: "https://dentalcare-pro.vercel.app/sitemap.xml", // Replace with actual production URL
    };
}

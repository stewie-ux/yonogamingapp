import type { MetadataRoute } from "next";

import { getSitemapGames } from "@/lib/games";
import { SITE_URL } from "@/lib/site";

const STATIC_PATHS = ["/", "/about", "/contact", "/policy", "/terms", "/disclaimer"];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
    const games = await getSitemapGames();

    const staticPages: MetadataRoute.Sitemap = STATIC_PATHS.map((path) => ({
        url: `${SITE_URL}${path === "/" ? "" : path}`,
    }));

    const gamePages: MetadataRoute.Sitemap = games.map((game) => ({
        url: `${SITE_URL}/${game.slug}`,
        lastModified: game.updatedAt,
    }));

    return [...staticPages, ...gamePages];
}
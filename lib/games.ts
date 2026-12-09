import { cacheLife } from "next/cache";

import { supabase } from "@/lib/supabase/client";
import type { TopGame } from "@/components/home/TopGames";
import type { ListGame } from "@/components/home/GameList";

export type HomeGames = {
    topGames: TopGame[];
    yonoGames: ListGame[];
    diwaGames: ListGame[];
};

export async function getHomeGames(): Promise<HomeGames> {
    "use cache";
    // Reuse the result for up to 60 seconds, then refresh it from Supabase.
    cacheLife({ stale: 30, revalidate: 60, expire: 3600 });

    const { data, error } = await supabase
        .from("games")
        .select(
            "id, slug, title, icon_url, signup_bonus, withdraw, rating, download_url, tab, top_rank, sort_order"
        )
        .eq("is_published", true)
        .order("sort_order", { ascending: true });

    if (error) {
        throw new Error(`Could not load games: ${error.message}`);
    }

    const rows = data ?? [];

    const topGames: TopGame[] = rows
        .filter((row) => row.top_rank !== null)
        .sort((a, b) => (a.top_rank as number) - (b.top_rank as number))
        .map((row) => ({
            id: row.id,
            title: row.title,
            iconUrl: row.icon_url,
            rating: Number(row.rating),
            downloadUrl: row.download_url,
        }));

    function toListGame(row: (typeof rows)[number]): ListGame {
        return {
            id: row.id,
            slug: row.slug,
            title: row.title,
            iconUrl: row.icon_url,
            signupBonus: row.signup_bonus,
            withdraw: row.withdraw,
        };
    }

    return {
        topGames,
        yonoGames: rows.filter((row) => row.tab === "yono").map(toListGame),
        diwaGames: rows.filter((row) => row.tab === "diwa").map(toListGame),
    };
}

export type GameDetail = {
    id: string;
    slug: string;
    title: string;
    iconUrl: string;
    signupBonus: number;
    withdraw: number;
    rating: number;
    size: string;
    downloadUrl: string;
    description: string | null;
    tab: "yono" | "diwa";
};

export async function getGame(slug: string): Promise<GameDetail | null> {
    "use cache";
    cacheLife({ stale: 30, revalidate: 60, expire: 3600 });

    const { data, error } = await supabase
        .from("games")
        .select(
            "id, slug, title, icon_url, signup_bonus, withdraw, rating, size, download_url, description, tab"
        )
        .eq("slug", slug)
        .eq("is_published", true)
        .maybeSingle();

    if (error) {
        throw new Error(`Could not load game: ${error.message}`);
    }

    if (!data) return null;

    return {
        id: data.id,
        slug: data.slug,
        title: data.title,
        iconUrl: data.icon_url,
        signupBonus: data.signup_bonus,
        withdraw: data.withdraw,
        rating: Number(data.rating),
        size: data.size,
        downloadUrl: data.download_url,
        description: data.description,
        tab: data.tab as "yono" | "diwa",
    };
}

export type SitemapGame = {
    slug: string;
    updatedAt: string;
};

export async function getSitemapGames(): Promise<SitemapGame[]> {
    "use cache";
    cacheLife({ stale: 30, revalidate: 300, expire: 3600 });

    const { data, error } = await supabase
        .from("games")
        .select("slug, updated_at")
        .eq("is_published", true)
        .order("sort_order", { ascending: true })
        .order("created_at", { ascending: true });

    if (error) {
        throw new Error(`Could not load sitemap games: ${error.message}`);
    }

    return (data ?? []).map((row) => ({
        slug: row.slug,
        updatedAt: row.updated_at,
    }));
}
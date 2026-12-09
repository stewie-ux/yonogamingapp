import { Suspense } from "react";

import type { Metadata } from "next";
import { SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "@/lib/site";
import JsonLd from "@/components/seo/JsonLd";

import Hero from "@/components/home/Hero";
import TopGames from "@/components/home/TopGames";
import GameList from "@/components/home/GameList";
import { getHomeGames } from "@/lib/games";
import HomeInfo from "@/components/home/HomeInfo";


async function HomeGames() {
  const { topGames, yonoGames, diwaGames } = await getHomeGames();

  return (
    <>
      {topGames.length > 0 && <TopGames games={topGames} />}
      <GameList yonoGames={yonoGames} diwaGames={diwaGames} />
      <HomeInfo />
    </>
  );
}

function GamesSkeleton() {
  return (
    <div
      aria-hidden="true"
      className="mx-auto max-w-6xl animate-pulse px-3 pt-6 sm:px-4"
    >
      <div className="grid grid-cols-3 items-end gap-2 sm:gap-4">
        <div className="h-36 rounded-xl bg-surface-hover" />
        <div className="h-44 rounded-xl bg-surface-hover" />
        <div className="h-36 rounded-xl bg-surface-hover" />
      </div>
      <div className="mt-6 grid grid-cols-2 gap-2">
        <div className="h-10 rounded-lg bg-surface-hover" />
        <div className="h-10 rounded-lg bg-surface-hover" />
      </div>
      <div className="mt-3 h-10 rounded-lg bg-surface-hover" />
      <div className="mt-3 flex flex-col gap-2">
        <div className="h-20 rounded-xl bg-surface-hover" />
        <div className="h-20 rounded-xl bg-surface-hover" />
        <div className="h-20 rounded-xl bg-surface-hover" />
      </div>
    </div>
  );
}

export const metadata: Metadata = {
  title: { absolute: `${SITE_NAME} - Download All Gaming Apps` },
  description: SITE_DESCRIPTION,
  alternates: { canonical: "/" },
  openGraph: {
    title: `${SITE_NAME} - Download All Gaming Apps`,
    description: SITE_DESCRIPTION,
    url: "/",
    images: [{ url: "/sitelogo-og.jpg", width: 1200, height: 600 }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_NAME} - Download All Gaming Apps`,
    description: SITE_DESCRIPTION,
    images: ["/sitelogo-og.jpg"],
  },
};

export default function Home() {
  return (
    <>

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebSite",
          name: SITE_NAME,
          url: SITE_URL,
          description: SITE_DESCRIPTION,
        }}
      />

      <h1 className="sr-only">
        {SITE_NAME} - Download All Gaming Apps
      </h1>
      <Hero />
      <Suspense fallback={<GamesSkeleton />}>
        <HomeGames />
      </Suspense>
    </>
  );
}
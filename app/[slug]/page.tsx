import { Suspense } from "react";
import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
    faDownload,
    faGamepad,
    faShieldHalved,
    faGift,
    faWallet,
} from "@fortawesome/free-solid-svg-icons";
import { faTelegram } from "@fortawesome/free-brands-svg-icons";

import StarRating from "@/components/home/StarRating";
import RelatedGames, {
    RelatedGamesSkeleton,
} from "@/components/game/RelatedGames";
import { getGame } from "@/lib/games";
import { SITE_NAME, SITE_URL, TELEGRAM_URL } from "@/lib/site";
import JsonLd from "@/components/seo/JsonLd";

function formatNumber(value: number) {
    return value.toLocaleString("en-US");
}

async function GameDetails({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;
    const game = await getGame(slug);

    if (!game) notFound();

    return (
        <article className="mx-auto max-w-3xl px-3 py-5 sm:px-4 sm:py-8">
            <JsonLd
                data={{
                    "@context": "https://schema.org",
                    "@type": "SoftwareApplication",
                    name: game.title,
                    operatingSystem: "Android",
                    applicationCategory: "GameApplication",
                    image: game.iconUrl,
                    url: `${SITE_URL}/${game.slug}`,
                    fileSize: game.size || undefined,
                    description: game.description?.trim() || undefined,
                }}
            />

            {/* Game hero */}
            <section className="relative overflow-hidden rounded-2xl border border-[#D5E8CE] bg-gradient-to-br from-[#EAF5E5] via-white to-[#FFF9E5] p-4 shadow-sm sm:p-6">
                <div className="pointer-events-none absolute -right-12 -top-12 h-36 w-36 rounded-full bg-[#19B80A]/10 blur-2xl" />
                <div className="pointer-events-none absolute -bottom-16 -left-10 h-36 w-36 rounded-full bg-[#FFD52A]/15 blur-2xl" />

                <div className="relative flex items-center gap-4">
                    <div className="shrink-0 rounded-2xl border border-white bg-white p-1.5 shadow-md">
                        <Image
                            src={game.iconUrl}
                            alt={`${game.title} icon`}
                            width={160}
                            height={160}
                            sizes="88px"
                            priority
                            className="h-[76px] w-[76px] rounded-xl object-cover sm:h-24 sm:w-24"
                        />
                    </div>

                    <div className="min-w-0 flex-1">
                        <span className="inline-flex items-center gap-1 rounded-full border border-[#BFE5B5] bg-white/80 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-[#128A08]">
                            <FontAwesomeIcon icon={faGamepad} className="h-2.5 w-2.5" />
                            Android Game
                        </span>

                        <h1 className="mt-1.5 text-lg font-extrabold leading-tight text-[#18351B] sm:text-2xl">
                            {game.title}
                        </h1>

                        <div className="mt-1.5 flex flex-wrap items-center gap-2">
                            <StarRating rating={game.rating} />
                            <span className="text-xs font-semibold text-[#71816D]">
                                {game.rating.toFixed(1)} / 5
                            </span>
                        </div>
                    </div>
                </div>

                <div className="relative mt-4 flex items-center gap-2 border-t border-[#D5E8CE] pt-3 text-xs text-[#52684F]">
                    <FontAwesomeIcon
                        icon={faShieldHalved}
                        className="h-3.5 w-3.5 text-[#19B80A]"
                    />
                    <span>Game information and download details</span>
                </div>
            </section>

            {/* Game statistics */}
            <section className="mt-4">
                <h2 className="mb-2 text-sm font-bold text-[#18351B]">
                    Game Overview
                </h2>

                <dl className="grid grid-cols-3 gap-2">
                    <div className="rounded-xl border border-[#D5E8CE] bg-white p-2.5 text-center shadow-sm">
                        <FontAwesomeIcon
                            icon={faDownload}
                            className="h-4 w-4 text-[#19B80A]"
                        />
                        <dt className="mt-1 text-[10px] text-[#71816D] sm:text-xs">
                            Download Size
                        </dt>
                        <dd className="mt-0.5 truncate text-xs font-bold text-[#18351B] sm:text-sm">
                            {game.size || "-"}
                        </dd>
                    </div>

                    <div className="rounded-xl border border-[#D5E8CE] bg-white p-2.5 text-center shadow-sm">
                        <FontAwesomeIcon
                            icon={faGift}
                            className="h-4 w-4 text-[#19B80A]"
                        />
                        <dt className="mt-1 text-[10px] text-[#71816D] sm:text-xs">
                            Signup Bonus
                        </dt>
                        <dd className="mt-0.5 text-xs font-bold text-[#18351B] sm:text-sm">
                            {formatNumber(game.signupBonus)}
                        </dd>
                    </div>

                    <div className="rounded-xl border border-[#D5E8CE] bg-white p-2.5 text-center shadow-sm">
                        <FontAwesomeIcon
                            icon={faWallet}
                            className="h-4 w-4 text-[#19B80A]"
                        />
                        <dt className="mt-1 text-[10px] text-[#71816D] sm:text-xs">
                            Min Withdrawl
                        </dt>
                        <dd className="mt-0.5 text-xs font-bold text-[#18351B] sm:text-sm">
                            {formatNumber(game.withdraw)}
                        </dd>
                    </div>
                </dl>
            </section>

            {/* Download actions */}
            <section className="mt-4 rounded-xl border border-[#D5E8CE] bg-white p-3 shadow-sm sm:p-4">
                <div className="mb-3">
                    <h2 className="text-sm font-bold text-[#18351B]">
                        Ready to Play?
                    </h2>
                    <p className="mt-0.5 text-xs text-[#71816D]">
                        Get {game.title} and start playing.
                    </p>
                </div>

                <a
                    href={game.downloadUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex w-full items-center justify-center gap-2 rounded-lg border border-[#35D51F]/70 bg-gradient-to-b from-[#35D51F] via-[#19B80A] to-[#128A08] px-4 py-3 text-sm font-extrabold text-white shadow-[0_0_10px_rgba(25,184,10,0.2),0_3px_0_#0B6905] transition-all duration-150 hover:brightness-105 hover:shadow-[0_0_15px_rgba(25,184,10,0.35),0_4px_0_#0B6905] active:translate-y-[2px] active:shadow-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#19B80A] focus-visible:ring-offset-2"
                >
                    <FontAwesomeIcon icon={faDownload} className="h-4 w-4" />
                    Download {game.title} APK
                </a>

                <a
                    href={TELEGRAM_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 flex w-full items-center justify-center gap-2 rounded-lg border border-[#168AC0] bg-gradient-to-b from-[#38B6ED] to-[#168AC0] px-4 py-2.5 text-sm font-bold text-white shadow-[0_2px_0_#116D99] transition-all duration-150 hover:brightness-105 active:translate-y-[2px] active:shadow-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#229ED9] focus-visible:ring-offset-2"
                >
                    <FontAwesomeIcon icon={faTelegram} className="h-4 w-4" />
                    Join Our Telegram Community
                </a>
            </section>

            {/* Description */}
            {game.description && (
                <section className="mt-5 rounded-xl border border-[#D5E8CE] bg-white p-3.5 shadow-sm sm:p-4">
                    <h2 className="flex items-center gap-2 text-sm font-bold text-[#18351B]">
                        <span className="h-5 w-1 rounded-full bg-[#19B80A]" />
                        About {game.title}
                    </h2>

                    <p className="mt-2 whitespace-pre-line text-sm leading-7 text-[#52684F]">
                        {game.description}
                    </p>
                </section>
            )}

            {/* Related games */}
            <div className="mt-6">
                <Suspense fallback={<RelatedGamesSkeleton />}>
                    <RelatedGames tab={game.tab} currentSlug={game.slug} />
                </Suspense>
            </div>
        </article>
    );
}


function GameSkeleton() {
    return (
        <div
            aria-hidden="true"
            className="mx-auto max-w-3xl animate-pulse px-3 py-5 sm:px-4 sm:py-8"
        >
            {/* Hero skeleton */}
            <div className="relative overflow-hidden rounded-2xl border border-[#D5E8CE] bg-gradient-to-br from-[#EAF5E5] via-white to-[#FFF9E5] p-4 sm:p-6">
                <div className="flex items-center gap-4">
                    {/* Game icon */}
                    <div className="shrink-0 rounded-2xl border border-white bg-white p-1.5 shadow-sm">
                        <div className="h-[76px] w-[76px] rounded-xl bg-[#D5E8CE] sm:h-24 sm:w-24" />
                    </div>

                    {/* Game title and rating */}
                    <div className="min-w-0 flex-1">
                        <div className="h-5 w-24 rounded-full bg-[#D5E8CE]" />
                        <div className="mt-2 h-6 w-3/4 max-w-48 rounded-lg bg-[#D5E8CE]" />
                        <div className="mt-2 h-3 w-28 rounded bg-[#E8DFC0]" />
                    </div>
                </div>

                {/* Hero bottom detail */}
                <div className="mt-4 flex items-center gap-2 border-t border-[#D5E8CE] pt-3">
                    <div className="h-3.5 w-3.5 rounded-full bg-[#BFE5B5]" />
                    <div className="h-3 w-48 max-w-[75%] rounded bg-[#D5E8CE]" />
                </div>
            </div>

            {/* Game overview skeleton */}
            <div className="mt-4">
                <div className="mb-2 h-4 w-32 rounded bg-[#D5E8CE]" />

                <div className="grid grid-cols-3 gap-2">
                    {[1, 2, 3].map((item) => (
                        <div
                            key={item}
                            className="flex h-[88px] flex-col items-center justify-center rounded-xl border border-[#D5E8CE] bg-white p-2.5 shadow-sm"
                        >
                            <div className="h-4 w-4 rounded bg-[#BFE5B5]" />
                            <div className="mt-2 h-3 w-16 max-w-full rounded bg-[#EAF5E5]" />
                            <div className="mt-2 h-4 w-12 max-w-full rounded bg-[#D5E8CE]" />
                        </div>
                    ))}
                </div>
            </div>

            {/* Download section skeleton */}
            <div className="mt-4 rounded-xl border border-[#D5E8CE] bg-white p-3 shadow-sm sm:p-4">
                <div className="h-4 w-32 rounded bg-[#D5E8CE]" />
                <div className="mt-2 h-3 w-48 max-w-full rounded bg-[#EAF5E5]" />

                <div className="mt-3 h-11 rounded-lg border border-[#BFE5B5] bg-gradient-to-b from-[#BFE5B5] to-[#EAF5E5]" />
                <div className="mt-2 h-10 rounded-lg bg-[#D9EFF9]" />
            </div>

            {/* Description skeleton */}
            <div className="mt-5 rounded-xl border border-[#D5E8CE] bg-white p-3.5 shadow-sm sm:p-4">
                <div className="flex items-center gap-2">
                    <div className="h-5 w-1 rounded-full bg-[#19B80A]" />
                    <div className="h-4 w-32 rounded bg-[#D5E8CE]" />
                </div>

                <div className="mt-3 space-y-2">
                    <div className="h-3 w-full rounded bg-[#EAF5E5]" />
                    <div className="h-3 w-full rounded bg-[#EAF5E5]" />
                    <div className="h-3 w-4/5 rounded bg-[#EAF5E5]" />
                    <div className="h-3 w-2/3 rounded bg-[#EAF5E5]" />
                </div>
            </div>

            {/* Related games skeleton */}
            <div className="mt-6 rounded-2xl border border-[#D5E8CE] bg-gradient-to-b from-[#F5FAF2] to-white p-3 shadow-sm sm:p-4">
                <div className="flex items-center gap-2">
                    <div className="h-7 w-7 rounded-lg bg-[#D5E8CE]" />
                    <div className="h-4 w-32 rounded bg-[#D5E8CE]" />
                </div>

                <div className="mt-2 h-3 w-44 rounded bg-[#EAF5E5]" />

                <div className="mt-3 flex flex-col gap-2">
                    {[1, 2, 3].map((item) => (
                        <div
                            key={item}
                            className="flex h-[60px] items-center gap-2 rounded-xl border border-[#D5E8CE] bg-white p-2"
                        >
                            <div className="h-3 w-4 rounded bg-[#EAF5E5]" />
                            <div className="h-11 w-11 shrink-0 rounded-lg bg-[#D5E8CE]" />

                            <div className="min-w-0 flex-1">
                                <div className="h-3 w-28 max-w-full rounded bg-[#D5E8CE]" />
                                <div className="mt-2 h-2.5 w-36 max-w-full rounded bg-[#EAF5E5]" />
                            </div>

                            <div className="h-7 w-14 shrink-0 rounded-lg bg-[#FFE58A]" />
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}


export async function generateMetadata({
    params,
}: PageProps<"/[slug]">): Promise<Metadata> {
    const { slug } = await params;
    const game = await getGame(slug);

    if (!game) {
        return { title: "Game not found", robots: { index: false } };
    }

    const title = `Download ${game.title} APK`;
    const description =
        game.description?.trim().slice(0, 155) ||
        `Download ${game.title} APK. Size: ${game.size || "N/A"}, ${formatNumber(game.signupBonus)} active players. Get the latest download link on ${SITE_NAME}.`;

    return {
        title,
        description,
        alternates: { canonical: `/${game.slug}` },
        openGraph: {
            title,
            description,
            url: `/${game.slug}`,
            type: "website",
            images: [
                {
                    url: game.iconUrl,
                    alt: `${game.title} icon`,
                },
            ],
        },
        twitter: {
            card: "summary",
            title,
            description,
            images: [game.iconUrl],
        },
    };
}

export default function GamePage({ params }: PageProps<"/[slug]">) {
    return (
        <Suspense fallback={<GameSkeleton />}>
            <GameDetails params={params} />
        </Suspense>
    );
}

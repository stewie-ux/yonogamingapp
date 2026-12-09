import Image from "next/image";
import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faDownload, faGift, faWallet } from "@fortawesome/free-solid-svg-icons";

import { getHomeGames } from "@/lib/games";

function formatNumber(value: number) {
    return value.toLocaleString("en-US");
}

export default async function RelatedGames({
    tab,
    currentSlug,
}: {
    tab: "yono" | "diwa";
    currentSlug: string;
}) {
    const { yonoGames, diwaGames } = await getHomeGames();

    const games = (tab === "yono" ? yonoGames : diwaGames).filter(
        (game) => game.slug !== currentSlug
    );

    if (games.length === 0) return null;

    return (
        <section
            aria-label="Other related apps"
        >
            {/* Section heading */}
            <div className="flex items-center justify-between gap-2">
                <div>
                    <h2 className="flex items-center gap-2 text-base font-extrabold text-[#18351B]">
                        Related Games
                    </h2>
                    <p className="mt-1 text-[11px] text-[#71816D]">
                        More games you might enjoy
                    </p>
                </div>

                <span className="rounded-full border border-[#D5E8CE] bg-white px-2.5 py-1 text-[10px] font-bold text-[#128A08]">
                    {games.length} Games
                </span>
            </div>

            {/* Related game list */}
            <ul className="mt-3 flex flex-col gap-2">
                {games.map((game, index) => (
                    <li
                        key={game.id}
                        className="flex items-center gap-2 rounded-xl border border-[#D5E8CE] bg-white p-2 transition-all duration-200 hover:border-[#A9D98B] hover:bg-[#F9FCF7] hover:shadow-sm"
                    >
                        {/* Rank */}
                        <span className="w-5 shrink-0 text-center text-xs font-bold text-[#71816D]">
                            {index + 1}.
                        </span>

                        {/* Game icon */}
                        <Link
                            href={`/${game.slug}`}
                            aria-label={`View ${game.title}`}
                            className="shrink-0 rounded-lg transition-transform duration-200 hover:scale-105"
                        >
                            <Image
                                src={game.iconUrl}
                                alt={`${game.title} icon`}
                                width={96}
                                height={96}
                                sizes="44px"
                                className="h-16 w-16 rounded-lg bg-[#EAF5E5] object-cover"
                            />
                        </Link>

                        {/* Game information */}
                        <div className="min-w-0 flex-1">
                            <Link
                                href={`/${game.slug}`}
                                className="block truncate text-xs font-bold text-[#18351B] transition-colors hover:text-[#128A08] sm:text-sm"
                            >
                                {game.title}
                            </Link>

                            <div className="mt-1 flex flex-col gap-1 text-[10px] sm:text-xs">
                                <span className="flex items-center gap-1.5 text-[#71816D]">
                                    <FontAwesomeIcon
                                        icon={faGift}
                                        className="h-2.5 w-2.5 text-[#19B80A]"
                                    />
                                    Bonus:
                                    <span className="font-bold text-[#128A08]">
                                        ₹{formatNumber(game.signupBonus)}
                                    </span>
                                </span>

                                <span className="flex items-center gap-1.5 text-[#71816D]">
                                    <FontAwesomeIcon
                                        icon={faWallet}
                                        className="h-2.5 w-2.5 text-[#D49A00]"
                                    />
                                    Withdraw:
                                    <span className="font-bold text-[#18351B]">
                                        ₹{formatNumber(game.withdraw)}
                                    </span>
                                </span>
                            </div>
                        </div>

                        {/* Gold download button */}
                        <Link
                            href={`/${game.slug}`}
                            aria-label={`View and download ${game.title}`}
                            className="flex shrink-0 items-center justify-center gap-1 rounded-lg border border-[#FFE58A]/70 bg-gradient-to-b from-[#FFE36B] via-[#FFD52A] to-[#E5A900] px-2 py-1.5 text-[10px] font-extrabold text-[#493400] shadow-[0_0_7px_rgba(255,213,42,0.2),0_2px_0_#B78100] transition-all duration-150 hover:brightness-105 hover:shadow-[0_0_11px_rgba(255,213,42,0.4),0_3px_0_#B78100] active:translate-y-[2px] active:shadow-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFD52A] focus-visible:ring-offset-2 sm:px-2.5 sm:text-xs"
                        >
                            <FontAwesomeIcon
                                icon={faDownload}
                                className="h-2.5 w-2.5"
                            />
                            <span>Download</span>
                        </Link>
                    </li>
                ))}
            </ul>
        </section>
    );
}

export function RelatedGamesSkeleton() {
    return (
        <div
            aria-hidden="true"
            className="mt-6 animate-pulse rounded-2xl border border-[#D5E8CE] bg-[#F5FAF2] p-3 sm:p-4"
        >
            <div className="h-5 w-36 rounded-lg bg-[#D5E8CE]" />
            <div className="mt-2 h-3 w-48 rounded bg-[#EAF5E5]" />

            <div className="mt-4 flex flex-col gap-2">
                <div className="h-[60px] rounded-xl bg-[#EAF5E5]" />
                <div className="h-[60px] rounded-xl bg-[#EAF5E5]" />
                <div className="h-[60px] rounded-xl bg-[#EAF5E5]" />
            </div>
        </div>
    );
}

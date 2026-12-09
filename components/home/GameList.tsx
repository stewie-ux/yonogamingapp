"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faDownload, faGift, faMagnifyingGlass, faWallet } from "@fortawesome/free-solid-svg-icons";

export type ListGame = {
    id: string;
    slug: string;
    title: string;
    iconUrl: string;
    signupBonus: number;
    withdraw: number;
};

type Tab = "yono" | "diwa";

const TABS: { key: Tab; label: string }[] = [
    { key: "yono", label: "All Yono Games" },
    { key: "diwa", label: "All Diwa Games" },
];

function formatNumber(value: number) {
    return value.toLocaleString("en-US");
}

export default function GameList({
    yonoGames,
    diwaGames,
}: {
    yonoGames: ListGame[];
    diwaGames: ListGame[];
}) {
    const [tab, setTab] = useState<Tab>("yono");
    const [query, setQuery] = useState("");

    const games = tab === "yono" ? yonoGames : diwaGames;

    // Keep each game's original number, even when the list is filtered
    const ranked = games.map((game, index) => ({ game, rank: index + 1 }));
    const normalizedQuery = query.trim().toLowerCase();
    const visible = normalizedQuery
        ? ranked.filter(({ game }) =>
            game.title.toLowerCase().includes(normalizedQuery)
        )
        : ranked;

    return (
        <section
            aria-label="All games"
            className="mx-auto max-w-5xl px-3 pb-6 pt-4 sm:px-4"
        >
            {/* Compact segmented tabs */}
            <div
                role="tablist"
                aria-label="Game categories"
                className="mx-auto flex max-w-sm rounded-xl border border-[#D5E8CE] bg-[#EAF5E5] p-1"
            >
                {TABS.map((item) => (
                    <button
                        key={item.key}
                        type="button"
                        role="tab"
                        aria-selected={tab === item.key}
                        onClick={() => setTab(item.key)}
                        className={`flex-1 rounded-lg px-2 py-2 text-xs font-bold transition-all duration-200 sm:text-sm ${tab === item.key
                            ? "bg-[#19B80A] text-white shadow-sm"
                            : "text-[#18351B] hover:bg-white/70"
                            }`}
                    >
                        {item.label}
                    </button>
                ))}
            </div>

            {/* Search bar */}
            <div className="relative mx-auto mt-3 max-w-xl">
                <FontAwesomeIcon
                    icon={faMagnifyingGlass}
                    className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#71816D]"
                />
                <input
                    type="search"
                    value={query}
                    onChange={(event) => setQuery(event.target.value)}
                    placeholder="Search games..."
                    aria-label="Search games"
                    className="w-full rounded-lg border border-[#D5E8CE] bg-white py-2 pl-9 pr-3 text-sm text-[#18351B] placeholder:text-[#71816D] outline-none transition-colors focus:border-[#19B80A] focus:ring-2 focus:ring-[#19B80A]/10"
                />
            </div>

            {/* Game list */}
            <ul role="tabpanel" className="mx-auto mt-3 flex max-w-3xl flex-col gap-1.5">
                {visible.map(({ game, rank }) => (
                    <li
                        key={game.id}
                        className="flex items-center gap-2 rounded-lg border border-[#D5E8CE] bg-white p-2 transition-colors hover:bg-[#F5FAF2]"
                    >
                        <span className="w-5 shrink-0 text-center text-xs font-bold text-[#71816D]">
                            {rank}.
                        </span>

                        <Image
                            src={game.iconUrl}
                            alt={`${game.title} icon`}
                            width={96}
                            height={96}
                            sizes="40px"
                            className="h-16 w-16 shrink-0 rounded-lg bg-[#EAF5E5] object-cover"
                        />

                        <div className="min-w-0 flex-1">
                            <p className="truncate text-xs font-bold text-[#18351B] sm:text-sm">
                                {game.title}
                            </p>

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

                        <Link
                            href={`/${game.slug}`}
                            className="flex shrink-0 items-center gap-1 rounded-md bg-gradient-to-b from-[#35D51F] to-[#128A08] px-2 py-1.5 text-[10px] font-bold text-white shadow-[0_2px_0_#0B6905,0_3px_6px_rgba(18,138,8,0.2)] transition-all duration-150 ease-out hover:from-[#42E52B] hover:to-[#159D09] hover:shadow-[0_3px_0_#0B6905,0_5px_9px_rgba(18,138,8,0.25)] active:translate-y-[2px] active:shadow-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#19B80A] focus-visible:ring-offset-2 sm:px-2.5 sm:text-xs"
                        >
                            <FontAwesomeIcon icon={faDownload} className="h-2.5 w-2.5" />
                            <span>Download</span>
                        </Link>
                    </li>
                ))}
            </ul>

            {games.length === 0 && (
                <p className="mt-5 text-center text-xs text-[#71816D]">
                    No games yet.
                </p>
            )}

            {games.length > 0 && visible.length === 0 && (
                <p className="mt-5 text-center text-xs text-[#71816D]">
                    No games found for &quot;{query.trim()}&quot;.
                </p>
            )}
        </section>
    );
}

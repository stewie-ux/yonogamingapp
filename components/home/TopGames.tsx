import Image from "next/image";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
    faCrown,
    faDownload,
    faCircleCheck,
} from "@fortawesome/free-solid-svg-icons";

import StarRating from "@/components/home/StarRating";

export type TopGame = {
    id: string;
    title: string;
    iconUrl: string;
    rating: number;
    downloadUrl: string;
};

export default function TopGames({ games }: { games: TopGame[] }) {
    const first = games[0];

    const podium = [games[1], games[0], games[2]].filter(
        (game): game is TopGame => Boolean(game)
    );

    return (
        <section
            aria-label="Top games"
            className="mx-auto max-w-6xl px-2 pt-2 sm:px-4"
        >
            <ul className="grid grid-cols-3 items-end gap-1.5 sm:gap-3">
                {podium.map((game) => {
                    const isFirst = game.id === first?.id;
                    const rank = games.findIndex(
                        (item) => item.id === game.id
                    ) + 1;

                    return (
                        <li key={game.id} className="min-w-0">
                            <div
                                className={`relative flex flex-col items-center rounded-xl border px-1.5 text-center ${isFirst
                                    ? "border-[#E5A900] bg-gradient-to-b from-[#FFF8DE] to-white pb-2 pt-3.5 shadow-sm"
                                    : "border-[#D5E8CE] bg-white py-2"
                                    }`}
                            >
                                {isFirst ? (
                                    <div className="absolute -top-2.5 flex items-center gap-1 rounded-full bg-[#FFD52A] px-2 py-0.5">
                                        <FontAwesomeIcon
                                            icon={faCrown}
                                            className="h-2.5 w-2.5 text-[#795500]"
                                        />
                                        <span className="text-[9px] font-extrabold text-[#493400]">
                                            #1
                                        </span>
                                    </div>
                                ) : (
                                    <span className="mb-1 text-[9px] font-bold text-[#71816D]">
                                        #{rank}
                                    </span>
                                )}

                                <Image
                                    src={game.iconUrl}
                                    alt={`${game.title} icon`}
                                    width={80}
                                    height={80}
                                    sizes="56px"
                                    className={`rounded-lg border object-cover ${isFirst
                                        ? "h-12 w-12 border-[#FFD52A] sm:h-16 sm:w-16"
                                        : "h-11 w-11 border-[#D5E8CE] sm:h-14 sm:w-14"
                                        }`}
                                />

                                <span className="mt-1 line-clamp-1 w-full text-[10px] font-bold leading-tight text-[#18351B] sm:text-xs">
                                    {game.title}
                                </span>

                                <div className="mt-0.5 scale-[0.8]">
                                    <StarRating rating={game.rating} />
                                </div>

                                <div className="flex items-center gap-0.5 text-[9px] text-[#71816D]">
                                    <FontAwesomeIcon
                                        icon={faCircleCheck}
                                        className="h-2.5 w-2.5 text-[#19B80A]"
                                    />
                                    <span>100% Verified</span>
                                </div>

                                <a
                                    href={game.downloadUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="mt-1 flex shrink-0 items-center justify-center gap-1.5 rounded-lg border border-[#FFE58A]/70 bg-gradient-to-b from-[#FFE36B] via-[#FFD52A] to-[#E5A900] px-2.5 py-1.5 text-[10px] font-extrabold text-[#493400] shadow-[0_0_8px_rgba(255,213,42,0.25),0_2px_0_#B78100] transition-all duration-150 ease-out hover:brightness-105 hover:shadow-[0_0_12px_rgba(255,213,42,0.5),0_3px_0_#B78100] active:translate-y-[2px] active:shadow-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFD52A] focus-visible:ring-offset-2"
                                >
                                    <FontAwesomeIcon
                                        icon={faDownload}
                                        className="h-2.5 w-2.5"
                                    />
                                    <span>Download</span>
                                </a>
                            </div>
                        </li>
                    );
                })}
            </ul>
        </section>
    );
}

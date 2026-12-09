
import type { Metadata } from "next";
import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faGhost, faHouse } from "@fortawesome/free-solid-svg-icons";

export const metadata: Metadata = {
    title: "Page not found",
    robots: { index: false },
};

export default function NotFound() {
    return (
        <section className="relative mx-auto flex min-h-[65vh] max-w-lg flex-col items-center justify-center overflow-hidden px-4 py-12 text-center">

            {/* Decorative background glow */}
            <div className="pointer-events-none absolute left-1/2 top-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#EAF5E5]/70 blur-3xl" />

            {/* Ghost icon */}
            <div className="relative animate-bounce [animation-duration:2.5s]">
                <div className="absolute inset-0 scale-150 rounded-full bg-[#19B80A]/10 blur-2xl" />
                <FontAwesomeIcon
                    icon={faGhost}
                    className="relative h-90 w-90 text-[#19B80A] drop-shadow-[0_8px_12px_rgba(25,184,10,0.18)] sm:h-28 sm:w-28"
                />
            </div>

            {/* 404 */}
            <p className="relative mt-7 bg-gradient-to-r from-[#19B80A] to-[#128A08] bg-clip-text text-7xl font-black tracking-tight text-transparent sm:text-8xl">
                404
            </p>

            {/* Heading */}
            <h1 className="relative mt-2 text-2xl font-extrabold tracking-tight text-[#18351B] sm:text-3xl">
                Not Found
            </h1>

            {/* Message */}
            <div className="relative mt-6">
                <h2 className="text-base font-bold text-[#18351B] sm:text-lg">
                    Looking for something?
                </h2>

                <p className="mx-auto mt-2 max-w-sm text-sm leading-relaxed text-[#71816D] sm:text-base">
                    We&apos;re sorry. The Web address you entered is not a
                    functioning page on our site.
                </p>
            </div>

            {/* Home button */}
            <Link
                href="/"
                className="relative mt-8 flex items-center gap-2 rounded-xl border border-[#FFE58A]/70 bg-gradient-to-b from-[#FFE36B] via-[#FFD52A] to-[#E5A900] px-6 py-3 text-sm font-extrabold text-[#493400] shadow-[0_0_10px_rgba(255,213,42,0.2),0_3px_0_#B78100] transition-all duration-200 hover:-translate-y-0.5 hover:brightness-105 hover:shadow-[0_0_14px_rgba(255,213,42,0.35),0_4px_0_#B78100] active:translate-y-[2px] active:shadow-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFD52A] focus-visible:ring-offset-2"
            >
                <FontAwesomeIcon icon={faHouse} className="h-4 w-4" />
                <span>Back to Home</span>
            </Link>
        </section>
    );
}

import Link from "next/link";

import { SITE_NAME, TICKER_TAGS } from "@/lib/site";

export default function HomeInfo() {
    // About 3 seconds per tag, so a longer list doesn't scroll too fast
    const duration = Math.max(20, TICKER_TAGS.length * 3);

    return (
        <section className="space-y-5">
            {/* Tagline */}
            <div className="mx-auto max-w-6xl px-3 pt-2 sm:px-4">
                <p className="text-center text-sm font-semibold leading-relaxed text-[#18351B] sm:text-base">
                    Explore a collection of Yono and Diwa gaming apps with
                    <span className="font-extrabold text-[#19B80A]"> {SITE_NAME}</span>.
                    Find app information, discover new games, and explore available download resources.
                </p>
            </div>

            {/* Important notice */}
            <section
                aria-label="Important notice"
                className="mx-auto max-w-6xl px-3 sm:px-4"
            >
                <div className="relative overflow-hidden rounded-xl border border-[#D5E8CE] bg-gradient-to-br from-white via-[#F5FAF2] to-[#FFF9E5] p-3.5 shadow-sm sm:p-4">
                    <div className="absolute bottom-0 left-0 top-0 w-1 bg-gradient-to-b from-[#19B80A] to-[#FFD52A]" />

                    <div className="flex items-start gap-3">

                        <div className="min-w-0 flex-1">
                            <h2 className="text-sm font-extrabold text-[#18351B] sm:text-base">
                                Important Notice
                            </h2>

                            <p className="mt-1.5 text-xs leading-relaxed text-[#71816D] sm:text-sm">
                                {SITE_NAME} is an independent informational platform that helps
                                users discover and learn about third-party gaming applications.
                                We do not develop, own, publish, or operate the applications
                                featured on this website. All trademarks, logos, and application
                                rights belong to their respective owners.
                            </p>

                            <p className="mt-2 text-xs leading-relaxed text-[#71816D] sm:text-sm">
                                App availability, features, eligibility requirements, and terms
                                may vary depending on the application and your location. Always
                                verify information through the official app provider before
                                installing or using an application. Please read our{" "}
                                <Link
                                    href="/disclaimer"
                                    className="font-bold text-[#128A08] underline decoration-[#19B80A]/40 underline-offset-2 transition-colors hover:text-[#19B80A]"
                                >
                                    Disclaimer
                                </Link>.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Moving tag strip */}
            <section
                aria-label="Popular tags"
                className="overflow-hidden border-y border-[#D5E8CE] bg-white py-2.5"
            >
                <div
                    className="marquee-track flex w-max"
                    style={
                        {
                            "--marquee-duration": `${duration}s`,
                        } as React.CSSProperties
                    }
                >
                    <ul className="flex shrink-0 gap-2 pr-2">
                        {TICKER_TAGS.map((tag) => (
                            <li
                                key={tag}
                                className="shrink-0 whitespace-nowrap rounded-full border border-[#D5E8CE] bg-[#F5FAF2] px-3 py-1 text-[11px] font-semibold text-[#42613D] transition-colors hover:border-[#19B80A] hover:bg-[#EAF5E5] sm:text-xs"
                            >
                                {tag}
                            </li>
                        ))}
                    </ul>

                    {/* Identical copy, so the strip loops without a gap */}
                    <ul
                        aria-hidden="true"
                        className="flex shrink-0 gap-2 pr-2"
                    >
                        {TICKER_TAGS.map((tag) => (
                            <li
                                key={tag}
                                className="shrink-0 whitespace-nowrap rounded-full border border-[#D5E8CE] bg-[#F5FAF2] px-3 py-1 text-[11px] font-semibold text-[#42613D] sm:text-xs"
                            >
                                {tag}
                            </li>
                        ))}
                    </ul>
                </div>
            </section>
        </section>
    );
}

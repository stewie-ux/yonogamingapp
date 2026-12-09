
import Link from "next/link";
import { cacheLife } from "next/cache";

import { FOOTER_LINKS, SITE_NAME } from "@/lib/site";

export default async function Footer() {
    "use cache";
    cacheLife("days");

    const year = new Date().getFullYear();

    return (
        <footer className="mt-auto border-t border-[#D5E8CE] bg-white">
            {/* Subtle gradient accent */}
            <div className="h-1 bg-gradient-to-r from-[#19B80A] via-[#A9D98B] to-[#FFD52A]" />

            <div className="mx-auto max-w-6xl px-4 py-6 sm:py-7">

                {/* Footer links */}
                <nav aria-label="Footer links">
                    <ul className="flex flex-wrap justify-center gap-x-5 gap-y-3 text-sm">
                        {FOOTER_LINKS.map((link) => (
                            <li key={link.href}>
                                <Link
                                    href={link.href}
                                    className="font-medium text-[#71816D] transition-colors duration-200 hover:text-[#128A08]"
                                >
                                    {link.label}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </nav>

                {/* Copyright */}
                <p className="mt-5 text-center text-xs text-[#71816D]">
                    Copyright © {year} {SITE_NAME}. All rights reserved.
                </p>

            </div>
        </footer>
    );
}

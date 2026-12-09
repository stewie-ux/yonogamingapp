"use client";

import { Suspense, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { config } from "@fortawesome/fontawesome-svg-core";
import "@fortawesome/fontawesome-svg-core/styles.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faTelegram } from "@fortawesome/free-brands-svg-icons";
import { faBars, faXmark } from "@fortawesome/free-solid-svg-icons";

import NavTabs, { NavTabsFallback } from "@/components/layout/NavTabs";
import { NAV_ITEMS, SITE_NAME, TELEGRAM_URL } from "@/lib/site";

config.autoAddCss = false;

export default function Header() {
    const [menuOpen, setMenuOpen] = useState(false);

    const buttonRef = useRef<HTMLButtonElement>(null);
    const panelRef = useRef<HTMLElement>(null);

    useEffect(() => {
        if (!menuOpen) return;

        function handlePointerDown(event: PointerEvent) {
            const target = event.target as Node;

            if (
                buttonRef.current?.contains(target) ||
                panelRef.current?.contains(target)
            ) {
                return;
            }

            setMenuOpen(false);
        }

        function handleKeyDown(event: KeyboardEvent) {
            if (event.key === "Escape") setMenuOpen(false);
        }

        document.addEventListener("pointerdown", handlePointerDown);
        document.addEventListener("keydown", handleKeyDown);

        return () => {
            document.removeEventListener("pointerdown", handlePointerDown);
            document.removeEventListener("keydown", handleKeyDown);
        };
    }, [menuOpen]);

    return (
        <header className="sticky top-0 z-50 border-b border-[#D5E8CE] bg-white/95 shadow-sm backdrop-blur-md">

            {/* Top section */}
            <div className="bg-gradient-to-r from-[#EAF5E5] via-[#F5FAF2] to-[#FFF8DE]">
                <div className="mx-auto flex h-12 max-w-6xl items-center gap-2 px-3 sm:h-14 sm:gap-3 sm:px-4">

                    <Link
                        href="/"
                        className="flex min-w-0 items-center gap-2"
                        onClick={() => setMenuOpen(false)}
                    >
                        <Image
                            src="/logo.png"
                            alt={`${SITE_NAME} logo`}
                            width={30}
                            height={30}
                            className="shrink-0"
                            priority
                        />

                        <span className="truncate text-sm font-extrabold tracking-tight text-[#18351B] sm:text-base">
                            {SITE_NAME}
                        </span>
                    </Link>

                    <div className="ml-auto flex shrink-0 items-center gap-1.5">

                        {/* Telegram button */}
                        <a
                            href={TELEGRAM_URL}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-1.5 rounded-lg bg-[#19B80A] px-2.5 py-1.5 text-xs font-bold text-white shadow-sm transition-all hover:bg-[#128A08] active:scale-95 sm:px-3 sm:py-2 sm:text-sm"
                        >
                            <FontAwesomeIcon
                                icon={faTelegram}
                                className="h-4 w-4"
                            />
                            <span>Join Us</span>
                        </a>

                        {/* Menu button */}
                        <button
                            ref={buttonRef}
                            type="button"
                            onClick={() => setMenuOpen((open) => !open)}
                            aria-label="Toggle menu"
                            aria-expanded={menuOpen}
                            className="flex h-8 items-center gap-1 rounded-lg px-2 text-xs font-bold text-[#18351B] transition-colors hover:bg-[#D5E8CE]/70 active:scale-95 sm:h-9 sm:px-2.5 sm:text-sm"
                        >
                            <FontAwesomeIcon
                                icon={menuOpen ? faXmark : faBars}
                                className="h-4 w-4"
                            />
                            <span>Menu</span>
                        </button>

                    </div>
                </div>
            </div>

            {/* Navigation tabs */}
            <div
                className={menuOpen ? "invisible" : undefined}
                aria-hidden={menuOpen}
            >
                <Suspense fallback={<NavTabsFallback />}>
                    <NavTabs />
                </Suspense>
            </div>

            {/* Expandable menu */}
            {menuOpen && (
                <nav
                    ref={panelRef}
                    aria-label="Menu"
                    className="absolute inset-x-0 top-12 border-y border-[#D5E8CE] bg-white shadow-lg sm:top-14"
                >
                    <ul className="mx-auto max-w-6xl divide-y divide-[#E5EEDF] px-3 sm:px-4">
                        {NAV_ITEMS.map((item) => (
                            <li key={item.href}>
                                <Link
                                    href={item.href}
                                    onClick={() => setMenuOpen(false)}
                                    className="group flex items-center gap-3 py-2.5 text-sm font-semibold text-[#18351B] transition-colors hover:text-[#128A08] sm:py-3"
                                >
                                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#EAF5E5] text-[#19B80A] transition-colors group-hover:bg-[#19B80A] group-hover:text-white">
                                        <FontAwesomeIcon
                                            icon={item.icon}
                                            className="h-4 w-4"
                                        />
                                    </span>

                                    <span className="flex-1">{item.label}</span>
                                </Link>
                            </li>
                        ))}
                    </ul>
                </nav>
            )}
        </header>
    );
}

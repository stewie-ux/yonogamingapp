"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

import { TAB_ITEMS } from "@/lib/site";

function Tabs({ pathname }: { pathname: string | null }) {
    function isActive(href: string) {
        if (pathname === null) return false;
        return href === "/" ? pathname === "/" : pathname.startsWith(href);
    }

    return (
        <nav
            aria-label="Main tabs"
            className="border-t border-[#D5E8CE] bg-white"
        >
            <ul className="mx-auto grid max-w-6xl grid-cols-4 items-center gap-1 px-2 py-1.5 sm:gap-2 sm:px-4 sm:py-2">
                {TAB_ITEMS.map((item) => {
                    const active = isActive(item.href);

                    return (
                        <li key={item.href} className="flex justify-center">
                            <Link
                                href={item.href}
                                aria-current={active ? "page" : undefined}
                                className={`flex w-full max-w-[6rem] min-w-0 flex-col items-center justify-center gap-0.5 rounded-lg px-1 py-1.5 text-[11px] font-semibold leading-tight transition-all duration-200 sm:max-w-none sm:flex-row sm:gap-1.5 sm:rounded-xl sm:px-3 sm:py-2 sm:text-sm ${active
                                    ? "bg-[#19B80A] text-white shadow-sm hover:bg-[#128A08]"
                                    : "text-[#18351B] hover:bg-[#EAF5E5] active:bg-[#D5E8CE]"
                                    }`}
                            >
                                <FontAwesomeIcon
                                    icon={item.icon}
                                    className="h-3.5 w-3.5 shrink-0 sm:h-4 sm:w-4"
                                />

                                <span className="truncate">
                                    {item.label}
                                </span>
                            </Link>
                        </li>
                    );
                })}
            </ul>
        </nav>
    );
}

// Shown while the current URL is being read
export function NavTabsFallback() {
    return <Tabs pathname={null} />;
}

export default function NavTabs() {
    const pathname = usePathname();
    return <Tabs pathname={pathname} />;
}

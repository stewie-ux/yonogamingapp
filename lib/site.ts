import type { IconDefinition } from "@fortawesome/fontawesome-svg-core";
import {
    faHouse,
    faCircleInfo,
    faEnvelope,
    faShieldHalved,
    faFileContract,
} from "@fortawesome/free-solid-svg-icons";

export const SITE_NAME = "Yono Gaming App";
export const SITE_DESCRIPTION =
    "Explore Yono Gaming Apps, discover the latest Yono and Diwa games, and find useful information, app details, and download resources in one place.";

export const SITE_URL = "https://whinny-distant-aerosol.ngrok-free.dev"; // this is for temp


export const TELEGRAM_URL = "https://telegram.me/xxxxxxxxxxx"; // I'll change this link
export const WHATSAPP_URL = "https://whatsapp.com/channel/xxxxxxxxxxxxxxxxxx"; // I'll change this link

export type NavItem = {
    label: string;
    href: string;
    icon: IconDefinition;
    inTabs: boolean;
};

// Hamburger menu
export const NAV_ITEMS: NavItem[] = [
    { label: "Home", href: "/", icon: faHouse, inTabs: true },
    { label: "About", href: "/about", icon: faCircleInfo, inTabs: true },
    { label: "Contact", href: "/contact", icon: faEnvelope, inTabs: true },
    { label: "Policy", href: "/policy", icon: faShieldHalved, inTabs: true },
    { label: "T&C", href: "/terms", icon: faFileContract, inTabs: false },
];

export const TAB_ITEMS: NavItem[] = NAV_ITEMS.filter((item) => item.inTabs);

export type FooterLink = {
    label: string;
    href: string;
};

export const FOOTER_LINKS: FooterLink[] = [
    { label: "About Us", href: "/about" },
    { label: "Contact Us", href: "/contact" },
    { label: "Privacy Policy", href: "/policy" },
    { label: "Terms & Conditions", href: "/terms" },
    { label: "Disclaimer", href: "/disclaimer" },
];

// Ticker Tags
export const TICKER_TAGS: string[] = [
    "Yono Gaming Apps",
    "Yono Games",
    "Yono Apps",
    "Latest Yono Games",
    "Yono App Download",
    "Diwa Games",
    "Diwa Apps",
    "Android Gaming Apps",
    "New Yono Games",
    "Yono Game Information",
    "Rummy Games",
    "Card Games",
    "Gaming App Updates",
    "Yono Game Collection",
    "Mobile Gaming Apps",
    "Yono App Details",
    "Diwa Game Collection",
    "Gaming App Guides",
];
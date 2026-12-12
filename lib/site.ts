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

export const SITE_URL = "https://yonogamingapp.com";

export const GTM_ID = "GTM-PQTQF26Q";


export const TELEGRAM_URL = "https://t.me/diwagamingapp";
export const WHATSAPP_URL = "https://whatsapp.com/channel/0029VbCK9ia90x2w7dwqke07";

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
    "123 Rummy Platform Information",
    "Spin Dost Application Overview",
    "Spin Rummy Game Rules",
    "Yono Rummy Privacy Details",
    "Yono Games Platform Research",
    "Jeet Spin Digital Platform Guide",
    "Cash Rummy Service Information",
    "Rush Gala Application Details",
    "SPIN 101 Platform Overview",
    "Rummy 91 Game Information",
    "Joy Rummy Application Guide",
    "Yono Slots Platform Policies",
    "ABC Rummy Game Description",
    "Jaiho 777 Digital Service Guide",
    "YONO777 Application Information",
    "Jaiho Win Platform Research",
    "INR Rummy Game Terminology",
    "YN777 Platform Description",
    "789Jackpots Service Information",
    "OK Rummy Rules Overview",
    "Spin Crush Application Research",
    "IND Rummy Platform Description",
    "Top Rummy Card Game Guide",
    "Max Rummy Game Fundamentals",
    "Hindi 777 Platform Information",
    "Yes Spin Digital Service Overview",
    "Jaiho Slots Application Research",
    "Hi Rummy Game Terminology",
    "Maha Games Platform Overview",
    "IND Club Application Information",
    "Yono VIP Service Details",
    "Spin Gold Platform Research",
    "Share Slots Application Overview",
    "Jaiho Rummy Rules Information",
    "Boss Rummy Platform Description",
    "Saga Slots Digital Service Guide",
    "777.Game Application Information",
    "Gogo Rummy Game Overview",
    "Neta VIP Platform Research",
    "Rummy77 Card Game Information",
    "Club INR Application Guide",
    "Slots Winner Platform Details",
    "Rummy888 Game Rules Guide",
    "Love Rummy Application Research",
    "Yono Arcade Platform Information",
    "Win Rummy Card Game Overview",
    "Rummy Ludo Game Description",
    "101 Z Digital Platform Guide",
    "BET 213 Service Information",
    "567 Slots Application Details",
    "MBMbet Platform Description",
    "SPIN777 Digital Service Information",
    "Bingo101 Game Fundamentals",
    "Rumble Rummy Rules Overview",
    "Game Rummy Card Game Guide",
    "Jaiho Arcade Application Details",
    "Spin Winner Platform Research",
    "Slots Spin Service Overview",
    "IND Slots Application Information",
    "Money Rummy Game Terminology",
    "Jaiho777 VIP Platform Description",
    "Gold Rummy Card Game Research",
    "Jaiho 91 Digital Platform Details",
    "Rummy ZIP Game Information",
    "DM Fast Application Overview",
    "Veer Game Platform Research",
    "Shree Win Digital Service Details",
    "IC7 Game Application Guide",
    "EK1 Game Platform Information",
    "IW7 Game Digital Overview",
    "Woho Game Application Research",
    "Dhan Game Platform Description",
    "Diwa Gaming App Information",
    "All Diwa Games Platform Overview",
    "All Diwa App Application Guide",
    "All Yono Games Digital Research",
    "New Yono Game Platform Details",
    "All Yono Store Application Research",
    "All Yono Apps Platform Description",
    "Max Yono Game Information Guide",
    "Yono Game List Platform Overview",
    "Diwa Rummy Platform Overview",
    "Diwa Game Features Explained",
    "Diwa Rummy App Privacy Guide",
    "Diwa Play User Information",
    "Diwa Win Service Overview",
    "Diwa X App Details",
    "Diwa King Platform Guide",
    "Diwa Lucky Digital Safety",
    "Diwa 777 App Policy Guide",
    "Diwa VIP Account Information",
    "Diwa 91 Platform Features",
    "Diwa Slots Safety Information",
    "Diwa Spin App Overview",
    "SVIP 777 Platform Details",
    "MQM Bet Service Policy",
    "Good Slots App Information",
    "Diwa Top Platform Guide",
    "Diwa Bet User Safety",
    "Diwa Ace App Features",
    "Diwa Rich Privacy Information",
    "Diwa Bonus Terms Explained",
    "Diwa Fun Platform Overview",
    "Diwa AVT App Details",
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
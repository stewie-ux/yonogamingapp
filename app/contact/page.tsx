
import type { Metadata } from "next";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faMessage } from "@fortawesome/free-solid-svg-icons";
import {
    faTelegram,
    faWhatsapp,
} from "@fortawesome/free-brands-svg-icons";

import StaticPage, { PageSection } from "@/components/layout/StaticPage";
import { SITE_NAME, TELEGRAM_URL, WHATSAPP_URL } from "@/lib/site";

export const metadata: Metadata = {
    title: "Contact Us",
    description: `Contact ${SITE_NAME} for general inquiries, app information updates, broken links, suggestions, or website-related support through WhatsApp or Telegram.`,
    alternates: { canonical: "/contact" },
};

export default function ContactPage() {
    return (
        <StaticPage title="Contact Us">
            <PageSection>
                <p>
                    Have a question about {SITE_NAME}, noticed incorrect
                    app information, or want to share a suggestion?
                    We'd love to hear from you. Whether you need help
                    with website-related information, want to report
                    an outdated listing or broken link, or have a
                    gaming app suggestion, feel free to reach out
                    through one of the contact channels below.
                </p>
            </PageSection>

            <div className="grid gap-3 sm:grid-cols-2">
                {/* WhatsApp */}
                <a
                    href={WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center gap-3 rounded-xl border border-[#128C7E]/20 bg-gradient-to-r from-[#E9FBF3] to-white p-3.5 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-[#128C7E]/50 hover:shadow-md active:scale-[0.98]"
                >
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#35D6A0] to-[#128C7E] text-white shadow-sm">
                        <FontAwesomeIcon icon={faWhatsapp} className="h-6 w-6" />
                    </span>

                    <span className="min-w-0 flex-1">
                        <span className="block text-sm font-bold text-[#18351B]">
                            WhatsApp
                        </span>
                        <span className="mt-0.5 block text-xs text-[#71816D]">
                            Contact us for questions and inquiries
                        </span>
                    </span>

                    <FontAwesomeIcon
                        icon={faMessage}
                        className="h-3.5 w-3.5 text-[#128C7E] transition-transform group-hover:translate-x-1"
                    />
                </a>

                {/* Telegram */}
                <a
                    href={TELEGRAM_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center gap-3 rounded-xl border border-[#229ED9]/20 bg-gradient-to-r from-[#EAF7FD] to-white p-3.5 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-[#229ED9]/50 hover:shadow-md active:scale-[0.98]"
                >
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#55C5F5] to-[#168AC0] text-white shadow-sm">
                        <FontAwesomeIcon icon={faTelegram} className="h-6 w-6" />
                    </span>

                    <span className="min-w-0 flex-1">
                        <span className="block text-sm font-bold text-[#18351B]">
                            Telegram
                        </span>
                        <span className="mt-0.5 block text-xs text-[#71816D]">
                            Send us your questions and feedback
                        </span>
                    </span>

                    <FontAwesomeIcon
                        icon={faMessage}
                        className="h-3.5 w-3.5 text-[#168AC0] transition-transform group-hover:translate-x-1"
                    />
                </a>
            </div>
        </StaticPage>
    );
}

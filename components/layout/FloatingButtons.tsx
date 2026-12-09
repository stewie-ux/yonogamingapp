
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faTelegram, faWhatsapp } from "@fortawesome/free-brands-svg-icons";

import { TELEGRAM_URL, WHATSAPP_URL } from "@/lib/site";

export default function FloatingButtons() {
    return (
        <div className="fixed bottom-[calc(4.5rem_+_env(safe-area-inset-bottom))] right-2 z-40 flex flex-col items-end gap-2 sm:bottom-6 sm:right-4">
            {/* WhatsApp */}
            <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow us on WhatsApp"
                className="group flex items-center gap-1.5 rounded-full border border-[#128C7E]/30 bg-white/95 p-1 pr-3 shadow-[0_3px_12px_rgba(18,140,126,0.16)] backdrop-blur-sm transition-all duration-200 hover:-translate-x-1 hover:shadow-[0_4px_16px_rgba(18,140,126,0.28)] active:scale-95"
            >
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-[#35D6A0] to-[#128C7E] text-white shadow-sm">
                    <FontAwesomeIcon icon={faWhatsapp} className="h-5 w-5" />
                </span>
                <span className="text-xs font-bold text-[#18351B] transition-colors group-hover:text-[#128C7E]">
                    Follow
                </span>
            </a>

            {/* Telegram */}
            <a
                href={TELEGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Join us on Telegram"
                className="group flex items-center gap-1.5 rounded-full border border-[#229ED9]/30 bg-white/95 p-1 pr-3 shadow-[0_3px_12px_rgba(34,158,217,0.16)] backdrop-blur-sm transition-all duration-200 hover:-translate-x-1 hover:shadow-[0_4px_16px_rgba(34,158,217,0.28)] active:scale-95"
            >
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-[#55C5F5] to-[#168AC0] text-white shadow-sm">
                    <FontAwesomeIcon icon={faTelegram} className="h-5 w-5" />
                </span>
                <span className="text-xs font-bold text-[#18351B] transition-colors group-hover:text-[#168AC0]">
                    Join Us
                </span>
            </a>
        </div>
    );
}

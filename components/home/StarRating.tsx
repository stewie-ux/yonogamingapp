import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faStar } from "@fortawesome/free-solid-svg-icons";

const STAR_INDEXES = [0, 1, 2, 3, 4];

export default function StarRating({ rating }: { rating: number }) {
    const safeRating = Number.isFinite(rating)
        ? Math.min(5, Math.max(0, rating))
        : 0;

    const fillPercent = (safeRating / 5) * 100;

    return (
        <span
            role="img"
            aria-label={`Rated ${safeRating.toFixed(1)} out of 5`}
            className="relative inline-flex"
        >
            {/* Empty stars */}
            <span className="flex gap-0.5 text-[#E8DFC0]">
                {STAR_INDEXES.map((i) => (
                    <FontAwesomeIcon
                        key={i}
                        icon={faStar}
                        className="h-2.5 w-2.5 shrink-0"
                    />
                ))}
            </span>

            {/* Filled stars */}
            <span
                className="absolute inset-y-0 left-0 overflow-hidden"
                style={{ width: `${fillPercent}%` }}
            >
                <span className="flex gap-0.5 text-[#E5A900]">
                    {STAR_INDEXES.map((i) => (
                        <FontAwesomeIcon
                            key={i}
                            icon={faStar}
                            className="h-2.5 w-2.5 shrink-0"
                        />
                    ))}
                </span>
            </span>
        </span>
    );
}

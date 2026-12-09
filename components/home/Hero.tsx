import Image from "next/image";

import { SITE_NAME } from "@/lib/site";

export default function Hero() {
    return (
        <section aria-label="Hero" className="mx-auto max-w-6xl">
            <Image
                src="/sitelogo.webp"
                alt={`${SITE_NAME} banner`}
                width={1774}
                height={887}
                sizes="(min-width: 1152px) 1152px, 100vw"
                className="h-auto w-full"
                priority
            />
        </section>
    );
}
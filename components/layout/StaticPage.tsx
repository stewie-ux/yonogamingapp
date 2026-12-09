import type { ReactNode } from "react";

export default function StaticPage({
    title,
    children,
}: {
    title: string;
    children: ReactNode;
}) {
    return (
        <article className="mx-auto max-w-2xl px-3 py-6 sm:px-4">
            <h1 className="text-2xl font-bold text-foreground">{title}</h1>
            <div className="mt-4 flex flex-col gap-5">{children}</div>
        </article>
    );
}

export function PageSection({
    heading,
    children,
}: {
    heading?: string;
    children: ReactNode;
}) {
    return (
        <section>
            {heading && (
                <h2 className="text-base font-bold text-foreground">{heading}</h2>
            )}
            <div
                className={`flex flex-col gap-2 text-sm leading-relaxed text-muted ${heading ? "mt-2" : ""
                    }`}
            >
                {children}
            </div>
        </section>
    );
}
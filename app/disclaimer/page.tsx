import type { Metadata } from "next";

import StaticPage, { PageSection } from "@/components/layout/StaticPage";
import { SITE_NAME } from "@/lib/site";

export const metadata: Metadata = {
    title: "Disclaimer",
    description: `Disclaimer of ${SITE_NAME}.`,
    alternates: { canonical: "/disclaimer" },
};

export default function DisclaimerPage() {
    return (
        <StaticPage title="Disclaimer">
            <PageSection>
                <p>
                    {SITE_NAME} does not own, develop or run the apps listed on this
                    website. All app names, logos and trademarks belong to their
                    respective owners.
                </p>
            </PageSection>

            <PageSection heading="Download Links">
                <p>
                    Our download buttons lead to external websites. We do not host
                    the files and cannot guarantee that they are safe, up to date
                    or free of errors. Please check every file yourself before you
                    install it.
                </p>
            </PageSection>

            <PageSection heading="Player Numbers and Ratings">
                <p>
                    Player numbers and ratings shown on this website are for
                    information only and may not be exact.
                </p>
            </PageSection>
        </StaticPage>
    );
}
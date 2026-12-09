import type { Metadata } from "next";

import StaticPage, { PageSection } from "@/components/layout/StaticPage";
import { SITE_NAME } from "@/lib/site";

export const metadata: Metadata = {
    title: "About Us",
    description: `Learn more about ${SITE_NAME}.`,
    alternates: { canonical: "/about" },
};

export default function AboutPage() {
    return (
        <StaticPage title="About Us">
            <PageSection>
                <p>
                    Welcome to {SITE_NAME}. Replace this with a short introduction
                    about your site and what visitors can find here.
                </p>
            </PageSection>

            <PageSection heading="Our Mission">
                <p>
                    Replace this with your mission, for example helping people find
                    and download the best gaming apps in one place.
                </p>
            </PageSection>

            <PageSection heading="What We Offer">
                <p>
                    Replace this with a few sentences about your lists, ratings and
                    app details.
                </p>
            </PageSection>
        </StaticPage>
    );
}
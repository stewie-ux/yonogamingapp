
import type { Metadata } from "next";

import StaticPage, { PageSection } from "@/components/layout/StaticPage";
import { SITE_NAME } from "@/lib/site";

export const metadata: Metadata = {
    title: "About Us",
    description: `Discover ${SITE_NAME}, an independent platform for exploring Yono and Diwa gaming apps, finding app information, and browsing gaming resources.`,
    alternates: { canonical: "/about" },
};

export default function AboutPage() {
    return (
        <StaticPage title="About Us">
            <PageSection>
                <p>
                    Welcome to {SITE_NAME}, your online destination for
                    discovering Yono and Diwa gaming applications.
                    Our platform brings together information about various
                    mobile gaming apps, making it easier for visitors to
                    explore available games, learn about their features,
                    and find relevant app resources in one place.
                    Whether you are looking for popular Yono games,
                    newly listed applications, or useful gaming information,
                    we aim to make your discovery experience simple and convenient.
                </p>
            </PageSection>

            <PageSection heading="Our Mission">
                <p>
                    Our mission is to make gaming app discovery easier
                    by providing organized, accessible, and informative
                    content. We aim to help visitors explore different
                    gaming applications, understand their available
                    features, and find relevant information before
                    deciding whether to download or use an app.
                    We believe that clear information and easy navigation
                    make discovering mobile games a better experience.
                </p>
            </PageSection>

            <PageSection heading="What We Offer">
                <p>
                    At {SITE_NAME}, we provide information about a
                    collection of Yono and Diwa gaming applications.
                    Visitors can explore game listings, discover
                    different mobile gaming options, and access
                    available app details and download resources.
                    Our content is organized to help users navigate
                    the platform and find the information they are
                    looking for without unnecessary complexity.
                </p>
            </PageSection>
        </StaticPage>
    );
}

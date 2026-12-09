import type { Metadata } from "next";

import StaticPage, { PageSection } from "@/components/layout/StaticPage";
import { SITE_NAME } from "@/lib/site";

export const metadata: Metadata = {
    title: "Privacy Policy",
    description: `Privacy Policy of ${SITE_NAME}.`,
    alternates: { canonical: "/policy" },
};

export default function PolicyPage() {
    return (
        <StaticPage title="Privacy Policy">
            <PageSection>
                <p>
                    This Privacy Policy explains how {SITE_NAME} handles information
                    when you visit our website.
                </p>
            </PageSection>

            <PageSection heading="Information We Collect">
                <p>
                    We do not ask you to create an account. Like most websites, our
                    hosting provider may automatically record basic technical data
                    such as your IP address, browser type and the pages you visit.
                </p>
            </PageSection>

            <PageSection heading="Cookies and Third-Party Services">
                <p>
                    If we use analytics or advertising services, they may use
                    cookies to measure traffic or show ads. Replace this paragraph
                    with the exact services you use.
                </p>
            </PageSection>

            <PageSection heading="External Links">
                <p>
                    Our download buttons lead to other websites. We are not
                    responsible for the privacy practices or content of those sites.
                </p>
            </PageSection>

            <PageSection heading="Changes to This Policy">
                <p>
                    We may update this policy from time to time. Changes take effect
                    when they are posted on this page.
                </p>
            </PageSection>
        </StaticPage>
    );
}
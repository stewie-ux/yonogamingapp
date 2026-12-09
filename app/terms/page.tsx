import type { Metadata } from "next";

import StaticPage, { PageSection } from "@/components/layout/StaticPage";
import { SITE_NAME } from "@/lib/site";

export const metadata: Metadata = {
    title: "Terms & Conditions",
    description: `Terms & Conditions of ${SITE_NAME}.`,
    alternates: { canonical: "/terms" },
};

export default function TermsPage() {
    return (
        <StaticPage title="Terms & Conditions">
            <PageSection>
                <p>
                    By using {SITE_NAME}, you agree to these Terms & Conditions. If
                    you do not agree, please do not use the website.
                </p>
            </PageSection>

            <PageSection heading="Use of the Website">
                <p>
                    You may use this website for personal, non-commercial purposes.
                    You agree not to misuse the site or try to disrupt its
                    operation.
                </p>
            </PageSection>

            <PageSection heading="Third-Party Apps and Links">
                <p>
                    The apps listed here belong to their respective owners. Download
                    links lead to external websites that we do not control. You
                    download and use any app at your own risk.
                </p>
            </PageSection>

            <PageSection heading="No Warranty">
                <p>
                    The website and its content are provided &quot;as is&quot;, with
                    no guarantee that the information is complete, accurate or
                    always available.
                </p>
            </PageSection>

            <PageSection heading="Changes">
                <p>
                    We may change these terms at any time. Continued use of the
                    website means you accept the updated terms.
                </p>
            </PageSection>
        </StaticPage>
    );
}
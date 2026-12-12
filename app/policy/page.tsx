
import type { Metadata } from "next";

import StaticPage, { PageSection } from "@/components/layout/StaticPage";
import { SITE_NAME } from "@/lib/site";

export const metadata: Metadata = {
    title: "Privacy Policy",
    description: `Read the ${SITE_NAME} Privacy Policy to learn about information collection, cookies, third-party services, external links, and visitor privacy.`,
    alternates: { canonical: "/policy" },
};

export default function PolicyPage() {
    return (
        <StaticPage title="Privacy Policy">
            <PageSection>
                <p>
                    Your privacy is important to us. This Privacy Policy
                    explains how {SITE_NAME} may collect, use, and handle
                    information when you visit or interact with our
                    website. By using our website, you acknowledge
                    the practices described in this policy.
                </p>
            </PageSection>

            <PageSection heading="Information We Collect">
                <p>
                    You can browse {SITE_NAME} without creating an
                    account or providing personal information.
                    However, certain technical information may
                    automatically be collected when you visit our
                    website. This may include your IP address,
                    browser type, device information, operating
                    system, referring pages, and website usage data.
                    Such information may be processed by our hosting
                    provider or other technical service providers
                    to maintain website functionality, security,
                    and performance.
                </p>
            </PageSection>

            <PageSection heading="How We Use Information">
                <p>
                    Information collected through our website may
                    be used to maintain and improve website
                    functionality, understand visitor activity,
                    identify technical issues, protect against
                    suspicious activity, and improve the overall
                    browsing experience. We do not intentionally
                    request sensitive personal information through
                    our website.
                </p>
            </PageSection>

            <PageSection heading="Cookies and Similar Technologies">
                <p>
                    Our website or the services supporting it may
                    use cookies and similar technologies to remember
                    preferences, maintain functionality, analyze
                    website traffic, or support other website
                    features. You can manage or disable cookies
                    through your browser settings. Please note that
                    disabling certain cookies may affect how some
                    website features work.
                </p>
            </PageSection>

            <PageSection heading="Analytics and Advertising Services">
                <p>
                    We may use third-party analytics or advertising
                    services to understand website traffic, measure
                    performance, or display advertisements. These
                    services may collect information through cookies,
                    tracking technologies, or similar methods in
                    accordance with their own privacy policies.
                    Their information collection and processing
                    practices are governed by their respective
                    providers.
                </p>
            </PageSection>

            <PageSection heading="Third-Party Applications and External Links">
                <p>
                    {SITE_NAME} may contain links to third-party
                    websites, gaming applications, download pages,
                    and other external resources. Once you leave
                    our website, your interactions are governed
                    by the privacy policies and terms of the
                    respective third-party services. We do not
                    control how external websites collect, store,
                    or use your information. We recommend reviewing
                    their privacy policies before using their services.
                </p>
            </PageSection>

            <PageSection heading="Data Security">
                <p>
                    We take reasonable measures to help protect
                    our website and the information processed
                    through it against unauthorized access,
                    misuse, or alteration. However, no method
                    of transmitting or storing information
                    electronically can be guaranteed to be
                    completely secure.
                </p>
            </PageSection>

            <PageSection heading="Children's Privacy">
                <p>
                    Our website is not intended to encourage
                    children to access age-restricted gaming
                    applications or services. We do not knowingly
                    solicit personal information from children.
                    Visitors should comply with applicable age
                    requirements and local laws when accessing
                    third-party applications linked from our website.
                </p>
            </PageSection>

            <PageSection heading="Your Privacy Choices">
                <p>
                    You can control certain information collection
                    practices through your browser settings,
                    including managing cookies and browsing data.
                    If you have questions about this Privacy Policy
                    or wish to raise a privacy-related concern,
                    please contact us through our Contact Us page.
                </p>
            </PageSection>

            <PageSection heading="Changes to This Policy">
                <p>
                    We may revise this Privacy Policy from time
                    to time to reflect changes in our website,
                    services, or applicable requirements.
                    Any updates will be published on this page.
                    We encourage visitors to review this policy
                    periodically to stay informed about our
                    privacy practices.
                </p>
            </PageSection>

            <PageSection heading="Contact Us">
                <p>
                    If you have questions, concerns, or requests
                    regarding this Privacy Policy or our website's
                    privacy practices, you can reach us through
                    the Contact Us page.
                </p>
            </PageSection>
        </StaticPage>
    );
}

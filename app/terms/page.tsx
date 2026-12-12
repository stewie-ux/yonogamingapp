import type { Metadata } from "next";

import StaticPage, { PageSection } from "@/components/layout/StaticPage";
import { SITE_NAME } from "@/lib/site";

export const metadata: Metadata = {
    title: "Terms & Conditions",
    description: `Read the ${SITE_NAME} Terms and Conditions covering website usage, third-party gaming applications, external links, intellectual property, and user responsibilities.`,
    alternates: { canonical: "/terms" },
};

export default function TermsPage() {
    return (
        <StaticPage title="Terms & Conditions">
            <PageSection>
                <p>
                    Welcome to {SITE_NAME}. These Terms & Conditions
                    govern your access to and use of our website.
                    By visiting or using this website, you agree
                    to comply with these terms. If you do not agree
                    with any part of these terms, please discontinue
                    using our website.
                </p>
            </PageSection>

            <PageSection heading="Use of the Website">
                <p>
                    {SITE_NAME} provides information about third-party
                    gaming applications, including app listings,
                    descriptions, and available external resources.
                    You may use this website for lawful personal
                    and informational purposes. You agree not to
                    misuse the website, interfere with its operation,
                    attempt unauthorized access, distribute harmful
                    software, or engage in activities that could
                    negatively affect other visitors or the website.
                </p>
            </PageSection>

            <PageSection heading="Independent Platform">
                <p>
                    {SITE_NAME} is an independent informational
                    platform and is not the owner, developer,
                    publisher, or operator of the third-party
                    applications featured on this website.
                    Unless explicitly stated, we are not affiliated
                    with or officially endorsed by the developers
                    or providers of these applications.
                </p>
            </PageSection>

            <PageSection heading="Intellectual Property">
                <p>
                    The website's original content, design, and
                    materials belong to their respective owners
                    and may not be copied, reproduced, or
                    redistributed without appropriate permission.
                    Third-party application names, logos, images,
                    trademarks, and other brand materials belong
                    to their respective owners. Their appearance
                    on this website does not imply ownership,
                    sponsorship, or endorsement.
                </p>
            </PageSection>

            <PageSection heading="Third-Party Applications and External Links">
                <p>
                    Our website may provide links to external
                    websites, application download pages, and
                    third-party services. These external resources
                    are operated independently and are outside
                    our control. We do not guarantee their
                    availability, reliability, security, or content.
                    Accessing, downloading, installing, or using
                    third-party applications is your own decision
                    and responsibility. Please review the applicable
                    terms and privacy policies before using any
                    external service.
                </p>
            </PageSection>

            <PageSection heading="Accuracy of Information">
                <p>
                    We aim to provide useful and relevant information
                    about the gaming applications listed on our
                    website. However, app details, features,
                    promotional offers, bonuses, availability,
                    and other information may change without
                    notice. We do not guarantee that all published
                    information is complete, accurate, current,
                    or free from errors.
                </p>
            </PageSection>

            <PageSection heading="User Responsibility">
                <p>
                    You are responsible for ensuring that your
                    use of this website and any third-party
                    applications accessed through it complies
                    with applicable laws and regulations.
                    You should independently verify app information,
                    review security requirements, and check
                    eligibility restrictions before downloading
                    or using any application. Do not access
                    age-restricted services if you do not meet
                    their applicable age requirements.
                </p>
            </PageSection>

            <PageSection heading="No Warranty">
                <p>
                    This website and its content are provided
                    on an &quot;as is&quot; and &quot;as available&quot; basis,
                    to the extent permitted by applicable law.
                    We do not guarantee uninterrupted website
                    access, error-free operation, complete
                    information, or the availability and security
                    of third-party resources. Your use of the
                    website is at your own discretion.
                </p>
            </PageSection>

            <PageSection heading="Limitation of Liability">
                <p>
                    To the extent permitted by applicable law,
                    {` ${SITE_NAME}`} shall not be liable for
                    any direct, indirect, incidental, or
                    consequential loss or damage arising from
                    your use of the website, reliance on its
                    content, or access to third-party applications
                    and external resources. Nothing in these
                    terms excludes liability that cannot legally
                    be excluded under applicable law.
                </p>
            </PageSection>

            <PageSection heading="Changes to These Terms">
                <p>
                    We reserve the right to update or modify
                    these Terms & Conditions when necessary.
                    Updated terms will be published on this
                    page and will take effect upon publication,
                    unless otherwise stated. Continued use of
                    the website after changes are published
                    constitutes acceptance of the updated terms,
                    to the extent permitted by applicable law.
                </p>
            </PageSection>

            <PageSection heading="Contact Us">
                <p>
                    If you have questions or concerns regarding
                    these Terms & Conditions or your use of
                    {` ${SITE_NAME}`}, please visit our Contact Us
                    page to get in touch with us.
                </p>
            </PageSection>
        </StaticPage>
    );
}

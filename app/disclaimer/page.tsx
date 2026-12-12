import type { Metadata } from "next";

import StaticPage, { PageSection } from "@/components/layout/StaticPage";
import { SITE_NAME } from "@/lib/site";

export const metadata: Metadata = {
    title: "Disclaimer",
    description: `Read the ${SITE_NAME} disclaimer regarding third-party gaming applications, external download links, app information, ratings, and user responsibility.`,
    alternates: { canonical: "/disclaimer" },
};

export default function DisclaimerPage() {
    return (
        <StaticPage title="Disclaimer">
            <PageSection>
                <p>
                    The information provided on {SITE_NAME} is intended
                    for general informational and educational purposes
                    only. We operate as an independent platform that
                    helps visitors discover and explore third-party
                    gaming applications. We do not own, develop,
                    publish, manage, or operate the applications
                    featured on this website. All app names, logos,
                    trademarks, and related intellectual property
                    belong to their respective owners.
                </p>
            </PageSection>

            <PageSection heading="Third-Party Applications">
                <p>
                    All gaming applications featured on {SITE_NAME}
                    are developed and managed by their respective
                    providers. We are not affiliated with, endorsed
                    by, or officially associated with these developers
                    unless explicitly stated. Any questions regarding
                    an application's accounts, payments, bonuses,
                    withdrawals, technical issues, or services should
                    be directed to the respective application provider.
                </p>
            </PageSection>

            <PageSection heading="Download Links">
                <p>
                    Some links on our website may redirect visitors
                    to external websites or third-party platforms
                    where applications or related resources are
                    available. We do not host or control these
                    external files and websites. We cannot guarantee
                    their availability, authenticity, security,
                    accuracy, or freedom from malware. Always verify
                    the source and review the permissions and
                    requirements of an application before downloading
                    or installing it.
                </p>
            </PageSection>

            <PageSection heading="Accuracy of Information">
                <p>
                    We make reasonable efforts to provide useful
                    and accurate information about gaming applications.
                    However, app names, features, availability,
                    promotional offers, bonuses, ratings, player
                    statistics, and other details may change without
                    notice. Information published on this website
                    may occasionally be incomplete, outdated, or
                    inaccurate. We do not guarantee that all
                    information is current or error-free.
                </p>
            </PageSection>

            <PageSection heading="Bonuses, Rewards and Winnings">
                <p>
                    Any references to bonuses, promotional offers,
                    rewards, or winnings are provided for informational
                    purposes only. Such offers, where available, are
                    determined by the respective application providers
                    and may be subject to eligibility requirements,
                    additional conditions, geographical restrictions,
                    and other terms. We do not guarantee that any
                    visitor will receive a bonus, reward, profit,
                    or winning through a third-party application.
                </p>
            </PageSection>

            <PageSection heading="User Responsibility">
                <p>
                    Visitors are responsible for their own decisions
                    when accessing, downloading, installing, or using
                    third-party applications mentioned on this website.
                    Please review the applicable terms, privacy
                    policies, security requirements, and local laws
                    before using any service. Only use applications
                    that are legally available in your location and
                    meet your personal requirements. We are not
                    responsible for issues arising from the use of
                    third-party applications or external websites.
                </p>
            </PageSection>

            <PageSection heading="Limitation of Liability">
                <p>
                    To the extent permitted by applicable law,
                    {` ${SITE_NAME}`} shall not be held responsible
                    for any direct or indirect loss, damage, or
                    inconvenience resulting from the use of this
                    website, reliance on its information, or access
                    to third-party applications and external resources.
                    Visitors access and use such resources at their
                    own discretion and risk.
                </p>
            </PageSection>

            <PageSection heading="Contact Us">
                <p>
                    If you notice incorrect information, an outdated
                    listing, a broken link, or any other issue related
                    to the content on our website, please contact us
                    through our Contact Us page. We will review
                    reported concerns and make corrections where
                    appropriate.
                </p>
            </PageSection>
        </StaticPage>
    );
}

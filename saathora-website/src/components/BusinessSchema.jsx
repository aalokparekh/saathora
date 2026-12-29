
import { Helmet } from "react-helmet-async";

const SITE_URL = "https://www.yourdomain.com";

const businessSchema = {
    "@context": "https://schema.org",
    "@graph": [
        {
            "@type": "Organization",
            "@id": `${SITE_URL}/#organization`,
            name: "SAATHORA",
            url: SITE_URL,
            description:
                "SAATHORA is a digital marketing, website development, AI and automation partner helping businesses grow through marketing and technology.",
            slogan: "Together, We Build Better."
        },
        {
            "@type": "LocalBusiness",
            "@id": `${SITE_URL}/#localbusiness`,
            name: "SAATHORA",
            url: SITE_URL,
            description:
                "SAATHORA provides digital marketing, website development, social media management, AI marketing and automation services.",
            address: {
                "@type": "PostalAddress",
                addressLocality: "Surat",
                addressRegion: "Gujarat",
                addressCountry: "IN"
            },
            parentOrganization: {
                "@id": `${SITE_URL}/#organization`
            }
        }
    ]
};

export default function BusinessSchema() {
    return (
        <Helmet>
            <script type="application/ld+json">
                {JSON.stringify(businessSchema)}
            </script>
        </Helmet>
    );
}

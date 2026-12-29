
import { Helmet } from "react-helmet-async";
// import { services } from "../data/services";

const SITE_URL = "https://www.yourdomain.com";

export default function ServiceSchema({ service }) {
    if (!service) return null;

    const schema = {
        "@context": "https://schema.org",
        "@type": "Service",
        "@id": `${SITE_URL}/services/${service.slug}#service`,
        name: service.title,
        description: service.description,
        url: `${SITE_URL}/services/${service.slug}`,
        provider: {
            "@type": "Organization",
            "@id": `${SITE_URL}/#organization`,
            name: "SAATHORA"
        }
    };

    return (
        <Helmet>
            <script type="application/ld+json">
                {JSON.stringify(schema)}
            </script>
        </Helmet>
    );
}


import { Helmet } from "react-helmet-async";

const SITE_URL = "https://www.yourdomain.com";
const DEFAULT_IMAGE = `${SITE_URL}/og-image.jpg`;

export default function SEO({
    title = "SAATHORA | Together, We Build Better",
    description = "SAATHORA is your digital marketing, website development, AI and automation partner in Surat, Gujarat, India.",
    canonical = "/",
    image = DEFAULT_IMAGE,
    type = "website",
}) {
    const canonicalUrl = canonical.startsWith("http")
        ? canonical
        : `${SITE_URL}${canonical.startsWith("/") ? canonical : `/${canonical}`}`;

    const imageUrl = image.startsWith("http")
        ? image
        : `${SITE_URL}${image.startsWith("/") ? image : `/${image}`}`;

    return (
        <Helmet>
            <title>{title}</title>

            <meta name="description" content={description} />
            <meta name="robots" content="index, follow, max-image-preview:large" />

            <link rel="canonical" href={canonicalUrl} />

            {/* Open Graph */}
            <meta property="og:type" content={type} />
            <meta property="og:site_name" content="SAATHORA" />
            <meta property="og:title" content={title} />
            <meta property="og:description" content={description} />
            <meta property="og:url" content={canonicalUrl} />
            <meta property="og:image" content={imageUrl} />
            <meta property="og:image:alt" content="SAATHORA - Together, We Build Better" />
            <meta property="og:locale" content="en_IN" />

            {/* Twitter / X */}
            <meta name="twitter:card" content="summary_large_image" />
            <meta name="twitter:title" content={title} />
            <meta name="twitter:description" content={description} />
            <meta name="twitter:image" content={imageUrl} />

            {/* Theme */}
            <meta name="theme-color" content="#101214" />
        </Helmet>
    );
}

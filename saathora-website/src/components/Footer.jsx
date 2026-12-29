
import { Link } from "react-router-dom";
import {
    FiArrowUpRight,
    FiMapPin,
    FiMail,
    FiInstagram,
    FiFacebook,
    FiLinkedin,
    FiArrowRight,
    FiHeart,
} from "react-icons/fi";

const quickLinks = [
    { name: "Home", path: "/" },
    { name: "About Us", path: "/about" },
    { name: "Our Services", path: "/services" },
    { name: "Our Work", path: "/portfolio" },
    { name: "FAQs", path: "/faq" },
    { name: "Contact", path: "/contact" },
];

const services = [
    "Google & Meta Ads",
    "Website Development",
    "Social Media Management",
    "Google Business Profile & Local SEO",
    "AI & Marketing Automation",
    "AI Content Creation",
];

export default function Footer() {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="relative overflow-hidden border-t border-white/[0.08] bg-[#0B0D0F] text-[#F5F2EA]">

            {/* BACKGROUND GLOW */}
            <div className="pointer-events-none absolute -right-40 top-0 h-96 w-96 rounded-full bg-[#D99A45]/[0.07] blur-[130px]" />
            <div className="pointer-events-none absolute -left-40 bottom-0 h-80 w-80 rounded-full bg-[#D99A45]/[0.04] blur-[120px]" />

            <div className="relative mx-auto max-w-7xl px-6 md:px-12">

                {/* TOP CTA */}
                <div className="border-b border-white/[0.08] py-16 md:py-20">
                    <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-end">
                        <div>
                            <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#D99A45]">
                                Have a project in mind?
                            </span>

                            <h2 className="mt-5 max-w-2xl text-3xl font-bold leading-tight md:text-5xl">
                                Let's build your next
                                <span className="block text-[#D99A45]">
                                    growth story together.
                                </span>
                            </h2>

                            <p className="mt-5 max-w-xl text-sm leading-7 text-white/45 md:text-base">
                                From digital marketing to AI-powered automation,
                                let's find better ways to move your business forward.
                            </p>
                        </div>

                        <Link
                            to="/contact"
                            className="group inline-flex shrink-0 items-center gap-3 rounded-full bg-[#D99A45] px-7 py-4 font-bold text-[#101214] transition duration-300 hover:-translate-y-1 hover:bg-[#E8B36F]"
                        >
                            Let's Talk
                            <FiArrowUpRight className="text-lg transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                        </Link>
                    </div>
                </div>

                {/* MAIN FOOTER */}
                <div className="grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-[1.4fr_0.8fr_1.2fr_1fr] lg:gap-10">

                    {/* BRAND */}
                    <div>
                        <Link to="/" className="inline-flex items-center gap-3">
                            <span className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#D99A45]/30 bg-[#D99A45]/10 text-2xl font-bold text-[#D99A45]">
                                S
                            </span>

                            <span className="text-2xl font-extrabold tracking-[0.16em]">
                                SAATHORA
                            </span>
                        </Link>

                        <p className="mt-6 max-w-sm text-sm leading-8 text-white/45">
                            More than an agency. A partner in your business journey.
                            We bring marketing, technology and automation together
                            to help businesses build better.
                        </p>

                        <p className="mt-5 text-sm font-semibold tracking-wide text-[#D99A45]">
                            Together, We Build Better.
                        </p>

                        {/* SOCIAL LINKS */}
                        <div className="mt-7">
                            <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-white/35">
                                Connect with us
                            </p>

                            <div className="flex gap-3">
                                <a
                                    href="https://www.instagram.com/"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label="Instagram"
                                    className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-white/55 transition hover:border-[#D99A45] hover:bg-[#D99A45]/10 hover:text-[#D99A45]"
                                >
                                    <FiInstagram />
                                </a>

                                <a
                                    href="https://www.facebook.com/"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label="Facebook"
                                    className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-white/55 transition hover:border-[#D99A45] hover:bg-[#D99A45]/10 hover:text-[#D99A45]"
                                >
                                    <FiFacebook />
                                </a>

                                <a
                                    href="https://www.linkedin.com/"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label="LinkedIn"
                                    className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-white/55 transition hover:border-[#D99A45] hover:bg-[#D99A45]/10 hover:text-[#D99A45]"
                                >
                                    <FiLinkedin />
                                </a>
                            </div>
                        </div>
                    </div>

                    {/* QUICK LINKS */}
                    <div>
                        <h3 className="mb-7 text-sm font-bold uppercase tracking-[0.15em] text-white">
                            Quick Links
                        </h3>

                        <ul className="space-y-4">
                            {quickLinks.map((item) => (
                                <li key={item.path}>
                                    <Link
                                        to={item.path}
                                        className="group inline-flex items-center gap-2 text-sm text-white/45 transition hover:text-[#D99A45]"
                                    >
                                        <FiArrowRight className="text-[#D99A45] opacity-0 transition group-hover:translate-x-1 group-hover:opacity-100" />
                                        {item.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* SERVICES */}
                    <div>
                        <h3 className="mb-7 text-sm font-bold uppercase tracking-[0.15em] text-white">
                            Our Services
                        </h3>

                        <ul className="space-y-4">
                            {services.map((service) => (
                                <li key={service}>
                                    <Link
                                        to="/services"
                                        className="group inline-flex items-start gap-2 text-sm leading-6 text-white/45 transition hover:text-[#D99A45]"
                                    >
                                        <FiArrowRight className="mt-1 shrink-0 text-[#D99A45] opacity-0 transition group-hover:translate-x-1 group-hover:opacity-100" />
                                        {service}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* CONTACT */}
                    <div>
                        <h3 className="mb-7 text-sm font-bold uppercase tracking-[0.15em] text-white">
                            Get In Touch
                        </h3>

                        <div className="space-y-6">
                            <div className="flex items-start gap-4">
                                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#D99A45]/10 text-[#D99A45]">
                                    <FiMapPin />
                                </span>

                                <div>
                                    <p className="text-sm font-semibold text-white/80">
                                        Our Location
                                    </p>
                                    <p className="mt-2 text-sm leading-6 text-white/40">
                                        Surat, Gujarat, India
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-start gap-4">
                                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#D99A45]/10 text-[#D99A45]">
                                    <FiMail />
                                </span>

                                <div>
                                    <p className="text-sm font-semibold text-white/80">
                                        Email Enquiries
                                    </p>
                                    <Link
                                        to="/contact"
                                        className="mt-2 inline-flex items-center gap-1 text-sm text-white/40 transition hover:text-[#D99A45]"
                                    >
                                        Contact through our website
                                        <FiArrowUpRight />
                                    </Link>
                                </div>
                            </div>
                        </div>

                        <Link
                            to="/contact"
                            className="mt-8 inline-flex items-center gap-2 text-sm font-bold text-[#D99A45] transition hover:text-[#E8B36F]"
                        >
                            Start a Conversation <FiArrowUpRight />
                        </Link>
                    </div>
                </div>

                {/* BOTTOM BAR */}
                <div className="flex flex-col justify-between gap-5 border-t border-white/[0.08] py-7 md:flex-row md:items-center">

                    <p className="text-xs leading-6 text-white/35">
                        © {currentYear} SAATHORA. All rights reserved.
                    </p>

                    <div className="flex flex-wrap items-center gap-x-6 gap-y-3 text-xs text-white/40">
                        <Link
                            to="/privacy-policy"
                            className="transition hover:text-[#D99A45]"
                        >
                            Privacy Policy
                        </Link>

                        <Link
                            to="/terms"
                            className="transition hover:text-[#D99A45]"
                        >
                            Terms & Conditions
                        </Link>

                        <Link
                            to="/faq"
                            className="transition hover:text-[#D99A45]"
                        >
                            FAQs
                        </Link>
                    </div>

                    <p className="flex items-center gap-1 text-xs text-white/35">
                        Made with <FiHeart className="text-[#D99A45]" /> in India
                    </p>
                </div>
            </div>
        </footer>
    );
}


import { useState } from "react";
import { Link } from "react-router-dom";
import {
    FiShield,
    FiLock,
    FiUser,
    FiDatabase,
    FiMail,
    FiEye,
    FiGlobe,
    FiFileText,
    FiCheckCircle,
    FiChevronRight,
    FiArrowUpRight,
    FiClock,
} from "react-icons/fi";
import SEO from "../components/SEO";

const sections = [
    { id: "introduction", title: "Introduction", icon: FiFileText },
    { id: "information", title: "Information We Collect", icon: FiUser },
    { id: "usage", title: "How We Use Information", icon: FiEye },
    { id: "security", title: "Data Security", icon: FiLock },
    { id: "storage", title: "Data Storage", icon: FiDatabase },
    { id: "sharing", title: "Information Sharing", icon: FiGlobe },
    { id: "retention", title: "Data Retention", icon: FiClock },
    { id: "rights", title: "Your Privacy Rights", icon: FiShield },
    { id: "contact", title: "Contact Us", icon: FiMail },
];

const commitments = [
    {
        icon: FiLock,
        title: "Security First",
        description: "We take reasonable measures to protect the information you share with us.",
    },
    {
        icon: FiEye,
        title: "Transparency",
        description: "We explain what information we collect and why we need it.",
    },
    {
        icon: FiUser,
        title: "Respect for Privacy",
        description: "Your enquiry details are used to communicate with you about your request.",
    },
];

function PolicySection({ id, icon: Icon, title, children }) {
    return (
        <section
            id={id}
            className="scroll-mt-28 border-b border-white/[0.07] py-10 last:border-0 md:py-12"
        >
            <div className="mb-5 flex items-center gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#D99A45]/20 bg-[#D99A45]/10 text-xl text-[#D99A45]">
                    <Icon />
                </span>
                <h2 className="text-xl font-bold text-[#F5F2EA] md:text-2xl">
                    {title}
                </h2>
            </div>
            <div className="space-y-4 text-sm leading-8 text-white/55 md:text-base">
                {children}
            </div>
        </section>
    );
}

export default function PrivacyPolicy() {
    const [activeSection, setActiveSection] = useState("introduction");

    const navigateToSection = (id) => {
        setActiveSection(id);
        document.getElementById(id)?.scrollIntoView({
            behavior: "smooth",
            block: "start",
        });
    };

    return (
        <>
            <SEO
                title="Privacy Policy | SAATHORA"
                description="Read the SAATHORA Privacy Policy to understand how we collect, use, store and protect information submitted through our website."
                canonical="https://www.yourdomain.com/privacy-policy"
            />

            <main className="min-h-screen overflow-hidden bg-[#101214] text-[#F5F2EA]">
                {/* HERO */}
                <section className="relative px-6 pb-16 pt-32 md:px-12 md:pb-24 md:pt-40">
                    <div className="absolute -right-24 top-10 h-80 w-80 rounded-full bg-[#D99A45]/10 blur-[120px]" />
                    <div className="absolute -left-24 bottom-0 h-64 w-64 rounded-full bg-[#D99A45]/[0.05] blur-[100px]" />

                    <div className="relative mx-auto max-w-7xl">
                        <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-[#D99A45]/30 bg-[#D99A45]/[0.06] px-4 py-2 text-xs font-bold uppercase tracking-[0.2em] text-[#D99A45]">
                            <FiShield />
                            Your Privacy Matters
                        </div>

                        <h1 className="max-w-4xl text-4xl font-bold leading-tight md:text-7xl">
                            Your trust deserves
                            <span className="block text-[#D99A45]">
                                our protection.
                            </span>
                        </h1>

                        <p className="mt-7 max-w-2xl text-base leading-8 text-white/50 md:text-lg">
                            At SAATHORA, we respect your privacy. This policy explains
                            what information we collect, how we use it and the steps
                            we take to protect it when you visit our website or contact us.
                        </p>

                        <div className="mt-9 flex flex-wrap items-center gap-5 text-xs text-white/40">
                            <span className="flex items-center gap-2">
                                <FiClock className="text-[#D99A45]" />
                                Last updated: 16 December 2026
                            </span>
                            <span className="h-1 w-1 rounded-full bg-[#D99A45]" />
                            <span>SAATHORA · Surat, India</span>
                        </div>
                    </div>
                </section>

                {/* PRIVACY COMMITMENTS */}
                <section className="px-6 pb-12 md:px-12">
                    <div className="mx-auto grid max-w-7xl gap-4 md:grid-cols-3">
                        {commitments.map((item) => {
                            const Icon = item.icon;
                            return (
                                <div
                                    key={item.title}
                                    className="rounded-2xl border border-white/[0.08] bg-[#171A1C] p-6 transition duration-300 hover:-translate-y-1 hover:border-[#D99A45]/30"
                                >
                                    <Icon className="mb-5 text-2xl text-[#D99A45]" />
                                    <h3 className="text-lg font-bold">{item.title}</h3>
                                    <p className="mt-3 text-sm leading-7 text-white/45">
                                        {item.description}
                                    </p>
                                </div>
                            );
                        })}
                    </div>
                </section>

                {/* POLICY CONTENT */}
                <section className="px-6 pb-24 md:px-12">
                    <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[280px_1fr]">

                        {/* SIDEBAR */}
                        <aside className="h-fit lg:sticky lg:top-28">
                            <div className="rounded-2xl border border-white/[0.08] bg-[#171A1C] p-5">
                                <p className="mb-5 text-xs font-bold uppercase tracking-[0.18em] text-[#D99A45]">
                                    On This Page
                                </p>

                                <nav className="space-y-1">
                                    {sections.map((item) => {
                                        const Icon = item.icon;
                                        const active = activeSection === item.id;

                                        return (
                                            <button
                                                key={item.id}
                                                type="button"
                                                onClick={() => navigateToSection(item.id)}
                                                className={`flex w-full items-center gap-3 rounded-lg px-3 py-3 text-left text-sm transition ${active
                                                    ? "bg-[#D99A45]/10 font-semibold text-[#D99A45]"
                                                    : "text-white/45 hover:bg-white/[0.04] hover:text-white"
                                                    }`}
                                            >
                                                <Icon className="shrink-0" />
                                                <span>{item.title}</span>
                                                {active && (
                                                    <FiChevronRight className="ml-auto" />
                                                )}
                                            </button>
                                        );
                                    })}
                                </nav>

                                <div className="mt-6 rounded-xl border border-[#D99A45]/20 bg-[#D99A45]/[0.05] p-4">
                                    <FiShield className="mb-3 text-xl text-[#D99A45]" />
                                    <p className="text-sm font-semibold">
                                        Have a privacy question?
                                    </p>
                                    <p className="mt-2 text-xs leading-6 text-white/40">
                                        We are happy to help you understand how your information is handled.
                                    </p>
                                    <Link
                                        to="/contact"
                                        className="mt-4 inline-flex items-center gap-2 text-xs font-bold text-[#D99A45] hover:text-[#E8B36F]"
                                    >
                                        Contact Us <FiArrowUpRight />
                                    </Link>
                                </div>
                            </div>
                        </aside>

                        {/* MAIN CONTENT */}
                        <article className="min-w-0 rounded-2xl border border-white/[0.08] bg-[#171A1C] px-6 md:px-10">

                            <PolicySection
                                id="introduction"
                                icon={FiFileText}
                                title="1. Introduction"
                            >
                                <p>
                                    Welcome to SAATHORA. We are a digital marketing, website
                                    development, AI and automation service provider based in
                                    Surat, Gujarat, India.
                                </p>
                                <p>
                                    This Privacy Policy describes how information is collected,
                                    used, stored and handled when you visit our website or submit
                                    information through our contact form.
                                </p>
                                <p>
                                    By using our website, you acknowledge that you have read
                                    this policy. Where consent is required, we will request it
                                    separately.
                                </p>
                            </PolicySection>

                            <PolicySection
                                id="information"
                                icon={FiUser}
                                title="2. Information We Collect"
                            >
                                <p>
                                    We may collect the following information when you interact
                                    with our website:
                                </p>
                                <ul className="list-disc space-y-2 pl-6 marker:text-[#D99A45]">
                                    <li>
                                        <strong className="text-white/80">Name:</strong> Your name
                                        when you submit an enquiry.
                                    </li>
                                    <li>
                                        <strong className="text-white/80">Email address:</strong>
                                        {" "}Your email address so we can respond to you.
                                    </li>
                                    <li>
                                        <strong className="text-white/80">Message:</strong>
                                        {" "}The information and requirements you voluntarily
                                        share through our contact form.
                                    </li>
                                    <li>
                                        <strong className="text-white/80">Consent:</strong>
                                        {" "}Your confirmation that we may use the submitted
                                        information to respond to your enquiry.
                                    </li>
                                    <li>
                                        <strong className="text-white/80">Technical information:</strong>
                                        {" "}Our security and CAPTCHA services may process
                                        technical information such as IP address, browser
                                        characteristics and interaction signals to help detect
                                        automated or abusive activity.
                                    </li>
                                </ul>
                                <p>
                                    Please do not submit passwords, payment card details or
                                    other sensitive personal information through our general
                                    contact form.
                                </p>
                            </PolicySection>

                            <PolicySection
                                id="usage"
                                icon={FiEye}
                                title="3. How We Use Your Information"
                            >
                                <p>Information submitted through our website may be used to:</p>
                                <ul className="list-disc space-y-2 pl-6 marker:text-[#D99A45]">
                                    <li>Respond to your questions and business enquiries.</li>
                                    <li>Understand your requirements and discuss our services.</li>
                                    <li>Maintain and manage our enquiry records.</li>
                                    <li>Protect our website against spam and automated abuse.</li>
                                    <li>Improve website functionality, reliability and security.</li>
                                    <li>Meet applicable legal obligations.</li>
                                </ul>
                                <p>
                                    We do not promise or imply that submitting an enquiry
                                    automatically creates a business relationship or service
                                    agreement.
                                </p>
                            </PolicySection>

                            <PolicySection
                                id="security"
                                icon={FiLock}
                                title="4. Data Security"
                            >
                                <p>
                                    We take reasonable technical and organisational measures
                                    intended to protect information against unauthorised access,
                                    loss, misuse, alteration or disclosure.
                                </p>
                                <p>
                                    Our contact system is designed to use server-side validation,
                                    access restrictions, rate limiting and CAPTCHA verification
                                    to help reduce spam and abusive submissions.
                                </p>
                                <p>
                                    Website communication should use HTTPS when deployed.
                                    However, no internet transmission or electronic storage
                                    system can be guaranteed to be completely secure.
                                </p>
                            </PolicySection>

                            <PolicySection
                                id="storage"
                                icon={FiDatabase}
                                title="5. Data Storage"
                            >
                                <p>
                                    Contact form information may be stored in a database
                                    such as MongoDB and used to send enquiry notifications
                                    to our designated business email account.
                                </p>
                                <p>
                                    Depending on our hosting and service configuration,
                                    authorised technology providers may process or store
                                    information on our behalf.
                                </p>
                                <p>
                                    Access to stored enquiry information should be restricted
                                    to authorised persons who need it for legitimate business
                                    purposes.
                                </p>
                            </PolicySection>

                            <PolicySection
                                id="sharing"
                                icon={FiGlobe}
                                title="6. Information Sharing"
                            >
                                <p>
                                    We do not sell your personal information.
                                </p>
                                <p>
                                    We may share limited information with service providers
                                    when necessary to operate and protect our website, such as:
                                </p>
                                <ul className="list-disc space-y-2 pl-6 marker:text-[#D99A45]">
                                    <li>
                                        <strong className="text-white/80">Cloudflare Turnstile:</strong>
                                        {" "}For CAPTCHA verification and abuse prevention.
                                    </li>
                                    <li>
                                        <strong className="text-white/80">Database and hosting providers:</strong>
                                        {" "}For storing and operating our website and enquiry system.
                                    </li>
                                    <li>
                                        <strong className="text-white/80">Email service providers:</strong>
                                        {" "}For delivering enquiry notifications.
                                    </li>
                                </ul>
                                <p>
                                    We may also disclose information where required by
                                    applicable law or a lawful request from an authorised
                                    authority.
                                </p>
                            </PolicySection>

                            <PolicySection
                                id="retention"
                                icon={FiClock}
                                title="7. Data Retention"
                            >
                                <p>
                                    We retain enquiry information only for as long as reasonably
                                    necessary for responding to enquiries, maintaining relevant
                                    business records, resolving disputes and meeting legal
                                    obligations.
                                </p>
                                <p>
                                    When information is no longer required, we will take
                                    reasonable steps to delete it or otherwise dispose of it
                                    securely, subject to applicable legal requirements and
                                    legitimate record-keeping needs.
                                </p>
                            </PolicySection>

                            <PolicySection
                                id="rights"
                                icon={FiShield}
                                title="8. Your Privacy Rights"
                            >
                                <p>
                                    Subject to applicable law, you may contact us to:
                                </p>
                                <ul className="list-disc space-y-2 pl-6 marker:text-[#D99A45]">
                                    <li>Ask what personal information we hold about you.</li>
                                    <li>Request correction of inaccurate information.</li>
                                    <li>Request deletion of information where applicable.</li>
                                    <li>Withdraw consent where processing is based on consent.</li>
                                    <li>Ask questions about how your information is handled.</li>
                                </ul>
                                <p>
                                    We may need to verify your identity before acting on a
                                    request. Certain information may need to be retained where
                                    required by law.
                                </p>
                            </PolicySection>

                            <PolicySection
                                id="contact"
                                icon={FiMail}
                                title="9. Contact Us"
                            >
                                <p>
                                    If you have questions, concerns or requests relating to
                                    this Privacy Policy or the information you have submitted,
                                    please contact SAATHORA through our website.
                                </p>

                                <Link
                                    to="/contact"
                                    className="group mt-4 inline-flex items-center gap-3 rounded-xl border border-[#D99A45]/30 bg-[#D99A45]/[0.07] px-5 py-4 font-semibold text-[#D99A45] transition hover:bg-[#D99A45]/15"
                                >
                                    Contact SAATHORA
                                    <FiArrowUpRight className="transition group-hover:translate-x-1 group-hover:-translate-y-1" />
                                </Link>

                                <div className="mt-6 rounded-xl border border-white/[0.07] bg-[#101214] p-5">
                                    <p className="font-semibold text-white/80">SAATHORA</p>
                                    <p className="mt-2 text-sm text-white/45">
                                        Surat, Gujarat, India
                                    </p>
                                    <p className="mt-1 text-sm text-white/45">
                                        Together, We Build Better.
                                    </p>
                                </div>
                            </PolicySection>

                            {/* POLICY CHANGES */}
                            <div className="py-10">
                                <div className="rounded-2xl border border-[#D99A45]/20 bg-[#D99A45]/[0.05] p-6 md:p-8">
                                    <FiCheckCircle className="mb-4 text-2xl text-[#D99A45]" />
                                    <h2 className="text-xl font-bold">
                                        Updates to This Policy
                                    </h2>
                                    <p className="mt-3 text-sm leading-7 text-white/50">
                                        We may update this Privacy Policy from time to time
                                        to reflect changes in our website, services or legal
                                        obligations. Any updated version will be published
                                        on this page with a revised update date.
                                    </p>
                                </div>
                            </div>
                        </article>
                    </div>
                </section>

                {/* BOTTOM CTA */}
                <section className="px-6 pb-24 md:px-12">
                    <div className="relative mx-auto max-w-7xl overflow-hidden rounded-3xl border border-[#D99A45]/20 bg-[#171A1C] px-7 py-12 text-center md:px-16 md:py-16">
                        <div className="absolute left-1/2 top-0 h-48 w-80 -translate-x-1/2 rounded-full bg-[#D99A45]/10 blur-[90px]" />

                        <div className="relative">
                            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#D99A45]">
                                SAATHORA
                            </span>
                            <h2 className="mx-auto mt-5 max-w-2xl text-3xl font-bold md:text-5xl">
                                Trust is where every
                                <span className="text-[#D99A45]"> relationship begins.</span>
                            </h2>
                            <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-white/45">
                                Your privacy matters to us. If you need clarification,
                                we are here to help.
                            </p>
                            <Link
                                to="/contact"
                                className="mt-8 inline-flex items-center gap-3 rounded-full bg-[#D99A45] px-8 py-4 font-bold text-[#101214] transition hover:bg-[#E8B36F]"
                            >
                                Get In Touch <FiArrowUpRight />
                            </Link>
                        </div>
                    </div>
                </section>
            </main>
        </>
    );
}

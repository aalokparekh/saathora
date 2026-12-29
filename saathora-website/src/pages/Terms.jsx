
import { Link } from "react-router-dom";
import { FiArrowLeft, FiArrowUpRight, FiFileText } from "react-icons/fi";
import SEO from "../components/SEO";

const lastUpdated = "16 December 2026";

const sections = [
    {
        title: "1. Introduction",
        content: [
            "Welcome to SAATHORA. These Terms & Conditions govern your access to and use of our website, services and related digital communications.",
            "By accessing our website or engaging with our services, you agree to these terms. If you do not agree, please discontinue use of our website and services.",
        ],
    },
    {
        title: "2. About Our Services",
        content: [
            "SAATHORA provides digital marketing, website development, social media management, advertising support, Google Business Profile optimisation, local SEO, AI-powered content creation and marketing automation services.",
            "The exact scope, deliverables, timelines and responsibilities for any project will be discussed and agreed upon separately before work begins.",
            "Not every service is included in every project or package. Service availability may depend on business requirements, technical feasibility and mutual agreement.",
        ],
    },
    {
        title: "3. Use of This Website",
        content: [
            "You agree to use this website only for lawful purposes and in a way that does not infringe the rights of others or restrict their use of the website.",
            "You must not attempt to damage, disrupt, gain unauthorised access to or misuse our website, systems or content.",
            "We reserve the right to update, suspend or discontinue any part of the website when reasonably necessary.",
        ],
    },
    {
        title: "4. Project Scope and Client Responsibilities",
        content: [
            "Clients are responsible for providing accurate information, necessary materials, approvals, account access and other inputs required for the agreed services.",
            "Delays in providing content, feedback, approvals or access may affect project timelines.",
            "Any work outside the agreed scope may require a revised quotation, timeline or separate written approval.",
            "Clients must ensure that materials supplied to us, including images, videos, text, logos and other assets, may legally be used for the intended purpose.",
        ],
    },
    {
        title: "5. Pricing, Payments and Refunds",
        content: [
            "Service fees, payment schedules, applicable taxes and other commercial terms will be communicated and agreed upon before a project or service engagement begins.",
            "Unless otherwise agreed in writing, clients are expected to make payments according to the agreed payment schedule.",
            "Third-party expenses, including advertising budgets, domain registration, hosting, paid software, subscriptions and platform charges, may be separate from SAATHORA's service fees.",
            "Refunds, cancellations and adjustments will be handled according to the written agreement, applicable law and the work already completed or costs already incurred.",
        ],
    },
    {
        title: "6. Advertising and Marketing Disclaimer",
        content: [
            "Digital advertising and marketing performance can depend on factors outside our control, including competition, audience behaviour, platform policies, market conditions, budgets and website performance.",
            "SAATHORA does not guarantee specific sales, leads, rankings, engagement, revenue, return on advertising spend or business growth.",
            "Advertising budgets paid to platforms such as Google or Meta are separate from our professional service fees unless expressly agreed otherwise.",
            "Clients remain responsible for the accuracy and legality of their business claims, offers, products and advertising information.",
        ],
    },
    {
        title: "7. Third-Party Platforms and Tools",
        content: [
            "Our services may involve third-party platforms and tools, including Google, Meta, Instagram, Facebook, website hosting providers, AI tools and automation services.",
            "These platforms operate under their own terms, policies, availability and privacy practices.",
            "SAATHORA does not control third-party platform decisions, outages, policy changes, account suspensions or service interruptions.",
            "Clients are responsible for complying with the applicable terms and policies of platforms used for their business.",
        ],
    },
    {
        title: "8. Intellectual Property",
        content: [
            "Unless otherwise agreed in writing, SAATHORA retains ownership of its website content, branding, original design systems, internal processes, templates and proprietary materials.",
            "Ownership and usage rights for project-specific deliverables will be determined by the relevant project agreement and applicable payment terms.",
            "Clients must not reproduce, distribute or commercially exploit SAATHORA's protected materials without prior written permission.",
            "Any third-party assets, fonts, software, stock images or licensed materials remain subject to their respective licence conditions.",
        ],
    },
    {
        title: "9. AI-Generated Content and Automation",
        content: [
            "Certain services may use AI tools or automated systems to assist with content creation, marketing workflows and business processes.",
            "AI-generated outputs may require human review, editing and fact-checking before publication or business use.",
            "We do not guarantee that AI-generated content will always be unique, error-free or suitable for every intended purpose.",
            "Clients should review and approve content before it is published or used in their business communications.",
        ],
    },
    {
        title: "10. Confidentiality and Privacy",
        content: [
            "We aim to handle client information responsibly and use it only for legitimate business and service-related purposes.",
            "Personal information submitted through our website may be handled according to our Privacy Policy.",
            "Clients should not share passwords or sensitive account credentials through unsecured communication channels. Where access is required, appropriate access-sharing methods should be used.",
        ],
    },
    {
        title: "11. Limitation of Liability",
        content: [
            "To the extent permitted by applicable law, SAATHORA will not be responsible for indirect, incidental or consequential losses arising from the use of our website or services.",
            "We are not responsible for losses caused by third-party platforms, unauthorised account access resulting from client-side security issues, inaccurate client-provided information or circumstances beyond our reasonable control.",
            "Nothing in these terms excludes or limits liability where such exclusion or limitation is not permitted under applicable law.",
        ],
    },
    {
        title: "12. Service Changes and Termination",
        content: [
            "Either party may request changes to an ongoing engagement according to the applicable project agreement.",
            "Service termination, notice periods, outstanding payments and handover responsibilities will be handled according to the agreed commercial terms.",
            "We may restrict access to our website or discontinue services where there is unlawful activity, misuse or a material breach of applicable terms.",
        ],
    },
    {
        title: "13. Changes to These Terms",
        content: [
            "We may revise these Terms & Conditions from time to time to reflect changes in our services, business practices or legal requirements.",
            "Updated terms will be published on this page with a revised date. Continued use of our website after an update indicates acceptance of the revised terms, to the extent permitted by applicable law.",
        ],
    },
    {
        title: "14. Governing Law and Jurisdiction",
        content: [
            "These terms are intended to be governed by the applicable laws of India.",
            "Subject to applicable law, disputes relating to these terms or our services will be subject to the jurisdiction of the competent courts in Surat, Gujarat, India.",
            "The final wording of this section should be reviewed against the applicable business structure, contracts and legal requirements.",
        ],
    },
    {
        title: "15. Contact Us",
        content: [
            "If you have questions about these Terms & Conditions, please contact SAATHORA through the Contact page on our website.",
            "Business Location: Surat, Gujarat, India.",
        ],
    },
];

export default function Terms() {
    return (
        <>
            <SEO
                title="Terms & Conditions | SAATHORA"
                description="Read the Terms & Conditions governing the use of the SAATHORA website and digital marketing, website development, AI and automation services."
                canonical="https://www.yourdomain.com/terms"
            />

            <main className="min-h-screen overflow-hidden bg-[#101214] text-[#F5F2EA]">
                {/* HERO */}
                <section className="relative px-6 pb-16 pt-32 md:px-12 md:pb-20 md:pt-40">
                    <div className="absolute right-[-100px] top-10 h-80 w-80 rounded-full bg-[#D99A45]/10 blur-[120px]" />

                    <div className="relative mx-auto max-w-7xl">
                        <Link
                            to="/"
                            className="inline-flex items-center gap-2 text-sm text-white/50 transition hover:text-[#D99A45]"
                        >
                            <FiArrowLeft />
                            Back to Home
                        </Link>

                        <div className="mt-12">
                            <span className="inline-flex items-center gap-2 rounded-full border border-[#D99A45]/30 px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-[#D99A45]">
                                <FiFileText />
                                Legal Information
                            </span>

                            <h1 className="mt-7 text-4xl font-bold md:text-6xl">
                                Terms & <span className="text-[#D99A45]">Conditions</span>
                            </h1>

                            <p className="mt-6 max-w-2xl leading-8 text-white/55">
                                Please read these terms carefully before using the SAATHORA
                                website or engaging with our services.
                            </p>

                            <p className="mt-5 text-sm text-white/35">
                                Last Updated: {lastUpdated}
                            </p>
                        </div>
                    </div>
                </section>

                {/* CONTENT */}
                <section className="px-6 pb-24 md:px-12">
                    <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[260px_1fr]">
                        {/* TABLE OF CONTENTS */}
                        <aside className="h-fit rounded-2xl border border-white/10 bg-[#171A1C] p-6 lg:sticky lg:top-28">
                            <h2 className="mb-5 text-sm font-bold text-[#D99A45]">
                                On This Page
                            </h2>

                            <nav className="flex flex-col gap-3">
                                {sections.map((section, index) => (
                                    <a
                                        key={section.title}
                                        href={`#terms-${index + 1}`}
                                        className="text-sm leading-6 text-white/45 transition hover:text-[#D99A45]"
                                    >
                                        {section.title}
                                    </a>
                                ))}
                            </nav>
                        </aside>

                        {/* TERMS SECTIONS */}
                        <div className="space-y-5">
                            {sections.map((section, index) => (
                                <section
                                    key={section.title}
                                    id={`terms-${index + 1}`}
                                    className="scroll-mt-28 rounded-2xl border border-white/10 bg-[#171A1C] p-6 md:p-9"
                                >
                                    <h2 className="text-xl font-bold leading-snug md:text-2xl">
                                        {section.title}
                                    </h2>

                                    <div className="mt-5 space-y-4">
                                        {section.content.map((paragraph, paragraphIndex) => (
                                            <p
                                                key={paragraphIndex}
                                                className="text-sm leading-8 text-white/55 md:text-base"
                                            >
                                                {paragraph}
                                            </p>
                                        ))}
                                    </div>
                                </section>
                            ))}

                            {/* CONTACT CTA */}
                            <div className="rounded-2xl border border-[#D99A45]/25 bg-[#D99A45]/[0.06] p-7 md:p-9">
                                <h2 className="text-2xl font-bold">
                                    Have questions about our terms?
                                </h2>

                                <p className="mt-3 leading-7 text-white/50">
                                    Contact our team if you need clarification about our
                                    services or these terms.
                                </p>

                                <Link
                                    to="/contact"
                                    className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#D99A45] px-6 py-3 font-bold text-[#101214] transition hover:bg-[#E8B36F]"
                                >
                                    Contact SAATHORA
                                    <FiArrowUpRight />
                                </Link>
                            </div>
                        </div>
                    </div>
                </section>
            </main>
        </>
    );
}

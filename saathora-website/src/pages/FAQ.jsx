
import { useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
    FiPlus,
    FiMinus,
    FiArrowLeft,
    FiArrowUpRight,
    FiMessageCircle,
} from "react-icons/fi";

import SEO from "../components/SEO";

const faqCategories = [
    {
        name: "General",
        questions: [
            {
                question: "What is SAATHORA?",
                answer:
                    "SAATHORA is a digital marketing, AI and automation partner that helps businesses build a stronger online presence through strategic marketing, creative solutions and technology.",
            },
            {
                question: "Who can work with SAATHORA?",
                answer:
                    "We work with startups, local businesses, growing brands, entrepreneurs and established businesses looking to improve their digital presence and marketing activities.",
            },
            {
                question: "How can I get started with SAATHORA?",
                answer:
                    "You can start by contacting us through our website. Share a little about your business, your goals and the support you are looking for. We will discuss the next steps with you.",
            },
            {
                question: "Does SAATHORA work with businesses outside Surat?",
                answer:
                    "Yes. Although SAATHORA is based in Surat, Gujarat, we can discuss projects with businesses in other locations depending on their requirements and the scope of work.",
            },
        ],
    },
    {
        name: "Services",
        questions: [
            {
                question: "What services does SAATHORA offer?",
                answer:
                    "Our services include Google Ads, Meta Ads, website development, social media management, Google Business Profile optimisation, local SEO, AI-powered content creation and marketing automation.",
            },
            {
                question: "Can you create a website for my business?",
                answer:
                    "Yes. We offer single-page and multi-page informational website development based on your business requirements, brand identity and website goals.",
            },
            {
                question: "Do you manage Instagram and Facebook accounts?",
                answer:
                    "We offer social media management support, including content planning, creative direction, scheduled posting and suitable automation workflows. The exact scope is agreed upon before starting.",
            },
            {
                question: "Can you help revive an inactive social media account?",
                answer:
                    "Yes. We can review your existing Facebook or Instagram presence and discuss a practical plan for improving your profile, content direction and ongoing activity.",
            },
            {
                question: "Do you provide Google Business Profile and Local SEO services?",
                answer:
                    "Yes. We help businesses improve their Google Business Profile presence through profile optimisation, relevant business information, review management guidance and local SEO activities.",
            },
        ],
    },
    {
        name: "Advertising",
        questions: [
            {
                question: "Do you run Google Ads and Meta Ads campaigns?",
                answer:
                    "Yes. We can help plan, set up and manage Google Ads and Meta Ads campaigns according to your business objectives, target audience and advertising budget.",
            },
            {
                question: "Is the advertising budget included in your service fee?",
                answer:
                    "Advertising platform spend is generally separate from SAATHORA's professional service fee. Your campaign budget and management charges will be discussed before work begins.",
            },
            {
                question: "Can you guarantee leads or sales from advertisements?",
                answer:
                    "No agency can responsibly guarantee specific results from advertising. Performance depends on factors such as your offer, competition, audience, budget, landing page and market conditions. We focus on thoughtful planning, campaign management and ongoing improvement.",
            },
        ],
    },
    {
        name: "AI & Automation",
        questions: [
            {
                question: "How can AI help my business?",
                answer:
                    "AI can support activities such as content creation, idea generation, repetitive marketing tasks and workflow automation. We explore practical uses based on your business needs.",
            },
            {
                question: "Can you create AI-generated posts and reels?",
                answer:
                    "Yes. We offer AI-assisted content creation for social media, including creative concepts and content ideas. Final deliverables and publishing requirements depend on the agreed project scope.",
            },
            {
                question: "Can you automate my social media workflow?",
                answer:
                    "We can explore suitable automation for content scheduling, repetitive tasks and connected workflows. Available features depend on the platforms, tools and permissions involved.",
            },
        ],
    },
    {
        name: "Pricing & Support",
        questions: [
            {
                question: "How much do SAATHORA services cost?",
                answer:
                    "Pricing depends on the service, project complexity, deliverables and ongoing support required. Contact us with your requirements to discuss a suitable proposal.",
            },
            {
                question: "Do you offer monthly packages?",
                answer:
                    "Monthly service arrangements may be available for ongoing requirements such as social media management, Google Business Profile support, local SEO and marketing activities. The scope and fees are agreed upon individually.",
            },
            {
                question: "Can I combine multiple services?",
                answer:
                    "Yes. Depending on your goals, we can discuss combining services such as website development, social media management, advertising and automation into a coordinated plan.",
            },
            {
                question: "How can I contact your team?",
                answer:
                    "You can reach us through the Contact page on our website. Share your business details and requirements, and we will discuss how we may be able to help.",
            },
        ],
    },
];

export default function FAQ() {
    const [activeCategory, setActiveCategory] = useState("General");
    const [openQuestion, setOpenQuestion] = useState(null);

    const selectedCategory = faqCategories.find(
        (category) => category.name === activeCategory
    );

    const toggleQuestion = (index) => {
        setOpenQuestion(openQuestion === index ? null : index);
    };

    return (
        <>
            <SEO
                title="Frequently Asked Questions | SAATHORA"
                description="Find answers to common questions about SAATHORA's digital marketing, website development, social media management, local SEO, AI and automation services."
                canonical="https://www.yourdomain.com/faq"
            />

            <main className="min-h-screen overflow-hidden bg-[#101214] text-[#F5F2EA]">
                {/* HERO */}
                <section className="relative px-6 pb-20 pt-32 md:px-12 md:pb-24 md:pt-40">
                    <div className="absolute right-[-100px] top-10 h-80 w-80 rounded-full bg-[#D99A45]/10 blur-[120px]" />

                    <div className="relative mx-auto max-w-7xl">
                        <Link
                            to="/"
                            className="inline-flex items-center gap-2 text-sm text-white/50 transition hover:text-[#D99A45]"
                        >
                            <FiArrowLeft />
                            Back to Home
                        </Link>

                        <div className="mt-12 max-w-4xl">
                            <span className="inline-flex items-center gap-2 rounded-full border border-[#D99A45]/30 px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-[#D99A45]">
                                <FiMessageCircle />
                                Help & Information
                            </span>

                            <h1 className="mt-7 text-4xl font-bold leading-tight md:text-6xl">
                                Frequently Asked
                                <span className="block text-[#D99A45]">Questions.</span>
                            </h1>

                            <p className="mt-7 max-w-2xl text-base leading-8 text-white/55 md:text-lg">
                                Have questions about our services, process or pricing?
                                Find helpful answers here and learn how SAATHORA can
                                support your business journey.
                            </p>
                        </div>
                    </div>
                </section>

                {/* FAQ CONTENT */}
                <section className="px-6 pb-24 md:px-12 md:pb-32">
                    <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[280px_1fr]">
                        {/* CATEGORY SIDEBAR */}
                        <aside className="h-fit rounded-2xl border border-white/10 bg-[#171A1C] p-5 lg:sticky lg:top-28">
                            <h2 className="mb-5 px-2 text-sm font-bold text-[#D99A45]">
                                Browse Categories
                            </h2>

                            <div className="flex flex-wrap gap-2 lg:flex-col">
                                {faqCategories.map((category) => (
                                    <button
                                        key={category.name}
                                        onClick={() => {
                                            setActiveCategory(category.name);
                                            setOpenQuestion(null);
                                        }}
                                        className={`rounded-xl px-4 py-3 text-left text-sm font-semibold transition ${activeCategory === category.name
                                                ? "bg-[#D99A45] text-[#101214]"
                                                : "text-white/55 hover:bg-white/5 hover:text-white"
                                            }`}
                                    >
                                        {category.name}
                                        <span className="ml-2 text-xs opacity-60">
                                            ({category.questions.length})
                                        </span>
                                    </button>
                                ))}
                            </div>
                        </aside>

                        {/* QUESTIONS */}
                        <div>
                            <div className="mb-8">
                                <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#D99A45]">
                                    {activeCategory} Questions
                                </span>

                                <h2 className="mt-3 text-2xl font-bold md:text-3xl">
                                    Everything you need to know.
                                </h2>
                            </div>

                            <div className="space-y-4">
                                {selectedCategory?.questions.map((faq, index) => {
                                    const isOpen = openQuestion === index;

                                    return (
                                        <div
                                            key={faq.question}
                                            className={`overflow-hidden rounded-2xl border transition ${isOpen
                                                    ? "border-[#D99A45]/40 bg-[#171A1C]"
                                                    : "border-white/10 bg-[#151719] hover:border-white/20"
                                                }`}
                                        >
                                            <button
                                                type="button"
                                                onClick={() => toggleQuestion(index)}
                                                aria-expanded={isOpen}
                                                className="flex w-full items-center justify-between gap-5 p-6 text-left md:p-7"
                                            >
                                                <span className="text-base font-semibold leading-7 md:text-lg">
                                                    {faq.question}
                                                </span>

                                                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#D99A45]/30 text-[#D99A45]">
                                                    {isOpen ? (
                                                        <FiMinus size={17} />
                                                    ) : (
                                                        <FiPlus size={17} />
                                                    )}
                                                </span>
                                            </button>

                                            <AnimatePresence initial={false}>
                                                {isOpen && (
                                                    <motion.div
                                                        initial={{ height: 0, opacity: 0 }}
                                                        animate={{ height: "auto", opacity: 1 }}
                                                        exit={{ height: 0, opacity: 0 }}
                                                        transition={{ duration: 0.25 }}
                                                    >
                                                        <div className="border-t border-white/10 px-6 pb-7 pt-5 md:px-7">
                                                            <p className="text-sm leading-8 text-white/55 md:text-base">
                                                                {faq.answer}
                                                            </p>
                                                        </div>
                                                    </motion.div>
                                                )}
                                            </AnimatePresence>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                    </div>
                </section>

                {/* CONTACT CTA */}
                <section className="border-t border-white/10 bg-[#151719] px-6 py-24 text-center md:px-12 md:py-28">
                    <div className="mx-auto max-w-3xl">
                        <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#D99A45]">
                            Still Have Questions?
                        </span>

                        <h2 className="mt-5 text-3xl font-bold leading-tight md:text-5xl">
                            Let's talk about
                            <span className="text-[#D99A45]"> your business.</span>
                        </h2>

                        <p className="mt-6 leading-8 text-white/50">
                            Every business has different goals. Tell us what you need
                            and let's explore the right direction together.
                        </p>

                        <Link
                            to="/contact"
                            className="mt-9 inline-flex items-center gap-3 rounded-full bg-[#D99A45] px-8 py-4 font-bold text-[#101214] transition hover:bg-[#E8B36F]"
                        >
                            Contact SAATHORA
                            <FiArrowUpRight size={19} />
                        </Link>
                    </div>
                </section>
            </main>
        </>
    );
}


import { useState } from "react";
import { Link, useParams, Navigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
    FiArrowLeft,
    FiArrowUpRight,
    FiCheckCircle,
    FiChevronDown,
    FiMessageCircle,
} from "react-icons/fi";

import SEO from "../components/SEO";
import { services } from "../data/services";
import ServiceSchema from "../components/ServiceSchema";

export default function ServiceDetails() {
    const { slug } = useParams();
    const service = services.find((item) => item.slug === slug);
    const [openFaq, setOpenFaq] = useState(0);

    if (!service) {
        return <Navigate to="*" replace />;
    }

    const faqs = service.faqs || [];
    const benefits = service.benefits || [];
    const process = service.process || [];

    return (
        <>
            <SEO
                title={`${service.title} | SAATHORA`}
                description={service.description}
            />
            <ServiceSchema service={service} />

            <main className="min-h-screen overflow-hidden bg-[#101214] text-[#F5F2EA]">
                {/* HERO */}
                <section className="relative px-6 pb-24 pt-32 md:px-12 md:pb-32 md:pt-40">
                    <div className="pointer-events-none absolute -right-32 top-10 h-96 w-96 rounded-full bg-[#D99A45]/10 blur-[120px]" />

                    <div className="relative mx-auto max-w-7xl">
                        <Link
                            to="/services"
                            className="mb-12 inline-flex items-center gap-2 text-sm text-[#A9A59E] transition hover:text-[#D99A45]"
                        >
                            <FiArrowLeft />
                            All Services
                        </Link>

                        <div className="grid items-center gap-14 lg:grid-cols-[1.4fr_0.6fr]">
                            <motion.div
                                initial={{ opacity: 0, y: 30 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.7 }}
                            >
                                <span className="inline-block rounded-full border border-[#D99A45]/30 px-4 py-2 text-xs font-semibold uppercase tracking-[0.25em] text-[#D99A45]">
                                    SAATHORA Services
                                </span>

                                <h1 className="mt-7 text-4xl font-bold leading-tight tracking-tight md:text-6xl">
                                    {service.title}
                                    <span className="text-[#D99A45]">.</span>
                                </h1>

                                <p className="mt-6 text-xl font-medium text-[#D99A45] md:text-2xl">
                                    {service.tagline}
                                </p>

                                <p className="mt-6 max-w-2xl text-base leading-8 text-[#A9A59E] md:text-lg">
                                    {service.description}
                                </p>

                                <div className="mt-10 flex flex-wrap gap-4">
                                    <Link
                                        to="/contact"
                                        className="inline-flex items-center gap-3 rounded-full bg-[#D99A45] px-7 py-4 font-semibold text-[#101214] transition hover:bg-[#E8B36F]"
                                    >
                                        Discuss Your Project
                                        <FiArrowUpRight />
                                    </Link>

                                    <a
                                        href="#service-overview"
                                        className="rounded-full border border-white/15 px-7 py-4 font-semibold transition hover:border-[#D99A45] hover:text-[#D99A45]"
                                    >
                                        Learn More
                                    </a>
                                </div>
                            </motion.div>

                            <motion.div
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ duration: 0.7, delay: 0.2 }}
                                className="relative mx-auto flex aspect-square w-full max-w-sm items-center justify-center rounded-[2rem] border border-[#D99A45]/20 bg-gradient-to-br from-[#25211B] to-[#15181A]"
                            >
                                <div className="absolute inset-5 rounded-[1.5rem] border border-white/5" />

                                <div className="text-8xl text-[#D99A45] md:text-9xl">
                                    {service.icon}
                                </div>

                                <div className="absolute bottom-8 left-8 right-8 rounded-xl border border-white/10 bg-[#101214]/80 p-4 backdrop-blur-md">
                                    <p className="text-xs uppercase tracking-[0.2em] text-[#A9A59E]">
                                        Together, We Build Better.
                                    </p>
                                    <p className="mt-2 font-semibold">{service.title}</p>
                                </div>
                            </motion.div>
                        </div>
                    </div>
                </section>

                {/* OVERVIEW */}
                <section
                    id="service-overview"
                    className="border-y border-white/10 bg-[#15181A] px-6 py-20 md:px-12 md:py-28"
                >
                    <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-2 md:items-center">
                        <div>
                            <span className="text-xs font-semibold uppercase tracking-[0.25em] text-[#D99A45]">
                                Service Overview
                            </span>

                            <h2 className="mt-5 text-3xl font-bold leading-tight md:text-5xl">
                                A smarter approach to your business goals.
                            </h2>
                        </div>

                        <p className="text-base leading-8 text-[#A9A59E] md:text-lg">
                            {service.intro || service.description}
                        </p>
                    </div>
                </section>

                {/* BENEFITS */}
                {benefits.length > 0 && (
                    <section className="px-6 py-24 md:px-12 md:py-32">
                        <div className="mx-auto max-w-7xl">
                            <div className="mb-14 max-w-2xl">
                                <span className="text-xs font-semibold uppercase tracking-[0.25em] text-[#D99A45]">
                                    What You Get
                                </span>

                                <h2 className="mt-5 text-3xl font-bold md:text-5xl">
                                    Designed around your needs.
                                </h2>

                                <p className="mt-5 leading-8 text-[#A9A59E]">
                                    Practical solutions that help your business build a stronger
                                    foundation and move forward with clarity.
                                </p>
                            </div>

                            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                                {benefits.map((benefit, index) => {
                                    const title =
                                        typeof benefit === "string"
                                            ? benefit
                                            : benefit.title;

                                    const description =
                                        typeof benefit === "string"
                                            ? ""
                                            : benefit.description;

                                    return (
                                        <motion.div
                                            key={title}
                                            initial={{ opacity: 0, y: 20 }}
                                            whileInView={{ opacity: 1, y: 0 }}
                                            viewport={{ once: true }}
                                            transition={{ delay: index * 0.08 }}
                                            className="rounded-2xl border border-white/10 bg-[#15181A] p-7 transition hover:border-[#D99A45]/40"
                                        >
                                            <FiCheckCircle className="mb-5 text-2xl text-[#D99A45]" />

                                            <h3 className="text-lg font-bold">{title}</h3>

                                            {description && (
                                                <p className="mt-3 text-sm leading-7 text-[#A9A59E]">
                                                    {description}
                                                </p>
                                            )}
                                        </motion.div>
                                    );
                                })}
                            </div>
                        </div>
                    </section>
                )}

                {/* PROCESS */}
                {process.length > 0 && (
                    <section className="bg-[#15181A] px-6 py-24 md:px-12 md:py-32">
                        <div className="mx-auto max-w-7xl">
                            <div className="mb-14 max-w-2xl">
                                <span className="text-xs font-semibold uppercase tracking-[0.25em] text-[#D99A45]">
                                    Our Process
                                </span>

                                <h2 className="mt-5 text-3xl font-bold md:text-5xl">
                                    From planning to progress.
                                </h2>

                                <p className="mt-5 leading-8 text-[#A9A59E]">
                                    We keep the process collaborative, transparent and focused
                                    on your business objectives.
                                </p>
                            </div>

                            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
                                {process.map((step, index) => {
                                    const title =
                                        typeof step === "string" ? step : step.title;

                                    const description =
                                        typeof step === "string" ? "" : step.description;

                                    return (
                                        <div
                                            key={`${title}-${index}`}
                                            className="border-t border-[#D99A45]/40 pt-6"
                                        >
                                            <span className="text-4xl font-bold text-[#D99A45]/60">
                                                {String(index + 1).padStart(2, "0")}
                                            </span>

                                            <h3 className="mt-5 text-xl font-bold">{title}</h3>

                                            {description && (
                                                <p className="mt-3 text-sm leading-7 text-[#A9A59E]">
                                                    {description}
                                                </p>
                                            )}
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                    </section>
                )}

                {/* FAQ */}
                {faqs.length > 0 && (
                    <section className="px-6 py-24 md:px-12 md:py-32">
                        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.8fr_1.2fr]">
                            <div>
                                <span className="text-xs font-semibold uppercase tracking-[0.25em] text-[#D99A45]">
                                    FAQs
                                </span>

                                <h2 className="mt-5 text-3xl font-bold md:text-5xl">
                                    Questions?
                                    <br />
                                    We've got answers.
                                </h2>

                                <p className="mt-6 leading-8 text-[#A9A59E]">
                                    Have a question that isn't covered here? Talk to our team
                                    and let's find the right solution for your business.
                                </p>

                                <Link
                                    to="/contact"
                                    className="mt-8 inline-flex items-center gap-2 font-semibold text-[#D99A45] hover:text-[#E8B36F]"
                                >
                                    <FiMessageCircle />
                                    Talk to Us
                                    <FiArrowUpRight />
                                </Link>
                            </div>

                            <div className="space-y-4">
                                {faqs.map((faq, index) => {
                                    const question =
                                        typeof faq === "string" ? faq : faq.question;

                                    const answer =
                                        typeof faq === "string" ? "" : faq.answer;

                                    const isOpen = openFaq === index;

                                    return (
                                        <div
                                            key={`${question}-${index}`}
                                            className="overflow-hidden rounded-xl border border-white/10 bg-[#15181A]"
                                        >
                                            <button
                                                type="button"
                                                onClick={() =>
                                                    setOpenFaq(isOpen ? -1 : index)
                                                }
                                                className="flex w-full items-center justify-between gap-5 p-6 text-left"
                                                aria-expanded={isOpen}
                                            >
                                                <span className="font-semibold">{question}</span>

                                                <FiChevronDown
                                                    className={`shrink-0 text-xl text-[#D99A45] transition-transform ${isOpen ? "rotate-180" : ""
                                                        }`}
                                                />
                                            </button>

                                            <AnimatePresence initial={false}>
                                                {isOpen && (
                                                    <motion.div
                                                        initial={{ height: 0, opacity: 0 }}
                                                        animate={{ height: "auto", opacity: 1 }}
                                                        exit={{ height: 0, opacity: 0 }}
                                                        transition={{ duration: 0.25 }}
                                                        className="overflow-hidden"
                                                    >
                                                        <p className="px-6 pb-6 text-sm leading-7 text-[#A9A59E]">
                                                            {answer ||
                                                                "Contact the SAATHORA team to learn more about this service and how it may support your business."}
                                                        </p>
                                                    </motion.div>
                                                )}
                                            </AnimatePresence>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                    </section>
                )}

                {/* FINAL CTA */}
                <section className="px-6 pb-24 md:px-12 md:pb-32">
                    <div className="relative mx-auto max-w-7xl overflow-hidden rounded-3xl border border-[#D99A45]/25 bg-[#191D20] px-7 py-16 text-center md:px-16 md:py-24">
                        <div className="pointer-events-none absolute left-1/2 top-0 h-64 w-64 -translate-x-1/2 rounded-full bg-[#D99A45]/10 blur-[100px]" />

                        <div className="relative">
                            <span className="text-xs font-semibold uppercase tracking-[0.25em] text-[#D99A45]">
                                Let's Work Together
                            </span>

                            <h2 className="mx-auto mt-6 max-w-3xl text-3xl font-bold md:text-5xl">
                                Ready to take the next step with your business?
                            </h2>

                            <p className="mx-auto mt-6 max-w-xl leading-8 text-[#A9A59E]">
                                Let's discuss your goals and explore how our {service.title}
                                {" "}service can support your journey.
                            </p>

                            <Link
                                to="/contact"
                                className="mt-9 inline-flex items-center gap-3 rounded-full bg-[#D99A45] px-8 py-4 font-semibold text-[#101214] transition hover:bg-[#E8B36F]"
                            >
                                Let's Build Together
                                <FiArrowUpRight />
                            </Link>
                        </div>
                    </div>
                </section>
            </main>
        </>
    );
}

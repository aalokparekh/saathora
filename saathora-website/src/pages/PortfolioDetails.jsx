
import { Link, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import {
    FiArrowLeft,
    FiArrowUpRight,
    FiCheckCircle,
    FiLayers,
    FiTarget,
    FiSettings,
} from "react-icons/fi";

import SEO from "../components/SEO";
import NotFound from "./NotFound";
import { projects } from "../data/projects";

const SITE_URL = "https://www.yourdomain.com";

export default function PortfolioDetails() {
    const { slug } = useParams();

    const project = projects.find((item) => item.slug === slug);

    if (!project) {
        return <NotFound />;
    }

    return (
        <>
            <SEO
                title={`${project.title} | SAATHORA Portfolio`}
                description={`${project.description} Explore the ${project.title} concept, including its objectives, strategy, features and creative approach by SAATHORA.`}
                canonical={`${SITE_URL}/portfolio/${project.slug}`}
            />

            <main className="overflow-hidden bg-[#101214] text-[#F5F2EA]">
                {/* HERO */}
                <section className="relative px-6 pb-20 pt-32 md:px-12 md:pb-28 md:pt-40">
                    <div className="absolute right-[-100px] top-10 h-80 w-80 rounded-full bg-[#D99A45]/10 blur-[120px]" />

                    <div className="relative mx-auto max-w-7xl">
                        <Link
                            to="/portfolio"
                            className="inline-flex items-center gap-2 text-sm font-semibold text-white/50 transition hover:text-[#D99A45]"
                        >
                            <FiArrowLeft />
                            Back to Portfolio
                        </Link>

                        <motion.div
                            initial={{ opacity: 0, y: 25 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.65 }}
                            className="mt-12"
                        >
                            <span className="inline-flex rounded-full border border-[#D99A45]/30 px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-[#D99A45]">
                                {project.category}
                            </span>

                            <h1 className="mt-7 max-w-5xl text-4xl font-bold leading-tight md:text-6xl lg:text-7xl">
                                {project.title}
                            </h1>

                            <p className="mt-7 max-w-3xl text-lg leading-8 text-white/55 md:text-xl">
                                {project.description}
                            </p>

                            <div className="mt-8 flex flex-wrap gap-3 text-sm text-white/45">
                                <span className="rounded-full border border-white/10 px-4 py-2">
                                    {project.type || "Concept Showcase"}
                                </span>

                                <span className="rounded-full border border-white/10 px-4 py-2">
                                    SAATHORA Creative Concept
                                </span>
                            </div>
                        </motion.div>
                    </div>
                </section>

                {/* PROJECT VISUAL */}
                <section className="px-6 md:px-12">
                    <div
                        className="mx-auto flex min-h-[300px] max-w-7xl items-center justify-center overflow-hidden rounded-3xl border border-white/10 md:min-h-[480px]"
                        style={{
                            background: `linear-gradient(135deg, ${project.color || "#252525"}, #101214)`,
                        }}
                    >
                        <div className="flex h-36 w-36 items-center justify-center rounded-[2rem] border border-white/20 bg-white/10 text-7xl shadow-2xl backdrop-blur-md md:h-48 md:w-48 md:text-8xl">
                            {project.icon}
                        </div>
                    </div>

                    <p className="mx-auto mt-4 max-w-7xl text-right text-xs text-white/35">
                        Concept visual — illustrative representation.
                    </p>
                </section>

                {/* OVERVIEW */}
                <section className="px-6 py-24 md:px-12">
                    <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-[0.8fr_1.2fr]">
                        <div>
                            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#D99A45]">
                                Project Overview
                            </span>

                            <h2 className="mt-4 text-3xl font-bold leading-tight md:text-4xl">
                                Understanding the
                                <span className="text-[#D99A45]"> concept.</span>
                            </h2>
                        </div>

                        <div>
                            <p className="text-base leading-8 text-white/55 md:text-lg">
                                {project.overview || project.description}
                            </p>

                            {project.objective && (
                                <div className="mt-9 rounded-2xl border border-white/10 bg-[#171A1C] p-7">
                                    <div className="flex items-center gap-3">
                                        <FiTarget className="text-xl text-[#D99A45]" />

                                        <h3 className="font-bold">Project Objective</h3>
                                    </div>

                                    <p className="mt-4 leading-7 text-white/55">
                                        {project.objective}
                                    </p>
                                </div>
                            )}
                        </div>
                    </div>
                </section>

                {/* STRATEGY */}
                {project.strategy?.length > 0 && (
                    <section className="border-y border-white/10 bg-[#151719] px-6 py-24 md:px-12">
                        <div className="mx-auto max-w-7xl">
                            <div className="max-w-2xl">
                                <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#D99A45]">
                                    Our Approach
                                </span>

                                <h2 className="mt-4 text-3xl font-bold md:text-5xl">
                                    Strategy behind the idea.
                                </h2>

                                <p className="mt-5 leading-7 text-white/50">
                                    A conceptual breakdown of the key areas considered
                                    while shaping this project.
                                </p>
                            </div>

                            <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                                {project.strategy.map((item, index) => (
                                    <motion.div
                                        key={`${index}-${item}`}
                                        initial={{ opacity: 0, y: 20 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ delay: index * 0.08 }}
                                        className="rounded-2xl border border-white/10 bg-white/[0.03] p-7"
                                    >
                                        <span className="text-sm font-bold text-[#D99A45]">
                                            0{index + 1}
                                        </span>

                                        <p className="mt-5 leading-7 text-white/70">
                                            {item}
                                        </p>
                                    </motion.div>
                                ))}
                            </div>
                        </div>
                    </section>
                )}

                {/* FEATURES */}
                {project.features?.length > 0 && (
                    <section className="px-6 py-24 md:px-12">
                        <div className="mx-auto max-w-7xl">
                            <div className="flex items-center gap-3">
                                <FiLayers className="text-2xl text-[#D99A45]" />

                                <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#D99A45]">
                                    Key Elements
                                </span>
                            </div>

                            <h2 className="mt-4 text-3xl font-bold md:text-5xl">
                                What's included in the concept?
                            </h2>

                            <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                                {project.features.map((feature, index) => (
                                    <div
                                        key={`${index}-${feature}`}
                                        className="flex items-start gap-4 rounded-xl border border-white/10 bg-[#171A1C] p-5"
                                    >
                                        <FiCheckCircle className="mt-1 shrink-0 text-xl text-[#D99A45]" />

                                        <p className="leading-7 text-white/65">{feature}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </section>
                )}

                {/* PROCESS */}
                {project.process?.length > 0 && (
                    <section className="border-y border-white/10 bg-[#151719] px-6 py-24 md:px-12">
                        <div className="mx-auto max-w-7xl">
                            <div className="flex items-center gap-3">
                                <FiSettings className="text-2xl text-[#D99A45]" />

                                <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#D99A45]">
                                    Creative Process
                                </span>
                            </div>

                            <h2 className="mt-4 text-3xl font-bold md:text-5xl">
                                From idea to direction.
                            </h2>

                            <div className="mt-12 grid gap-6 md:grid-cols-2">
                                {project.process.map((step, index) => {
                                    const title =
                                        typeof step === "string" ? step : step.title;

                                    const description =
                                        typeof step === "string" ? "" : step.description;

                                    return (
                                        <div
                                            key={`${index}-${title}`}
                                            className="rounded-2xl border border-white/10 bg-white/[0.03] p-7"
                                        >
                                            <span className="text-sm font-bold text-[#D99A45]">
                                                STEP 0{index + 1}
                                            </span>

                                            <h3 className="mt-4 text-xl font-bold">{title}</h3>

                                            {description && (
                                                <p className="mt-3 leading-7 text-white/50">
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

                {/* RELATED SERVICES */}
                {project.services?.length > 0 && (
                    <section className="px-6 py-24 md:px-12">
                        <div className="mx-auto max-w-7xl">
                            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#D99A45]">
                                Related Services
                            </span>

                            <h2 className="mt-4 text-3xl font-bold md:text-4xl">
                                Areas connected to this concept.
                            </h2>

                            <div className="mt-8 flex flex-wrap gap-3">
                                {project.services.map((service) => (
                                    <span
                                        key={service}
                                        className="rounded-full border border-[#D99A45]/30 bg-[#D99A45]/5 px-5 py-3 text-sm text-white/70"
                                    >
                                        {service}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </section>
                )}

                {/* CONCEPT DISCLAIMER */}
                <section className="px-6 pb-10 md:px-12">
                    <div className="mx-auto max-w-7xl rounded-2xl border border-white/10 bg-white/[0.03] p-6">
                        <p className="text-sm leading-7 text-white/45">
                            <strong className="text-white/70">Concept showcase:</strong>{" "}
                            This page presents an illustrative creative concept developed
                            to demonstrate SAATHORA's approach. It should not be
                            interpreted as a completed client project, verified campaign
                            result or client testimonial.
                        </p>
                    </div>
                </section>

                {/* CTA */}
                <section className="px-6 py-20 text-center md:px-12 md:py-28">
                    <div className="mx-auto max-w-3xl">
                        <h2 className="text-3xl font-bold leading-tight md:text-5xl">
                            Have a similar idea in mind?
                            <span className="block text-[#D99A45]">
                                Let's build it together.
                            </span>
                        </h2>

                        <p className="mt-6 leading-8 text-white/50">
                            Let's discuss your business goals and create a digital
                            direction that supports your next step.
                        </p>

                        <Link
                            to="/contact"
                            className="mt-9 inline-flex items-center gap-3 rounded-full bg-[#D99A45] px-8 py-4 font-bold text-[#101214] transition hover:bg-[#E8B36F]"
                        >
                            Discuss Your Project
                            <FiArrowUpRight size={19} />
                        </Link>

                        <div>
                            <Link
                                to="/portfolio"
                                className="mt-7 inline-flex items-center gap-2 text-sm text-white/45 transition hover:text-[#D99A45]"
                            >
                                <FiArrowLeft />
                                Explore More Concepts
                            </Link>
                        </div>
                    </div>
                </section>
            </main>
        </>
    );
}

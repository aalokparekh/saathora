
import { useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { ReactTyped } from "react-typed";
import {
    FiArrowUpRight,
    FiLayers,
    FiTarget,
    FiZap,
    FiGlobe,
    FiTrendingUp,
    FiInstagram,
} from "react-icons/fi";

import SEO from "../components/SEO";
import { projects } from "../data/projects";

const categories = [
    "All",
    "Web Design",
    "Social Media",
    "Advertising",
    "AI & Automation",
    "Branding",
    "Local SEO",
];

const categoryIcons = {
    "Web Design": FiGlobe,
    "Social Media": FiInstagram,
    Advertising: FiTarget,
    "AI & Automation": FiZap,
    Branding: FiLayers,
    "Local SEO": FiTrendingUp,
};

export default function Portfolio() {
    const [activeCategory, setActiveCategory] = useState("All");

    const filteredProjects =
        activeCategory === "All"
            ? projects
            : projects.filter(
                (project) => project.category === activeCategory
            );

    return (
        <>
            <SEO
                title="Our Portfolio | Digital Marketing & Creative Concepts | SAATHORA"
                description="Explore SAATHORA's creative portfolio concepts across website design, social media, digital advertising, branding, AI automation and local SEO."
                canonical="https://www.yourdomain.com/portfolio"
            />

            <main className="overflow-hidden bg-[#101214] text-[#F5F2EA]">
                {/* HERO */}
                <section className="relative px-6 pb-24 pt-32 md:px-12 md:pb-32 md:pt-40">
                    <div className="absolute right-[-100px] top-10 h-80 w-80 rounded-full bg-[#D99A45]/10 blur-[120px]" />

                    <div className="relative mx-auto max-w-7xl">
                        <motion.div
                            initial={{ opacity: 0, y: 25 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.7 }}
                        >
                            <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#D99A45]/30 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#D99A45]">
                                <FiLayers />
                                Our Portfolio
                            </span>

                            <h1 className="max-w-5xl text-4xl font-bold leading-tight md:text-6xl lg:text-7xl">
                                Ideas that create
                                <span className="block text-[#D99A45]">
                                    possibilities.
                                </span>
                            </h1>

                            <div className="mt-7 text-xl text-white/60 md:text-2xl">
                                <ReactTyped
                                    strings={[
                                        "Creative digital experiences.",
                                        "Stronger brand identities.",
                                        "Smarter marketing ideas.",
                                        "Better business possibilities.",
                                    ]}
                                    typeSpeed={45}
                                    backSpeed={25}
                                    backDelay={1600}
                                    loop
                                />
                            </div>

                            <p className="mt-7 max-w-2xl text-base leading-8 text-white/55 md:text-lg">
                                Explore creative concepts that demonstrate how strategy,
                                design, marketing and technology can work together to
                                build stronger digital experiences.
                            </p>

                            <a
                                href="#portfolio-work"
                                className="mt-10 inline-flex items-center gap-3 rounded-full bg-[#D99A45] px-7 py-4 font-bold text-[#101214] transition hover:bg-[#E8B36F]"
                            >
                                Explore Our Concepts
                                <FiArrowUpRight size={19} />
                            </a>
                        </motion.div>
                    </div>
                </section>

                {/* INTRO */}
                <section className="border-y border-white/10 bg-[#151719] px-6 py-16 md:px-12">
                    <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-2 md:items-center">
                        <div>
                            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#D99A45]">
                                Creative Thinking
                            </span>

                            <h2 className="mt-4 text-3xl font-bold leading-tight md:text-4xl">
                                Every great project
                                <span className="text-[#D99A45]"> starts with an idea.</span>
                            </h2>
                        </div>

                        <p className="text-base leading-8 text-white/55">
                            Our portfolio showcases conceptual project directions
                            created to demonstrate our approach to digital growth.
                            Each concept highlights a different way businesses can
                            communicate, connect and create meaningful experiences
                            online.
                        </p>
                    </div>
                </section>

                {/* PROJECTS */}
                <section
                    id="portfolio-work"
                    className="px-6 py-24 md:px-12 md:py-32"
                >
                    <div className="mx-auto max-w-7xl">
                        <div className="mb-12 flex flex-col justify-between gap-7 md:flex-row md:items-end">
                            <div>
                                <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#D99A45]">
                                    Selected Concepts
                                </span>

                                <h2 className="mt-4 text-3xl font-bold md:text-5xl">
                                    Explore Our Work
                                </h2>

                                <p className="mt-4 max-w-xl leading-7 text-white/50">
                                    Browse our creative concepts and explore the thinking
                                    behind each project.
                                </p>
                            </div>

                            <span className="text-sm text-white/40">
                                {filteredProjects.length} Concepts
                            </span>
                        </div>

                        {/* FILTERS */}
                        <div className="mb-12 flex flex-wrap gap-3">
                            {categories.map((category) => {
                                const Icon = categoryIcons[category];

                                return (
                                    <button
                                        key={category}
                                        onClick={() => setActiveCategory(category)}
                                        className={`inline-flex items-center gap-2 rounded-full border px-5 py-3 text-sm font-semibold transition ${activeCategory === category
                                                ? "border-[#D99A45] bg-[#D99A45] text-[#101214]"
                                                : "border-white/10 bg-white/[0.03] text-white/60 hover:border-[#D99A45]/50 hover:text-[#D99A45]"
                                            }`}
                                    >
                                        {Icon && <Icon size={15} />}
                                        {category}
                                    </button>
                                );
                            })}
                        </div>

                        {/* PROJECT CARDS */}
                        <motion.div
                            layout
                            className="grid gap-7 md:grid-cols-2 lg:grid-cols-3"
                        >
                            <AnimatePresence mode="popLayout">
                                {filteredProjects.map((project, index) => (
                                    <motion.article
                                        layout
                                        key={project.slug}
                                        initial={{ opacity: 0, y: 25 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, y: 15 }}
                                        transition={{ duration: 0.35, delay: index * 0.04 }}
                                        className="group overflow-hidden rounded-2xl border border-white/10 bg-[#171A1C] transition duration-300 hover:-translate-y-2 hover:border-[#D99A45]/40"
                                    >
                                        {/* VISUAL PREVIEW */}
                                        <div
                                            className="relative flex aspect-[16/11] items-center justify-center overflow-hidden"
                                            style={{
                                                background: `linear-gradient(135deg, ${project.color || "#252525"}, #101214)`,
                                            }}
                                        >
                                            <div className="absolute inset-0 bg-black/10 transition group-hover:bg-black/0" />

                                            <div className="absolute left-5 top-5 rounded-full border border-white/20 bg-black/20 px-3 py-1.5 text-xs font-semibold text-white/80">
                                                {project.number}
                                            </div>

                                            <div className="relative flex h-28 w-28 items-center justify-center rounded-3xl border border-white/20 bg-white/10 text-6xl shadow-2xl backdrop-blur-md transition duration-500 group-hover:scale-110">
                                                {project.icon}
                                            </div>

                                            <span className="absolute bottom-5 left-5 rounded-full bg-black/30 px-3 py-1.5 text-xs font-medium text-white/80 backdrop-blur">
                                                {project.type || "Concept Showcase"}
                                            </span>
                                        </div>

                                        {/* CARD CONTENT */}
                                        <div className="p-6">
                                            <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#D99A45]">
                                                {project.category}
                                            </span>

                                            <h3 className="mt-3 text-xl font-bold transition group-hover:text-[#D99A45]">
                                                {project.title}
                                            </h3>

                                            <p className="mt-3 min-h-[72px] text-sm leading-7 text-white/50">
                                                {project.description}
                                            </p>

                                            {project.tags?.length > 0 && (
                                                <div className="mt-5 flex flex-wrap gap-2">
                                                    {project.tags.map((tag) => (
                                                        <span
                                                            key={tag}
                                                            className="rounded-full border border-white/10 px-3 py-1 text-xs text-white/45"
                                                        >
                                                            {tag}
                                                        </span>
                                                    ))}
                                                </div>
                                            )}

                                            <div className="mt-6 border-t border-white/10 pt-5">
                                                <Link
                                                    to={`/portfolio/${project.slug}`}
                                                    aria-label={`Explore ${project.title} concept`}
                                                    className="inline-flex items-center gap-2 text-sm font-bold text-[#D99A45] transition hover:gap-3 hover:text-[#E8B36F]"
                                                >
                                                    Explore Concept
                                                    <FiArrowUpRight size={18} />
                                                </Link>
                                            </div>
                                        </div>
                                    </motion.article>
                                ))}
                            </AnimatePresence>
                        </motion.div>

                        {filteredProjects.length === 0 && (
                            <p className="py-16 text-center text-white/50">
                                No concepts found in this category.
                            </p>
                        )}

                        <p className="mt-10 text-center text-xs leading-6 text-white/35">
                            Portfolio concepts are illustrative demonstrations of
                            SAATHORA's creative approach and are not presented as
                            completed client projects.
                        </p>
                    </div>
                </section>

                {/* CREATIVE APPROACH */}
                <section className="border-y border-white/10 bg-[#151719] px-6 py-24 md:px-12">
                    <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-2 md:items-center">
                        <div>
                            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#D99A45]">
                                Our Approach
                            </span>

                            <h2 className="mt-4 text-3xl font-bold leading-tight md:text-5xl">
                                Creativity with a
                                <span className="text-[#D99A45]"> clear purpose.</span>
                            </h2>

                            <p className="mt-6 leading-8 text-white/55">
                                We believe good creative work should do more than look
                                attractive. It should communicate clearly, support
                                business goals and create better experiences for
                                customers.
                            </p>
                        </div>

                        <div className="grid gap-4 sm:grid-cols-2">
                            {[
                                {
                                    icon: FiTarget,
                                    title: "Strategy First",
                                    text: "Start with clear business objectives.",
                                },
                                {
                                    icon: FiLayers,
                                    title: "Thoughtful Design",
                                    text: "Create meaningful digital experiences.",
                                },
                                {
                                    icon: FiZap,
                                    title: "Smart Technology",
                                    text: "Use automation to simplify workflows.",
                                },
                                {
                                    icon: FiTrendingUp,
                                    title: "Growth Mindset",
                                    text: "Focus on practical business opportunities.",
                                },
                            ].map((item) => {
                                const Icon = item.icon;

                                return (
                                    <div
                                        key={item.title}
                                        className="rounded-2xl border border-white/10 bg-white/[0.03] p-6"
                                    >
                                        <Icon className="text-2xl text-[#D99A45]" />

                                        <h3 className="mt-5 font-bold">{item.title}</h3>

                                        <p className="mt-2 text-sm leading-6 text-white/45">
                                            {item.text}
                                        </p>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </section>

                {/* CTA */}
                <section className="px-6 py-24 text-center md:px-12 md:py-32">
                    <div className="mx-auto max-w-3xl">
                        <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#D99A45]">
                            Have a Project in Mind?
                        </span>

                        <h2 className="mt-5 text-3xl font-bold leading-tight md:text-5xl">
                            Let's build something
                            <span className="text-[#D99A45]"> meaningful together.</span>
                        </h2>

                        <p className="mx-auto mt-6 max-w-xl leading-8 text-white/50">
                            Tell us about your business goals. Let's explore how
                            marketing, design and technology can help move your
                            business forward.
                        </p>

                        <Link
                            to="/contact"
                            className="mt-9 inline-flex items-center gap-3 rounded-full bg-[#D99A45] px-8 py-4 font-bold text-[#101214] transition hover:bg-[#E8B36F]"
                        >
                            Start a Conversation
                            <FiArrowUpRight size={19} />
                        </Link>
                    </div>
                </section>
            </main>
        </>
    );
}

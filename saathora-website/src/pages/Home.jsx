
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ReactTyped } from "react-typed";

import {
    FiArrowUpRight,
    FiTarget,
    FiGlobe,
    FiCpu,
    FiTrendingUp,
    FiInstagram,
    FiSearch,
    FiZap,
    FiCheckCircle,
} from "react-icons/fi";

import SEO from "../components/SEO";

const services = [
    {
        number: "01",
        icon: FiTarget,
        title: "Digital Advertising",
        description:
            "Reach the right audience with strategic Google Ads and Meta Ads campaigns built around your business goals.",
        tags: ["Google Ads", "Meta Ads", "Lead Generation"],
        link: "/services/google-meta-ads",
    },
    {
        number: "02",
        icon: FiGlobe,
        title: "Website Development",
        description:
            "Build a powerful digital presence with modern, responsive websites that turn visitors into potential customers.",
        tags: ["Business Websites", "Landing Pages", "UI/UX"],
        link: "/services/website-development",
    },
    {
        number: "03",
        icon: FiInstagram,
        title: "Social Media Growth",
        description:
            "Create a consistent brand presence with content planning, creative posts, reels and social media management.",
        tags: ["Content Creation", "Social Media", "Reels"],
        link: "/services/social-media-management",
    },
    {
        number: "04",
        icon: FiCpu,
        title: "AI & Automation",
        description:
            "Make everyday business workflows smarter with practical AI tools and automation solutions.",
        tags: ["AI Marketing", "Automation", "AI Content"],
        link: "/services/ai-automation",
    },
    {
        number: "05",
        icon: FiSearch,
        title: "Local SEO",
        description:
            "Improve your local visibility through Google Business Profile optimisation and local search strategies.",
        tags: ["Google Business", "Local SEO", "Reviews"],
        link: "/services/local-seo",
    },
    {
        number: "06",
        icon: FiTrendingUp,
        title: "Business Growth Strategy",
        description:
            "Bring your marketing, offers and customer journey together with a practical growth-focused approach.",
        tags: ["Growth Strategy", "Offers", "Sales"],
        link: "/contact",
    },
];

const fadeUp = {
    hidden: { opacity: 0, y: 35 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.65, ease: "easeOut" },
    },
};

export default function Home() {
    return (
        <>
            <SEO
                title="Digital Marketing, Web Development & AI Agency in Surat"
                description="SAATHORA helps businesses grow through Google Ads, Meta Ads, website development, social media management, local SEO and AI automation in Surat, Gujarat."
            />

            {/* HERO SECTION */}
            <section className="relative isolate overflow-hidden bg-[#101214] text-white">
                {/* Background glow */}
                <div className="pointer-events-none absolute -right-40 top-0 -z-10 h-[500px] w-[500px] rounded-full bg-[#D99A45]/10 blur-[130px]" />
                <div className="pointer-events-none absolute -left-40 bottom-0 -z-10 h-[350px] w-[350px] rounded-full bg-[#D99A45]/10 blur-[120px]" />

                <div className="mx-auto grid min-h-[720px] max-w-7xl items-center gap-16 px-5 py-24 lg:grid-cols-[1.15fr_0.85fr] lg:py-28">

                    {/* LEFT CONTENT */}
                    <motion.div
                        initial="hidden"
                        animate="visible"
                        variants={fadeUp}
                    >
                        <div className="mb-8 inline-flex items-center gap-3 rounded-full border border-[#D99A45]/30 bg-[#D99A45]/10 px-4 py-2">
                            <span className="h-2 w-2 animate-pulse rounded-full bg-[#D99A45]" />
                            <span className="text-xs font-semibold tracking-[0.18em] text-[#E5B873]">
                                YOUR DIGITAL GROWTH PARTNER
                            </span>
                        </div>

                        <h1 className="max-w-4xl text-5xl font-extrabold leading-[1.12] tracking-tight sm:text-6xl lg:text-[76px]">
                            We help your business
                            <span className="mt-3 block text-[#D99A45]">
                                <ReactTyped
                                    strings={[
                                        "Grow.",
                                        "Connect.",
                                        "Scale.",
                                        "Succeed.",
                                    ]}
                                    typeSpeed={75}
                                    backSpeed={45}
                                    backDelay={1400}
                                    loop
                                    showCursor
                                    cursorChar="|"
                                />
                            </span>
                        </h1>

                        <p className="mt-8 max-w-xl text-base leading-8 text-gray-400 md:text-lg">
                            Digital marketing, creative websites and intelligent
                            automation — brought together to help your business
                            move forward with confidence.
                        </p>

                        <div className="mt-10 flex flex-col gap-4 sm:flex-row">
                            <Link
                                to="/contact"
                                className="group inline-flex items-center justify-center gap-3 rounded-md bg-[#D99A45] px-7 py-4 font-bold text-[#111315] transition-all duration-300 hover:-translate-y-1 hover:bg-[#E8B66F]"
                            >
                                Let's Build Together
                                <FiArrowUpRight className="text-xl transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                            </Link>

                            <Link
                                to="/services"
                                className="inline-flex items-center justify-center gap-3 rounded-md border border-white/20 px-7 py-4 font-semibold text-white transition-all hover:border-[#D99A45] hover:text-[#D99A45]"
                            >
                                Explore Our Services
                                <FiArrowUpRight />
                            </Link>
                        </div>

                        <div className="mt-14 flex flex-wrap items-center gap-x-8 gap-y-4 border-t border-white/10 pt-7">
                            <div>
                                <p className="text-xs tracking-widest text-gray-500">
                                    OUR APPROACH
                                </p>
                                <p className="mt-2 text-sm font-semibold text-gray-200">
                                    Strategy First. Growth Always.
                                </p>
                            </div>

                            <div className="hidden h-10 w-px bg-white/10 sm:block" />

                            <div>
                                <p className="text-xs tracking-widest text-gray-500">
                                    OUR PROMISE
                                </p>
                                <p className="mt-2 text-sm font-semibold text-gray-200">
                                    Together, We Build Better.
                                </p>
                            </div>
                        </div>
                    </motion.div>

                    {/* RIGHT CREATIVE VISUAL */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.88 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.9, delay: 0.2 }}
                        className="relative mx-auto flex min-h-[440px] w-full max-w-[520px] items-center justify-center"
                    >
                        <div className="absolute h-[340px] w-[340px] rounded-full border border-[#D99A45]/20 sm:h-[420px] sm:w-[420px]" />

                        <div className="absolute h-[270px] w-[270px] rounded-full border border-dashed border-[#D99A45]/30 sm:h-[340px] sm:w-[340px]" />

                        <div className="absolute h-64 w-64 rounded-full bg-[#D99A45]/20 blur-[90px]" />

                        {/* Main brand card */}
                        <div className="relative z-10 w-[290px] rounded-2xl border border-[#D99A45]/30 bg-[#191B1D]/90 p-7 shadow-2xl shadow-black/50 backdrop-blur-xl sm:w-[340px]">
                            <div className="flex items-center justify-between">
                                <span className="text-xs tracking-[0.2em] text-gray-400">
                                    SAATHORA
                                </span>
                                <FiZap className="text-xl text-[#D99A45]" />
                            </div>

                            <div className="my-8 flex h-36 items-center justify-center rounded-xl border border-[#D99A45]/20 bg-gradient-to-br from-[#D99A45]/20 via-[#D99A45]/5 to-transparent">
                                <span className="text-8xl font-black tracking-tighter text-[#D99A45]">
                                    S
                                </span>
                            </div>

                            <p className="text-xs tracking-widest text-gray-500">
                                THE GROWTH PARTNERSHIP
                            </p>

                            <h2 className="mt-3 text-2xl font-bold">
                                Think Better.
                                <br />
                                <span className="text-[#D99A45]">
                                    Grow Together.
                                </span>
                            </h2>

                            <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-5">
                                <span className="text-xs text-gray-400">
                                    Marketing × Technology
                                </span>
                                <FiArrowUpRight className="text-xl text-[#D99A45]" />
                            </div>
                        </div>

                        {/* Floating cards */}
                        <motion.div
                            animate={{ y: [0, -12, 0] }}
                            transition={{ duration: 4, repeat: Infinity }}
                            className="absolute -left-1 top-12 z-20 rounded-xl border border-white/10 bg-[#202326] p-4 shadow-xl sm:-left-4"
                        >
                            <FiTrendingUp className="text-2xl text-[#D99A45]" />
                            <p className="mt-2 text-xs font-bold text-white">
                                Smarter Growth
                            </p>
                        </motion.div>

                        <motion.div
                            animate={{ y: [0, 12, 0] }}
                            transition={{ duration: 4.5, repeat: Infinity }}
                            className="absolute -right-1 bottom-12 z-20 rounded-xl border border-white/10 bg-[#202326] p-4 shadow-xl sm:-right-3"
                        >
                            <FiCheckCircle className="text-2xl text-[#D99A45]" />
                            <p className="mt-2 text-xs font-bold text-white">
                                Better Together
                            </p>
                        </motion.div>
                    </motion.div>
                </div>

                <div className="border-t border-white/10">
                    <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-5 py-6">
                        <p className="text-xs tracking-[0.2em] text-gray-500">
                            STRATEGY
                        </p>
                        <span className="text-[#D99A45]">✦</span>
                        <p className="text-xs tracking-[0.2em] text-gray-500">
                            CREATIVITY
                        </p>
                        <span className="text-[#D99A45]">✦</span>
                        <p className="text-xs tracking-[0.2em] text-gray-500">
                            TECHNOLOGY
                        </p>
                        <span className="text-[#D99A45]">✦</span>
                        <p className="text-xs tracking-[0.2em] text-gray-500">
                            PARTNERSHIP
                        </p>
                    </div>
                </div>
            </section>

            {/* INTRO SECTION */}
            <section className="bg-[#17191B] px-5 py-24 text-white">
                <motion.div
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.2 }}
                    variants={fadeUp}
                    className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-2"
                >
                    <div>
                        <p className="text-xs font-bold tracking-[0.2em] text-[#D99A45]">
                            NOT JUST ANOTHER AGENCY
                        </p>

                        <h2 className="mt-6 text-4xl font-bold leading-tight md:text-6xl">
                            Your business deserves
                            <span className="text-[#D99A45]">
                                {" "}a partner.
                            </span>
                        </h2>
                    </div>

                    <div className="flex flex-col justify-center">
                        <p className="text-base leading-8 text-gray-400">
                            We believe meaningful growth happens when the right
                            strategy, creativity and technology work together.
                            That's why SAATHORA focuses on understanding your
                            business first — then building solutions around it.
                        </p>

                        <Link
                            to="/about"
                            className="mt-8 inline-flex items-center gap-3 font-bold text-[#D99A45] hover:gap-5"
                        >
                            Discover Our Approach
                            <FiArrowUpRight />
                        </Link>
                    </div>
                </motion.div>
            </section>

            {/* SERVICES SECTION */}
            <section className="bg-[#101214] px-5 py-28 text-white">
                <div className="mx-auto max-w-7xl">

                    <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
                        <div>
                            <p className="text-xs font-bold tracking-[0.2em] text-[#D99A45]">
                                WHAT WE BRING TOGETHER
                            </p>

                            <h2 className="mt-5 max-w-2xl text-4xl font-bold md:text-6xl">
                                Everything your business needs to
                                <span className="text-[#D99A45]"> move forward.</span>
                            </h2>
                        </div>

                        <Link
                            to="/services"
                            className="inline-flex items-center gap-2 font-semibold text-[#D99A45]"
                        >
                            View All Services <FiArrowUpRight />
                        </Link>
                    </div>

                    <div className="mt-16 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                        {services.map((service, index) => {
                            const Icon = service.icon;

                            return (
                                <motion.article
                                    key={service.number}
                                    initial={{ opacity: 0, y: 30 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true, amount: 0.15 }}
                                    transition={{ duration: 0.5, delay: index * 0.08 }}
                                    whileHover={{ y: -7 }}
                                    className="group flex flex-col border border-white/10 bg-[#17191B] p-7 transition-colors duration-300 hover:border-[#D99A45]/60"
                                >
                                    <div className="flex items-center justify-between">
                                        <span className="text-sm tracking-widest text-gray-500">
                                            {service.number}
                                        </span>

                                        <Icon className="text-3xl text-[#D99A45] transition-transform group-hover:scale-110" />
                                    </div>

                                    <h3 className="mt-9 text-2xl font-bold">
                                        {service.title}
                                    </h3>

                                    <p className="mt-4 flex-1 text-sm leading-7 text-gray-400">
                                        {service.description}
                                    </p>

                                    <div className="mt-6 flex flex-wrap gap-2">
                                        {service.tags.map((tag) => (
                                            <span
                                                key={tag}
                                                className="rounded-full border border-white/10 px-3 py-1 text-[10px] text-gray-400"
                                            >
                                                {tag}
                                            </span>
                                        ))}
                                    </div>

                                    <Link
                                        to={service.link}
                                        className="mt-8 flex items-center justify-between border-t border-white/10 pt-5 text-sm font-semibold text-[#D99A45]"
                                    >
                                        Explore Service
                                        <FiArrowUpRight className="text-xl transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                                    </Link>
                                </motion.article>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* PROCESS SECTION */}
            <section className="bg-[#17191B] px-5 py-24 text-white">
                <div className="mx-auto max-w-7xl">
                    <p className="text-xs font-bold tracking-[0.2em] text-[#D99A45]">
                        HOW WE WORK
                    </p>

                    <h2 className="mt-5 max-w-2xl text-4xl font-bold md:text-6xl">
                        A better way to
                        <span className="text-[#D99A45]"> grow together.</span>
                    </h2>

                    <div className="mt-16 grid gap-10 md:grid-cols-3">
                        {[
                            {
                                no: "01",
                                title: "Understand",
                                text: "We learn about your business, customers and goals before suggesting solutions.",
                            },
                            {
                                no: "02",
                                title: "Strategise",
                                text: "We create a practical plan that connects the right marketing and technology.",
                            },
                            {
                                no: "03",
                                title: "Build & Improve",
                                text: "We execute, review and improve the work as your business evolves.",
                            },
                        ].map((step) => (
                            <div key={step.no} className="border-t border-[#D99A45]/50 pt-7">
                                <p className="text-sm tracking-widest text-[#D99A45]">
                                    STEP {step.no}
                                </p>
                                <h3 className="mt-5 text-2xl font-bold">
                                    {step.title}
                                </h3>
                                <p className="mt-4 leading-7 text-gray-400">
                                    {step.text}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* FINAL CTA */}
            <section className="relative overflow-hidden bg-[#101214] px-5 py-28 text-center text-white">
                <div className="absolute left-1/2 top-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#D99A45]/10 blur-[100px]" />

                <motion.div
                    initial={{ opacity: 0, y: 25 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="relative mx-auto max-w-4xl"
                >
                    <p className="text-xs font-bold tracking-[0.2em] text-[#D99A45]">
                        YOUR NEXT CHAPTER STARTS HERE
                    </p>

                    <h2 className="mt-7 text-4xl font-extrabold leading-tight md:text-7xl">
                        Let's build
                        <span className="text-[#D99A45]"> something better.</span>
                    </h2>

                    <p className="mx-auto mt-7 max-w-xl leading-8 text-gray-400">
                        Have a business idea, a growth challenge or a project in mind?
                        Let's talk about what we can build together.
                    </p>

                    <Link
                        to="/contact"
                        className="mt-10 inline-flex items-center gap-3 rounded-md bg-[#D99A45] px-8 py-4 font-bold text-black transition hover:-translate-y-1 hover:bg-[#E8B66F]"
                    >
                        Start a Conversation
                        <FiArrowUpRight className="text-xl" />
                    </Link>

                    <p className="mt-8 text-sm tracking-widest text-gray-500">
                        SAATHORA — TOGETHER, WE BUILD BETTER.
                    </p>
                </motion.div>
            </section>
        </>
    );
}

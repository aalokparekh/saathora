
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ReactTyped } from "react-typed";
import {
    FiArrowUpRight,
    FiTarget,
    FiUsers,
    FiTrendingUp,
    FiZap,
} from "react-icons/fi";

import SEO from "../components/SEO";
import { services } from "../data/services";

const benefits = [
    {
        icon: <FiTarget />,
        title: "Strategy with Purpose",
        description:
            "We understand your business goals and create marketing strategies around what matters most.",
    },
    {
        icon: <FiZap />,
        title: "Smarter Technology",
        description:
            "We use modern tools, AI and automation to simplify processes and improve efficiency.",
    },
    {
        icon: <FiUsers />,
        title: "A Partner, Not Just an Agency",
        description:
            "We believe in clear communication, ongoing support and long-term business relationships.",
    },
    {
        icon: <FiTrendingUp />,
        title: "Built for Sustainable Growth",
        description:
            "Our focus is on building a stronger digital foundation for your business over time.",
    },
];

const process = [
    {
        number: "01",
        title: "Understand",
        description:
            "We learn about your business, audience, challenges and goals.",
    },
    {
        number: "02",
        title: "Plan",
        description:
            "We create a practical strategy based on your needs and priorities.",
    },
    {
        number: "03",
        title: "Execute",
        description:
            "We implement campaigns, websites, content and automation solutions.",
    },
    {
        number: "04",
        title: "Improve",
        description:
            "We review performance, identify opportunities and refine the approach.",
    },
];

export default function Services() {
    return (
        <>
            <SEO
                title="Our Services | Digital Marketing, AI & Automation"
                description="Explore SAATHORA's digital marketing, website development, social media management, Google Business Profile, AI automation and business growth services."
            />

            <main className="overflow-hidden bg-[#101214] text-[#F5F2EA]">
                {/* HERO */}
                <section className="relative px-6 pb-24 pt-32 md:px-12 md:pb-32 md:pt-40">
                    <div className="pointer-events-none absolute -right-32 top-10 h-96 w-96 rounded-full bg-[#D99A45]/10 blur-[120px]" />

                    <div className="relative mx-auto max-w-7xl">
                        <motion.div
                            initial={{ opacity: 0, y: 25 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.7 }}
                            className="max-w-4xl"
                        >
                            <span className="mb-6 inline-block rounded-full border border-[#D99A45]/30 px-4 py-2 text-xs font-semibold uppercase tracking-[0.25em] text-[#D99A45]">
                                What We Do
                            </span>

                            <h1 className="text-4xl font-bold leading-[1.12] tracking-tight md:text-6xl lg:text-7xl">
                                The right solutions
                                <br />
                                for your business
                                <span className="text-[#D99A45]"> growth.</span>
                            </h1>

                            <div className="mt-6 min-h-[40px] text-xl font-medium text-[#D99A45] md:text-2xl">
                                <ReactTyped
                                    strings={[
                                        "Better marketing.",
                                        "Smarter business.",
                                        "Meaningful connections.",
                                        "A stronger digital presence.",
                                    ]}
                                    typeSpeed={45}
                                    backSpeed={25}
                                    backDelay={1500}
                                    loop
                                />
                            </div>

                            <p className="mt-7 max-w-2xl text-base leading-8 text-[#A9A59E] md:text-lg">
                                From digital marketing and website development to AI-powered
                                automation, we bring the right people, strategies and
                                technology together to help your business move forward.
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
                                    href="#all-services"
                                    className="rounded-full border border-white/15 px-7 py-4 font-semibold transition hover:border-[#D99A45] hover:text-[#D99A45]"
                                >
                                    Explore Services
                                </a>
                            </div>
                        </motion.div>

                        <div className="mt-20 grid grid-cols-2 gap-4 border-t border-white/10 pt-8 md:grid-cols-4">
                            {[
                                "Digital Marketing",
                                "Web Development",
                                "AI & Automation",
                                "Growth Strategy",
                            ].map((item) => (
                                <div
                                    key={item}
                                    className="text-sm font-medium text-[#A9A59E] md:text-base"
                                >
                                    <span className="mr-2 text-[#D99A45]">✦</span>
                                    {item}
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* INTRO */}
                <section className="border-y border-white/10 bg-[#15181A] px-6 py-20 md:px-12 md:py-24">
                    <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-2 md:items-center">
                        <div>
                            <span className="text-xs font-semibold uppercase tracking-[0.25em] text-[#D99A45]">
                                More Than Services
                            </span>

                            <h2 className="mt-5 text-3xl font-bold leading-tight md:text-5xl">
                                Everything your business needs to build a stronger digital
                                presence.
                            </h2>
                        </div>

                        <p className="text-base leading-8 text-[#A9A59E] md:text-lg">
                            Every business has different goals. That's why we don't believe
                            in one-size-fits-all solutions. We combine creativity, marketing
                            expertise and practical technology to build solutions around
                            your business needs.
                        </p>
                    </div>
                </section>

                {/* SERVICES GRID */}
                <section
                    id="all-services"
                    className="px-6 py-24 md:px-12 md:py-32"
                >
                    <div className="mx-auto max-w-7xl">
                        <div className="mb-14 max-w-2xl">
                            <span className="text-xs font-semibold uppercase tracking-[0.25em] text-[#D99A45]">
                                Our Expertise
                            </span>

                            <h2 className="mt-5 text-3xl font-bold md:text-5xl">
                                Services designed to move your business forward.
                            </h2>

                            <p className="mt-5 leading-8 text-[#A9A59E]">
                                Explore our services and discover how we can support your
                                business at every stage of its digital journey.
                            </p>
                        </div>

                        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                            {services.map((service, index) => (
                                <motion.article
                                    key={service.slug}
                                    initial={{ opacity: 0, y: 30 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true, amount: 0.15 }}
                                    transition={{ duration: 0.5, delay: (index % 3) * 0.1 }}
                                    className="group flex h-full flex-col rounded-2xl border border-white/10 bg-[#15181A] p-7 transition duration-300 hover:-translate-y-2 hover:border-[#D99A45]/50 hover:bg-[#191D20] md:p-8"
                                >
                                    <div className="mb-7 flex h-14 w-14 items-center justify-center rounded-xl border border-[#D99A45]/25 bg-[#D99A45]/10 text-2xl text-[#D99A45]">
                                        {service.icon}
                                    </div>

                                    <h3 className="text-xl font-bold transition group-hover:text-[#D99A45]">
                                        {service.title}
                                    </h3>

                                    <p className="mt-3 text-sm font-medium text-[#D99A45]">
                                        {service.tagline}
                                    </p>

                                    <p className="mt-4 flex-1 text-sm leading-7 text-[#A9A59E]">
                                        {service.description}
                                    </p>

                                    <Link
                                        to={`/services/${service.slug}`}
                                        className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-[#F5F2EA] transition group-hover:text-[#D99A45]"
                                    >
                                        Explore Service
                                        <FiArrowUpRight className="transition group-hover:translate-x-1 group-hover:-translate-y-1" />
                                    </Link>
                                </motion.article>
                            ))}
                        </div>
                    </div>
                </section>

                {/* WHY SAATHORA */}
                <section className="bg-[#15181A] px-6 py-24 md:px-12 md:py-32">
                    <div className="mx-auto max-w-7xl">
                        <div className="mx-auto mb-16 max-w-3xl text-center">
                            <span className="text-xs font-semibold uppercase tracking-[0.25em] text-[#D99A45]">
                                The SAATHORA Approach
                            </span>

                            <h2 className="mt-5 text-3xl font-bold md:text-5xl">
                                Why work with us?
                            </h2>

                            <p className="mt-5 leading-8 text-[#A9A59E]">
                                We bring strategy, creativity and technology together while
                                keeping your business goals at the centre of every decision.
                            </p>
                        </div>

                        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
                            {benefits.map((benefit, index) => (
                                <motion.div
                                    key={benefit.title}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: index * 0.1 }}
                                >
                                    <div className="mb-5 text-3xl text-[#D99A45]">
                                        {benefit.icon}
                                    </div>

                                    <h3 className="text-lg font-bold">{benefit.title}</h3>

                                    <p className="mt-3 text-sm leading-7 text-[#A9A59E]">
                                        {benefit.description}
                                    </p>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* PROCESS */}
                <section className="px-6 py-24 md:px-12 md:py-32">
                    <div className="mx-auto max-w-7xl">
                        <div className="mb-16 max-w-2xl">
                            <span className="text-xs font-semibold uppercase tracking-[0.25em] text-[#D99A45]">
                                How We Work
                            </span>

                            <h2 className="mt-5 text-3xl font-bold md:text-5xl">
                                A clear process. A shared vision.
                            </h2>

                            <p className="mt-5 leading-8 text-[#A9A59E]">
                                Good work starts with understanding. We follow a simple,
                                collaborative process to turn business goals into practical
                                action.
                            </p>
                        </div>

                        <div className="grid gap-8 md:grid-cols-4">
                            {process.map((step) => (
                                <div
                                    key={step.number}
                                    className="border-t border-[#D99A45]/40 pt-6"
                                >
                                    <span className="text-4xl font-bold text-[#D99A45]/60">
                                        {step.number}
                                    </span>

                                    <h3 className="mt-5 text-xl font-bold">{step.title}</h3>

                                    <p className="mt-3 text-sm leading-7 text-[#A9A59E]">
                                        {step.description}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* CTA */}
                <section className="px-6 pb-24 md:px-12 md:pb-32">
                    <div className="relative mx-auto max-w-7xl overflow-hidden rounded-3xl border border-[#D99A45]/25 bg-[#191D20] px-7 py-16 text-center md:px-16 md:py-24">
                        <div className="pointer-events-none absolute left-1/2 top-0 h-64 w-64 -translate-x-1/2 rounded-full bg-[#D99A45]/10 blur-[100px]" />

                        <div className="relative">
                            <span className="text-xs font-semibold uppercase tracking-[0.25em] text-[#D99A45]">
                                Let's Build Together
                            </span>

                            <h2 className="mx-auto mt-6 max-w-3xl text-3xl font-bold leading-tight md:text-5xl">
                                Have a business goal in mind?
                                <span className="text-[#D99A45]">
                                    {" "}Let's make it happen.
                                </span>
                            </h2>

                            <p className="mx-auto mt-6 max-w-xl leading-8 text-[#A9A59E]">
                                Tell us where you want your business to go. Let's explore the
                                right strategy and build something meaningful together.
                            </p>

                            <Link
                                to="/contact"
                                className="mt-9 inline-flex items-center gap-3 rounded-full bg-[#D99A45] px-8 py-4 font-semibold text-[#101214] transition hover:bg-[#E8B36F]"
                            >
                                Start a Conversation
                                <FiArrowUpRight />
                            </Link>
                        </div>
                    </div>
                </section>
            </main>
        </>
    );
}


// import { Link } from "react-router-dom";
// import { motion } from "framer-motion";

// import {
//     FiArrowUpRight,
//     FiHeart,
//     FiTarget,
//     FiUsers,
//     FiTrendingUp,
//     FiShield,
//     FiCompass,
//     FiLayers,
// } from "react-icons/fi";

// import SEO from "../components/SEO";

// const values = [
//     {
//         icon: FiHeart,
//         title: "Partnership First",
//         description:
//             "We believe in working alongside our clients, understanding their challenges and sharing their journey.",
//     },
//     {
//         icon: FiShield,
//         title: "Trust & Transparency",
//         description:
//             "Clear communication, honest recommendations and realistic expectations are at the heart of our work.",
//     },
//     {
//         icon: FiCompass,
//         title: "Creative Thinking",
//         description:
//             "We combine fresh ideas with practical strategies to find meaningful solutions for businesses.",
//     },
//     {
//         icon: FiTrendingUp,
//         title: "Continuous Improvement",
//         description:
//             "We believe good work can always become better through learning, testing and thoughtful improvement.",
//     },
// ];

// const process = [
//     {
//         number: "01",
//         title: "Listen & Understand",
//         description:
//             "We begin by understanding your business, audience, challenges and goals.",
//     },
//     {
//         number: "02",
//         title: "Plan With Purpose",
//         description:
//             "We identify suitable marketing and technology solutions for your needs.",
//     },
//     {
//         number: "03",
//         title: "Create & Execute",
//         description:
//             "We turn the strategy into meaningful campaigns, websites and workflows.",
//     },
//     {
//         number: "04",
//         title: "Review & Improve",
//         description:
//             "We evaluate progress and identify opportunities to improve over time.",
//     },
// ];

// const fadeUp = {
//     hidden: { opacity: 0, y: 30 },
//     visible: {
//         opacity: 1,
//         y: 0,
//         transition: { duration: 0.65 },
//     },
// };

// export default function About() {
//     return (
//         <>
//             <SEO
//                 title="About SAATHORA | Your Digital Growth Partner in Surat"
//                 description="Discover SAATHORA's philosophy, mission and approach to digital marketing, website development and AI automation. Together, We Build Better."
//                 path="/about"
//             />

//             {/* HERO */}
//             <section className="relative isolate overflow-hidden bg-[#101214] px-5 py-28 text-white md:py-36">
//                 <div className="absolute -right-32 -top-20 -z-10 h-96 w-96 rounded-full bg-[#D99A45]/10 blur-[120px]" />

//                 <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2">

//                     <motion.div
//                         initial="hidden"
//                         animate="visible"
//                         variants={fadeUp}
//                     >
//                         <p className="text-xs font-bold tracking-[0.25em] text-[#D99A45]">
//                             GET TO KNOW US
//                         </p>

//                         <h1 className="mt-7 text-5xl font-extrabold leading-tight md:text-7xl">
//                             More than an agency.
//                             <span className="block text-[#D99A45]">
//                                 A partner.
//                             </span>
//                         </h1>

//                         <p className="mt-8 max-w-xl text-base leading-8 text-gray-400">
//                             SAATHORA brings digital marketing, creative thinking
//                             and technology together to help businesses build
//                             stronger connections and move towards meaningful growth.
//                         </p>

//                         <Link
//                             to="/contact"
//                             className="mt-9 inline-flex items-center gap-3 bg-[#D99A45] px-7 py-4 font-bold text-black transition hover:-translate-y-1 hover:bg-[#E8B66F]"
//                         >
//                             Let's Connect <FiArrowUpRight />
//                         </Link>
//                     </motion.div>

//                     <motion.div
//                         initial={{ opacity: 0, scale: 0.85 }}
//                         animate={{ opacity: 1, scale: 1 }}
//                         transition={{ duration: 0.9 }}
//                         className="relative mx-auto flex h-[380px] w-full max-w-[480px] items-center justify-center"
//                     >
//                         <div className="absolute h-[320px] w-[320px] rounded-full border border-[#D99A45]/20 md:h-[390px] md:w-[390px]" />

//                         <div className="absolute h-[250px] w-[250px] rounded-full border border-dashed border-[#D99A45]/40 md:h-[310px] md:w-[310px]" />

//                         <div className="absolute h-64 w-64 rounded-full bg-[#D99A45]/15 blur-[80px]" />

//                         <div className="relative flex h-64 w-64 items-center justify-center rounded-[35%] border border-[#D99A45]/40 bg-gradient-to-br from-[#D99A45]/20 to-[#17191B] shadow-2xl">
//                             <span className="text-[180px] font-black leading-none text-[#D99A45]">
//                                 S
//                             </span>
//                         </div>

//                         <div className="absolute bottom-5 right-0 rounded-xl border border-white/10 bg-[#202326] p-5 shadow-xl">
//                             <p className="text-xs tracking-widest text-gray-400">
//                                 OUR BELIEF
//                             </p>
//                             <p className="mt-2 font-bold text-white">
//                                 Together, We Build Better.
//                             </p>
//                         </div>
//                     </motion.div>
//                 </div>
//             </section>

//             {/* OUR STORY */}
//             <section className="bg-[#17191B] px-5 py-24 text-white">
//                 <motion.div
//                     initial="hidden"
//                     whileInView="visible"
//                     viewport={{ once: true, amount: 0.2 }}
//                     variants={fadeUp}
//                     className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-2"
//                 >
//                     <div>
//                         <p className="text-xs font-bold tracking-[0.2em] text-[#D99A45]">
//                             THE IDEA BEHIND SAATHORA
//                         </p>

//                         <h2 className="mt-6 text-4xl font-bold leading-tight md:text-6xl">
//                             Every business deserves a
//                             <span className="text-[#D99A45]">
//                                 {" "}strong partner.
//                             </span>
//                         </h2>
//                     </div>

//                     <div className="space-y-6 text-base leading-8 text-gray-400">
//                         <p>
//                             SAATHORA is built around a simple belief:
//                             business growth is stronger when the right people,
//                             ideas and tools work together.
//                         </p>

//                         <p>
//                             We bring marketing, website development, social media
//                             and AI-powered solutions under one roof — helping
//                             businesses approach their digital presence with
//                             greater clarity and consistency.
//                         </p>

//                         <p>
//                             Our name is inspired by the idea of
//                             <span className="font-semibold text-[#D99A45]">
//                                 {" "}Saath — togetherness and support.
//                             </span>
//                             It reflects the kind of relationship we want to build
//                             with every client.
//                         </p>
//                     </div>
//                 </motion.div>
//             </section>

//             {/* PHILOSOPHY */}
//             <section className="bg-[#101214] px-5 py-28 text-white">
//                 <div className="mx-auto max-w-7xl">
//                     <div className="mx-auto max-w-3xl text-center">
//                         <p className="text-xs font-bold tracking-[0.2em] text-[#D99A45]">
//                             OUR PHILOSOPHY
//                         </p>

//                         <h2 className="mt-6 text-4xl font-extrabold leading-tight md:text-6xl">
//                             Not just delivering services.
//                             <span className="text-[#D99A45]">
//                                 {" "}Building relationships.
//                             </span>
//                         </h2>

//                         <p className="mt-7 leading-8 text-gray-400">
//                             We don't believe in one-size-fits-all solutions.
//                             Every business has its own story, audience and goals.
//                             Our approach starts with listening and grows through
//                             collaboration.
//                         </p>
//                     </div>

//                     <div className="mt-16 grid gap-5 md:grid-cols-3">
//                         <div className="border border-white/10 bg-[#17191B] p-8">
//                             <FiUsers className="text-3xl text-[#D99A45]" />
//                             <h3 className="mt-6 text-xl font-bold">
//                                 People Before Projects
//                             </h3>
//                             <p className="mt-4 text-sm leading-7 text-gray-400">
//                                 Strong relationships create a better foundation
//                                 for meaningful work.
//                             </p>
//                         </div>

//                         <div className="border border-white/10 bg-[#17191B] p-8">
//                             <FiTarget className="text-3xl text-[#D99A45]" />
//                             <h3 className="mt-6 text-xl font-bold">
//                                 Purpose Before Activity
//                             </h3>
//                             <p className="mt-4 text-sm leading-7 text-gray-400">
//                                 Every action should have a clear reason and
//                                 connect to a business objective.
//                             </p>
//                         </div>

//                         <div className="border border-white/10 bg-[#17191B] p-8">
//                             <FiLayers className="text-3xl text-[#D99A45]" />
//                             <h3 className="mt-6 text-xl font-bold">
//                                 Integration Before Complexity
//                             </h3>
//                             <p className="mt-4 text-sm leading-7 text-gray-400">
//                                 Marketing, creativity and technology work better
//                                 when they support one another.
//                             </p>
//                         </div>
//                     </div>
//                 </div>
//             </section>

//             {/* MISSION & VISION */}
//             <section className="bg-[#17191B] px-5 py-24 text-white">
//                 <div className="mx-auto grid max-w-7xl gap-6 md:grid-cols-2">

//                     <div className="border border-[#D99A45]/30 bg-[#101214] p-9 md:p-12">
//                         <FiCompass className="text-4xl text-[#D99A45]" />

//                         <p className="mt-7 text-xs tracking-[0.2em] text-[#D99A45]">
//                             OUR MISSION
//                         </p>

//                         <h2 className="mt-5 text-3xl font-bold">
//                             Make digital growth more accessible and meaningful.
//                         </h2>

//                         <p className="mt-6 leading-8 text-gray-400">
//                             Our mission is to help businesses use marketing,
//                             technology and automation with greater clarity,
//                             confidence and purpose.
//                         </p>
//                     </div>

//                     <div className="border border-white/10 bg-[#101214] p-9 md:p-12">
//                         <FiTrendingUp className="text-4xl text-[#D99A45]" />

//                         <p className="mt-7 text-xs tracking-[0.2em] text-[#D99A45]">
//                             OUR VISION
//                         </p>

//                         <h2 className="mt-5 text-3xl font-bold">
//                             Become a trusted partner in every stage of growth.
//                         </h2>

//                         <p className="mt-6 leading-8 text-gray-400">
//                             We envision building lasting relationships with
//                             businesses and supporting their evolution through
//                             thoughtful digital solutions.
//                         </p>
//                     </div>

//                 </div>
//             </section>

//             {/* VALUES */}
//             <section className="bg-[#101214] px-5 py-28 text-white">
//                 <div className="mx-auto max-w-7xl">

//                     <p className="text-xs font-bold tracking-[0.2em] text-[#D99A45]">
//                         WHAT GUIDES US
//                     </p>

//                     <h2 className="mt-5 text-4xl font-bold md:text-6xl">
//                         The values behind
//                         <span className="text-[#D99A45]"> our work.</span>
//                     </h2>

//                     <div className="mt-14 grid gap-5 sm:grid-cols-2">
//                         {values.map((value, index) => {
//                             const Icon = value.icon;

//                             return (
//                                 <motion.div
//                                     key={value.title}
//                                     initial={{ opacity: 0, y: 25 }}
//                                     whileInView={{ opacity: 1, y: 0 }}
//                                     viewport={{ once: true }}
//                                     transition={{ delay: index * 0.1 }}
//                                     whileHover={{ y: -5 }}
//                                     className="border border-white/10 bg-[#17191B] p-8 transition-colors hover:border-[#D99A45]/50"
//                                 >
//                                     <Icon className="text-3xl text-[#D99A45]" />

//                                     <h3 className="mt-6 text-xl font-bold">
//                                         {value.title}
//                                     </h3>

//                                     <p className="mt-4 text-sm leading-7 text-gray-400">
//                                         {value.description}
//                                     </p>
//                                 </motion.div>
//                             );
//                         })}
//                     </div>
//                 </div>
//             </section>

//             {/* WORKING PROCESS */}
//             <section className="bg-[#17191B] px-5 py-28 text-white">
//                 <div className="mx-auto max-w-7xl">

//                     <p className="text-xs font-bold tracking-[0.2em] text-[#D99A45]">
//                         OUR WAY OF WORKING
//                     </p>

//                     <h2 className="mt-5 max-w-3xl text-4xl font-bold md:text-6xl">
//                         From understanding your business to
//                         <span className="text-[#D99A45]"> building what's next.</span>
//                     </h2>

//                     <div className="mt-16 grid gap-8 md:grid-cols-4">
//                         {process.map((item) => (
//                             <div
//                                 key={item.number}
//                                 className="border-t border-[#D99A45]/50 pt-7"
//                             >
//                                 <p className="text-sm tracking-widest text-[#D99A45]">
//                                     {item.number}
//                                 </p>

//                                 <h3 className="mt-5 text-xl font-bold">
//                                     {item.title}
//                                 </h3>

//                                 <p className="mt-4 text-sm leading-7 text-gray-400">
//                                     {item.description}
//                                 </p>
//                             </div>
//                         ))}
//                     </div>
//                 </div>
//             </section>

//             {/* FINAL CTA */}
//             <section className="relative overflow-hidden bg-[#101214] px-5 py-28 text-center text-white">
//                 <div className="absolute left-1/2 top-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#D99A45]/10 blur-[100px]" />

//                 <motion.div
//                     initial={{ opacity: 0, y: 25 }}
//                     whileInView={{ opacity: 1, y: 0 }}
//                     viewport={{ once: true }}
//                     className="relative mx-auto max-w-4xl"
//                 >
//                     <p className="text-xs font-bold tracking-[0.2em] text-[#D99A45]">
//                         LET'S BUILD A BETTER FUTURE
//                     </p>

//                     <h2 className="mt-7 text-4xl font-extrabold md:text-6xl">
//                         Your next step starts with
//                         <span className="text-[#D99A45]">
//                             {" "}a conversation.
//                         </span>
//                     </h2>

//                     <p className="mt-7 leading-8 text-gray-400">
//                         Tell us about your business and where you want to go.
//                         Let's explore how we can move forward together.
//                     </p>

//                     <Link
//                         to="/contact"
//                         className="mt-10 inline-flex items-center gap-3 bg-[#D99A45] px-8 py-4 font-bold text-black transition hover:-translate-y-1 hover:bg-[#E8B66F]"
//                     >
//                         Talk to SAATHORA
//                         <FiArrowUpRight />
//                     </Link>
//                 </motion.div>
//             </section>
//         </>
//     );
// }



import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ReactTyped } from "react-typed";
import {
    FiArrowUpRight,
    FiHeart,
    FiTarget,
    FiUsers,
    FiTrendingUp,
    FiShield,
    FiCompass,
    FiLayers,
    FiCheckCircle,
    FiZap,
    FiMessageCircle,
    FiRefreshCw,
} from "react-icons/fi";

import SEO from "../components/SEO";

const fadeUp = {
    hidden: { opacity: 0, y: 35 },
    visible: { opacity: 1, y: 0 },
};

const values = [
    {
        icon: <FiHeart />,
        title: "Partnership First",
        description:
            "We believe in building meaningful relationships and growing together with every business we work with.",
    },
    {
        icon: <FiShield />,
        title: "Trust & Transparency",
        description:
            "Clear communication, honest recommendations and a transparent approach are at the heart of our work.",
    },
    {
        icon: <FiTarget />,
        title: "Creative Thinking",
        description:
            "We combine fresh ideas with practical strategies to help brands communicate and connect better.",
    },
    {
        icon: <FiTrendingUp />,
        title: "Continuous Improvement",
        description:
            "We learn, adapt and improve our strategies as your business and the digital world evolve.",
    },
    {
        icon: <FiUsers />,
        title: "People Matter",
        description:
            "Behind every business is a person with a vision. We value your ideas, goals and journey.",
    },
    {
        icon: <FiZap />,
        title: "Smarter Innovation",
        description:
            "We use modern digital tools, AI and automation to make business processes more efficient.",
    },
];

const process = [
    {
        number: "01",
        icon: <FiMessageCircle />,
        title: "Listen & Understand",
        description:
            "We start by understanding your business, audience, challenges and goals.",
    },
    {
        number: "02",
        icon: <FiCompass />,
        title: "Plan With Purpose",
        description:
            "We create a practical strategy based on your business needs and priorities.",
    },
    {
        number: "03",
        icon: <FiLayers />,
        title: "Create & Execute",
        description:
            "We bring the strategy to life through marketing, websites, content and automation.",
    },
    {
        number: "04",
        icon: <FiRefreshCw />,
        title: "Review & Improve",
        description:
            "We review progress, identify opportunities and refine the approach over time.",
    },
];

export default function About() {
    return (
        <>
            <SEO
                title="About SAATHORA | Your Digital Growth Partner"
                description="Discover SAATHORA, a digital marketing, AI and automation partner helping businesses grow through strategy, creativity and technology."
                path="/about"
            />

            <main className="overflow-hidden bg-[#101214] text-[#F5F2EA]">

                {/* HERO SECTION */}
                <section className="relative flex min-h-[90vh] items-center px-6 pb-20 pt-32 sm:px-10 lg:px-20">
                    <div className="absolute -left-40 top-20 h-96 w-96 rounded-full bg-[#D99A45]/10 blur-[120px]" />
                    <div className="absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-[#D99A45]/10 blur-[120px]" />

                    <div className="relative mx-auto grid w-full max-w-7xl items-center gap-16 lg:grid-cols-2">

                        <motion.div
                            initial="hidden"
                            animate="visible"
                            variants={fadeUp}
                            transition={{ duration: 0.8 }}
                        >
                            <div className="mb-7 inline-flex items-center gap-3 rounded-full border border-[#D99A45]/30 bg-[#D99A45]/10 px-5 py-2">
                                <span className="h-2 w-2 rounded-full bg-[#D99A45]" />
                                <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#D99A45]">
                                    Get to Know SAATHORA
                                </span>
                            </div>

                            <h1 className="text-4xl font-bold leading-[1.12] tracking-tight sm:text-5xl lg:text-7xl">
                                More than an agency.
                                <br />
                                <span className="text-[#D99A45]">
                                    A partner in your{" "}
                                    <ReactTyped
                                        strings={[
                                            "growth.",
                                            "success.",
                                            "journey.",
                                            "digital future.",
                                        ]}
                                        typeSpeed={65}
                                        backSpeed={35}
                                        backDelay={1500}
                                        loop
                                        showCursor
                                    />
                                </span>
                            </h1>

                            <p className="mt-8 max-w-xl text-base leading-8 text-[#A8A49D] sm:text-lg">
                                We bring strategy, creativity, technology and automation
                                together to help businesses move forward with confidence.
                                Your goals matter to us, because we believe better growth
                                begins with working together.
                            </p>

                            <div className="mt-10 flex flex-wrap gap-4">
                                <Link
                                    to="/contact"
                                    className="group inline-flex items-center gap-3 rounded-full bg-[#D99A45] px-7 py-4 font-semibold text-[#101214] transition hover:bg-[#E8AD5C]"
                                >
                                    Let's Work Together
                                    <FiArrowUpRight className="transition group-hover:translate-x-1 group-hover:-translate-y-1" />
                                </Link>

                                <Link
                                    to="/services"
                                    className="rounded-full border border-white/20 px-7 py-4 font-semibold text-[#F5F2EA] transition hover:border-[#D99A45] hover:text-[#D99A45]"
                                >
                                    Explore Our Services
                                </Link>
                            </div>
                        </motion.div>

                        {/* BRAND VISUAL */}
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9, x: 30 }}
                            animate={{ opacity: 1, scale: 1, x: 0 }}
                            transition={{ duration: 1 }}
                            className="relative mx-auto w-full max-w-lg"
                        >
                            <div className="absolute inset-5 rounded-[3rem] bg-[#D99A45]/10 blur-3xl" />

                            <div className="relative flex aspect-square items-center justify-center overflow-hidden rounded-[2.5rem] border border-[#D99A45]/20 bg-gradient-to-br from-[#242321] via-[#17191A] to-[#101214]">
                                <div className="absolute inset-8 rounded-full border border-[#D99A45]/10" />
                                <div className="absolute inset-16 rounded-full border border-[#D99A45]/15" />

                                <div className="relative text-center">
                                    <div className="text-9xl font-black tracking-tighter text-[#D99A45] sm:text-[11rem]">
                                        S<span className="text-[#F5F2EA]">.</span>
                                    </div>
                                    <p className="mt-3 text-sm font-semibold uppercase tracking-[0.4em] text-[#F5F2EA]">
                                        SAATHORA
                                    </p>
                                    <p className="mt-3 text-xs tracking-widest text-[#A8A49D]">
                                        TOGETHER, WE BUILD BETTER.
                                    </p>
                                </div>

                                <motion.div
                                    animate={{ y: [0, -10, 0] }}
                                    transition={{ duration: 4, repeat: Infinity }}
                                    className="absolute left-5 top-10 rounded-2xl border border-white/10 bg-[#222426] p-4 shadow-xl sm:left-8"
                                >
                                    <FiUsers className="mb-2 text-2xl text-[#D99A45]" />
                                    <p className="text-sm font-semibold">Better Together</p>
                                    <p className="text-xs text-[#A8A49D]">Built on partnership</p>
                                </motion.div>

                                <motion.div
                                    animate={{ y: [0, 10, 0] }}
                                    transition={{ duration: 4, repeat: Infinity, delay: 1 }}
                                    className="absolute bottom-10 right-4 rounded-2xl border border-white/10 bg-[#222426] p-4 shadow-xl sm:right-8"
                                >
                                    <FiTrendingUp className="mb-2 text-2xl text-[#D99A45]" />
                                    <p className="text-sm font-semibold">Smarter Growth</p>
                                    <p className="text-xs text-[#A8A49D]">Strategy meets action</p>
                                </motion.div>
                            </div>
                        </motion.div>
                    </div>
                </section>

                {/* OUR STORY */}
                <section className="px-6 py-24 sm:px-10 lg:px-20">
                    <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-2 lg:items-center">

                        <motion.div
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true }}
                            variants={fadeUp}
                            transition={{ duration: 0.7 }}
                        >
                            <p className="mb-5 text-sm font-bold uppercase tracking-[0.25em] text-[#D99A45]">
                                Our Story
                            </p>

                            <h2 className="text-3xl font-bold leading-tight sm:text-5xl">
                                Built on the idea of
                                <span className="text-[#D99A45]"> togetherness.</span>
                            </h2>

                            <p className="mt-7 leading-8 text-[#A8A49D]">
                                SAATHORA comes from the spirit of "Saath" — being together,
                                supporting one another and moving forward as a team.
                                We believe business growth is not just about marketing
                                campaigns or technology. It is about understanding people,
                                solving real challenges and building lasting relationships.
                            </p>

                            <p className="mt-5 leading-8 text-[#A8A49D]">
                                That belief shapes everything we do. We work alongside
                                businesses to bring digital marketing, creative thinking,
                                websites, AI and automation into one connected approach.
                            </p>

                            <p className="mt-5 leading-8 text-[#A8A49D]">
                                Our goal is simple: to become a dependable partner in
                                your business journey, not just another service provider.
                            </p>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, x: 35 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8 }}
                            className="relative rounded-[2rem] border border-white/10 bg-[#191C1E] p-8 sm:p-12"
                        >
                            <div className="mb-8 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#D99A45]/10 text-3xl text-[#D99A45]">
                                <FiHeart />
                            </div>

                            <h3 className="text-3xl font-bold">
                                Together, We Build Better.
                            </h3>

                            <p className="mt-6 leading-8 text-[#A8A49D]">
                                A meaningful partnership starts with listening, grows
                                through trust and becomes stronger with every step forward.
                                That is the kind of relationship we want to build with you.
                            </p>

                            <div className="mt-10 h-px bg-white/10" />

                            <p className="mt-6 text-sm font-semibold uppercase tracking-[0.2em] text-[#D99A45]">
                                The SAATHORA Philosophy
                            </p>
                        </motion.div>

                    </div>
                </section>

                {/* WHAT WE BELIEVE */}
                <section className="border-y border-white/5 bg-[#151719] px-6 py-24 sm:px-10 lg:px-20">
                    <div className="mx-auto max-w-7xl">
                        <motion.div
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true }}
                            variants={fadeUp}
                            transition={{ duration: 0.7 }}
                            className="mx-auto mb-16 max-w-3xl text-center"
                        >
                            <p className="mb-5 text-sm font-bold uppercase tracking-[0.25em] text-[#D99A45]">
                                What We Believe
                            </p>

                            <h2 className="text-3xl font-bold sm:text-5xl">
                                Growth is better when
                                <span className="text-[#D99A45]"> we build it together.</span>
                            </h2>

                            <p className="mt-6 leading-8 text-[#A8A49D]">
                                Good digital work begins with a clear understanding of
                                your business. We bring the right mix of people, ideas
                                and technology to help you move forward.
                            </p>
                        </motion.div>

                        <div className="grid gap-6 md:grid-cols-2">
                            <motion.div
                                whileHover={{ y: -6 }}
                                className="rounded-3xl border border-white/10 bg-[#101214] p-8 sm:p-10"
                            >
                                <div className="mb-7 flex h-14 w-14 items-center justify-center rounded-xl bg-[#D99A45]/10 text-2xl text-[#D99A45]">
                                    <FiTarget />
                                </div>
                                <h3 className="text-2xl font-bold">Our Mission</h3>
                                <p className="mt-5 leading-8 text-[#A8A49D]">
                                    To make digital growth more accessible and meaningful
                                    for businesses through thoughtful marketing, practical
                                    technology and supportive partnerships.
                                </p>
                            </motion.div>

                            <motion.div
                                whileHover={{ y: -6 }}
                                className="rounded-3xl border border-white/10 bg-[#101214] p-8 sm:p-10"
                            >
                                <div className="mb-7 flex h-14 w-14 items-center justify-center rounded-xl bg-[#D99A45]/10 text-2xl text-[#D99A45]">
                                    <FiCompass />
                                </div>
                                <h3 className="text-2xl font-bold">Our Vision</h3>
                                <p className="mt-5 leading-8 text-[#A8A49D]">
                                    To become a trusted growth partner for businesses,
                                    helping them confidently navigate the digital world
                                    and build stronger opportunities for the future.
                                </p>
                            </motion.div>
                        </div>
                    </div>
                </section>

                {/* CORE VALUES */}
                <section className="px-6 py-24 sm:px-10 lg:px-20">
                    <div className="mx-auto max-w-7xl">

                        <motion.div
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true }}
                            variants={fadeUp}
                            transition={{ duration: 0.7 }}
                            className="mb-16 max-w-3xl"
                        >
                            <p className="mb-5 text-sm font-bold uppercase tracking-[0.25em] text-[#D99A45]">
                                Our Core Values
                            </p>

                            <h2 className="text-3xl font-bold sm:text-5xl">
                                The principles behind
                                <span className="text-[#D99A45]"> every partnership.</span>
                            </h2>

                            <p className="mt-6 leading-8 text-[#A8A49D]">
                                Our values guide how we communicate, collaborate,
                                create and grow with the businesses we support.
                            </p>
                        </motion.div>

                        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                            {values.map((value, index) => (
                                <motion.div
                                    key={value.title}
                                    initial={{ opacity: 0, y: 25 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.5, delay: index * 0.08 }}
                                    whileHover={{ y: -7 }}
                                    className="group rounded-3xl border border-white/10 bg-[#171A1C] p-8 transition hover:border-[#D99A45]/40"
                                >
                                    <div className="mb-7 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#D99A45]/10 text-2xl text-[#D99A45] transition group-hover:bg-[#D99A45] group-hover:text-[#101214]">
                                        {value.icon}
                                    </div>

                                    <h3 className="text-xl font-bold">{value.title}</h3>

                                    <p className="mt-4 text-sm leading-7 text-[#A8A49D]">
                                        {value.description}
                                    </p>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* OUR PROCESS */}
                <section className="border-y border-white/5 bg-[#151719] px-6 py-24 sm:px-10 lg:px-20">
                    <div className="mx-auto max-w-7xl">

                        <motion.div
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true }}
                            variants={fadeUp}
                            className="mx-auto mb-16 max-w-3xl text-center"
                        >
                            <p className="mb-5 text-sm font-bold uppercase tracking-[0.25em] text-[#D99A45]">
                                How We Work
                            </p>

                            <h2 className="text-3xl font-bold sm:text-5xl">
                                A thoughtful process.
                                <span className="text-[#D99A45]"> A shared journey.</span>
                            </h2>

                            <p className="mt-6 leading-8 text-[#A8A49D]">
                                Every business is different. Our process helps us
                                understand your needs and work towards meaningful goals.
                            </p>
                        </motion.div>

                        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                            {process.map((step, index) => (
                                <motion.div
                                    key={step.number}
                                    initial={{ opacity: 0, y: 30 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.5, delay: index * 0.1 }}
                                    className="relative rounded-3xl border border-white/10 bg-[#101214] p-7"
                                >
                                    <div className="mb-8 flex items-center justify-between">
                                        <span className="text-3xl font-bold text-[#D99A45]">
                                            {step.number}
                                        </span>
                                        <span className="text-2xl text-[#D99A45]">
                                            {step.icon}
                                        </span>
                                    </div>

                                    <h3 className="text-xl font-bold">{step.title}</h3>

                                    <p className="mt-4 text-sm leading-7 text-[#A8A49D]">
                                        {step.description}
                                    </p>

                                    {index !== process.length - 1 && (
                                        <div className="absolute -right-4 top-12 z-10 hidden text-[#D99A45] lg:block">
                                            <FiArrowUpRight />
                                        </div>
                                    )}
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* WHAT WE BRING */}
                <section className="px-6 py-24 sm:px-10 lg:px-20">
                    <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-2 lg:items-center">

                        <div>
                            <p className="mb-5 text-sm font-bold uppercase tracking-[0.25em] text-[#D99A45]">
                                What We Bring Together
                            </p>

                            <h2 className="text-3xl font-bold leading-tight sm:text-5xl">
                                One connected approach
                                <span className="text-[#D99A45]"> to digital growth.</span>
                            </h2>

                            <p className="mt-7 leading-8 text-[#A8A49D]">
                                From building your online presence to improving your
                                marketing workflows, we bring different digital
                                capabilities together under one partnership.
                            </p>

                            <Link
                                to="/services"
                                className="mt-9 inline-flex items-center gap-3 font-semibold text-[#D99A45] transition hover:gap-5"
                            >
                                Discover Our Services
                                <FiArrowUpRight />
                            </Link>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            {[
                                "Digital Marketing",
                                "Website Development",
                                "Social Media",
                                "AI & Automation",
                                "Local SEO",
                                "Growth Strategy",
                            ].map((item, index) => (
                                <motion.div
                                    key={item}
                                    whileHover={{ scale: 1.04 }}
                                    className={`flex min-h-32 items-center justify-center rounded-2xl border border-white/10 p-5 text-center text-sm font-semibold sm:text-base ${index % 2 === 0
                                        ? "bg-[#1B1D1E]"
                                        : "bg-[#D99A45]/10 text-[#D99A45]"
                                        }`}
                                >
                                    <span>{item}</span>
                                </motion.div>
                            ))}
                        </div>

                    </div>
                </section>

                {/* FINAL CTA */}
                <section className="px-6 pb-24 sm:px-10 lg:px-20">
                    <motion.div
                        initial={{ opacity: 0, y: 35 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.7 }}
                        className="relative mx-auto max-w-7xl overflow-hidden rounded-[2.5rem] border border-[#D99A45]/20 bg-gradient-to-br from-[#28231C] via-[#1A1C1D] to-[#101214] px-7 py-16 text-center sm:px-14 sm:py-20"
                    >
                        <div className="absolute -right-20 -top-24 h-72 w-72 rounded-full bg-[#D99A45]/10 blur-[90px]" />
                        <div className="absolute -bottom-24 -left-20 h-72 w-72 rounded-full bg-[#D99A45]/10 blur-[90px]" />

                        <div className="relative">
                            <div className="mx-auto mb-7 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#D99A45]/15 text-3xl text-[#D99A45]">
                                <FiCheckCircle />
                            </div>

                            <p className="mb-5 text-sm font-bold uppercase tracking-[0.25em] text-[#D99A45]">
                                Your Journey, Our Partnership
                            </p>

                            <h2 className="mx-auto max-w-3xl text-3xl font-bold leading-tight sm:text-5xl">
                                Have a vision for your business?
                                <span className="text-[#D99A45]">
                                    {" "}Let's build it together.
                                </span>
                            </h2>

                            <p className="mx-auto mt-7 max-w-2xl leading-8 text-[#A8A49D]">
                                Tell us where you want to go. Let's explore how
                                strategy, creativity and technology can help you
                                take the next step.
                            </p>

                            <Link
                                to="/contact"
                                className="mt-10 inline-flex items-center gap-3 rounded-full bg-[#D99A45] px-8 py-4 font-bold text-[#101214] transition hover:bg-[#E8AD5C]"
                            >
                                Start a Conversation
                                <FiArrowUpRight />
                            </Link>
                        </div>
                    </motion.div>
                </section>

            </main>
        </>
    );
}

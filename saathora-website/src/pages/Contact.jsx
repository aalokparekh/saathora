
import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { Turnstile } from "@marsidev/react-turnstile";

import {
    FiMail,
    FiMapPin,
    FiSend,
    FiCheckCircle,
    FiAlertCircle,
} from "react-icons/fi";

import SEO from "../components/SEO";

// Environment variables
const API_URL = import.meta.env.VITE_API_URL?.replace(/\/$/, "");
const SITE_KEY = import.meta.env.VITE_TURNSTILE_SITE_KEY;

export default function Contact() {
    const turnstileRef = useRef(null);

    const [form, setForm] = useState({
        name: "",
        email: "",
        message: "",
        consent: false,
        website: "",
    });

    const [captchaToken, setCaptchaToken] = useState("");
    const [status, setStatus] = useState("idle");
    const [feedback, setFeedback] = useState("");

    // Handle form input changes
    const handleChange = (event) => {
        const { name, value, type, checked } = event.target;

        setForm((previous) => ({
            ...previous,
            [name]: type === "checkbox" ? checked : value,
        }));
    };

    // Reset form after successful submission
    const resetForm = () => {
        setForm({
            name: "",
            email: "",
            message: "",
            consent: false,
            website: "",
        });

        setCaptchaToken("");
        turnstileRef.current?.reset();
    };

    // Submit contact form
    const handleSubmit = async (event) => {
        event.preventDefault();

        // Check environment configuration
        if (!API_URL || !SITE_KEY) {
            setStatus("error");
            setFeedback(
                "Contact form configuration is missing. Please try again later."
            );
            return;
        }

        // Check CAPTCHA
        if (!captchaToken) {
            setStatus("error");
            setFeedback("Please complete the security verification.");
            return;
        }

        // Check consent
        if (!form.consent) {
            setStatus("error");
            setFeedback("Please accept the privacy consent.");
            return;
        }

        setStatus("loading");
        setFeedback("");

        try {
            const response = await fetch(`${API_URL}/api/contact`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    ...form,
                    turnstileToken: captchaToken,
                }),
            });

            const result = await response.json().catch(() => ({}));

            if (!response.ok || !result.success) {
                throw new Error(
                    result.message || "Unable to submit your enquiry."
                );
            }

            // Success
            setStatus("success");
            setFeedback(
                result.message ||
                "Thank you! Your message has been sent successfully."
            );

            resetForm();

        } catch (error) {
            setStatus("error");

            setFeedback(
                error.message ||
                "Something went wrong. Please try again."
            );

            // Reset CAPTCHA so visitor can retry
            setCaptchaToken("");
            turnstileRef.current?.reset();
        }
    };

    return (
        <>
            <SEO
                title="Contact SAATHORA | Let's Build Better Together"
                description="Contact SAATHORA in Surat, Gujarat for digital marketing, website development, social media, AI marketing and automation services."
                canonical="https://www.yourdomain.com/contact"
            />

            <main className="min-h-screen overflow-hidden bg-[#101214] text-[#F5F2EA]">

                {/* HERO SECTION */}
                <section className="relative px-6 pb-16 pt-32 md:px-12 md:pt-40">

                    <div className="absolute right-[-100px] top-10 h-80 w-80 rounded-full bg-[#D99A45]/10 blur-[120px]" />

                    <div className="relative mx-auto max-w-7xl">

                        <span className="inline-flex rounded-full border border-[#D99A45]/30 px-4 py-2 text-xs font-bold uppercase tracking-[0.2em] text-[#D99A45]">
                            Get In Touch
                        </span>

                        <h1 className="mt-7 max-w-4xl text-4xl font-bold leading-tight md:text-6xl">
                            Let's build something
                            <span className="block text-[#D99A45]">
                                meaningful together.
                            </span>
                        </h1>

                        <p className="mt-6 max-w-2xl leading-8 text-white/55">
                            Tell us about your business, your challenges and your
                            goals. We would love to explore how we can support your
                            next step.
                        </p>

                    </div>
                </section>

                {/* CONTACT CONTENT */}
                <section className="px-6 pb-24 md:px-12 md:pb-32">

                    <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.8fr_1.2fr]">

                        {/* CONTACT INFORMATION */}
                        <div className="space-y-6">

                            <div className="rounded-2xl border border-white/10 bg-[#171A1C] p-7 md:p-9">

                                <h2 className="text-2xl font-bold">
                                    Let's start a conversation.
                                </h2>

                                <p className="mt-4 leading-7 text-white/50">
                                    Whether you need marketing support, a new website
                                    or smarter automation, tell us what you have in mind.
                                </p>

                                <div className="mt-9 space-y-7">

                                    {/* LOCATION */}
                                    <div className="flex gap-4">

                                        <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#D99A45]/10 text-xl text-[#D99A45]">
                                            <FiMapPin />
                                        </span>

                                        <div>
                                            <h3 className="font-bold">
                                                Our Location
                                            </h3>

                                            <p className="mt-2 text-sm text-white/45">
                                                Surat, Gujarat, India
                                            </p>
                                        </div>

                                    </div>

                                    {/* EMAIL */}
                                    <div className="flex gap-4">

                                        <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#D99A45]/10 text-xl text-[#D99A45]">
                                            <FiMail />
                                        </span>

                                        <div>
                                            <h3 className="font-bold">
                                                Email Enquiry
                                            </h3>

                                            <a
                                                href="mailto:contact.saathora@gmail.com"
                                                className="mt-2 block break-all text-sm text-white/45 transition hover:text-[#D99A45]"
                                            >
                                                contact.saathora@gmail.com
                                            </a>
                                        </div>

                                    </div>

                                </div>
                            </div>

                            {/* BRAND MESSAGE */}
                            <div className="rounded-2xl border border-[#D99A45]/20 bg-[#D99A45]/[0.05] p-7">

                                <h3 className="font-bold text-[#D99A45]">
                                    Together, We Build Better.
                                </h3>

                                <p className="mt-3 text-sm leading-7 text-white/50">
                                    More than an agency. A partner in your business journey.
                                </p>

                            </div>

                        </div>

                        {/* CONTACT FORM */}
                        <div className="rounded-2xl border border-white/10 bg-[#171A1C] p-6 md:p-10">

                            <h2 className="text-2xl font-bold">
                                Send Us a Message
                            </h2>

                            <p className="mt-3 text-sm leading-7 text-white/45">
                                Fill in the details below and our team will receive
                                your enquiry.
                            </p>

                            <form
                                onSubmit={handleSubmit}
                                className="mt-8 space-y-6"
                            >

                                {/* NAME */}
                                <div>

                                    <label
                                        htmlFor="name"
                                        className="mb-2 block text-sm font-semibold"
                                    >
                                        Full Name *
                                    </label>

                                    <input
                                        id="name"
                                        name="name"
                                        type="text"
                                        required
                                        minLength={2}
                                        maxLength={100}
                                        autoComplete="name"
                                        value={form.name}
                                        onChange={handleChange}
                                        placeholder="Enter your full name"
                                        className="w-full rounded-xl border border-white/10 bg-[#101214] px-5 py-4 text-sm outline-none transition placeholder:text-white/25 focus:border-[#D99A45]"
                                    />

                                </div>

                                {/* EMAIL */}
                                <div>

                                    <label
                                        htmlFor="email"
                                        className="mb-2 block text-sm font-semibold"
                                    >
                                        Email Address *
                                    </label>

                                    <input
                                        id="email"
                                        name="email"
                                        type="email"
                                        required
                                        maxLength={254}
                                        autoComplete="email"
                                        value={form.email}
                                        onChange={handleChange}
                                        placeholder="Enter your email address"
                                        className="w-full rounded-xl border border-white/10 bg-[#101214] px-5 py-4 text-sm outline-none transition placeholder:text-white/25 focus:border-[#D99A45]"
                                    />

                                </div>

                                {/* MESSAGE */}
                                <div>

                                    <label
                                        htmlFor="message"
                                        className="mb-2 block text-sm font-semibold"
                                    >
                                        Your Message *
                                    </label>

                                    <textarea
                                        id="message"
                                        name="message"
                                        required
                                        minLength={10}
                                        maxLength={5000}
                                        rows={6}
                                        value={form.message}
                                        onChange={handleChange}
                                        placeholder="Tell us about your business and requirements..."
                                        className="w-full resize-y rounded-xl border border-white/10 bg-[#101214] px-5 py-4 text-sm outline-none transition placeholder:text-white/25 focus:border-[#D99A45]"
                                    />

                                </div>

                                {/* HONEYPOT FIELD */}
                                <div
                                    className="absolute left-[-9999px]"
                                    aria-hidden="true"
                                >

                                    <label htmlFor="website">
                                        Leave this field empty
                                    </label>

                                    <input
                                        id="website"
                                        name="website"
                                        type="text"
                                        tabIndex={-1}
                                        autoComplete="off"
                                        value={form.website}
                                        onChange={handleChange}
                                    />

                                </div>

                                {/* CAPTCHA */}
                                <div>

                                    <label className="mb-3 block text-sm font-semibold">
                                        Security Verification *
                                    </label>

                                    <Turnstile
                                        ref={turnstileRef}
                                        siteKey={SITE_KEY}
                                        onSuccess={(token) => {
                                            setCaptchaToken(token);
                                            setFeedback("");
                                            if (status !== "loading") {
                                                setStatus("idle");
                                            }
                                        }}
                                        onExpire={() => {
                                            setCaptchaToken("");
                                        }}
                                        onError={() => {
                                            setCaptchaToken("");
                                            setFeedback(
                                                "Security verification failed. Please try again."
                                            );
                                            setStatus("error");
                                        }}
                                        options={{
                                            theme: "dark",
                                            size: "normal",
                                        }}
                                    />

                                </div>

                                {/* CONSENT */}
                                <label className="flex items-start gap-3 text-sm leading-6 text-white/50">

                                    <input
                                        type="checkbox"
                                        name="consent"
                                        required
                                        checked={form.consent}
                                        onChange={handleChange}
                                        className="mt-1 h-4 w-4 accent-[#D99A45]"
                                    />

                                    <span>
                                        I agree that SAATHORA may use the information
                                        submitted above to respond to my enquiry. I have
                                        read the{" "}

                                        <Link
                                            to="/privacy-policy"
                                            className="text-[#D99A45] underline"
                                        >
                                            Privacy Policy
                                        </Link>.
                                    </span>

                                </label>

                                {/* STATUS MESSAGE */}
                                {feedback && (

                                    <div
                                        role="status"
                                        aria-live="polite"
                                        className={`flex items-start gap-3 rounded-xl border p-4 text-sm leading-6 ${status === "success"
                                            ? "border-green-500/30 bg-green-500/10 text-green-300"
                                            : "border-red-500/30 bg-red-500/10 text-red-300"
                                            }`}
                                    >

                                        {status === "success" ? (
                                            <FiCheckCircle className="mt-1 shrink-0" />
                                        ) : (
                                            <FiAlertCircle className="mt-1 shrink-0" />
                                        )}

                                        {feedback}

                                    </div>

                                )}

                                {/* SUBMIT BUTTON */}
                                <button
                                    type="submit"
                                    disabled={
                                        status === "loading" ||
                                        !captchaToken ||
                                        !form.consent
                                    }
                                    className="inline-flex w-full items-center justify-center gap-3 rounded-full bg-[#D99A45] px-7 py-4 font-bold text-[#101214] transition hover:bg-[#E8B36F] disabled:cursor-not-allowed disabled:opacity-50"
                                >

                                    {status === "loading"
                                        ? "Sending Message..."
                                        : "Send Message"}

                                    <FiSend />

                                </button>

                                <p className="text-center text-xs leading-6 text-white/30">
                                    Your information is submitted securely through our
                                    protected contact system.
                                </p>

                            </form>

                        </div>

                    </div>

                </section>

            </main>
        </>
    );
}


import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  FiArrowLeft,
  FiArrowUpRight,
  FiHome,
} from "react-icons/fi";

import SEO from "../components/SEO";

export default function NotFound() {
  return (
    <>
      <SEO
        title="Page Not Found | SAATHORA"
        description="The page you're looking for could not be found. Return to SAATHORA's homepage and explore our services."
      />

      <main className="relative flex min-h-[85vh] items-center justify-center overflow-hidden bg-[#101214] px-6 py-24 text-[#F5F2EA]">
        {/* Background Glow */}
        <div className="pointer-events-none absolute -left-32 top-10 h-80 w-80 rounded-full bg-[#D99A45]/10 blur-[120px]" />

        <div className="pointer-events-none absolute -right-32 bottom-0 h-96 w-96 rounded-full bg-[#D99A45]/10 blur-[130px]" />

        {/* Main Content */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="relative z-10 mx-auto max-w-2xl text-center"
        >
          <span className="inline-block rounded-full border border-[#D99A45]/30 px-5 py-2 text-xs font-semibold uppercase tracking-[0.25em] text-[#D99A45]">
            Page Not Found
          </span>

          <h1 className="mt-8 text-[100px] font-extrabold leading-none tracking-tighter text-[#D99A45] md:text-[160px]">
            404
          </h1>

          <h2 className="mt-6 text-3xl font-bold md:text-4xl">
            Looks like you've taken
            <span className="text-[#D99A45]"> a wrong turn.</span>
          </h2>

          <p className="mx-auto mt-6 max-w-lg text-base leading-8 text-[#A9A59E] md:text-lg">
            The page you're looking for may have been moved, removed or is
            temporarily unavailable. Let's help you find your way back.
          </p>

          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <Link
              to="/"
              className="inline-flex items-center gap-3 rounded-full bg-[#D99A45] px-7 py-4 font-semibold text-[#101214] transition hover:bg-[#E8B36F]"
            >
              <FiHome />
              Back to Home
              <FiArrowUpRight />
            </Link>

            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 px-7 py-4 font-semibold transition hover:border-[#D99A45] hover:text-[#D99A45]"
            >
              Contact Us
              <FiArrowLeft />
            </Link>
          </div>

          <div className="mt-16 border-t border-white/10 pt-7">
            <p className="text-sm text-[#77736D]">
              SAATHORA — Together, We Build Better.
            </p>
          </div>
        </motion.div>
      </main>
    </>
  );
}

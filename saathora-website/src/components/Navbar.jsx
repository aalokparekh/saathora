
import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import {
  FiMenu,
  FiX,
  FiArrowUpRight,
} from "react-icons/fi";

const navLinks = [
  { name: "Home", path: "/" },
  { name: "About", path: "/about" },
  { name: "Services", path: "/services" },
  { name: "Portfolio", path: "/portfolio" },
  { name: "FAQ", path: "/faq" },
  { name: "Contact", path: "/contact" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const linkClass = ({ isActive }) =>
    `text-sm font-semibold transition ${isActive
      ? "text-[#D99A45]"
      : "text-white/65 hover:text-[#D99A45]"
    }`;

  return (
    <header className="fixed left-0 top-0 z-50 w-full border-b border-white/10 bg-[#101214]/90 backdrop-blur-xl">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 md:px-12">
        {/* LOGO */}
        <Link
          to="/"
          onClick={() => setMenuOpen(false)}
          className="text-2xl font-extrabold tracking-[0.12em] text-[#F5F2EA]"
        >
          SAATH<span className="text-[#D99A45]">ORA</span>
          <span className="mt-1 block text-[9px] font-medium tracking-[0.25em] text-white/40">
            TOGETHER, WE BUILD BETTER.
          </span>
        </Link>

        {/* DESKTOP NAVIGATION */}
        <div className="hidden items-center gap-7 lg:flex">
          {navLinks.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              end={link.path === "/"}
              className={linkClass}
            >
              {link.name}
            </NavLink>
          ))}

          <Link
            to="/contact"
            className="inline-flex items-center gap-2 rounded-full bg-[#D99A45] px-5 py-3 text-sm font-bold text-[#101214] transition hover:bg-[#E8B36F]"
          >
            Let's Talk
            <FiArrowUpRight />
          </Link>
        </div>

        {/* MOBILE MENU BUTTON */}
        <button
          type="button"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
          className="text-2xl text-[#F5F2EA] lg:hidden"
        >
          {menuOpen ? <FiX /> : <FiMenu />}
        </button>
      </nav>

      {/* MOBILE NAVIGATION */}
      {menuOpen && (
        <div className="border-t border-white/10 bg-[#101214] px-6 py-6 lg:hidden">
          <div className="flex flex-col gap-5">
            {navLinks.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                end={link.path === "/"}
                onClick={() => setMenuOpen(false)}
                className={linkClass}
              >
                {link.name}
              </NavLink>
            ))}

            <Link
              to="/contact"
              onClick={() => setMenuOpen(false)}
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-[#D99A45] px-5 py-3 font-bold text-[#101214]"
            >
              Let's Talk
              <FiArrowUpRight />
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}

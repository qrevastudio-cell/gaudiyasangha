import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { AnimatePresence, motion, useScroll, useReducedMotion } from "framer-motion";
import { ChevronDown, Menu, X } from "lucide-react";
import { imageAssets } from "@/constants/imageAssets";

const ABOUT_ITEMS = [
  { to: "/about", label: "Mission & History" },
  { to: "/tradition", label: "Living Tradition" },
];

const EXPLORE_ITEMS = [
  { to: "/sacred-centres", label: "Sacred Centres" },
  { to: "/branches", label: "Branch Directory" },
  { to: "/activities", label: "Activities" },
  { to: "/festivals", label: "Festivals" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<"about" | "explore" | null>(
    null
  );
  const { pathname } = useLocation();
  const shouldReduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();

  useEffect(() => {
    setMobileOpen(false);
    setOpenDropdown(null);
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isTransparent = pathname === "/" && !scrolled;

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        isTransparent
          ? "bg-transparent border-b border-transparent"
          : "bg-[#010737]/95 border-b border-[#FCF2D1]/15 backdrop-blur-md"
      }`}
    >
      <motion.div
        style={{ scaleX: shouldReduceMotion ? 0 : scrollYProgress }}
        className="origin-left h-[2px] w-full bg-[#FCF2D1]/80"
      />

      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-12 py-3.5">
        <Link to="/" className="flex items-center gap-3 group">
          {imageAssets.brand.emblem ? (
            <img
              src={imageAssets.brand.emblem}
              alt="International Gaudiya Sangha"
              className="h-10 w-10 object-contain border border-[#FCF2D1]/25 bg-[#FCF2D1] p-1"
            />
          ) : (
            <div className="flex h-10 w-10 items-center justify-center border border-[#FCF2D1]/35 bg-[#0E1C42] font-editorial text-lg text-[#FCF2D1]">
              IGS
            </div>
          )}
          <div>
            <p className="font-editorial text-lg sm:text-xl font-medium tracking-wide text-[#FCF2D1] leading-none">
              International Gaudiya Sangha
            </p>
            <p className="mt-1 text-[9px] uppercase tracking-[0.24em] text-[#FCF2D1]/65">
              Śrī Śrī Rādhā Mādhava Vijayate
            </p>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-6"
        >
          <NavLink
            to="/"
            className={({ isActive }) =>
              `text-[11px] font-medium uppercase tracking-[0.2em] transition-colors ${
                isActive ? "text-[#FCF2D1]" : "text-[#FCF2D1]/70 hover:text-[#FCF2D1]"
              }`
            }
          >
            Home
          </NavLink>

          {/* ABOUT Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setOpenDropdown("about")}
            onMouseLeave={() => setOpenDropdown(null)}
          >
            <button
              type="button"
              onClick={() =>
                setOpenDropdown((prev) => (prev === "about" ? null : "about"))
              }
              className="inline-flex items-center gap-1 text-[11px] font-medium uppercase tracking-[0.2em] text-[#FCF2D1]/75 hover:text-[#FCF2D1] cursor-pointer py-2"
            >
              <span>About</span>
              <ChevronDown className="h-3 w-3" />
            </button>
            {openDropdown === "about" && (
              <div className="absolute left-0 top-full w-52 border border-[#FCF2D1]/20 bg-[#0E1C42] py-2 shadow-2xl">
                {ABOUT_ITEMS.map((item) => (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    className={({ isActive }) =>
                      `block px-4 py-2.5 text-xs uppercase tracking-[0.16em] transition-colors ${
                        isActive
                          ? "bg-[#22396E] text-[#FCF2D1]"
                          : "text-[#FCF2D1]/80 hover:bg-[#22396E]/60 hover:text-[#FCF2D1]"
                      }`
                    }
                  >
                    {item.label}
                  </NavLink>
                ))}
              </div>
            )}
          </div>

          {/* EXPLORE Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setOpenDropdown("explore")}
            onMouseLeave={() => setOpenDropdown(null)}
          >
            <button
              type="button"
              onClick={() =>
                setOpenDropdown((prev) => (prev === "explore" ? null : "explore"))
              }
              className="inline-flex items-center gap-1 text-[11px] font-medium uppercase tracking-[0.2em] text-[#FCF2D1]/75 hover:text-[#FCF2D1] cursor-pointer py-2"
            >
              <span>Explore</span>
              <ChevronDown className="h-3 w-3" />
            </button>
            {openDropdown === "explore" && (
              <div className="absolute left-0 top-full w-56 border border-[#FCF2D1]/20 bg-[#0E1C42] py-2 shadow-2xl">
                {EXPLORE_ITEMS.map((item) => (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    className={({ isActive }) =>
                      `block px-4 py-2.5 text-xs uppercase tracking-[0.16em] transition-colors ${
                        isActive
                          ? "bg-[#22396E] text-[#FCF2D1]"
                          : "text-[#FCF2D1]/80 hover:bg-[#22396E]/60 hover:text-[#FCF2D1]"
                      }`
                    }
                  >
                    {item.label}
                  </NavLink>
                ))}
              </div>
            )}
          </div>

          <NavLink
            to="/seva"
            className={({ isActive }) =>
              `text-[11px] font-medium uppercase tracking-[0.2em] transition-colors ${
                isActive ? "text-[#FCF2D1]" : "text-[#FCF2D1]/70 hover:text-[#FCF2D1]"
              }`
            }
          >
            Seva
          </NavLink>

          <NavLink
            to="/contact"
            className={({ isActive }) =>
              `text-[11px] font-medium uppercase tracking-[0.2em] transition-colors ${
                isActive ? "text-[#FCF2D1]" : "text-[#FCF2D1]/70 hover:text-[#FCF2D1]"
              }`
            }
          >
            Contact
          </NavLink>

          <NavLink
            to="/donate"
            className="ml-2 border border-[#FCF2D1]/50 bg-[#22396E]/75 px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#FCF2D1] transition-colors hover:bg-[#FCF2D1] hover:text-[#010737]"
          >
            Donate
          </NavLink>
        </nav>

        {/* Mobile Menu Trigger */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
          className="lg:hidden flex h-10 w-10 items-center justify-center border border-[#FCF2D1]/30 text-[#FCF2D1] cursor-pointer"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.3 }}
            className="lg:hidden overflow-hidden border-t border-[#FCF2D1]/15 bg-[#010737]"
          >
            <nav
              aria-label="Mobile navigation"
              className="flex flex-col px-6 py-6 space-y-1 max-h-[80vh] overflow-y-auto"
            >
              {[
                { to: "/", label: "Home" },
                ...ABOUT_ITEMS,
                ...EXPLORE_ITEMS,
                { to: "/seva", label: "Seva" },
                { to: "/donate", label: "Donate" },
                { to: "/contact", label: "Contact" },
              ].map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  className="border-b border-[#FCF2D1]/10 py-3 font-editorial text-2xl text-[#FCF2D1] hover:text-[#FCF2D1]/70"
                >
                  {link.label}
                </NavLink>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

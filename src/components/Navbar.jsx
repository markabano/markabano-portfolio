import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";

const links = [
  { id: "home", label: "Home" },
  { id: "projects", label: "Projects" },
  { id: "aboutMe", label: "About Me" },
  { id: "contact", label: "Contact" },
];

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [active, setActive] = useState("home");

  // Highlight the link for the section currently in view
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );

    links.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  // Close the mobile menu on Escape or when resizing up to desktop
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && setIsOpen(false);
    const onResize = () => window.innerWidth >= 768 && setIsOpen(false);
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return (
    <div className="flex justify-center">
      <nav className="fixed top-3 z-50 w-[calc(100%-1rem)] sm:w-[90%] max-w-5xl rounded-3xl md:rounded-4xl bg-[#0a0a0b]/70 backdrop-blur-xl border border-white/10 shadow-lg px-4 sm:px-6 py-2.5">
        <div className="flex items-center justify-between gap-4">
          <a href="#home" aria-label="Go to top" className="shrink-0">
            <img
              src="/logo.png"
              alt="Mark Joseph Abaño logo"
              className="h-9 w-9 rounded-full border border-white/15 object-cover"
            />
          </a>

          {/* Desktop Menu */}
          <ul className="hidden md:flex items-center gap-1">
            {links.map(({ id, label }) => {
              const isActive = active === id;
              return (
                <li key={id} className="relative">
                  {isActive && (
                    <motion.span
                      layoutId="nav-active"
                      className="absolute inset-0 rounded-full bg-white/10 border border-white/15"
                      transition={{ type: "spring", stiffness: 400, damping: 30 }}
                    />
                  )}
                  <a
                    href={`#${id}`}
                    aria-current={isActive ? "page" : undefined}
                    className={`relative block px-4 py-1.5 text-sm font-medium transition-colors ${
                      isActive
                        ? "text-orange-300"
                        : "text-gray-200 hover:text-white"
                    }`}
                  >
                    {label}
                  </a>
                </li>
              );
            })}
          </ul>

          {/* Desktop CTA */}
          <motion.a
            href="#contact"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            className="hidden md:inline-flex shrink-0 items-center rounded-2xl bg-gradient-to-tl from-red-500 to-orange-300 px-4 py-1.5 text-sm font-semibold text-white shadow-lg transition hover:brightness-110"
          >
            Request CV
          </motion.a>

          {/* Hamburger Button (Mobile) */}
          <button
            type="button"
            className="md:hidden flex h-9 w-9 items-center justify-center rounded-xl text-white transition-colors hover:bg-white/10"
            onClick={() => setIsOpen((open) => !open)}
            aria-label={isOpen ? "Close menu" : "Open menu"}
            aria-expanded={isOpen}
            aria-controls="mobile-menu"
          >
            {isOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        {/* Mobile Dropdown */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              id="mobile-menu"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.2 }}
              className="md:hidden overflow-hidden"
            >
              <ul className="mt-3 flex flex-col gap-1 border-t border-white/10 pt-3">
                {links.map(({ id, label }) => (
                  <li key={id}>
                    <a
                      href={`#${id}`}
                      onClick={() => setIsOpen(false)}
                      className={`block rounded-xl px-4 py-2.5 text-sm font-medium transition-colors ${
                        active === id
                          ? "bg-white/10 text-orange-300"
                          : "text-gray-200 hover:bg-white/5 hover:text-white"
                      }`}
                    >
                      {label}
                    </a>
                  </li>
                ))}
                <li className="mt-1">
                  <a
                    href="#contact"
                    onClick={() => setIsOpen(false)}
                    className="block rounded-xl bg-gradient-to-tl from-red-500 to-orange-300 px-4 py-2.5 text-center text-sm font-semibold text-white"
                  >
                    Request CV
                  </a>
                </li>
              </ul>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </div>
  );
}

export default Navbar;

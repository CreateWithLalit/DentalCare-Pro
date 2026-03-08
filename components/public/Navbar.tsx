"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const navLinks = [
    { label: "Home", href: "/" },
    { label: "Services", href: "/services" },
    { label: "About", href: "/about" },
];

export default function Navbar() {
    const pathname = usePathname();
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => setIsScrolled(window.scrollY > 20);
        window.addEventListener("scroll", handleScroll, { passive: true });
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    useEffect(() => {
        setIsMenuOpen(false);
    }, [pathname]);

    const isActive = (href: string) =>
        href === "/" ? pathname === "/" : pathname.startsWith(href);

    return (
        <header
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled
                ? "bg-white/90 backdrop-blur-md shadow-sm border-b border-slate-100"
                : "bg-white"
                }`}
        >
            <nav className="max-w-6xl mx-auto px-4 h-16 md:h-20 flex items-center justify-between">
                {/* Logo */}
                <Link
                    href="/"
                    className="flex items-center gap-2 group shrink-0"
                    aria-label="DentalCare Pro - Home"
                >
                    <motion.span
                        whileHover={{ rotate: [-10, 10, -10, 0], scale: 1.1 }}
                        className="text-2xl"
                        role="img"
                        aria-hidden="true"
                    >
                        🦷
                    </motion.span>
                    <span className="text-xl font-black text-green-600 tracking-tight">
                        DentalCare{" "}
                        <span className="text-slate-900">Pro</span>
                    </span>
                </Link>

                {/* Desktop Nav */}
                <div className="hidden md:flex items-center gap-2">
                    {navLinks.map((link) => (
                        <Link
                            key={link.href}
                            href={link.href}
                            className={`px-4 py-2 rounded-xl text-sm font-bold transition-all relative ${isActive(link.href)
                                ? "text-green-600 bg-green-50/50"
                                : "text-slate-500 hover:text-green-600 hover:bg-green-50/30"
                                }`}
                        >
                            {link.label}
                            {isActive(link.href) && (
                                <motion.span
                                    layoutId="nav-underline"
                                    className="absolute bottom-1 left-1/2 -translate-x-1/2 w-4 h-0.5 rounded-full bg-green-500"
                                />
                            )}
                        </Link>
                    ))}

                    <Link
                        href="/booking"
                        className="ml-4 px-6 py-2.5 rounded-xl bg-green-600 text-white font-bold text-sm hover:bg-green-500 transition-all active:scale-95 shadow-lg shadow-green-100"
                    >
                        Book Now
                    </Link>
                </div>

                {/* Animated Hamburger Button */}
                <button
                    onClick={() => setIsMenuOpen((prev) => !prev)}
                    className="md:hidden w-10 h-10 flex flex-col items-center justify-center relative focus:outline-none z-50 overflow-hidden"
                    aria-label={isMenuOpen ? "Close menu" : "Open menu"}
                >
                    <div className="w-6 h-5 relative flex flex-col justify-between">
                        <motion.span
                            animate={isMenuOpen ? { rotate: 45, y: 9, width: "100%" } : { rotate: 0, y: 0, width: "100%" }}
                            transition={{ type: "spring", stiffness: 300, damping: 30 }}
                            className="h-0.5 bg-slate-800 rounded-full origin-left"
                        />
                        <motion.span
                            animate={isMenuOpen ? { opacity: 0, x: -20 } : { opacity: 1, x: 0 }}
                            transition={{ duration: 0.2 }}
                            className="h-0.5 w-[70%] bg-green-600 rounded-full"
                        />
                        <motion.span
                            animate={isMenuOpen ? { rotate: -45, y: -9, width: "100%" } : { rotate: 0, y: 0, width: "100%" }}
                            transition={{ type: "spring", stiffness: 300, damping: 30 }}
                            className="h-0.5 bg-slate-800 rounded-full origin-left"
                        />
                    </div>
                </button>
            </nav>

            {/* Mobile Dropdown Menu */}
            <AnimatePresence>
                {isMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.4, ease: [0.04, 0.62, 0.23, 0.98] }}
                        className="absolute top-16 left-0 right-0 bg-white border-b border-slate-100 shadow-xl md:hidden overflow-hidden"
                    >
                        <div className="p-4 space-y-1">
                            {navLinks.map((link) => (
                                <Link
                                    key={link.href}
                                    href={link.href}
                                    className={`block w-full px-5 py-3 rounded-xl text-base font-bold transition-all ${isActive(link.href)
                                        ? "text-green-600 bg-green-50"
                                        : "text-slate-600 hover:bg-slate-50"
                                        }`}
                                >
                                    {link.label}
                                </Link>
                            ))}
                            <div className="pt-2">
                                <Link
                                    href="/booking"
                                    className="block w-full py-4 rounded-xl bg-green-600 text-white font-bold text-center text-base hover:bg-green-500 transition-colors"
                                >
                                    Book Appointment
                                </Link>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </header>
    );
}
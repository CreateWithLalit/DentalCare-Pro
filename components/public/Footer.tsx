import Link from "next/link";
import { Phone, Mail, MapPin, Clock } from "lucide-react";

import { services as serviceData } from "@/lib/dummy-data/services";

const quickLinks = [
    { label: "Home", href: "/" },
    { label: "Services", href: "/services" },
    { label: "About", href: "/about" },
    { label: "Book Appointment", href: "/booking" },
];

const services = serviceData.slice(0, 6);

const contactInfo = [
    {
        icon: MapPin,
        text: "123 Health Street, Sector 18, Noida, UP 201301",
        multiline: true,
    },
    {
        icon: Phone,
        text: "+91 98XXX-XXXXX",
        multiline: false,
    },
    {
        icon: Mail,
        text: "hello@dentalcarepro.com",
        multiline: false,
    },
    {
        icon: Clock,
        text: "Mon–Sat: 10AM – 7PM",
        multiline: false,
    },
];

const socialLinks = [
    { icon: Phone, href: "#", label: "Call us" },
    { icon: Mail, href: "#", label: "Email us" },
    { icon: MapPin, href: "#", label: "Find us" },
];

const headingClass =
    "text-white font-semibold text-sm uppercase tracking-wider mb-4";

export default function Footer() {
    return (
        <footer className="bg-slate-900 border-t border-slate-800 text-slate-300 overflow-hidden relative">
            <div className="max-w-6xl mx-auto px-4 py-12 md:py-24 relative z-10">

                {/* Main Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">

                    {/* Column 1 — Brand */}
                    <div>
                        <Link
                            href="/"
                            className="inline-flex items-center gap-2 group"
                            aria-label="DentalCare Pro - Home"
                        >
                            <span
                                className="text-2xl transition-transform duration-300 group-hover:scale-110 group-hover:rotate-[-8deg]"
                                role="img"
                                aria-hidden="true"
                            >
                                🦷
                            </span>
                            <span className="text-xl font-bold tracking-tight">
                                <span className="text-green-400">DentalCare</span>{" "}
                                <span className="text-white">Pro</span>
                            </span>
                        </Link>

                        <p className="text-slate-400 text-sm mt-3 leading-relaxed">
                            Your smile is our priority. Professional dental care with a gentle
                            touch.
                        </p>

                        {/* Social Icons */}
                        <div className="flex items-center gap-3 mt-5">
                            {socialLinks.map(({ icon: Icon, href, label }) => (
                                <a
                                    key={label}
                                    href={href}
                                    aria-label={label}
                                    className="flex items-center justify-center w-8 h-8 rounded-full bg-slate-800 text-slate-400 hover:text-green-400 hover:bg-slate-700 transition-colors duration-200"
                                >
                                    <Icon className="w-4 h-4" />
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Column 2 — Quick Links */}
                    <div>
                        <h3 className={headingClass}>Quick Links</h3>
                        <ul>
                            {quickLinks.map((link) => (
                                <li key={link.href}>
                                    <Link
                                        href={link.href}
                                        className="block text-slate-400 hover:text-green-400 text-sm py-1 transition-colors duration-150"
                                    >
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Column 3 — Our Services */}
                    <div>
                        <h3 className={headingClass}>Our Services</h3>
                        <ul>
                            {services.map((service) => (
                                <li key={service.slug}>
                                    <Link
                                        href={`/services/${service.slug}`}
                                        className="block text-slate-400 hover:text-green-400 text-sm py-1 transition-colors duration-150"
                                    >
                                        {service.title}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Column 4 — Contact Info */}
                    <div>
                        <h3 className={headingClass}>Contact Us</h3>
                        <ul className="space-y-1">
                            {contactInfo.map(({ icon: Icon, text, multiline }) => (
                                <li
                                    key={text}
                                    className={`flex gap-2 text-slate-400 text-sm py-1 ${multiline ? "items-start" : "items-center"
                                        }`}
                                >
                                    <Icon
                                        className="w-4 h-4 text-green-500 shrink-0 mt-0.5"
                                        aria-hidden="true"
                                    />
                                    <span>{text}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="border-t border-slate-800 mt-8 pt-8 flex justify-between items-center flex-wrap gap-4">
                    <p className="text-slate-500 text-sm">
                        © 2025 DentalCare Pro. All rights reserved.
                    </p>
                    <Link
                        href="/admin"
                        className="text-slate-500 hover:text-green-400 text-sm transition-colors duration-200"
                    >
                        Admin
                    </Link>
                </div>
            </div>
        </footer>
    );
}
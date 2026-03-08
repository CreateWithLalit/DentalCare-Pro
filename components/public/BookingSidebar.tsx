"use client";

import { motion } from "framer-motion";
import { MapPin, Phone, Clock, CheckCircle2 } from "lucide-react";

const BookingSidebar = () => {
    return (
        <div className="space-y-4">
            {/* Clinic Card */}
            <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 }}
                className="rounded-3xl overflow-hidden shadow-xl shadow-green-100/50"
            >
                <div className="bg-gradient-to-br from-green-600 to-green-500 p-6 text-white pb-8">
                    <h3 className="text-lg font-bold mb-4 tracking-tight">DentalCare Pro</h3>
                    <div className="space-y-3">
                        <div className="flex items-start gap-3.5 text-xs">
                            <div className="bg-white/15 p-1.5 rounded-lg shrink-0">
                                <MapPin size={14} />
                            </div>
                            <span className="font-medium leading-relaxed opacity-90">123 Health Street, Sector 18,<br />Noida, UP 201301</span>
                        </div>
                        <div className="flex items-center gap-3.5 text-xs">
                            <div className="bg-white/15 p-1.5 rounded-lg shrink-0">
                                <Clock size={14} />
                            </div>
                            <span className="font-medium opacity-90">Mon–Sat: 10 AM – 7 PM</span>
                        </div>
                    </div>

                    {/* Actual Google Map Embed */}
                    <div className="mt-6 rounded-2xl overflow-hidden h-28 bg-white/10 border border-white/5 relative group">
                        <iframe
                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14015.34586431945!2d77.32095535541992!3d28.5746713!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390ce44bc94a5585%3A0x673967a505f564!2sSector%2018%2C%20Noida%2C%20Uttar%20Pradesh!5e0!3m2!1sen!2sin!4v1709945000000!5m2!1sen!2sin"
                            width="100%"
                            height="100%"
                            style={{ border: 0 }}
                            allowFullScreen={false}
                            loading="lazy"
                            referrerPolicy="no-referrer-when-downgrade"
                            className="grayscale-[0.5] opacity-80 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-500"
                        ></iframe>
                        {/* Overlay */}
                        <div className="absolute inset-0 pointer-events-none bg-gradient-to-t from-green-600/20 to-transparent" />
                    </div>

                    <a
                        href="tel:+919800000000"
                        className="mt-5 flex items-center justify-center gap-2 w-full py-3.5 rounded-xl bg-white text-green-600 shadow-md text-xs font-bold uppercase tracking-widest hover:bg-green-50 transition-all active:scale-95"
                    >
                        <Phone size={16} />
                        Call for Help
                    </a>
                </div>
            </motion.div>

            {/* Availability Badge */}
            <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5 }}
                className="bg-white/90 backdrop-blur-sm border border-slate-100 p-4 rounded-2xl shadow-sm"
            >
                <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-xl bg-green-50 flex items-center justify-center shrink-0">
                        <CheckCircle2 size={16} className="text-green-600" />
                    </div>
                    <div>
                        <p className="text-[11px] font-bold text-slate-800 uppercase tracking-tight">Same-day slots</p>
                        <p className="text-[10px] text-slate-400 mt-0.5 font-medium">
                            3 slots remaining today
                        </p>
                    </div>
                </div>
            </motion.div>

            {/* Trust signals */}
            <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.6 }}
                className="bg-white/90 backdrop-blur-sm border border-slate-100 p-5 rounded-2xl shadow-sm"
            >
                <h4 className="text-[10px] font-bold text-green-600 uppercase tracking-widest mb-4">Why choose us?</h4>
                <ul className="space-y-2.5">
                    {[
                        "Pain-free procedures",
                        "Advanced 3D technology",
                        "Interest-free EMI plans",
                        "24/7 dental emergency",
                    ].map((item) => (
                        <li key={item} className="flex items-center gap-2.5 text-[11px] text-slate-500 font-medium leading-none">
                            <CheckCircle2 size={14} className="text-green-600 shrink-0" />
                            {item}
                        </li>
                    ))}
                </ul>
            </motion.div>
        </div>
    );
};

export default BookingSidebar;

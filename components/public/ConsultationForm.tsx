"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Send, User, Mail, Phone, MessageSquare, Sparkles, AlertCircle } from "lucide-react";

export default function ConsultationForm() {
    const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
    const [errors, setErrors] = useState<{ email?: string; phone?: string }>({});

    const [formData, setFormData] = useState({
        name: "",
        phone: "",
        email: "",
        message: ""
    });

    const validate = () => {
        const newErrors: { email?: string; phone?: string } = {};

        // Phone: 10 digits, start 6-9
        const phoneRegex = /^[6-9]\d{9}$/;
        if (!formData.phone) {
            newErrors.phone = "Phone number is required";
        } else if (!phoneRegex.test(formData.phone)) {
            newErrors.phone = "Invalid Indian phone number (10 digits, starts 6-9)";
        }

        // Email: standard regex
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!formData.email) {
            newErrors.email = "Email is required";
        } else if (!emailRegex.test(formData.email)) {
            newErrors.email = "Please enter a valid email address";
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!validate()) return;

        setStatus("loading");

        // Mocking an API call
        setTimeout(() => {
            setStatus("success");
            setFormData({ name: "", phone: "", email: "", message: "" });
            setErrors({});
        }, 1500);
    };

    if (status === "success") {
        return (
            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-white rounded-3xl p-10 text-center shadow-xl border border-green-100"
            >
                <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6 text-4xl">
                    ✅
                </div>
                <h3 className="text-2xl font-bold text-slate-900 mb-2">Request Received!</h3>
                <p className="text-slate-500 mb-8">
                    Our team will call you within 24 hours to schedule your **One Time Free Consultation**.
                </p>
                <button
                    onClick={() => setStatus("idle")}
                    className="text-green-600 font-bold hover:underline"
                >
                    Send another request
                </button>
            </motion.div>
        );
    }

    return (
        <div className="bg-white rounded-3xl shadow-2xl shadow-slate-200/50 border border-slate-100 overflow-hidden relative">
            {/* Top Branding Strip */}
            <div className="bg-green-600 py-3 px-8 text-center">
                <p className="text-white text-[10px] font-black uppercase tracking-[0.2em] flex items-center justify-center gap-2">
                    <Sparkles size={12} /> Exclusive Patient Offer <Sparkles size={12} />
                </p>
            </div>

            <div className="p-6 md:p-8">
                <div className="mb-6 text-center md:text-left">
                    <h3 className="text-xl md:text-2xl font-black text-slate-900 mb-2 tracking-tight">
                        Book a Consultation
                    </h3>
                    <div className="inline-flex items-center gap-2 bg-green-50 text-green-700 px-3 py-1.5 rounded-lg font-bold text-xs mb-3">
                        🏆 One Time Free Consultation
                    </div>
                    <p className="text-slate-500 text-xs leading-relaxed max-w-sm">
                        Fill out the form below and our specialists will reach out to you for a complementary assessment.
                    </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {/* Name Field */}
                        <div className="relative group">
                            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-green-600 transition-colors">
                                <User size={16} />
                            </span>
                            <input
                                required
                                type="text"
                                placeholder="Your Name"
                                value={formData.name}
                                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                className="w-full bg-slate-50 border-2 border-transparent focus:border-green-500/30 focus:bg-white rounded-xl py-2.5 pl-10 pr-4 text-slate-900 placeholder:text-slate-400 outline-none transition-all text-xs font-medium"
                            />
                        </div>

                        {/* Phone Field */}
                        <div className="relative group">
                            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-green-600 transition-colors">
                                <Phone size={16} />
                            </span>
                            <input
                                required
                                type="tel"
                                placeholder="Phone Number"
                                value={formData.phone}
                                onChange={(e) => {
                                    setFormData({ ...formData, phone: e.target.value });
                                    if (errors.phone) setErrors({ ...errors, phone: undefined });
                                }}
                                className={`w-full bg-slate-50 border-2 rounded-xl py-2.5 pl-10 pr-4 text-slate-900 placeholder:text-slate-400 outline-none transition-all text-xs font-medium ${errors.phone ? "border-red-400 focus:border-red-500" : "border-transparent focus:border-green-500/30 focus:bg-white"
                                    }`}
                            />
                            <AnimatePresence>
                                {errors.phone && (
                                    <motion.p
                                        initial={{ opacity: 0, y: -10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, y: -10 }}
                                        className="text-[10px] text-red-500 font-bold mt-1 flex items-center gap-1"
                                    >
                                        <AlertCircle size={10} /> {errors.phone}
                                    </motion.p>
                                )}
                            </AnimatePresence>
                        </div>
                    </div>

                    {/* Email Field */}
                    <div className="relative group">
                        <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-green-600 transition-colors">
                            <Mail size={16} />
                        </span>
                        <input
                            required
                            type="email"
                            placeholder="Email Address"
                            value={formData.email}
                            onChange={(e) => {
                                setFormData({ ...formData, email: e.target.value });
                                if (errors.email) setErrors({ ...errors, email: undefined });
                            }}
                            className={`w-full bg-slate-50 border-2 rounded-xl py-2.5 pl-10 pr-4 text-slate-900 placeholder:text-slate-400 outline-none transition-all text-xs font-medium ${errors.email ? "border-red-400 focus:border-red-500" : "border-transparent focus:border-green-500/30 focus:bg-white"
                                }`}
                        />
                        <AnimatePresence>
                            {errors.email && (
                                <motion.p
                                    initial={{ opacity: 0, y: -10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -10 }}
                                    className="text-[10px] text-red-500 font-bold mt-1 flex items-center gap-1"
                                >
                                    <AlertCircle size={10} /> {errors.email}
                                </motion.p>
                            )}
                        </AnimatePresence>
                    </div>

                    {/* Message Field */}
                    <div className="relative group">
                        <span className="absolute left-4 top-4 text-slate-400 group-focus-within:text-green-600 transition-colors">
                            <MessageSquare size={16} />
                        </span>
                        <textarea
                            rows={2}
                            placeholder="How can we help you?"
                            value={formData.message}
                            onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                            className="w-full bg-slate-50 border-2 border-transparent focus:border-green-500/30 focus:bg-white rounded-xl py-2.5 pl-10 pr-4 text-slate-900 placeholder:text-slate-400 outline-none transition-all text-xs font-medium resize-none"
                        />
                    </div>

                    {/* Submit Button */}
                    <button
                        type="submit"
                        disabled={status === "loading"}
                        className="w-full bg-slate-900 text-white py-3 rounded-xl font-bold text-sm flex items-center justify-center gap-3 hover:bg-green-600 hover:shadow-lg hover:shadow-green-100 transition-all active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed group"
                    >
                        {status === "loading" ? (
                            <span className="w-5 h-5 border-3 border-white/30 border-t-white rounded-full animate-spin" />
                        ) : (
                            <>
                                Claim Free Consultation
                                <Send size={18} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                            </>
                        )}
                    </button>

                    <p className="text-center text-slate-400 text-[10px] uppercase font-bold tracking-widest mt-3">
                        🛡️ Your data is secure and confidential
                    </p>
                </form>
            </div>
        </div>
    );
}

"use client";

import { motion } from "framer-motion";
import { Calendar, Download, Check, ShieldCheck, User, MapPin } from "lucide-react";
import { format } from "date-fns";
import Image from "next/image";
import type { BookingData } from "./BookingWizard";

const confettiColors = ["#16a34a", "#4ade80", "#10b981", "#22c55e", "#84cc16"];

const ConfettiPiece = ({ index }: { index: number }) => (
    <motion.div
        className="absolute w-1.5 h-1.5 rounded-full"
        style={{
            background: confettiColors[index % confettiColors.length],
            left: `${Math.random() * 100}%`,
            top: -10,
        }}
        initial={{ y: -20, rotate: 0, opacity: 1 }}
        animate={{
            y: typeof window !== "undefined" ? window.innerHeight + 50 : 800,
            rotate: Math.random() * 720 - 360,
            opacity: 0,
        }}
        transition={{
            duration: 2.2 + Math.random() * 1.5,
            delay: Math.random() * 0.5,
            ease: "easeIn",
        }}
    />
);

interface SuccessStateProps {
    data: BookingData;
}

const SuccessState = ({ data }: SuccessStateProps) => {
    const confirmationId = `DCP-${Math.random().toString(36).substring(2, 8).toUpperCase()}`;

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-900/40 backdrop-blur-xl p-4 overflow-y-auto">
            <div className="fixed inset-0 pointer-events-none overflow-hidden">
                {Array.from({ length: 40 }).map((_, i) => (
                    <ConfettiPiece key={i} index={i} />
                ))}
            </div>

            <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ type: "spring", duration: 0.6, bounce: 0.2 }}
                className="bg-white rounded-[2.5rem] p-6 md:p-10 max-w-md w-full text-center relative z-10 shadow-[0_20px_50px_rgba(0,0,0,0.1)] border border-slate-100"
            >
                {/* Header Icon */}
                <div className="mx-auto w-12 h-12 rounded-2xl bg-green-600 flex items-center justify-center shadow-lg shadow-green-100 mb-6">
                    <Check size={24} className="text-white" strokeWidth={3} />
                </div>

                <div className="mb-6">
                    <h2 className="text-2xl md:text-3xl font-black text-slate-900 mb-2 tracking-tight">
                        Booking Confirmed
                    </h2>
                    <div className="inline-flex items-center gap-1.5 bg-slate-50 px-3 py-1 rounded-full mb-3 border border-slate-100/50">
                        <span className="text-[9px] uppercase tracking-widest font-black text-slate-400">Confirmation:</span>
                        <span className="text-[10px] font-bold text-slate-600 tracking-tight">{confirmationId}</span>
                    </div>
                    <p className="text-sm text-slate-500 font-medium">
                        Confirmation sent to <span className="text-slate-900 font-bold">{data.email}</span>
                    </p>
                </div>

                {/* Compact Doctor Info */}
                {data.doctor && (
                    <div className="mb-6 bg-green-50/50 rounded-2xl p-4 border border-green-100/30 flex items-center gap-4 text-left group transition-colors hover:bg-green-50">
                        <div className="relative shrink-0 w-12 h-12 rounded-xl overflow-hidden border-2 border-white shadow-sm">
                            <Image
                                src={data.doctor.image}
                                alt={data.doctor.name}
                                fill
                                className="object-cover object-top"
                            />
                        </div>
                        <div className="min-w-0">
                            <span className="text-[8px] uppercase tracking-widest font-black text-green-600 mb-0.5 block">Your Doctor</span>
                            <h3 className="text-sm font-black text-slate-900 leading-none truncate">{data.doctor.name}</h3>
                            <p className="text-[10px] text-green-600/80 font-bold mt-1 uppercase tracking-wider leading-none">{data.doctor.role}</p>
                        </div>
                        <ShieldCheck size={18} className="ml-auto text-green-500/40 group-hover:text-green-500 transition-colors" />
                    </div>
                )}

                {/* Details List */}
                <div className="bg-slate-50/50 rounded-3xl p-6 mb-8 text-left space-y-4 border border-slate-100/50">
                    <div className="flex justify-between items-center text-xs">
                        <div className="flex items-center gap-2 text-slate-400">
                            <Check size={14} className="text-green-500" />
                            <span className="font-black uppercase tracking-widest text-[9px]">Service</span>
                        </div>
                        <span className="font-bold text-slate-800">{data.treatment}</span>
                    </div>
                    <div className="flex justify-between items-center border-t border-slate-100/50 pt-4 text-xs">
                        <div className="flex items-center gap-2 text-slate-400">
                            <Calendar size={14} />
                            <span className="font-black uppercase tracking-widest text-[9px]">Date</span>
                        </div>
                        <span className="font-bold text-slate-800">{format(data.date, "EEEE, MMM d")}</span>
                    </div>
                    <div className="flex justify-between items-center border-t border-slate-100/50 pt-4 text-xs">
                        <div className="flex items-center gap-2 text-slate-400">
                            <MapPin size={14} />
                            <span className="font-black uppercase tracking-widest text-[9px]">Time</span>
                        </div>
                        <div className="bg-green-600 text-white px-2.5 py-1 rounded-lg font-black text-[10px] shadow-md shadow-green-50">
                            {data.time}
                        </div>
                    </div>
                </div>

                {/* Action Row */}
                <div className="grid grid-cols-3 gap-2 pb-8">
                    {["Google", "Outlook", "iCal"].map((cal) => (
                        <button
                            key={cal}
                            className="flex flex-col items-center gap-1.5 py-3 rounded-xl border border-slate-100 bg-white text-[9px] font-black uppercase tracking-widest text-slate-500 hover:border-green-600 hover:text-green-600 transition-all hover:bg-green-50/20"
                        >
                            <Calendar size={12} strokeWidth={3} />
                            {cal}
                        </button>
                    ))}
                </div>

                <div className="pt-6 border-t border-slate-50">
                    <button
                        onClick={() => window.location.href = "/"}
                        className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 hover:text-green-600 transition-all"
                    >
                        Return to home
                    </button>
                </div>
            </motion.div>
        </div>
    );
};

export default SuccessState;

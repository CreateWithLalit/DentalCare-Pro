"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check, ArrowRight, ArrowLeft, Sparkles, SmilePlus, ScanLine, Brush, ShieldCheck, User, Mail, Phone } from "lucide-react";
import { addDays, format, isToday, isTomorrow } from "date-fns";

import { services } from "@/lib/dummy-data/services";
import { doctors, type Doctor } from "@/lib/dummy-data/doctors";

const treatments = services.map(s => ({
    id: s.slug,
    name: s.title,
    price: s.price.split('–')[0].trim(),
    duration: s.duration,
    icon: s.icon === "🦷" ? Sparkles :
        s.icon === "✨" ? Brush :
            s.icon === "😁" ? SmilePlus :
                s.icon === "🔧" ? ShieldCheck :
                    s.icon === "💉" ? ScanLine : Sparkles
}));

const timeSlots = [
    "9:00 AM", "9:30 AM", "10:00 AM", "10:30 AM",
    "11:00 AM", "11:30 AM", "1:00 PM", "1:30 PM",
    "2:00 PM", "2:30 PM", "3:00 PM", "3:30 PM",
    "4:00 PM", "4:30 PM",
];

const getDayLabel = (date: Date) => {
    if (isToday(date)) return "Today";
    if (isTomorrow(date)) return "Tomorrow";
    return format(date, "EEE");
};

const next7Days = Array.from({ length: 7 }, (_, i) => addDays(new Date(), i));

export interface BookingData {
    treatment: string;
    date: Date;
    time: string;
    name: string;
    email: string;
    phone: string;
    doctor?: Doctor;
}

interface BookingWizardProps {
    onComplete: (data: BookingData) => void;
    preselectedDoctor?: Doctor;
}

const slideVariants = {
    enter: { opacity: 0, y: 24 },
    center: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -24 },
};

const BookingWizard = ({ onComplete, preselectedDoctor }: BookingWizardProps) => {
    const [step, setStep] = useState(1);
    const [selectedTreatment, setSelectedTreatment] = useState("");
    const [selectedDate, setSelectedDate] = useState<Date>(next7Days[0]);
    const [selectedTime, setSelectedTime] = useState("");
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [phone, setPhone] = useState("");
    const [errors, setErrors] = useState<{ email?: string; phone?: string }>({});

    const validateEmail = (val: string) => {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!val) return "Email is required";
        if (!emailRegex.test(val)) return "Please enter a valid email address";
        return "";
    };

    const validatePhone = (val: string) => {
        // Validates Indian phone numbers (10 digits, starts with 6-9)
        const phoneRegex = /^[6-9]\d{9}$/;
        if (!val) return "Phone number is required";
        if (!phoneRegex.test(val.replace(/\D/g, ""))) return "Enter a valid 10-digit mobile number";
        return "";
    };

    const canProceed = () => {
        if (step === 1) return !!selectedTreatment;
        if (step === 2) return !!selectedDate && !!selectedTime;
        if (step === 3) {
            return !!name && !validateEmail(email) && !validatePhone(phone);
        }
        return false;
    };

    const handleNext = () => {
        if (step === 3) {
            const emailError = validateEmail(email);
            const phoneError = validatePhone(phone);
            setErrors({ email: emailError, phone: phoneError });

            if (emailError || phoneError || !name) {
                return; // Prevent proceeding if there are errors or name is empty
            }
        }

        if (step < 3) setStep(step + 1);
        else {
            onComplete({
                treatment: treatments.find(t => t.id === selectedTreatment)?.name || selectedTreatment,
                date: selectedDate,
                time: selectedTime,
                name,
                email,
                phone,
                doctor: preselectedDoctor
            });
        }
    };

    const steps = ["Treatment", "Date & Time", "Your Info"];

    return (
        <div className="bg-white/80 backdrop-blur-xl border border-slate-100 shadow-xl shadow-slate-200/40 p-5 md:p-8 rounded-[2rem]">
            {/* Step indicator */}
            <div className="flex items-center gap-2 mb-8">
                {steps.map((label, i) => (
                    <div key={label} className="flex items-center gap-2 flex-1">
                        <div
                            className={`w-8 h-8 rounded-xl flex items-center justify-center text-xs font-bold transition-all duration-300 ${i + 1 < step
                                ? "bg-green-600 text-white"
                                : i + 1 === step
                                    ? "bg-green-600 text-white shadow-md shadow-green-100"
                                    : "bg-slate-100 text-slate-400"
                                }`}
                        >
                            {i + 1 < step ? <Check size={14} /> : i + 1}
                        </div>
                        <span className={`text-[10px] font-bold hidden sm:inline uppercase tracking-widest ${i + 1 === step ? "text-slate-800" : "text-slate-400"}`}>
                            {label}
                        </span>
                        {i < steps.length - 1 && (
                            <div className={`flex-1 h-0.5 rounded-full ${i + 1 < step ? "bg-green-600" : "bg-slate-100"}`} />
                        )}
                    </div>
                ))}
            </div>

            {/* Content */}
            <AnimatePresence mode="wait">
                <motion.div
                    key={step}
                    variants={slideVariants}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    transition={{ duration: 0.35, ease: "easeOut" }}
                >
                    {step === 1 && (
                        <div>
                            <h2 className="text-xl font-bold text-slate-900 mb-1">Choose Your Treatment</h2>
                            <p className="text-slate-500 mb-6 text-sm font-medium">Select the specialized service that fits your needs</p>
                            <div className="grid gap-3">
                                {treatments.map((t) => {
                                    const Icon = t.icon;
                                    const selected = selectedTreatment === t.id;
                                    return (
                                        <motion.button
                                            key={t.id}
                                            whileHover={{ scale: 1.005, x: 2 }}
                                            whileTap={{ scale: 0.995 }}
                                            onClick={() => setSelectedTreatment(t.id)}
                                            className={`flex items-center gap-4 p-3.5 rounded-2xl border-2 text-left transition-all duration-300 ${selected
                                                ? "border-green-600 bg-green-50/40 shadow-lg shadow-green-50"
                                                : "border-slate-50 bg-white hover:border-green-100 hover:bg-green-50/10"
                                                }`}
                                        >
                                            <div className={`w-11 h-11 rounded-xl flex items-center justify-center transition-all ${selected ? "bg-green-600 text-white shadow-md shadow-green-100" : "bg-slate-50 text-slate-400"
                                                }`}>
                                                <Icon size={20} />
                                            </div>
                                            <div className="flex-1">
                                                <div className="font-bold text-slate-900 leading-tight">{t.name}</div>
                                                <div className="text-[12px] text-slate-400 font-medium mt-0.5 uppercase tracking-wide">{t.duration}</div>
                                            </div>
                                            <div className="text-right">
                                                <div className="font-bold text-green-700 text-sm tracking-tight">{t.price}</div>
                                                {selected && (
                                                    <motion.div
                                                        initial={{ scale: 0 }}
                                                        animate={{ scale: 1 }}
                                                        className="w-5 h-5 rounded-full bg-green-600 text-white flex items-center justify-center ml-auto mt-1"
                                                    >
                                                        <Check size={12} />
                                                    </motion.div>
                                                )}
                                            </div>
                                        </motion.button>
                                    );
                                })}
                            </div>
                        </div>
                    )}

                    {step === 2 && (
                        <div>
                            <h2 className="text-xl font-bold text-slate-900 mb-1">Pick a Date & Time</h2>
                            <p className="text-slate-500 mb-6 text-sm font-medium">Choose your preferred appointment slot</p>

                            {/* Day scroller */}
                            <div className="flex gap-2.5 overflow-x-auto pb-4 mb-6 -mx-1 px-1 scrollbar-none">
                                {next7Days.map((day) => {
                                    const selected = format(selectedDate, "yyyy-MM-dd") === format(day, "yyyy-MM-dd");
                                    return (
                                        <motion.button
                                            key={day.toISOString()}
                                            whileHover={{ y: -2 }}
                                            whileTap={{ scale: 0.95 }}
                                            onClick={() => setSelectedDate(day)}
                                            className={`flex flex-col items-center min-w-[70px] py-3 px-2 rounded-2xl border-2 transition-all duration-300 ${selected
                                                ? "border-green-600 bg-green-600 text-white shadow-xl shadow-green-100"
                                                : "border-slate-50 bg-white text-slate-900 hover:border-green-200"
                                                }`}
                                        >
                                            <span className={`text-[9px] font-bold uppercase tracking-widest mb-1 ${selected ? "text-white/80" : "text-slate-400"}`}>
                                                {getDayLabel(day)}
                                            </span>
                                            <span className="text-xl font-bold mb-0.5">{format(day, "d")}</span>
                                            <span className={`text-[9px] font-bold uppercase tracking-widest ${selected ? "text-white/80" : "text-slate-400"}`}>
                                                {format(day, "MMM")}
                                            </span>
                                        </motion.button>
                                    );
                                })}
                            </div>

                            {/* Time chips */}
                            <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
                                {timeSlots.map((time) => {
                                    const selected = selectedTime === time;
                                    return (
                                        <motion.button
                                            key={time}
                                            whileHover={{ y: -1 }}
                                            whileTap={{ scale: 0.96 }}
                                            onClick={() => setSelectedTime(time)}
                                            className={`py-3 rounded-xl font-bold text-xs transition-all duration-300 border-2 ${selected
                                                ? "bg-green-600 border-green-600 text-white shadow-md shadow-green-100"
                                                : "bg-white border-slate-50 text-slate-600 hover:border-green-200 hover:text-green-600"
                                                }`}
                                        >
                                            {time}
                                        </motion.button>
                                    );
                                })}
                            </div>
                        </div>
                    )}

                    {step === 3 && (
                        <div>
                            <h2 className="text-xl font-bold text-slate-900 mb-1">Your Information</h2>
                            <p className="text-slate-500 mb-6 text-sm font-medium">Almost there! We just need a few details</p>
                            <div className="space-y-4">
                                {[
                                    { id: "name", icon: User, label: "Full Name", value: name, setter: setName, type: "text", placeholder: "John Doe" },
                                    { id: "email", icon: Mail, label: "Email Address", value: email, setter: setEmail, type: "email", placeholder: "john@example.com", error: errors.email },
                                    { id: "phone", icon: Phone, label: "Phone Number", value: phone, setter: setPhone, type: "tel", placeholder: "+91 98XXX-XXXXX", error: errors.phone },
                                ].map((field, i) => (
                                    <motion.div
                                        key={field.label}
                                        initial={{ opacity: 0, y: 12 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: i * 0.1 }}
                                    >
                                        <label className="block text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-1.5 ml-1">{field.label}</label>
                                        <div className="relative group">
                                            <field.icon size={16} className={`absolute left-3.5 top-1/2 -translate-y-1/2 transition-colors ${field.error ? "text-red-400" : "text-slate-300 group-focus-within:text-green-600"}`} />
                                            <input
                                                type={field.type}
                                                value={field.value}
                                                onChange={(e) => {
                                                    field.setter(e.target.value);
                                                    if (field.id === "email") setErrors(prev => ({ ...prev, email: validateEmail(e.target.value) }));
                                                    if (field.id === "phone") setErrors(prev => ({ ...prev, phone: validatePhone(e.target.value) }));
                                                }}
                                                placeholder={field.placeholder}
                                                className={`w-full pl-10 pr-4 py-3.5 rounded-xl border-2 bg-white text-slate-900 font-bold placeholder:text-slate-300 focus:outline-none transition-all text-sm ${field.error
                                                    ? "border-red-200 focus:border-red-400 focus:ring-4 focus:ring-red-50"
                                                    : "border-slate-50 focus:border-green-600 focus:ring-4 focus:ring-green-50/50"
                                                    }`}
                                            />
                                        </div>
                                        {field.error && (
                                            <motion.p
                                                initial={{ opacity: 0, y: -4 }}
                                                animate={{ opacity: 1, y: 0 }}
                                                className="text-[10px] font-bold text-red-500 mt-1 ml-1 uppercase tracking-wide"
                                            >
                                                {field.error}
                                            </motion.p>
                                        )}
                                    </motion.div>
                                ))}
                            </div>
                        </div>
                    )}
                </motion.div>
            </AnimatePresence>

            {/* Navigation */}
            <div className="flex items-center justify-between mt-8 pt-6 border-t border-slate-100">
                {step > 1 ? (
                    <button
                        onClick={() => setStep(step - 1)}
                        className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-widest text-slate-400 hover:text-slate-900 transition-colors"
                    >
                        <ArrowLeft size={14} />
                        Back
                    </button>
                ) : (
                    <div />
                )}
                <motion.button
                    whileHover={{ scale: canProceed() ? 1.02 : 1 }}
                    whileTap={{ scale: canProceed() ? 0.98 : 1 }}
                    onClick={handleNext}
                    disabled={!canProceed()}
                    className={`flex items-center gap-2 px-6 py-3.5 rounded-2xl text-[10px] font-bold uppercase tracking-widest transition-all duration-300 ${canProceed()
                        ? "bg-green-600 text-white shadow-xl shadow-green-100 hover:bg-green-500"
                        : "bg-slate-100 text-slate-300 cursor-not-allowed"
                        }`}
                >
                    {step === 3 ? "Confirm Booking" : "Next Step"}
                    <ArrowRight size={16} />
                </motion.button>
            </div>
        </div>
    );
};

export default BookingWizard;

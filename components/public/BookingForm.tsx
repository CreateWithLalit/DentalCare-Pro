"use client";

import { useState } from "react";
import Link from "next/link";
import { services } from "@/lib/dummy-data/services";
import {
    CheckCircle,
    User,
    Phone,
    Mail,
    Calendar,
    Clock,
    FileText,
    Stethoscope,
    Info,
    MapPin,
    Mail as MailIcon
} from "lucide-react";

const timeSlots = [
    "10:00 AM", "10:30 AM", "11:00 AM", "11:30 AM",
    "12:00 PM", "12:30 PM", "02:00 PM", "02:30 PM",
    "03:00 PM", "03:30 PM", "04:00 PM", "04:30 PM",
    "05:00 PM", "05:30 PM", "06:00 PM", "06:30 PM"
];

export default function BookingForm() {
    const today = new Date().toISOString().split('T')[0];

    const initialFormData = {
        firstName: "",
        lastName: "",
        phone: "",
        email: "",
        age: "",
        treatment: "",
        date: "",
        timeSlot: "",
        isNewPatient: "new",
        notes: ""
    };

    const [formData, setFormData] = useState(initialFormData);
    const [submitted, setSubmitted] = useState(false);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        const { firstName, phone, treatment, date, timeSlot } = formData;

        if (!firstName || !phone || !treatment || !date || !timeSlot) {
            alert("Please fill all required fields (*)");
            return;
        }

        setSubmitted(true);
    };

    const handleReset = () => {
        setFormData(initialFormData);
        setSubmitted(false);
    };

    if (submitted) {
        return (
            <div className="bg-white rounded-2xl p-8 md:p-16 shadow-sm border border-slate-100 text-center animate-fade-in max-w-4xl mx-auto">
                <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                    <CheckCircle className="w-10 h-10 text-green-600" />
                </div>
                <h2 className="text-2xl font-bold text-slate-800 mb-3">Appointment Booked!</h2>
                <p className="text-slate-500 max-w-md mx-auto mb-8">
                    Thank you <span className="text-green-600 font-semibold">{formData.firstName}</span>! We have received your appointment request. Our team will call you within 2 hours to confirm your slot.
                </p>

                <div className="bg-green-50 rounded-xl p-6 mb-8 max-w-md mx-auto text-left">
                    <div className="space-y-3">
                        <div className="flex justify-between items-center border-b border-green-100 pb-2">
                            <span className="text-slate-500 text-sm">Treatment</span>
                            <span className="font-semibold text-slate-800 text-sm">{formData.treatment}</span>
                        </div>
                        <div className="flex justify-between items-center border-b border-green-100 pb-2">
                            <span className="text-slate-500 text-sm">Date</span>
                            <span className="font-semibold text-slate-800 text-sm">{formData.date}</span>
                        </div>
                        <div className="flex justify-between items-center border-b border-green-100 pb-2">
                            <span className="text-slate-500 text-sm">Time Slot</span>
                            <span className="font-semibold text-slate-800 text-sm">{formData.timeSlot}</span>
                        </div>
                        <div className="flex justify-between items-center">
                            <span className="text-slate-500 text-sm">Phone</span>
                            <span className="font-semibold text-slate-800 text-sm">{formData.phone}</span>
                        </div>
                    </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <button
                        onClick={handleReset}
                        className="px-8 py-3 rounded-xl border border-slate-200 text-slate-600 font-semibold hover:bg-slate-50 transition-all"
                    >
                        Book Another Appointment
                    </button>
                    <Link
                        href="/"
                        className="px-8 py-3 rounded-xl bg-green-600 text-white font-semibold hover:bg-green-500 transition-all"
                    >
                        Go to Home
                    </Link>
                </div>
            </div>
        );
    }

    return (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start max-w-6xl mx-auto px-4 py-8">
            {/* Left Side: Main Form */}
            <div className="lg:col-span-2">
                <div className="bg-white rounded-2xl p-8 shadow-sm border border-slate-100">
                    <h1 className="text-2xl font-bold text-slate-800 mb-2">Book Your Appointment</h1>
                    <p className="text-slate-500 text-sm mb-8">Fill in your details and we'll confirm your slot shortly.</p>

                    <form onSubmit={handleSubmit} className="space-y-8">
                        {/* Section 1: Personal Information */}
                        <div>
                            <div className="flex items-center gap-2 mb-4">
                                <span className="text-xs font-bold uppercase tracking-wider text-green-600">Personal Information</span>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                                <div>
                                    <label htmlFor="firstName" className="input-label">First Name <span className="text-red-500">*</span></label>
                                    <div className="relative">
                                        <User className="absolute left-3 top-3.5 w-4 h-4 text-slate-400" />
                                        <input
                                            type="text"
                                            id="firstName"
                                            name="firstName"
                                            value={formData.firstName}
                                            onChange={handleChange}
                                            placeholder="John"
                                            className="input-field pl-10"
                                            required
                                        />
                                    </div>
                                </div>
                                <div>
                                    <label htmlFor="lastName" className="input-label">Last Name</label>
                                    <input
                                        type="text"
                                        id="lastName"
                                        name="lastName"
                                        value={formData.lastName}
                                        onChange={handleChange}
                                        placeholder="Doe"
                                        className="input-field"
                                    />
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                                <div>
                                    <label htmlFor="phone" className="input-label">Phone Number <span className="text-red-500">*</span></label>
                                    <div className="relative">
                                        <Phone className="absolute left-3 top-3.5 w-4 h-4 text-slate-400" />
                                        <input
                                            type="tel"
                                            id="phone"
                                            name="phone"
                                            value={formData.phone}
                                            onChange={handleChange}
                                            placeholder="+91 98XXX-XXXXX"
                                            className="input-field pl-10"
                                            required
                                        />
                                    </div>
                                </div>
                                <div>
                                    <label htmlFor="email" className="input-label">Email Address</label>
                                    <div className="relative">
                                        <Mail className="absolute left-3 top-3.5 w-4 h-4 text-slate-400" />
                                        <input
                                            type="email"
                                            id="email"
                                            name="email"
                                            value={formData.email}
                                            onChange={handleChange}
                                            placeholder="john@example.com"
                                            className="input-field pl-10"
                                        />
                                    </div>
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-end">
                                <div>
                                    <label htmlFor="age" className="input-label">Age</label>
                                    <input
                                        type="number"
                                        id="age"
                                        name="age"
                                        value={formData.age}
                                        onChange={handleChange}
                                        placeholder="25"
                                        className="input-field"
                                    />
                                </div>
                                <div>
                                    <span className="input-label">Are you a new patient?</span>
                                    <div className="flex gap-6 py-3 px-4 rounded-xl border border-slate-100 bg-slate-50/50">
                                        <label className="flex items-center gap-2 cursor-pointer group">
                                            <input
                                                type="radio"
                                                name="isNewPatient"
                                                value="new"
                                                checked={formData.isNewPatient === "new"}
                                                onChange={handleChange}
                                                className="w-4 h-4 accent-green-600 cursor-pointer"
                                            />
                                            <span className="text-sm font-medium text-slate-600 group-hover:text-slate-900 transition-colors">New Patient</span>
                                        </label>
                                        <label className="flex items-center gap-2 cursor-pointer group">
                                            <input
                                                type="radio"
                                                name="isNewPatient"
                                                value="existing"
                                                checked={formData.isNewPatient === "existing"}
                                                onChange={handleChange}
                                                className="w-4 h-4 accent-green-600 cursor-pointer"
                                            />
                                            <span className="text-sm font-medium text-slate-600 group-hover:text-slate-900 transition-colors">Existing Patient</span>
                                        </label>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Section 2: Appointment Details */}
                        <div>
                            <div className="flex items-center gap-2 mb-4">
                                <span className="text-xs font-bold uppercase tracking-wider text-green-600">Appointment Details</span>
                            </div>

                            <div className="mb-4">
                                <label htmlFor="treatment" className="input-label">Select Treatment <span className="text-red-500">*</span></label>
                                <div className="relative">
                                    <Stethoscope className="absolute left-3 top-3.5 w-4 h-4 text-slate-400" />
                                    <select
                                        id="treatment"
                                        name="treatment"
                                        value={formData.treatment}
                                        onChange={handleChange}
                                        className="input-field pl-10 appearance-none bg-no-repeat bg-[right_0.75rem_center] bg-[url('data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20fill%3D%22none%22%20viewBox%3D%220%200%2024%2024%22%20stroke%3D%22%2394a3b8%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Cpath%20d%3D%22m6%209%206%206%206-6%22%2F%3E%3C%2Fsvg%3E')]"
                                        required
                                    >
                                        <option value="" disabled>Select a treatment</option>
                                        {services.map(service => (
                                            <option key={service.id} value={service.title}>{service.title}</option>
                                        ))}
                                    </select>
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <label htmlFor="date" className="input-label">Preferred Date <span className="text-red-500">*</span></label>
                                    <div className="relative">
                                        <Calendar className="absolute left-3 top-3.5 w-4 h-4 text-slate-400" />
                                        <input
                                            type="date"
                                            id="date"
                                            name="date"
                                            min={today}
                                            value={formData.date}
                                            onChange={handleChange}
                                            className="input-field pl-10"
                                            required
                                        />
                                    </div>
                                </div>
                                <div>
                                    <label htmlFor="timeSlot" className="input-label">Preferred Time Slot <span className="text-red-500">*</span></label>
                                    <div className="relative">
                                        <Clock className="absolute left-3 top-3.5 w-4 h-4 text-slate-400" />
                                        <select
                                            id="timeSlot"
                                            name="timeSlot"
                                            value={formData.timeSlot}
                                            onChange={handleChange}
                                            className="input-field pl-10 appearance-none bg-no-repeat bg-[right_0.75rem_center] bg-[url('data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20fill%3D%22none%22%20viewBox%3D%220%200%2024%2024%22%20stroke%3D%22%2394a3b8%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Cpath%20d%3D%22m6%209%206%206%206-6%22%2F%3E%3C%2Fsvg%3E')]"
                                            required
                                        >
                                            <option value="" disabled>Select a time</option>
                                            {timeSlots.map(slot => (
                                                <option key={slot} value={slot}>{slot}</option>
                                            ))}
                                        </select>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Section 3: Additional Notes */}
                        <div>
                            <div className="flex items-center gap-2 mb-4">
                                <span className="text-xs font-bold uppercase tracking-wider text-green-600">Additional Notes (Optional)</span>
                            </div>
                            <div className="relative">
                                <FileText className="absolute left-3 top-3.5 w-4 h-4 text-slate-400" />
                                <textarea
                                    id="notes"
                                    name="notes"
                                    value={formData.notes}
                                    onChange={handleChange}
                                    rows={4}
                                    placeholder="Any specific concerns, allergies, or requests for your dentist..."
                                    className="input-field pl-10 resize-none"
                                />
                            </div>
                        </div>

                        <button
                            type="submit"
                            className="w-full bg-green-600 text-white py-4 rounded-xl font-semibold text-base hover:bg-green-500 transition-all shadow-lg shadow-green-100 hover:shadow-green-200 hover:-translate-y-0.5 active:translate-y-0"
                        >
                            Confirm Appointment →
                        </button>
                    </form>
                </div>
            </div>

            {/* Right Side: Info Sidebar */}
            <div className="space-y-6">
                {/* Clinic Info */}
                <div className="bg-green-600 rounded-3xl p-8 text-white shadow-xl shadow-green-100">
                    <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
                        <span>DentalCare Pro</span>
                    </h3>
                    <div className="space-y-5">
                        <div className="flex items-start gap-4">
                            <div className="bg-white/10 p-2 rounded-lg">
                                <MapPin className="w-5 h-5 text-green-100" />
                            </div>
                            <div>
                                <p className="text-xs text-green-200 font-bold uppercase tracking-wider mb-1">Clinic Address</p>
                                <p className="text-sm font-medium">123 Health Street, Sector 18, Noida</p>
                            </div>
                        </div>
                        <div className="flex items-start gap-4">
                            <div className="bg-white/10 p-2 rounded-lg">
                                <Phone className="w-5 h-5 text-green-100" />
                            </div>
                            <div>
                                <p className="text-xs text-green-200 font-bold uppercase tracking-wider mb-1">Call for Assistance</p>
                                <p className="text-sm font-medium">+91 98XXX-XXXXX</p>
                            </div>
                        </div>
                        <div className="flex items-start gap-4">
                            <div className="bg-white/10 p-2 rounded-lg">
                                <MailIcon className="w-5 h-5 text-green-100" />
                            </div>
                            <div>
                                <p className="text-xs text-green-200 font-bold uppercase tracking-wider mb-1">Email Support</p>
                                <p className="text-sm font-medium">hello@dentalcarepro.com</p>
                            </div>
                        </div>
                        <div className="flex items-start gap-4">
                            <div className="bg-white/10 p-2 rounded-lg">
                                <Clock className="w-5 h-5 text-green-100" />
                            </div>
                            <div>
                                <p className="text-xs text-green-200 font-bold uppercase tracking-wider mb-1">Working Hours</p>
                                <p className="text-sm font-medium">Mon–Sat: 10AM – 7PM</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Why Book Online */}
                <div className="bg-white rounded-3xl p-8 border border-slate-100 shadow-sm">
                    <h3 className="text-lg font-bold text-slate-800 mb-6 flex items-center gap-2">
                        <Info className="w-5 h-5 text-green-600" />
                        Why Book Online?
                    </h3>
                    <ul className="space-y-4">
                        {[
                            "Instant confirmation",
                            "No waiting on hold",
                            "Choose your preferred slot",
                            "Free cancellation"
                        ].map((item, idx) => (
                            <li key={idx} className="flex items-center gap-3 text-slate-600 text-sm font-medium">
                                <div className="bg-green-100 p-1.5 rounded-full">
                                    <CheckCircle className="w-3.5 h-3.5 text-green-600" />
                                </div>
                                {item}
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Emergency Card */}
                <div className="bg-red-50 rounded-3xl p-8 border border-red-100">
                    <div className="flex items-center gap-3 mb-4">
                        <span className="text-2xl">🚨</span>
                        <h3 className="font-bold text-red-700">Dental Emergency?</h3>
                    </div>
                    <p className="text-red-800/70 text-sm leading-relaxed mb-6">
                        Don't wait for an appointment. Call us immediately for same-day emergency care.
                    </p>
                    <a
                        href="tel:+919800000000"
                        className="block w-full bg-red-600 text-white py-4 rounded-xl font-bold text-center text-sm hover:bg-red-700 transition-all shadow-lg shadow-red-200"
                    >
                        Call Now
                    </a>
                </div>
            </div>
        </div>
    );
}

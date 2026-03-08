import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { doctors } from "@/lib/dummy-data/doctors";
import { ChevronRight, Award, GraduationCap, Star, Calendar } from "lucide-react";

interface Props {
    params: Promise<{ id: string }>;
}

export async function generateStaticParams() {
    return doctors.map((doctor) => ({
        id: doctor.slug,
    }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { id } = await params;
    const doctor = doctors.find((d) => d.slug === id);

    if (!doctor) return { title: "Doctor Not Found" };

    return {
        title: `${doctor.name} — ${doctor.role} | DentalCare Pro`,
        description: doctor.bio.substring(0, 160),
    };
}

export default async function DoctorProfilePage({ params }: Props) {
    const { id } = await params;
    const doctor = doctors.find((d) => d.slug === id);

    if (!doctor) notFound();

    return (
        <main className="min-h-screen bg-white">
            {/* Breadcrumbs */}
            <div className="bg-slate-50 border-b border-slate-100">
                <div className="max-w-6xl mx-auto px-4 py-4">
                    <div className="flex items-center gap-2 text-sm font-medium text-slate-400">
                        <Link href="/" className="hover:text-green-600 transition-colors">Home</Link>
                        <ChevronRight size={14} />
                        <span className="text-slate-900">Our Doctors</span>
                        <ChevronRight size={14} />
                        <span className="text-green-600">{doctor.name}</span>
                    </div>
                </div>
            </div>

            {/* Profile Header section */}
            <section className="py-12 md:py-20">
                <div className="max-w-6xl mx-auto px-4">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">

                        {/* Left: Image Card */}
                        <div className="lg:col-span-4 sticky top-24">
                            <div className="relative group">
                                <div className="absolute -inset-4 bg-green-50 rounded-[3rem] blur-2xl opacity-50 group-hover:opacity-100 transition-opacity" />
                                <div className="relative aspect-[4/5] rounded-[2.5rem] overflow-hidden border-8 border-white shadow-2xl">
                                    <Image
                                        src={doctor.image}
                                        alt={doctor.name}
                                        fill
                                        className="object-cover object-top"
                                        priority
                                    />
                                </div>

                                {/* Experience Badge */}
                                <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 bg-white rounded-2xl shadow-xl border border-slate-50 p-4 w-[85%] text-center">
                                    <p className="text-green-600 font-black text-xl leading-none">{doctor.experience.split(' ')[0]}</p>
                                    <p className="text-[10px] uppercase tracking-widest font-bold text-slate-400 mt-1">Years of Excellence</p>
                                </div>
                            </div>
                        </div>

                        {/* Right: Content */}
                        <div className="lg:col-span-8">
                            <div className="mb-10">
                                <span className="inline-flex items-center gap-2 bg-green-50 text-green-700 px-4 py-2 rounded-xl font-bold text-xs uppercase tracking-widest mb-6">
                                    <Star size={14} className="fill-green-600" /> Specialist Provider
                                </span>
                                <h1 className="text-4xl md:text-6xl font-black text-slate-900 mb-4 tracking-tight">
                                    {doctor.name}
                                </h1>
                                <p className="text-xl md:text-2xl font-bold text-green-600 mb-6">
                                    {doctor.role} <span className="text-slate-300 mx-3">|</span> <span className="text-slate-400">{doctor.specialization}</span>
                                </p>
                                <p className="text-lg text-slate-500 leading-relaxed max-w-3xl">
                                    {doctor.bio}
                                </p>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
                                {/* Education */}
                                <div className="bg-slate-50 rounded-3xl p-8 border border-slate-100">
                                    <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-green-600 mb-6 shadow-sm">
                                        <GraduationCap size={24} />
                                    </div>
                                    <h3 className="text-lg font-bold text-slate-900 mb-4">Education & Training</h3>
                                    <ul className="space-y-4">
                                        {doctor.education.map((edu, i) => (
                                            <li key={i} className="text-sm text-slate-600 flex gap-3">
                                                <span className="w-1.5 h-1.5 rounded-full bg-green-400 mt-1.5 shrink-0" />
                                                {edu}
                                            </li>
                                        ))}
                                    </ul>
                                </div>

                                {/* Expertise */}
                                <div className="bg-green-600 rounded-3xl p-8 shadow-xl shadow-green-100 relative overflow-hidden">
                                    <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16 blur-3xl" />
                                    <div className="w-12 h-12 bg-white/20 backdrop-blur rounded-2xl flex items-center justify-center text-white mb-6">
                                        <Award size={24} />
                                    </div>
                                    <h3 className="text-lg font-bold text-white mb-4">Core Expertise</h3>
                                    <ul className="space-y-4">
                                        {doctor.expertise.map((exp, i) => (
                                            <li key={i} className="text-sm text-green-50 flex gap-3 font-medium">
                                                <CheckIcon />
                                                {exp}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </div>

                            {/* Booking CTA */}
                            <div className="bg-slate-900 rounded-[2.5rem] p-8 md:p-12 relative overflow-hidden">
                                <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
                                    <div>
                                        <h2 className="text-2xl md:text-3xl font-bold text-white mb-2">Ready to smile again?</h2>
                                        <p className="text-slate-400">Book a private consultation with {doctor.name.split(' ')[0] + ' ' + doctor.name.split(' ')[1]}.</p>
                                    </div>
                                    <Link
                                        href={`/booking?doctor=${doctor.slug}`}
                                        className="bg-green-600 text-white px-10 py-5 rounded-2xl font-bold text-lg hover:bg-green-500 transition-all shadow-xl shadow-green-900/40 flex items-center gap-3"
                                    >
                                        <Calendar size={20} />
                                        Secure My Slot
                                    </Link>
                                </div>
                            </div>
                        </div>

                    </div>
                </div>
            </section>
        </main>
    );
}

function CheckIcon() {
    return (
        <svg className="w-5 h-5 text-green-300 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor font-bold">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
        </svg>
    );
}

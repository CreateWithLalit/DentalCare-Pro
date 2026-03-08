import { CheckCircle2, ShieldCheck, Zap, Heart, Sparkles, MapPin, Clock } from "lucide-react";
import Link from "next/link";

export default function AboutPage() {
    return (
        <main className="min-h-screen pt-24 pb-16 bg-white overflow-hidden">
            {/* ── Header Section ────────────────────────────────────────────── */}
            <div className="max-w-6xl mx-auto px-4 mb-20">
                <div className="max-w-3xl">
                    <span className="section-tag mb-4">Our Legacy & Story</span>
                    <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-slate-900 leading-tight mb-8">
                        A Legacy of <span className="text-green-600">Gentle Innovation</span> in Dental Care
                    </h1>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start mt-12">
                    <div className="space-y-6 text-lg text-slate-600 leading-relaxed font-medium">
                        <p>
                            For too long, dental visits have meant sterile waiting rooms,
                            outdated equipment, and that familiar knot of anxiety from
                            painful procedures or impersonal care. Patients—families
                            juggling busy schedules, professionals dreading downtime—deserve
                            better than fear-driven experiences.
                        </p>
                        <p className="border-l-4 border-green-500 pl-6 text-slate-900 italic font-semibold py-2">
                            "We envision a world where dental care is anticipated with excitement,
                            powered by empathetic innovation that elevates every smile to its
                            fullest potential."
                        </p>
                    </div>
                    <div className="space-y-6 text-slate-500 leading-relaxed">
                        <p>
                            That's why DentalCare Pro was founded in Noida in 2020: to fuse
                            deep empathy with "Gentle-Tech" breakthroughs. We pioneered
                            minimally-invasive techniques like laser precision dentistry
                            and AI-guided diagnostics, creating a synergy where clinical
                            excellence meets genuine patient connection.
                        </p>
                        <p>
                            Every detail, from ambient lighting to tailored sedation
                            protocols, reimagines the visit as seamless and reassuring.
                            Today, our patients leave not just with healthier smiles,
                            but with renewed confidence—a radiant, functional
                            transformation that feels effortless.
                        </p>
                    </div>
                </div>
            </div>

            {/* ── Why Choose Us Section ──────────────────────────────────────── */}
            <section className="bg-slate-50 py-16 relative">
                {/* Decorative Background Element */}
                <div className="absolute top-0 right-0 w-1/3 h-full bg-green-50/50 -skew-x-12 translate-x-1/2 pointer-events-none" />

                <div className="max-w-6xl mx-auto px-4 relative z-10">
                    <div className="text-center mb-10">
                        <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-4">Why Choose DentalCare Pro?</h2>
                        <div className="w-16 h-1 bg-green-500 mx-auto rounded-full" />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
                        {/* 1. Team Expertise */}
                        <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 hover:shadow-xl transition-all duration-300 group">
                            <div className="w-14 h-14 bg-green-50 rounded-2xl flex items-center justify-center text-green-600 mb-6 group-hover:bg-green-600 group-hover:text-white transition-colors duration-300">
                                <Heart className="w-8 h-8" />
                            </div>
                            <h3 className="text-xl font-bold text-slate-900 mb-3">Team Expertise</h3>
                            <p className="text-slate-500 leading-relaxed">
                                Our specialists invest in continuous mastery—certified in implantology,
                                orthodontics, and cosmetic synergy—ensuring precision treatments evolve
                                with the latest evidence-based advancements.
                            </p>
                        </div>

                        {/* 2. Technology */}
                        <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 hover:shadow-xl transition-all duration-300 group">
                            <div className="w-14 h-14 bg-green-50 rounded-2xl flex items-center justify-center text-green-600 mb-6 group-hover:bg-green-600 group-hover:text-white transition-colors duration-300">
                                <Zap className="w-8 h-8" />
                            </div>
                            <h3 className="text-xl font-bold text-slate-900 mb-3">Technology</h3>
                            <p className="text-slate-500 leading-relaxed">
                                Seamless digital workflows feature 3D intraoral imaging, laser
                                therapies for bloodless precision, and CAD/CAM restorations
                                crafted chairside for unmatched accuracy.
                            </p>
                        </div>

                        {/* 3. Comfort First */}
                        <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 hover:shadow-xl transition-all duration-300 group">
                            <div className="w-14 h-14 bg-green-50 rounded-2xl flex items-center justify-center text-green-600 mb-6 group-hover:bg-green-600 group-hover:text-white transition-colors duration-300">
                                <Sparkles className="w-8 h-8" />
                            </div>
                            <h3 className="text-xl font-bold text-slate-900 mb-3">The "Comfort First" Protocol</h3>
                            <p className="text-slate-500 leading-relaxed">
                                Empathy drives our spa-inspired environment with nitrous sedation,
                                aromatherapy, and personalized anxiety-reduction plans for truly
                                restorative experiences.
                            </p>
                        </div>

                        {/* 4. Safety & Hygiene */}
                        <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 hover:shadow-xl transition-all duration-300 group">
                            <div className="w-14 h-14 bg-green-50 rounded-2xl flex items-center justify-center text-green-600 mb-6 group-hover:bg-green-600 group-hover:text-white transition-colors duration-300">
                                <ShieldCheck className="w-8 h-8" />
                            </div>
                            <h3 className="text-xl font-bold text-slate-900 mb-3">Safety & Hygiene</h3>
                            <p className="text-slate-500 leading-relaxed">
                                Hospital-grade HEPA filtration, autoclave sterilization cycles
                                exceeding CDC standards, and single-use protocols create an
                                impregnable barrier against risk.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* ── Visit Our Clinic / Map Section ────────────────────────────── */}
            <section className="max-w-6xl mx-auto px-4 py-12 md:py-16">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-center">
                    <div className="lg:col-span-1">
                        <span className="section-tag mb-4">Location</span>
                        <h2 className="text-3xl font-bold text-slate-900 mb-6">Visit Our Clinic</h2>
                        <div className="space-y-6">
                            <div className="flex gap-4">
                                <div className="w-10 h-10 bg-green-50 rounded-xl flex items-center justify-center text-green-600 shrink-0">
                                    <MapPin className="w-5 h-5" />
                                </div>
                                <div>
                                    <p className="font-bold text-slate-900">Noida HQ</p>
                                    <p className="text-slate-500 text-sm">123 Health Street, Sector 18,<br />Noida, UP 201301</p>
                                </div>
                            </div>
                            <div className="flex gap-4">
                                <div className="w-10 h-10 bg-green-50 rounded-xl flex items-center justify-center text-green-600 shrink-0">
                                    <Clock className="w-5 h-5" />
                                </div>
                                <div>
                                    <p className="font-bold text-slate-900">Visiting Hours</p>
                                    <p className="text-slate-500 text-sm">Mon–Sat: 10AM – 7PM<br />Sunday: Emergency Only</p>
                                </div>
                            </div>
                        </div>
                        <a
                            href="https://maps.google.com"
                            target="_blank"
                            className="mt-10 inline-block text-green-600 font-bold hover:underline"
                        >
                            Get Directions on Google Maps →
                        </a>
                    </div>

                    <div className="lg:col-span-2 h-[450px] w-full rounded-[2rem] overflow-hidden shadow-2xl shadow-slate-200 border border-slate-100 relative group">
                        <iframe
                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14013.348232675628!2d77.31776945!3d28.58!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390ce45ed6be9927%3A0x86bd7a46599cc0b!2sSector%2018%2C%20Noida%2C%20Uttar%20Pradesh!5e0!3m2!1sen!2sin!4v1709940000000!5m2!1sen!2sin"
                            width="100%"
                            height="100%"
                            style={{ border: 0 }}
                            allowFullScreen
                            loading="lazy"
                            referrerPolicy="no-referrer-when-downgrade"
                            className="grayscale-[0.2] contrast-[1.1] transition-all duration-700 group-hover:grayscale-0"
                        ></iframe>
                    </div>
                </div>
            </section>

            {/* ── Closing Invitation ─────────────────────────────────────────── */}
            <section className="max-w-6xl mx-auto px-4 py-12 md:py-16 text-center">
                <div className="bg-green-600 rounded-[3rem] py-16 px-8 shadow-2xl shadow-green-200 relative overflow-hidden">
                    {/* Decorative Background Glows */}
                    <div className="absolute top-0 left-0 w-64 h-64 bg-white/10 rounded-full -translate-x-1/2 -translate-y-1/2 blur-3xl" />
                    <div className="absolute bottom-0 right-0 w-64 h-64 bg-black/10 rounded-full translate-x-1/2 translate-y-1/2 blur-3xl" />

                    <h2 className="text-white text-3xl md:text-4xl lg:text-5xl font-bold mb-6 relative z-10">
                        Step Into the DentalCare Pro Difference
                    </h2>
                    <p className="text-green-50 text-xl max-w-2xl mx-auto mb-10 relative z-10 leading-relaxed">
                        Where your comfort meets our precision. Experience the future of
                        gentle dentistry today.
                    </p>
                    <div className="flex flex-wrap justify-center gap-6 relative z-10">
                        <Link
                            href="/booking"
                            className="bg-white text-green-600 px-10 py-5 rounded-full font-bold text-lg hover:bg-green-50 transition-all shadow-xl hover:-translate-y-1"
                        >
                            Schedule Your Journey Today
                        </Link>
                    </div>
                </div>
            </section>
        </main>
    );
}

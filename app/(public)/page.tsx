import Link from "next/link";
import HeroSection from "@/components/public/HeroSection";
import ServicesGrid from "@/components/public/ServicesGrid";
import TestimonialsCarousel from "@/components/public/TestimonialsCarousel";
import DoctorCard from "@/components/public/DoctorCard";
import { doctors } from "@/lib/dummy-data/doctors";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import FAQSection from "@/components/public/FAQSection";

// ─── Why Choose Us Data ───────────────────────────────────────────────────────

const features = [
    {
        icon: "🏆",
        title: "Expert Doctors",
        description:
            "15+ years of combined experience in all dental specializations",
    },
    {
        icon: "🔬",
        title: "Modern Equipment",
        description:
            "Latest dental technology for precise, painless treatments",
    },
    {
        icon: "😊",
        title: "Pain-Free Care",
        description:
            "Gentle techniques and sedation options for anxiety-free visits",
    },
    {
        icon: "📅",
        title: "Easy Booking",
        description:
            "Book appointments online 24/7 at your convenience",
    },
];

// ─── Page Component ───────────────────────────────────────────────────────────

export default function HomePage() {
    return (
        <main>
            {/* 1. Hero */}
            <HeroSection />

            {/* 2. Services Grid */}
            <ServicesGrid />

            {/* 3. Why Choose Us */}
            <ScrollReveal delay={0.1}>
                <section className="bg-white">
                    <div className="max-w-6xl mx-auto px-4 py-12 md:py-24">
                        {/* Section Header */}
                        <div className="text-center mb-10">
                            <span className="section-tag">Why Choose DentalCare Pro?</span>
                            <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mt-3">Dental Care You Can Trust</h2>
                            <p className="section-subtitle mt-4 max-w-2xl mx-auto">
                                We combine modern technology with a gentle approach to make every
                                visit comfortable and effective.
                            </p>
                        </div>

                        {/* Feature Cards */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                            {features.map((feature, idx) => (
                                <ScrollReveal key={feature.title} delay={0.1 * (idx + 1)} y={20}>
                                    <div className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-200 h-full">
                                        <div className="w-12 h-12 bg-green-50 rounded-full flex items-center justify-center mb-4">
                                            <span className="text-2xl" role="img" aria-hidden="true">
                                                {feature.icon}
                                            </span>
                                        </div>
                                        <h3 className="font-semibold text-slate-800 mb-2">
                                            {feature.title}
                                        </h3>
                                        <p className="text-slate-500 text-sm leading-relaxed">
                                            {feature.description}
                                        </p>
                                    </div>
                                </ScrollReveal>
                            ))}
                        </div>
                    </div>
                </section>
            </ScrollReveal>

            {/* 4. Doctors Section */}
            <ScrollReveal delay={0.1}>
                <section className="bg-slate-50">
                    <div className="max-w-6xl mx-auto px-4 py-12 md:py-24">
                        {/* Section Header */}
                        <div className="text-center mb-12">
                            <span className="section-tag">Our Team</span>
                            <h2 className="section-title mt-3">Meet Our Expert Doctors</h2>
                            <p className="section-subtitle mt-4 max-w-xl mx-auto">
                                Experienced, caring professionals dedicated to your smile
                            </p>
                        </div>

                        {/* Doctor Cards Grid */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                            {doctors.map((doctor) => (
                                <DoctorCard key={doctor.id} doctor={doctor} />
                            ))}
                        </div>
                    </div>
                </section>
            </ScrollReveal>

            {/* 5. Testimonials */}
            <ScrollReveal delay={0.2}>
                <TestimonialsCarousel />
            </ScrollReveal>

            {/* 6. FAQs */}
            <ScrollReveal delay={0.1}>
                <FAQSection />
            </ScrollReveal>

            {/* 7. CTA Banner */}
            <ScrollReveal delay={0.1} y={0}>
                <section className="bg-green-600">
                    <div className="max-w-6xl mx-auto px-4 py-12 md:py-24 text-center">
                        <h2 className="text-white text-3xl md:text-4xl font-bold mb-4">
                            Ready for a Healthier Smile?
                        </h2>
                        <p className="text-green-100 text-lg mb-8 max-w-xl mx-auto">
                            Book your appointment today and take the first step toward your
                            perfect smile.
                        </p>

                        <div className="flex flex-wrap justify-center gap-4">
                            <Link
                                href="/booking"
                                className="bg-white text-green-600 px-8 py-3 rounded-full font-semibold hover:bg-green-50 transition-colors duration-200 shadow-sm"
                            >
                                Book Appointment
                            </Link>
                            <a
                                href="tel:+919800000000"
                                className="border-2 border-white text-white px-8 py-3 rounded-full font-semibold hover:bg-green-700 transition-colors duration-200"
                            >
                                Call Us Now
                            </a>
                        </div>
                    </div>
                </section>
            </ScrollReveal>
        </main>
    );
}
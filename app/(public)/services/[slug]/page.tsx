import { services } from "@/lib/dummy-data/services";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";

type Props = {
    params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
    return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props) {
    const resolvedParams = await params;
    const service = services.find((s) => s.slug === resolvedParams.slug);

    if (!service) return { title: "Service Not Found" };

    return {
        title: `${service.title} — DentalCare Pro`,
        description: service.description,
    };
}

import ConsultationForm from "@/components/public/ConsultationForm";

export default async function ServiceDetailPage({ params }: Props) {
    const resolvedParams = await params;
    const service = services.find((s) => s.slug === resolvedParams.slug);

    if (!service) {
        notFound();
    }

    const currentIndex = services.findIndex((s) => s.slug === resolvedParams.slug);
    const prevService = services[currentIndex - 1] || null;
    const nextService = services[currentIndex + 1] || null;

    return (
        <div className="bg-slate-50 min-h-screen">
            {/* SECTION 1 — HERO BANNER */}
            <section className="bg-green-700 py-12">
                <div className="max-w-6xl mx-auto px-4">
                    <nav className="flex items-center gap-2 text-green-200 text-sm mb-4">
                        <Link href="/" className="hover:text-white transition-colors">Home</Link>
                        <span>›</span>
                        <Link href="/services" className="hover:text-white transition-colors">Services</Link>
                        <span>›</span>
                        <span className="text-white">{service.title}</span>
                    </nav>
                    <h1 className="text-3xl md:text-4xl font-bold text-white mb-3">
                        {service.title}
                    </h1>
                    <p className="text-green-100 text-lg max-w-2xl">
                        {service.description}
                    </p>
                    {service.popular && (
                        <div className="bg-yellow-400 text-yellow-900 text-xs font-bold px-3 py-1 rounded-full inline-block mt-3">
                            MOST POPULAR
                        </div>
                    )}
                </div>
            </section>

            {/* SECTION 2 — MAIN CONTENT */}
            <section className="max-w-6xl mx-auto px-4 py-12">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* LEFT COLUMN — MAIN CONTENT */}
                    <div className="lg:col-span-2">
                        {/* Card 1 — Main Image + Overview */}
                        <div className="bg-white rounded-2xl overflow-hidden shadow-sm border border-slate-100 mb-6">
                            <div className="relative w-full h-72">
                                <Image
                                    src={service.image}
                                    alt={service.title}
                                    fill
                                    className="object-cover"
                                    priority
                                />
                            </div>
                            <div className="p-8">
                                <h2 className="font-bold text-2xl text-slate-800 mb-4 tracking-tight">
                                    About {service.title}
                                </h2>
                                <p className="text-slate-600 leading-relaxed text-base">
                                    {service.description} Our clinic uses state-of-the-art technology to ensure that every patient receives the highest quality of care. Whether you are looking for a routine cleaning or a more complex procedure, our team of experts is here to guide you every step of the way.
                                </p>

                                <div className="flex flex-wrap gap-6 mt-6 pt-6 border-t border-slate-100">
                                    <div>
                                        <div className="text-xs text-slate-400 uppercase tracking-wider mb-1">Duration</div>
                                        <div className="font-semibold text-slate-800">{service.duration}</div>
                                    </div>
                                    <div>
                                        <div className="text-xs text-slate-400 uppercase tracking-wider mb-1">Price Range</div>
                                        <div className="font-semibold text-green-600">{service.price}</div>
                                    </div>
                                    <div>
                                        <div className="text-xs text-slate-400 uppercase tracking-wider mb-1">Category</div>
                                        <div className="font-semibold text-slate-800">Dental Care</div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Card 2 — What to Expect */}
                        <div className="bg-white rounded-2xl p-8 shadow-sm border border-slate-100 mb-6 font-medium">
                            <h2 className="font-bold text-xl text-slate-800 mb-6 tracking-tight">What to Expect</h2>
                            <div className="space-y-6 text-slate-600">
                                {[
                                    {
                                        step: 1,
                                        title: "Initial Consultation",
                                        desc: "Our doctor will examine your teeth and discuss your concerns and goals.",
                                    },
                                    {
                                        step: 2,
                                        title: "Personalized Treatment Plan",
                                        desc: "We create a customized plan tailored to your specific needs.",
                                    },
                                    {
                                        step: 3,
                                        title: "The Procedure",
                                        desc: "Our expert team performs the treatment using the latest technology for best results.",
                                    },
                                    {
                                        step: 4,
                                        title: "Aftercare & Follow-up",
                                        desc: "We provide detailed aftercare instructions and schedule follow-up visits.",
                                    },
                                ].map((item) => (
                                    <div key={item.step} className="flex items-start gap-4">
                                        <div className="w-8 h-8 rounded-full bg-green-600 text-white text-sm font-bold flex items-center justify-center flex-shrink-0 mt-0.5">
                                            {item.step}
                                        </div>
                                        <div>
                                            <h3 className="font-bold text-slate-800 mb-1">{item.title}</h3>
                                            <p className="text-slate-500 text-sm leading-relaxed">{item.desc}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Card 3 — Benefits */}
                        <div className="bg-green-50 rounded-2xl p-8 border border-green-100 mb-6">
                            <h2 className="font-bold text-xl text-slate-800 mb-6 tracking-tight">Key Benefits</h2>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-y-2">
                                {[
                                    "Completely safe and clinically proven procedure",
                                    "Performed by experienced certified specialists",
                                    "Uses latest technology for precise results",
                                    "Minimal discomfort with maximum effectiveness",
                                    "Long-lasting results with proper aftercare",
                                    "Affordable pricing with flexible payment options",
                                ].map((benefit, i) => (
                                    <div key={i} className="flex items-center gap-3 py-2">
                                        <span className="text-green-600 shrink-0">✅</span>
                                        <span className="text-slate-700 text-sm font-medium">{benefit}</span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Card 4 — Image Gallery */}
                        <div className="bg-white rounded-2xl p-8 shadow-sm border border-slate-100">
                            <h2 className="font-bold text-xl text-slate-800 mb-6 tracking-tight">Gallery</h2>
                            <div className="grid grid-cols-2 gap-4">
                                <div className="relative h-48 rounded-xl overflow-hidden group">
                                    <Image
                                        src="https://images.unsplash.com/photo-1606811841689-23dfddce3e56?w=400&h=250&fit=crop"
                                        alt="Clinic Gallery 1"
                                        fill
                                        className="object-cover group-hover:scale-110 transition-transform duration-500"
                                    />
                                </div>
                                <div className="relative h-48 rounded-xl overflow-hidden group">
                                    <Image
                                        src="https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?w=400&h=250&fit=crop"
                                        alt="Clinic Gallery 2"
                                        fill
                                        className="object-cover group-hover:scale-110 transition-transform duration-500"
                                    />
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* RIGHT COLUMN — SIDEBAR */}
                    <div className="lg:col-span-1">
                        <div className="space-y-6 lg:sticky lg:top-24">
                            {/* Sidebar Card 1 — Book This Service */}
                            <div className="bg-green-600 rounded-2xl p-6 text-white shadow-lg shadow-green-100">
                                <h3 className="font-bold text-xl mb-2">Ready to Get Started?</h3>
                                <p className="text-green-100 text-sm mb-6">
                                    Book your {service.title} appointment today. Our experts are ready to help you.
                                </p>
                                <div className="mb-6">
                                    <div className="text-3xl font-bold text-white mb-1 tracking-tight">
                                        {service.price.split('–')[0].trim()}
                                    </div>
                                    <div className="text-green-200 text-xs font-medium uppercase tracking-widest">Starting price</div>
                                </div>
                                <Link
                                    href="/booking"
                                    className="bg-white text-green-600 w-full py-4 rounded-xl font-bold text-center block hover:bg-green-50 transition-all shadow-md active:scale-95"
                                >
                                    Book Appointment →
                                </Link>
                                <div className="text-center text-green-200 text-[10px] font-bold uppercase tracking-widest mt-4">
                                    ⏱ Duration: {service.duration}
                                </div>
                            </div>

                            {/* Sidebar Card 2 — All Services List */}
                            <div className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm">
                                <h3 className="font-bold text-slate-800 mb-4 tracking-tight">All Services</h3>
                                <div className="space-y-1">
                                    {services.map((s) => {
                                        const isActive = s.slug === resolvedParams.slug;
                                        return (
                                            <Link
                                                key={s.id}
                                                href={`/services/${s.slug}`}
                                                className={`flex items-center justify-between py-3 px-3 rounded-xl transition-all group ${isActive
                                                    ? "bg-green-50 text-green-600 font-bold"
                                                    : "text-slate-600 hover:bg-slate-50 hover:text-green-600"
                                                    }`}
                                            >
                                                <div className="flex items-center gap-3">
                                                    <span className="text-lg">{s.icon}</span>
                                                    <span className="text-sm font-medium">{s.title}</span>
                                                </div>
                                                <span className={`text-slate-300 group-hover:text-green-600 transition-colors ${isActive ? "text-green-600" : ""}`}>
                                                    ›
                                                </span>
                                            </Link>
                                        );
                                    })}
                                </div>
                            </div>

                            {/* Sidebar Card 3 — Emergency Contact */}
                            <div className="bg-red-50 rounded-2xl p-6 border border-red-100">
                                <h3 className="font-bold text-red-700 mb-2 flex items-center gap-2">
                                    <span className="text-lg">🚨</span> Need Emergency Care?
                                </h3>
                                <p className="text-red-600 text-sm mb-4 font-medium">
                                    Call us immediately for same-day emergency appointments.
                                </p>
                                <a
                                    href="tel:+919800000000"
                                    className="font-black text-red-700 text-lg block hover:underline"
                                >
                                    📞 +91 98XXX-XXXXX
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Consultation Section */}
            <section className="max-w-6xl mx-auto px-4 pb-12">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-center bg-green-50 rounded-[2rem] p-6 md:p-8 border border-green-100 overflow-hidden relative">
                    {/* Decorative Background Element */}
                    <div className="absolute top-0 right-0 w-48 h-48 bg-green-200/20 rounded-full blur-3xl -mr-24 -mt-24" />

                    <div className="lg:col-span-1">
                        <h2 className="text-2xl md:text-3xl font-black text-slate-900 mb-3 tracking-tight leading-tight">
                            Still have questions?
                        </h2>
                        <p className="text-slate-600 mb-4 text-sm font-medium leading-relaxed">
                            Book a **One Time Free Consultation** with our head specialist. We'll examine your case and provide a transparent treatment roadmap.
                        </p>
                        <div className="flex items-center gap-3 text-green-700 font-bold mb-6">
                            <span className="w-10 h-10 rounded-xl bg-white flex items-center justify-center shadow-sm text-xl">✨</span>
                            <span className="text-sm">No Strings Attached. Just Honest Care.</span>
                        </div>
                    </div>

                    <div className="lg:col-span-2">
                        <ConsultationForm />
                    </div>
                </div>
            </section>

            {/* SECTION 3 — PREV/NEXT NAVIGATION */}
            <section className="max-w-6xl mx-auto px-4 pb-24">
                <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 flex justify-between items-center gap-4">
                    {prevService ? (
                        <Link
                            href={`/services/${prevService.slug}`}
                            className="group flex flex-col gap-1 transition-all"
                        >
                            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest group-hover:text-green-600">
                                ← Previous
                            </span>
                            <span className="font-bold text-slate-800 group-hover:text-green-600 transition-colors">
                                {prevService.title}
                            </span>
                        </Link>
                    ) : (
                        <div />
                    )}

                    {nextService ? (
                        <Link
                            href={`/services/${nextService.slug}`}
                            className="group flex flex-col gap-1 items-end text-right transition-all"
                        >
                            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest group-hover:text-green-600">
                                Next →
                            </span>
                            <span className="font-bold text-slate-800 group-hover:text-green-600 transition-colors">
                                {nextService.title}
                            </span>
                        </Link>
                    ) : (
                        <div />
                    )}
                </div>
            </section>
        </div>
    );
}

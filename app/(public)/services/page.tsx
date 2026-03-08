import ServicesGrid from "@/components/public/ServicesGrid";
import Link from "next/link";
import ConsultationForm from "@/components/public/ConsultationForm";

export const metadata = {
    title: "Our Services — DentalCare Pro",
    description: "Explore our comprehensive range of dental services, from routine checkups to advanced cosmetic transformations.",
};

export default function ServicesPage() {
    return (
        <main className="bg-slate-50 min-h-screen">
            {/* Hero Header for Services Page */}
            <section className="bg-green-700 pt-24 pb-12 md:py-16 lg:py-24 text-center">
                <div className="max-w-4xl mx-auto px-4">
                    <h1 className="text-4xl md:text-6xl font-black text-white mb-6 tracking-tight">
                        Our Dental Services
                    </h1>
                    <p className="text-green-100 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
                        We provide personalized care across all specializations to help you achieve and maintain a perfect, healthy smile.
                    </p>
                </div>
            </section>

            {/* Services Grid */}
            <ServicesGrid />

            {/* Consultation Section */}
            <section className="max-w-6xl mx-auto px-4 py-12 md:py-24">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-center bg-white rounded-[2.5rem] p-6 md:p-10 border border-slate-100 shadow-xl shadow-slate-200/50 overflow-hidden relative">
                    {/* Decorative Background Element */}
                    <div className="absolute bottom-0 left-0 w-72 h-72 bg-green-50 rounded-full blur-3xl -ml-36 -mb-36 opacity-50" />

                    <div className="lg:col-span-1">
                        <div className="inline-flex items-center gap-2 bg-green-100 text-green-700 px-3 py-1.5 rounded-lg font-bold text-[10px] uppercase tracking-widest mb-4">
                            Limited Time Offer
                        </div>
                        <h2 className="text-3xl md:text-4xl font-black text-slate-900 mb-4 tracking-tight leading-[1.1]">
                            Not Sure What You Need?
                        </h2>
                        <p className="text-slate-500 mb-6 text-base leading-relaxed">
                            Schedule a **One Time Free Consultation** and our experts will help you create a personalized plan.
                        </p>
                        <ul className="space-y-3 mb-6">
                            {[
                                "Expert assessment within 30 mins",
                                "Digital dental scan included",
                                "No obligation to continue",
                            ].map((item, i) => (
                                <li key={i} className="flex items-center gap-2 text-slate-700 font-bold text-sm">
                                    <span className="text-green-600">✅</span> {item}
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className="lg:col-span-2">
                        <ConsultationForm />
                    </div>
                </div>
            </section>
        </main>
    );
}

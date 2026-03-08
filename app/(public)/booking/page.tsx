"use client";

import { useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import HeroHeader from "@/components/public/HeroHeader";
import BookingWizard, { type BookingData } from "@/components/public/BookingWizard";
import BookingSidebar from "@/components/public/BookingSidebar";
import SuccessState from "@/components/public/SuccessState";
import { doctors } from "@/lib/dummy-data/doctors";

function BookingContent() {
    const [bookingData, setBookingData] = useState<BookingData | null>(null);
    const searchParams = useSearchParams();
    const doctorSlug = searchParams.get("doctor");
    const preselectedDoctor = doctors.find((d) => d.slug === doctorSlug);

    return (
        <>
            <main className="container mx-auto px-4 pb-24 scale-100">
                <div className="flex flex-col lg:flex-row gap-8 lg:gap-12 lg:items-start max-w-6xl mx-auto">
                    {/* Main content - 2/3 */}
                    <div className="flex-1 lg:max-w-[65%] order-2 lg:order-1">
                        <BookingWizard
                            onComplete={(data) => {
                                // Ensure doctor is attached if preselected
                                setBookingData({
                                    ...data,
                                    doctor: data.doctor || preselectedDoctor
                                });
                            }}
                            preselectedDoctor={preselectedDoctor}
                        />
                    </div>

                    {/* Sidebar - 1/3 */}
                    <aside className="w-full lg:w-[35%] order-1 lg:order-2 sticky top-24">
                        <BookingSidebar />
                    </aside>
                </div>
            </main>

            {/* Success Modal Overlay */}
            {bookingData && <SuccessState data={bookingData} />}
        </>
    );
}

export default function BookingPage() {
    return (
        <div className="min-h-screen bg-slate-50/30">
            <HeroHeader />
            <Suspense fallback={<div className="container mx-auto px-4 py-24 text-center font-bold text-slate-400">Loading booking engine...</div>}>
                <BookingContent />
            </Suspense>
        </div>
    );
}

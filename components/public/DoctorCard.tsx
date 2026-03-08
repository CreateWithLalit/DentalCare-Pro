import Image from "next/image";
import Link from "next/link";
import type { Doctor } from "@/lib/dummy-data/doctors";

export default function DoctorCard({ doctor }: { doctor: Doctor }) {
    const firstName = doctor.name.split(" ").slice(1).join(" ");

    return (
        <div className="bg-white rounded-2xl overflow-hidden border border-slate-100 shadow-sm hover:shadow-lg transition-all duration-300 group">

            {/* Image Section */}
            <Link href={`/doctors/${doctor.slug}`} className="block relative w-full h-64 overflow-hidden bg-green-50">
                <Image
                    src={doctor.image}
                    alt={doctor.name}
                    fill
                    className="object-cover object-top group-hover:scale-105 transition-transform duration-500"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />

                {/* Gradient Overlay + Specialization Badge */}
                <div
                    className="absolute bottom-0 left-0 right-0 p-4"
                    style={{
                        background: "linear-gradient(to top, rgba(0,0,0,0.60), transparent)",
                    }}
                >
                    <span className="text-white text-xs font-semibold bg-green-600 px-3 py-1 rounded-full inline-block">
                        {doctor.specialization}
                    </span>
                </div>
            </Link>

            {/* Content Section */}
            <div className="p-6">
                {/* Name */}
                <Link href={`/doctors/${doctor.slug}`}>
                    <h3 className="text-xl font-bold text-slate-800 mb-1 group-hover:text-green-600 transition-colors">{doctor.name}</h3>
                </Link>

                {/* Role */}
                <p className="text-green-600 font-semibold text-sm mb-3">{doctor.role}</p>

                {/* Divider */}
                <div className="w-12 h-0.5 bg-green-100 mb-4" />

                {/* Bio */}
                <p className="text-slate-500 text-sm leading-relaxed mb-4 line-clamp-3">
                    {doctor.bio}
                </p>

                {/* Experience & Qualification */}
                <div className="flex flex-col gap-2">
                    <div className="flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-green-500 shrink-0" />
                        <span className="text-slate-600 text-sm font-medium">
                            {doctor.experience}
                        </span>
                    </div>
                    <div className="flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-green-200 shrink-0" />
                        <span className="text-slate-400 text-xs">{doctor.qualification}</span>
                    </div>
                </div>

                {/* Book Button */}
                <Link
                    href={`/booking?doctor=${doctor.slug}`}
                    className="mt-5 block w-full bg-green-50 hover:bg-green-600 text-green-600 hover:text-white py-3 rounded-xl font-semibold text-sm transition-all duration-200 border border-green-100 hover:border-green-600 text-center"
                >
                    Book with {firstName}
                </Link>
            </div>

        </div>
    );
}

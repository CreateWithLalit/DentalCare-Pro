import type { Metadata, Viewport } from "next";
import { Inter, Nunito, Geist } from "next/font/google";
import { Toaster } from "sonner";
import "./globals.css";
import { cn } from "@/lib/utils";

const geist = Geist({ subsets: ['latin'], variable: '--font-sans' });

const inter = Inter({
    variable: "--font-inter",
    subsets: ["latin"],
});

const nunito = Nunito({
    variable: "--font-nunito",
    subsets: ["latin"],
});

export const viewport: Viewport = {
    themeColor: "#16a34a",
    width: "device-width",
    initialScale: 1,
    maximumScale: 1,
};

export const metadata: Metadata = {
    title: "DentalCare Pro — Your Smile, Our Priority",
    description:
        "DentalCare Pro offers world-class dental treatments including teeth whitening, implants, braces, root canal, and more. Book your appointment online today.",
    keywords:
        "dental clinic, dentist, teeth whitening, dental implants, braces, root canal, DentalCare Pro",
    openGraph: {
        title: "DentalCare Pro — Your Smile, Our Priority",
        description:
            "Book your dental appointment online at DentalCare Pro. Experienced doctors, modern equipment, pain-free treatments.",
        type: "website",
    },
    appleWebApp: {
        capable: true,
        statusBarStyle: "default",
        title: "DentalCare Pro",
    },
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en" data-scroll-behavior="smooth" className={cn("font-sans", geist.variable)}>
            <body className={`${inter.variable} ${nunito.variable} antialiased`}>
                {children}
                <Toaster position="top-right" richColors />
            </body>
        </html>
    );
}
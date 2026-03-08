export type Service = {
    id: number;
    slug: string;
    title: string;
    description: string;
    duration: string;
    price: string;
    icon: string;
    image: string;
    popular: boolean;
};

export const services: Service[] = [
    {
        id: 1,
        slug: "dental-checkup-cleaning",
        title: "Dental Checkup & Cleaning",
        description: "Restore your smile's natural brightness while preventing future issues with our precision digital scaling technology. Pain-free ultrasonic tools and advanced air polishing remove buildup without scraping.",
        duration: "45 mins",
        price: "₹800 – ₹1,200",
        icon: "🦷",
        image: "https://images.unsplash.com/photo-1516062423079-7ca13cdc7f5a?w=400&h=300&fit=crop",
        popular: false,
    },
    {
        id: 2,
        slug: "teeth-whitening",
        title: "Teeth Whitening",
        description: "Achieve a radiant, laser-fast transformation with zero sensitivity using our controlled LED-activated gel system. 45 minutes for up to 8 shades brighter results without enamel compromise.",
        duration: "60 mins",
        price: "₹3,500 – ₹6,000",
        icon: "✨",
        image: "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?w=400&h=300&fit=crop",
        popular: true,
    },
    {
        id: 3,
        slug: "braces-aligners",
        title: "Braces & Aligners",
        description: "Redefine your alignment with virtually invisible clear aligners or lingual braces, mapped via digital smile simulation for predictable perfection and gentle, incremental shifts.",
        duration: "12–18 months",
        price: "₹25,000 – ₹80,000",
        icon: "😁",
        image: "https://images.unsplash.com/photo-1609840114035-3c981b782dfe?w=400&h=300&fit=crop",
        popular: false,
    },
    {
        id: 4,
        slug: "dental-implants",
        title: "Dental Implants",
        description: "Secure a titanium-strong foundation that mimics natural roots for lifelong stability. Our guided surgery with 3D-printed biocompatible posts ensures 98% integration success.",
        duration: "2–3 sessions",
        price: "₹25,000 – ₹40,000",
        icon: "🔧",
        image: "https://images.unsplash.com/photo-1571772996211-2f02c9727629?w=400&h=300&fit=crop",
        popular: true,
    },
    {
        id: 5,
        slug: "root-canal-treatment",
        title: "Root Canal Treatment",
        description: "Experience single-sitting, pain-free preservation of your natural tooth using rotary nickel-titanium instruments. Laser-assisted disinfection eliminates infection precisely.",
        duration: "60–90 mins",
        price: "₹4,000 – ₹8,000",
        icon: "💉",
        image: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=400&h=300&fit=crop",
        popular: false,
    },
    {
        id: 6,
        slug: "dental-veneers",
        title: "Dental Veneers",
        description: "Unlock an instant, hand-crafted aesthetic upgrade with ultra-thin porcelain shells. Bonded with precision etching for natural translucency to correct chips and gaps effortlessly.",
        duration: "2 sessions",
        price: "₹8,000 – ₹15,000",
        icon: "💎",
        image: "https://images.unsplash.com/photo-1598256989800-fe5f95da9787?w=400&h=300&fit=crop",
        popular: true,
    },
    {
        id: 7,
        slug: "kids-dentistry",
        title: "Kids Dentistry",
        description: "Transform routine care into a fun, fear-free adventure with child-sized tools and flavored numbing. Our minimally invasive sealants build lifelong oral health confidence.",
        duration: "30–45 mins",
        price: "₹500 – ₹1,000",
        icon: "👱🏼‍♂️",
        image: "https://images.unsplash.com/photo-1607613009820-a29f7bb81c04?w=400&h=300&fit=crop",
        popular: false,
    },
    {
        id: 8,
        slug: "dentures-bridges",
        title: "Dentures & Bridges",
        description: "Regain natural function with anti-slip, precision-milled bridges or implant-supported dentures. Digital impressions ensure perfect fit without adjustments, restoring speech and bite.",
        duration: "3–4 sessions",
        price: "₹12,000 – ₹35,000",
        icon: "🦴",
        image: "https://images.unsplash.com/photo-1559757175-5700dde675bc?w=400&h=300&fit=crop",
        popular: false,
    },
];

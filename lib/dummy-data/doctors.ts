export type Doctor = {
    id: number;
    slug: string;
    name: string;
    role: string;
    specialization: string;
    experience: string;
    qualification: string;
    image: string;
    bio: string;
    education: string[];
    expertise: string[];
};

export const doctors: Doctor[] = [
    {
        id: 1,
        slug: "arjun-mehta",
        name: "Dr. Arjun Mehta",
        role: "Chief Dental Surgeon",
        specialization: "Orthodontics & Implants",
        experience: "15 Years Experience",
        qualification: "BDS, MDS — AIIMS Delhi",
        image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=400&h=400&fit=crop",
        bio: "Dr. Arjun Mehta is a highly experienced dental surgeon specializing in orthodontics and implant procedures. He has treated over 5,000 patients and is known for his gentle, pain-free approach. Under his leadership, DentalCare Pro has become a leading center for complex dental rehabilitations.",
        education: [
            "MDS in Orthodontics — AIIMS Delhi (2012)",
            "BDS — Maulana Azad Dental College (2009)",
            "Certified Implantologist — International Congress of Oral Implantologists (ICOI)"
        ],
        expertise: [
            "Full Mouth Reconstruction",
            "Invisible Braces (Invisalign)",
            "Bone Grafting & Sinus Lifts",
            "Emergency Dental Surgery"
        ]
    },
    {
        id: 2,
        slug: "veronica",
        name: "Dr. Veronica",
        role: "Cosmetic Dentist",
        specialization: "Teeth Whitening & Veneers",
        experience: "10 Years Experience",
        qualification: "BDS — Maulana Azad Medical College",
        image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=400&h=400&fit=crop",
        bio: "Dr. Veronica is a cosmetic dentistry expert passionate about smile makeovers. She combines artistic vision with clinical precision to create results that are both stunning and natural. Her 'smile-first' philosophy focuses on preserving natural tooth structure while achieving peak aesthetics.",
        education: [
            "BDS — Maulana Azad Medical College (2014)",
            "Advanced Certificate in Cosmetic Dentistry — NYU (2016)",
            "Masters in Digital Smile Design (DSD)"
        ],
        expertise: [
            "Porcelain Veneers & Laminates",
            "Laser Teeth Whitening",
            "Digital Smile Designing",
            "Composite Bonding"
        ]
    },
    {
        id: 3,
        slug: "rohan-verma",
        name: "Dr. Rohan Verma",
        role: "Pediatric Dentist",
        specialization: "Children's Dentistry",
        experience: "8 Years Experience",
        qualification: "BDS, MDS Pediatrics — KMC Manipal",
        image: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=400&h=400&fit=crop",
        bio: "Dr. Rohan Verma has a unique gift for turning dental visits into adventures for his young patients. He specializes in behavioral management and preventive care, ensuring that children grow up with positive associations with dental health.",
        education: [
            "MDS in Pediatric Dentistry — KMC Manipal (2018)",
            "BDS — Manipal College of Dental Sciences (2015)",
            "Pediatric Advanced Life Support (PALS) Certified"
        ],
        expertise: [
            "Pain-Free Pediatric Fillings",
            "Child Habit Counseling (Thumb sucking, etc.)",
            "Preventive Sealants & Fluoride",
            "Sedation Dentistry for Children"
        ]
    },
];
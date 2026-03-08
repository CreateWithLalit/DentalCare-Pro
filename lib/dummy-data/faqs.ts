export interface FAQ {
    id: string;
    question: string;
    answer: string;
    category: "Payment" | "Treatments" | "General" | "Insurance";
}

export const faqs: FAQ[] = [
    {
        id: "faq-1",
        category: "Treatments",
        question: "Is dental treatment painful at DentalCare Pro?",
        answer: "Not at all. We specialize in 'Gentle Dentistry'. Using laser-guided diagnostics and modern sedation options (if needed), we ensure most procedures like root canals or implants are virtually pain-free."
    },
    {
        id: "faq-2",
        category: "Insurance",
        question: "Do you accept dental insurance?",
        answer: "Yes! We are empaneled with major insurance providers. Our reception team will help you with the documentation and direct billing where applicable. We also offer interest-free EMI options for major treatments."
    },
    {
        id: "faq-3",
        category: "General",
        question: "How often should I visit for a dental checkup?",
        answer: "We recommend a professional cleaning and checkup every 6 months. This helps us catch potential issues like cavities or gum disease before they become painful or expensive to fix."
    },
    {
        id: "faq-4",
        category: "Payment",
        question: "What are the payment options for orthodontic treatments?",
        answer: "For Braces and Invisalign, we offer flexible payment plans. You can start your treatment with a small down payment and distribute the remaining cost over 12–24 months with 0% interest."
    },
    {
        id: "faq-5",
        category: "Treatments",
        question: "How long does a Teeth Whitening session take?",
        answer: "Our professional in-office whitening (Flash/Zoom) typically takes 45 to 60 minutes. You'll walk out with teeth up to 8 shades brighter in a single visit."
    },
    {
        id: "faq-6",
        category: "General",
        question: "Are you open for emergencies on Sundays?",
        answer: "Yes. While we are open for routine care Mon–Sat, our on-call specialist is available for emergencies like acute toothache, dental trauma, or broken crowns on Sundays."
    }
];

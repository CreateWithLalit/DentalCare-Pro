export type Testimonial = {
    id: number;
    name: string;
    location: string;
    rating: number;
    review: string;
    treatment: string;
    avatar: string;
};

export const testimonials: Testimonial[] = [
    {
        id: 1,
        name: "Sneha Kapoor",
        location: "Noida, UP",
        rating: 5,
        review: "I was terrified of dentists my whole life but Dr. Arjun made me feel so comfortable. The root canal was completely painless and I was done in under an hour. Best dental experience ever!",
        treatment: "Root Canal Treatment",
        avatar: "SK",
    },
    {
        id: 2,
        name: "Rahul Gupta",
        location: "Delhi",
        rating: 5,
        review: "Got my teeth whitened before my wedding and the results were absolutely stunning. My teeth are 7 shades brighter and everyone at the wedding noticed. Dr. Veronica is amazing!",
        treatment: "Teeth Whitening",
        avatar: "RG",
    },
    {
        id: 3,
        name: "Ananya Singh",
        location: "Ghaziabad, UP",
        rating: 5,
        review: "Brought my 6-year-old daughter here and Dr. Rohan was incredible with her. She actually enjoyed her dental visit! The clinic is so clean and the staff is very friendly.",
        treatment: "Kids Dentistry",
        avatar: "AS",
    },
    {
        id: 4,
        name: "Vikram Malhotra",
        location: "Faridabad",
        rating: 5,
        review: "Had two dental implants done here and I cannot tell the difference from my real teeth. The procedure was explained clearly at every step. Totally worth the investment.",
        treatment: "Dental Implants",
        avatar: "VM",
    },
    {
        id: 5,
        name: "Pooja Nair",
        location: "Gurugram",
        rating: 5,
        review: "The online booking system is so convenient! Got an appointment the same evening, no waiting. Dr. Veronica fixed my chipped tooth with veneers and it looks perfect. Highly recommend!",
        treatment: "Dental Veneers",
        avatar: "PN",
    },
];
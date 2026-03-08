import { z } from "zod";

export const bookingSchema = z.object({
    name: z.string().min(2, "Name is required"),
    email: z.string().email("Invalid email"),
    phone: z.string().min(10, "Invalid phone number"),
    date: z.date(),
    time: z.string(),
    service: z.string(),
    notes: z.string().optional(),
});

export type BookingFormData = z.infer<typeof bookingSchema>;

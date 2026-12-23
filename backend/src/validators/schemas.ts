import { z } from "zod";

export const contactEnquirySchema = z.object({
  name: z.string().trim().min(2, "Name is required").max(120),
  email: z.string().trim().email("Valid email address is required").max(160),
  phone: z.string().trim().max(24).optional(),
  subject: z.string().trim().min(2).max(120),
  message: z
    .string()
    .trim()
    .min(10, "Message must be at least 10 characters")
    .max(3000),
});

export const createDonationOrderSchema = z.object({
  donorName: z.string().trim().min(2).max(120),
  donorEmail: z.string().trim().email().max(160),
  category: z.string().trim().min(2).max(100),
  amountPaise: z.number().int().min(10000, "Minimum offering is ₹100"),
});

export const verifyDonationSchema = z.object({
  razorpay_order_id: z.string().min(1),
  razorpay_payment_id: z.string().min(1),
  razorpay_signature: z.string().min(1),
});

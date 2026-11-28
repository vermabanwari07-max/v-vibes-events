import { z } from "zod";
import { ENQUIRY_STATUSES, GALLERY_CATEGORIES, VENDOR_CATEGORIES } from "./catalog";

export const enquirySchema = z.object({
  name: z.string().trim().min(2, "Please enter your full name").max(120),
  mobile: z
    .string()
    .trim()
    .min(8, "Please enter a valid mobile number")
    .max(20),
  email: z.string().trim().email("Please enter a valid email address").max(160),
  eventType: z.string().trim().min(2, "Please select an event type").max(120),
  eventDate: z.string().trim().max(40).optional().default(""),
  guestCount: z.string().trim().max(40).optional().default(""),
  eventLocation: z.string().trim().max(180).optional().default("Jaipur, Rajasthan"),
  requiredServices: z.string().trim().min(2, "Please specify required services").max(1000),
  budget: z.string().trim().max(80).optional().default(""),
  message: z.string().trim().max(2500).optional().default(""),
  sourcePage: z.string().trim().max(80).optional().default("website"),
});

export const enquiryUpdateSchema = z.object({
  status: z.enum(ENQUIRY_STATUSES).optional(),
  adminNotes: z.string().max(2000).optional(),
});

export const vendorRegistrationSchema = z.object({
  businessName: z.string().trim().min(2, "Business/Company name is required").max(160),
  ownerName: z.string().trim().min(2, "Owner name is required").max(120),
  contactPerson: z.string().trim().min(2, "Contact person is required").max(120),
  mobile: z.string().trim().min(8, "Valid mobile number is required").max(20),
  whatsapp: z.string().trim().min(8, "Valid WhatsApp number is required").max(20),
  email: z.string().trim().email("Valid email address is required").max(160),
  city: z.string().trim().min(2, "City is required").max(100),
  businessAddress: z.string().trim().min(4, "Business address is required").max(400),
  category: z.enum(VENDOR_CATEGORIES),
  servicesOffered: z.string().trim().min(3, "Please list services offered").max(1200),
  experience: z.string().trim().min(1, "Experience is required").max(120),
  socialLink: z.string().trim().max(300).optional().default(""),
  portfolioUrl: z.string().trim().max(400).optional().default(""),
  description: z.string().trim().min(10, "Please describe your business (at least 10 characters)").max(2500),
});

export const vendorAdminUpdateSchema = z.object({
  status: z.enum(["pending", "approved", "rejected"]).optional(),
  featured: z.boolean().optional(),
  adminNotes: z.string().max(2000).optional(),
});

export const ownerSchema = z.object({
  fullName: z.string().trim().min(2, "Full name is required").max(120),
  designation: z.string().trim().min(2, "Designation is required").max(140),
  bio: z.string().trim().min(5, "Introduction is required").max(1500),
  photoUrl: z.string().trim().max(400).optional().default("/images/owner-placeholder.svg"),
  phone: z.string().trim().min(4, "Contact number is required").max(40),
  email: z.string().trim().email("Valid email is required").max(160),
  whatsapp: z.string().trim().min(4, "WhatsApp number is required").max(40),
  displayOrder: z.number().int().min(0).max(999).optional().default(1),
  isActive: z.boolean().optional().default(true),
});

export const galleryItemSchema = z.object({
  title: z.string().trim().min(2, "Title is required").max(140),
  category: z.enum(GALLERY_CATEGORIES),
  mediaType: z.enum(["image", "video"]),
  mediaUrl: z.string().trim().min(1, "Media URL or uploaded file is required").max(500),
  thumbnailUrl: z.string().trim().max(500).optional().default(""),
  caption: z.string().trim().max(500).optional().default(""),
  eventLocation: z.string().trim().max(120).optional().default("Jaipur, Rajasthan"),
  featured: z.boolean().optional().default(false),
});

export const testimonialSchema = z.object({
  clientName: z.string().trim().min(2, "Client name is required").max(120),
  eventType: z.string().trim().min(2, "Event type is required").max(120),
  eventLocation: z.string().trim().max(120).optional().default("Jaipur"),
  rating: z.number().int().min(1).max(5).default(5),
  quote: z.string().trim().min(10, "Testimonial text is required").max(1000),
  isPublished: z.boolean().optional().default(true),
});

export const loginSchema = z.object({
  email: z.string().trim().email("Enter a valid email"),
  password: z.string().min(4, "Password is required"),
});

export const adminUserCreateSchema = z.object({
  name: z.string().trim().min(2).max(120),
  email: z.string().trim().email().max(160),
  role: z.enum(["super_admin", "manager", "editor"]),
  password: z.string().min(8, "Password must be at least 8 characters").max(128),
});

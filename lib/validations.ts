import { z } from "zod";

export const inquirySchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email address"),
  subject: z.string().optional(),
  message: z.string().min(10, "Message must be at least 10 characters"),
});

export type InquiryInput = z.infer<typeof inquirySchema>;

export const productSchema = z.object({
  name: z.string().min(2, "Product name is required"),
  slug: z.string().min(2, "Slug is required"),
  subtitle: z.string().optional(),
  bottleSize: z.string().min(1, "Bottle size is required"),
  price: z.number().positive("Price must be positive"),
  description: z.string().min(10, "Description is required"),
  benefits: z.string().min(5, "Benefits are required"),
  ingredients: z.string().min(2, "Ingredients are required"),
  usageTips: z.string().min(5, "Usage tips are required"),
  imageUrl: z.string().url("Must be a valid image URL"),
  retailLink: z.string().url("Must be a valid retail URL").optional().or(z.literal("")),
  isFeatured: z.boolean().default(true),
});

export type ProductInput = z.infer<typeof productSchema>;

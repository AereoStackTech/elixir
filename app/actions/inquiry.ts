"use server";

import { prisma } from "@/lib/prisma";
import { inquirySchema, InquiryInput } from "@/lib/validations";
import { revalidatePath } from "next/cache";

export async function submitInquiry(data: InquiryInput) {
  const result = inquirySchema.safeParse(data);

  if (!result.success) {
    return {
      success: false,
      errors: result.error.flatten().fieldErrors,
    };
  }

  try {
    const inquiry = await prisma.inquiry.create({
      data: {
        name: result.data.name,
        email: result.data.email,
        subject: result.data.subject || "General Inquiry",
        message: result.data.message,
      },
    });

    revalidatePath("/admin");
    return {
      success: true,
      message: "Thank you for reaching out. Our concierge team will respond within 24 hours.",
      inquiryId: inquiry.id,
    };
  } catch (error) {
    console.error("Failed to submit inquiry:", error);
    return {
      success: false,
      message: "An unexpected error occurred. Please try again later.",
    };
  }
}

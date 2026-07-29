"use server";

import { prisma } from "@/lib/prisma";
import { productSchema, ProductInput } from "@/lib/validations";
import { revalidatePath } from "next/cache";

export async function createProduct(data: ProductInput) {
  const result = productSchema.safeParse(data);

  if (!result.success) {
    return {
      success: false,
      errors: result.error.flatten().fieldErrors,
    };
  }

  try {
    const product = await prisma.product.create({
      data: result.data,
    });

    revalidatePath("/products");
    revalidatePath("/");
    revalidatePath("/admin");

    return {
      success: true,
      message: `Product "${product.name}" created successfully.`,
      product,
    };
  } catch (error) {
    console.error("Failed to create product:", error);
    return {
      success: false,
      message: "Database error creating product. Make sure slug is unique.",
    };
  }
}

export async function deleteProduct(id: String) {
  try {
    await prisma.product.delete({
      where: { id: id as string },
    });

    revalidatePath("/products");
    revalidatePath("/");
    revalidatePath("/admin");

    return { success: true };
  } catch (error) {
    console.error("Failed to delete product:", error);
    return { success: false, error: "Failed to delete product" };
  }
}

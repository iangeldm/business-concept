"use server"

import { prisma } from "@/libs/prisma-config"

export async function getCategories() {
  try {
    const categories = await prisma.category.findMany()
    return categories
  } catch (error) {
    return []
  }
}

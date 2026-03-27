"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";

// CREATE TASK
export async function createTask(formData) {
  const title = formData.get("title");

  if (!title) return;

  await prisma.task.create({
    data: { title },
  });

  revalidatePath("/");
}

// READ TASKS
export async function getTasks() {
  return await prisma.task.findMany({
    orderBy: { createdAt: "desc" },
  });
}

// DELETE TASK
export async function deleteTask(id) {
  await prisma.task.delete({
    where: { id },
  });

  revalidatePath("/");
}

import { db } from "@/db";
import { adversaries } from "@/db/schemas";

import { desc, sql } from "drizzle-orm";

export interface GetAdversariesParams {
  page?: number;
  perPage?: number;
}

export async function getAdversaries({
  page = 1,
  perPage = 10,
}: GetAdversariesParams) {
  const currentPage = Math.max(page, 1);
  const take = Math.max(perPage, 1);
  const offset = (currentPage - 1) * take;

  const [items, totalResult] = await Promise.all([
    db
      .select()
      .from(adversaries)
      .orderBy(desc(adversaries.createdAt))
      .limit(take)
      .offset(offset),

    db
      .select({
        count: sql<number>`count(*)`,
      })
      .from(adversaries),
  ]);

  const totalItems = Number(totalResult[0]?.count ?? 0);
  const totalPages = Math.ceil(totalItems / take);

  return {
    data: items,
    pagination: {
      page: currentPage,
      perPage: take,
      totalItems,
      totalPages,
      hasNextPage: currentPage < totalPages,
      hasPreviousPage: currentPage > 1,
    },
  };
}

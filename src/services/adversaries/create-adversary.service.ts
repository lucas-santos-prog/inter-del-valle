import { db } from "@/db";
import { adversaries } from "@/db/schemas";

export interface CreateAdversaryDTO {
  presidentMemberId: string;
  teamName: string;
}

export async function createAdversary({
  presidentMemberId,
  teamName,
}: CreateAdversaryDTO) {
  try {
    const adversary = await db.insert(adversaries).values({
      teamName,
      presidentMemberId,
    });

    if (!adversary)
      throw {
        message: "Failed to create adversary",
        status: 500,
        code: "CREATE_ADVERSARY_FAILED",
      };
    return {
      message: "Adversary created successfully",
      status: 201,
      data: adversary,
    };
  } catch (error: any) {
    console.error("error creating adversary:", error);
    return {
      message: "Failed to create adversary",
      status: error.status || 500,
      code: error.code || "CREATE_ADVERSARY_FAILED",
    };
  }
}

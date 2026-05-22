import { db } from "@/db";
import { members, user } from "@/db/schemas";
import { eq } from "drizzle-orm";
import { NextRequest, NextResponse } from "next/server";

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const { id } = await params;

    const [result] = await db
      .select({
        member: {
          id: members.id,
          surname: members.surname,
          birthDate: members.birthDate,
          phone: members.phone,
          address: members.address,
          postalCode: members.postalCode,
          photoUrl: members.photoUrl,
        },
        user: {
          name: user.name,
          email: user.email,
          image: user.image,
          createdAt: user.createdAt,
        },
      })
      .from(members)
      .leftJoin(user, eq(members.userId, user.id))
      .where(eq(members.id, id))
      .limit(1);

    if (!result) {
      return NextResponse.json(
        { message: "Membro não encontrado." },
        { status: 404 },
      );
    }
    console.log(result);
    return NextResponse.json(
      {
        member: result.member,
        user: result.user,
      },
      { status: 200 },
    );
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      { message: "Erro ao buscar membro." },
      { status: 500 },
    );
  }
}

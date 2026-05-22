import { CreateAdversaryDTO } from "@/services/adversaries/create-adversary.service";
import { getAdversaries } from "@/services/adversaries/get-adversaries.service";
import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;

    const page = Number(searchParams.get("page") ?? 1);
    const perPage = Number(searchParams.get("perPage") ?? 10);

    const result = await getAdversaries({
      page,
      perPage,
    });

    return NextResponse.json(result, { status: 200 });
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to fetch adversaries" },
      { status: 500 },
    );
  }
}

export async function POST(request: NextRequest) {
  const { presidentMemberId, teamName } =
    (await request.json()) as CreateAdversaryDTO;
  try {
  } catch (error) {}
}

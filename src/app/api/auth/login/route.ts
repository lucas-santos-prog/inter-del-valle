import { auth } from "@/lib/auth";

import { APIError } from "better-auth/api";
import { headers } from "next/headers";
import { NextRequest, NextResponse } from "next/server";

interface LoginCustomerDTO {
  email: string;
  password: string;
}

export async function POST(request: NextRequest) {
  try {
    const body: LoginCustomerDTO = await request.json();

    const { email, password } = body;

    if (!email || !password) {
      return NextResponse.json(
        { message: "Email e senha são obrigatórios." },
        { status: 400 },
      );
    }

    const signInResult = await auth.api.signInEmail({
      body: {
        email,
        password,
      },
      headers: await headers(),
      returnHeaders: true,
    });

    const user = signInResult.response.user;

    if (!user) {
      return NextResponse.json(
        { message: "Credenciais inválidas." },
        { status: 401 },
      );
    }

    const response = NextResponse.json(
      {
        message: "Bem-vindo à sua conta.",
        user: {
          id: user.id,
          name: user.name,
          email: user.email,
        },
      },
      { status: 200 },
    );

    signInResult.headers.forEach((value, key) => {
      response.headers.set(key, value);
    });

    return response;
  } catch (error) {
    if (error instanceof APIError) {
      return NextResponse.json(
        { message: error.message },
        { status: error.statusCode },
      );
    }

    return NextResponse.json(
      { message: "Erro interno ao tentar entrar na conta." },
      { status: 500 },
    );
  }
}

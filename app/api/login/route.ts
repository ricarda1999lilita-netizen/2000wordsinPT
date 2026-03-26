import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const password = body?.password;

    const expectedPassword = process.env.APP_PASSWORD;
    const sessionSecret = process.env.APP_SESSION_SECRET;

    if (!expectedPassword || !sessionSecret) {
      return NextResponse.json(
        { ok: false, message: "Erro de configuração." },
        { status: 500 }
      );
    }

    if (password !== expectedPassword) {
      return NextResponse.json(
        { ok: false, message: "Password errada." },
        { status: 401 }
      );
    }

    const response = NextResponse.json({ ok: true });

    response.cookies.set("auth", sessionSecret, {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: 60 * 60 * 24 * 7, // 7 dias
    });

    return response;
  } catch (error) {
    return NextResponse.json(
      { ok: false, message: "Erro no servidor." },
      { status: 500 }
    );
  }
}
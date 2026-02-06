import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(request: NextRequest) {
    const token = request.cookies.get("token")?.value;
    const { pathname } = request.nextUrl;

    // Rutas de autenticación
    const isAuthPage = pathname.startsWith("/login") || pathname.startsWith("/register");

    // Si NO hay token y está intentando acceder a una ruta protegida
    if (!token && !isAuthPage) {
        return NextResponse.redirect(new URL("/login", request.url));
    }

    // Si SÍ hay token y está intentando acceder a login/register
    if (token && isAuthPage) {
        return NextResponse.redirect(new URL("/", request.url));
    }

    // Permitir continuar
    return NextResponse.next();
}

export const config = {
    matcher: [
        "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)",
    ],
};

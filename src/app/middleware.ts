import { NextRequest, NextResponse } from "next/server";

export function middleware(req: NextRequest) {
    const { pathname } = req.nextUrl;

    if (pathname.startsWith("/dashboard")) {
        const user = req.cookies.get("user");
        if (!user) {
            const url = req.nextUrl.clone();
            url.pathname = "/auth";
            return NextResponse.redirect(url);
        }
    }

    return NextResponse.next();
}

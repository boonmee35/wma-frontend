import { cookies } from "next/headers";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
    try {
        const body = await req.json();
        const token = req.cookies?.get("access_token")?.value;
        const apiUrl = process.env.NEXT_PUBLIC_DOMAIN_API + body.base_url;

        const response = await fetch(apiUrl, {
            method: body.method,
            cache: "no-store",
            headers: {
                "Content-Type": "application/json",
                ...(token && {
                    Authorization: "Bearer " + token
                })
            },
            ...(body.method !== "GET" &&
                body.method !== "DELETE" && {
                body: JSON.stringify({
                    ...body,
                })
            })
        });

        if (!response.ok) {
            const errorData = await response.json();
            return NextResponse.json(errorData);
        }

        const data = await response.json();
        if (
            (data?.errorDetails && data?.errorDetails?.message === "Invalid token") ||
            data?.errorDetails?.statusCode === 401
        ) {
            // ✅ อ่าน cookie ด้วย request.headers
            const cookieHeader = req.headers.get("cookie");
            const token = cookieHeader
                ?.split("; ")
                .find((row) => row.startsWith("token="))
                ?.split("=")[1];

            if (!token) {
                return NextResponse.json(
                    { error: "Token is missing" },
                    { status: 401 }
                );
            }
            const res = NextResponse.json(
                { message: "Invalid Session" },
                { status: 401 }
            );
            res.headers.set("Set-Cookie", "access_token=; Path=/; HttpOnly; Max-Age=0");
            return res;
        }

        const res = NextResponse.json(
            data,
        );
        return res;
    } catch (error) {
        console.error("Request failed:", error);

        return NextResponse.json(
            { message: "Error", errors: error },
            { status: 400 }
        );
    }
}
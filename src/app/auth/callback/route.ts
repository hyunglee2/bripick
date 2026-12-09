import { NextRequest, NextResponse } from "next/server";
import { createSupabaseRouteClient } from "@/server/supabase/server";
import { AUTH_NEXT_COOKIE, authOrigin, safeNextPath } from "@/server/auth/oauth";

export const runtime = "nodejs";

export async function GET(request: NextRequest) {
    const traceId = crypto.randomUUID().slice(0, 8);
    const origin = authOrigin(request);
    const code = request.nextUrl.searchParams.get("code");
    // 로그인을 시작한 화면(기본: 에디터)으로 돌려보낸다.
    const next = safeNextPath(
        request.nextUrl.searchParams.get("next") ?? request.cookies.get(AUTH_NEXT_COOKIE)?.value,
        "/editor",
    );
    const providerError = request.nextUrl.searchParams.get("error");
    const providerErrorCode = request.nextUrl.searchParams.get("error_code");
    const providerErrorDescription = request.nextUrl.searchParams.get("error_description");

    console.info("[auth:callback:received]", {
        traceId,
        hasCode: Boolean(code),
        providerError,
        providerErrorCode,
        providerErrorDescription,
        origin,
        cookieNames: request.cookies.getAll().map(({ name }) => name),
    });

    if (providerError) {
        console.error("[auth:callback:provider-failed]", { traceId, providerError, providerErrorCode, providerErrorDescription });
        return NextResponse.redirect(new URL(`/login?authError=provider_callback_failed&authTrace=${traceId}`, origin));
    }

    if (!code) {
        console.error("[auth:callback:missing-code]", { traceId });
        return NextResponse.redirect(new URL(`/login?authError=missing_code&authTrace=${traceId}`, origin));
    }

    const { supabase, applyCookies, getPendingCookieNames } = createSupabaseRouteClient(request);
    const { data: sessionData, error } = await supabase.auth.exchangeCodeForSession(code);
    if (error) {
        console.error("[auth:callback:exchange-failed]", {
            traceId,
            message: error.message,
            status: error.status,
            code: error.code || null,
            pendingCookies: getPendingCookieNames(),
        });
        return applyCookies(NextResponse.redirect(new URL(`/login?authError=callback_failed&authTrace=${traceId}`, origin)));
    }

    console.info("[auth:callback:success]", {
        traceId,
        userId: sessionData.user?.id || null,
        provider: sessionData.user?.app_metadata?.provider || null,
        isAnonymous: Boolean(sessionData.user?.is_anonymous),
        pendingCookies: getPendingCookieNames(),
    });

    const redirectUrl = new URL(next, origin);
    redirectUrl.searchParams.set("auth", "success");
    redirectUrl.searchParams.set("authTrace", traceId);
    const response = applyCookies(NextResponse.redirect(redirectUrl, 303));
    response.cookies.delete(AUTH_NEXT_COOKIE);
    return response;
}

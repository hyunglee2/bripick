import "server-only";

import type { NextRequest } from "next/server";
import type { Provider } from "@supabase/supabase-js";
import { SITE_URL } from "@/lib/site";

export const SOCIAL_PROVIDERS = ["google", "kakao"] as const;
export type SocialProvider = (typeof SOCIAL_PROVIDERS)[number];

export function parseSocialProvider(value: string): SocialProvider | null {
    return SOCIAL_PROVIDERS.includes(value as SocialProvider)
        ? value as SocialProvider
        : null;
}

export function asSupabaseProvider(provider: SocialProvider): Provider {
    return provider;
}

export function safeNextPath(value: string | null | undefined, fallback = "/") {
    if (!value || !value.startsWith("/") || value.startsWith("//")) return fallback;
    return value;
}

// Supabase Redirect URLs는 정확히 일치해야 해서 callback 주소에 next를 붙이지 않는다.
// 대신 로그인 시작 때 돌아갈 경로를 짧게 쿠키로 들고 있다가 callback에서 꺼내 쓴다.
export const AUTH_NEXT_COOKIE = "bripick-auth-next";
export const AUTH_NEXT_COOKIE_MAX_AGE = 60 * 10;

export function authOrigin(request: NextRequest) {
    // Reverse proxy 뒤에서는 request.url이 내부 upstream 주소
    // (예: https://localhost:3001)로 보일 수 있으므로, 운영 환경의
    // OAuth 리디렉션에는 항상 공개 사이트 주소를 사용한다.
    if (process.env.NODE_ENV === "production") return SITE_URL;

    return request.nextUrl.origin;
}

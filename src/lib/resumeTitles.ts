import type { ResumeDocument } from "@/types/resume";

export const DEFAULT_PUBLIC_RESUME_TITLE = "개발자 이력서";

/** 공개 페이지, 링크 미리보기, 게시 DB에 사용하는 제목. 이전 문서는 관리용 이름으로 보완한다. */
export function getPublicResumeTitle(resume: Pick<ResumeDocument, "publicTitle" | "versionName">) {
    return resume.publicTitle?.trim() || resume.versionName?.trim() || DEFAULT_PUBLIC_RESUME_TITLE;
}

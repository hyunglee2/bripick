// src/types/resume.ts

export type BlockType =
    | "profile"
    | "experience"
    | "project"
    | "skills"
    | "education"      // 신규 추가
    | "certification"  // 신규 추가
    | "custom_text"
    | "page_break";

export type TemplateStyle = "modern" | "minimal" | "creative";

export interface BlockStyle {
    paddingY: number;
    paddingX: number;
    columns: number;
    // 예전 기본값이 항상 true라서 실제 구분선은 showBottomDivider로만 켠다.
    showDivider: boolean;
    showBottomDivider?: boolean;
    keepTogether?: boolean;
    startOnNewPage?: boolean;
    useCustomPadding?: boolean;
    otherExperienceLeftColumnRatio?: number;
    experienceGap?: number;
    showExperienceDivider?: boolean;
}

export interface ProfileData {
    name: string;
    role: string;
    email: string;
    phone: string;
    location?: string;
    bio: string;
    bioHtml?: string;
    photo?: string;
    photoSource?: string;
    photoCrop?: {
        focusX: number;
        focusY: number;
        zoom: number;
    };
    showPhoto?: boolean;
    blog?: string;
    github?: string;
    highlights?: string[];
    highlightsHtml?: string[];
    introductionStyle?: "bullets" | "paragraph";
    contacts?: ProfileContact[];
}

export interface ProfileContact {
    id: string;
    label: string;
    value: string;
    inlineWithPrevious?: boolean;
}

export interface ExperienceItem {
    id: string;
    company: string;
    role: string;
    startDate: string;
    endDate: string;
    secondStartDate?: string;
    secondEndDate?: string;
    description: string[];
    descriptionHtml?: string[];
    descriptionStyle?: "bullets" | "paragraph";
    techStack?: string[];
    projects?: ExperienceProject[];
    startOnNewPage?: boolean;
    // 숨기면 편집 화면에는 흐리게 남고, PDF와 공개 링크에서는 빠진다.
    isHidden?: boolean;
}

export interface ExperienceProject {
    id: string;
    title: string;
    role: string;
    startDate: string;
    endDate: string;
    description: string[];
    descriptionLevels?: number[];
    descriptionHtml?: string[];
    startOnNewPage?: boolean;
    isHidden?: boolean;
}

export interface ProjectItem {
    id: string;
    title: string;
    role: string;
    startDate: string;
    endDate: string;
    link?: string;
    description: string[];
    descriptionLevels?: number[];
    descriptionHtml?: string[];
    keepTogether?: boolean;
    startOnNewPage?: boolean;
    isHidden?: boolean;
}

export interface EducationItem {
    id: string;
    school: string;
    major: string;
    startDate: string;
    endDate: string;
    status: string; // 예: "졸업", "재학 중", "수료"
    score?: string;  // 예: "3.8 / 4.5"
    startOnNewPage?: boolean;
}

export interface CertificationItem {
    id: string;
    title: string;
    date?: string;
    startDate?: string;
    endDate?: string;
    link?: string;
    description?: string[] | string;
    descriptionLevels?: number[];
    descriptionHtml?: string[];
    issuer?: string;
    startOnNewPage?: boolean;
}

export interface ResumeBlock {
    id: string;
    type: BlockType;
    title: string;
    isVisible: boolean;
    order: number;
    style: BlockStyle;
    data: any;
}

export interface GlobalStyle {
    fontFamily: string;
    primaryColor: string;
    contentWidth: number;
    basePadding: number;
    blockGap?: number;
    projectDividerGap?: number;
    displayTitleFontSize?: number;
    sectionTitleFontSize?: number;
    itemTitleFontSize?: number;
    bodyFontSize?: number;
    captionFontSize?: number;
    template?: TemplateStyle;
    /** 템플릿마다 따로 저장한 전역 설정. 현재 템플릿의 값은 위 필드에도 그대로 들어 있다. */
    templateStyles?: Partial<Record<TemplateStyle, TemplateGlobalStyle>>;
}

export type TemplateGlobalStyle = Partial<Omit<GlobalStyle, "template" | "templateStyles">>;

export interface SkillCategory {
    id: string;
    name: string;
    skills: string[];
}

export interface SkillsData {
    categories?: SkillCategory[];
    /** 이전에 저장된 이력서와의 호환을 위한 단일 배열 형식 */
    skills?: string[];
}

export interface ResumeDocument {
    id: string;
    /** 에디터의 이력서 목록에서 구분하기 위한 사용자 메모성 이름 */
    versionName: string;
    /** 공개 링크 상단과 링크 미리보기에 표시되는 제목 */
    publicTitle?: string;
    updatedAt: string;
    globalStyle: GlobalStyle;
    blocks: ResumeBlock[];
    publication?: {
        slug: string;
        publishedAt: string;
    };
}

import { tr, type Locale } from "./i18n";

export type { Locale };

export type LandingItem = {
  id?: string;
  title?: string;
  description?: string;
  icon?: string;
  image_url?: string;
  order?: number;
  extra?: Record<string, unknown> | null;
};

export type LandingBlock = {
  id?: string;
  title?: string;
  subtitle?: string;
  description?: string;
  image_url?: string;
  icon?: string;
  order?: number;
  extra?: Record<string, unknown> | null;
  items?: LandingItem[];
};

export type LandingSection = {
  id?: string;
  type?: string;
  order?: number;
  is_active?: boolean;
  blocks?: LandingBlock[];
};

export type LandingPage = {
  id?: string;
  title?: string;
  slug?: string;
  order?: number;
  is_home?: boolean;
  meta_title?: string;
  meta_description?: string;
  sections?: LandingSection[];
};

export type LandingPayload = {
  name?: string;
  slug?: string;
  description?: string;
  preview_image_url?: string | null;
  category?: string;
  pages?: LandingPage[];
};

export type SectionComponentProps = {
  section?: LandingSection;
  block: LandingBlock;
};

function normalizeAssetUrl(raw: string): string {
  const trimmed = raw.trim();
  if (/^\/https?:\/\//i.test(trimmed)) return trimmed.slice(1);
  if (/^(https?:\/\/|data:|blob:|\/)/i.test(trimmed)) return trimmed;
  return `/${trimmed.replace(/^\.\//, "")}`;
}

/** Normalize relative public asset paths while preserving remote HTTPS and rooted URLs. */
export function cleanAsset(url?: unknown, fallback = ""): string {
  if (typeof url === "string" && url.trim().length > 0) {
    return normalizeAssetUrl(url);
  }
  return fallback.trim().length > 0 ? normalizeAssetUrl(fallback) : "";
}

export function sortedItems(items: LandingItem[] = []): LandingItem[] {
  return [...items].sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
}

export function sortedBlocks(blocks: LandingBlock[] = []): LandingBlock[] {
  return [...blocks].sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
}

export function isMainBlock(block: LandingBlock | undefined): boolean {
  return (block?.order ?? 0) === 0;
}

export function childBlocks(section: LandingSection | undefined): LandingBlock[] {
  return sortedBlocks(section?.blocks).filter((b) => (b.order ?? 0) > 0);
}

export function readBlockCopy(block: LandingBlock | undefined, locale: Locale = "id") {
  return {
    isEn: locale === "en",
    headA: tr(typeof block?.title === "string" ? block.title : "", locale),
    headB: tr(typeof block?.subtitle === "string" ? block.subtitle : "", locale),
    bodyCopy: tr(typeof block?.description === "string" ? block.description : "", locale),
    badgeIcon: tr(typeof block?.icon === "string" ? block.icon : "", locale),
  };
}

export function readItemCopy(item: LandingItem | undefined, locale: Locale = "id") {
  return {
    isEn: locale === "en",
    labelText: tr(typeof item?.title === "string" ? item.title : "", locale),
    bodyCopy: tr(typeof item?.description === "string" ? item.description : "", locale),
    metaTag: tr(typeof item?.icon === "string" ? item.icon : "", locale),
  };
}

export function blockRenderKey(pageIdx: number, sectionIdx: number, blockIdx: number): string {
  return `${pageIdx}-${sectionIdx}-${blockIdx}`;
}

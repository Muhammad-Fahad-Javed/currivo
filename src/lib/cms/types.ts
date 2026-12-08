export type ArticleStatus = "published" | "draft" | "scheduled";

export interface Article {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  categorySlug: string;
  tags: string[];
  authorId: string;
  featuredImage?: string;
  featuredImageAlt?: string;
  status: ArticleStatus;
  publishedAt: string;
  updatedAt: string;
  scheduledFor?: string;
  seoTitle?: string;
  metaDescription?: string;
  canonicalUrl?: string;
  noindex?: boolean;
  ogImage?: string;
  focusKeyword?: string;
  readingTimeMinutes: number;
  featured?: boolean;
}

export interface Category {
  slug: string;
  name: string;
  description: string;
}

export interface Author {
  id: string;
  name: string;
  role: string;
  bio: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  linkLabel?: string;
  linkHref?: string;
  order: number;
  published: boolean;
}

export interface NavItem {
  id: string;
  label: string;
  href: string;
  order: number;
  visible: boolean;
}

export interface StaticPageEntry {
  slug: string;
  title: string;
  eyebrow: string;
  summary: string;
  body: string;
  seoTitle?: string;
  metaDescription?: string;
  updatedAt: string;
}

export interface RedirectRule {
  id: string;
  from: string;
  to: string;
  permanent: boolean;
  createdAt: string;
}

export interface MediaItem {
  id: string;
  filename: string;
  url: string;
  alt: string;
  mimeType: string;
  sizeBytes: number;
  uploadedAt: string;
}

export type AdminRole = "admin" | "editor";

export interface AdminUserRecord {
  id: string;
  email: string;
  name: string;
  role: AdminRole;
  active: boolean;
  createdAt: string;
}

export interface AuditLogEntry {
  id: string;
  timestamp: string;
  actorEmail: string;
  actorRole: AdminRole;
  action: string;
  target: string;
  detail: string;
}

export interface HomepageContent {
  heroEyebrow: string;
  heroTitle: string;
  heroSubtitle: string;
  heroPrimaryLabel: string;
  heroPrimaryHref: string;
  heroSecondaryLabel: string;
  heroSecondaryHref: string;
  heroShowEarth: boolean;
  defaultAmount: number;
  trustStatement: string;
  trustFootnote: string;
}

export interface HomepagePairConfig {
  base: string;
  quote: string;
}

export interface ToolOverride {
  slug: string;
  title?: string;
  description?: string;
  cardBg?: string;
  accentColor?: string;
  visible?: boolean;
}

export interface SiteSettings {
  siteName: string;
  tagline: string;
  description: string;
  contactEmail: string;
  defaultBaseCurrency: string;
  defaultQuoteCurrency: string;
  announcementBanner?: string;
}

export interface CmsStoreData {
  articles: Article[];
  categories: Category[];
  authors: Author[];
  faqs: FaqItem[];
  navigation: NavItem[];
  staticPages: StaticPageEntry[];
  redirects: RedirectRule[];
  media: MediaItem[];
  users: AdminUserRecord[];
  auditLogs: AuditLogEntry[];
  homepage: HomepageContent;
  homepagePairs: HomepagePairConfig[];
  toolOverrides: Record<string, ToolOverride>;
  settings: SiteSettings;
}

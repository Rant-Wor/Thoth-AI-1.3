// ============================================================
// KNOWLEDGE BASE ENTRY
// ============================================================
export interface KnowledgeBaseEntry {
  id: string;
  label: string;           // Display name / filename
  url: string;             // Link for URL entries; "" for file entries
  addedAt: string;
  entryType?: "url" | "file";
  size?: number;           // File size in bytes (file entries only)
}

// ============================================================
// DATABASE CONFIG
// ============================================================
export interface DatabaseConfig {
  id: string;
  slug: string;
  name: string;
  nameTh: string;
  description: string;
  descriptionTh: string;
  icon: string;
  pageClass: string;
  accentColor: string;
  bgGradient: string;
  systemPrompt: string;
  exampleQuestions: string[];
  knowledgeBase?: KnowledgeBaseEntry[];
  isCustom?: boolean;
  createdAt?: string;
}

// ============================================================
// FIXED DATABASES — "Your AI" only (other DBs created by admin)
// ============================================================
export const FIXED_DATABASES: DatabaseConfig[] = [
  {
    id: "personal",
    slug: "personal",
    name: "Your AI",
    nameTh: "AI ของคุณ",
    description: "Customize Thoth for your own needs",
    descriptionTh: "ปรับแต่ง Thoth ตามความต้องการของคุณ",
    icon: "✨",
    pageClass: "page-personal",
    accentColor: "#8A5050",
    bgGradient: "linear-gradient(135deg, #A06060 0%, #784040 100%)",
    systemPrompt: `คุณคือ Thoth ผู้ช่วย AI ส่วนตัวที่ปรับแต่งได้ตามต้องการ
คุณพร้อมที่จะ:
- ตอบคำถามอย่างแม่นยำและกระชับ
- ช่วยวิเคราะห์และสรุปข้อมูล
- แนะนำและให้คำปรึกษาในทุกเรื่อง
- ปรับแต่ง persona ตามที่ต้องการ
ตอบตามภาษาที่ผู้ใช้ใช้ถาม`,
    exampleQuestions: [
      "ช่วยสรุปเอกสารนี้ให้หน่อย",
      "วิเคราะห์ข้อมูลนี้ให้หน่อย",
      "ช่วยเขียน email อาชีพ",
      "แปลภาษาอังกฤษเป็นไทย",
    ],
  },
];

// ============================================================
// CUSTOM DATABASE THEMES — cycling palette for new DBs
// ============================================================
export const CUSTOM_DB_THEMES = [
  { pageClass: "page-n8n",      accentColor: "#C46040", bgGradient: "linear-gradient(135deg, #C46040, #A05038)" },
  { pageClass: "page-holidays", accentColor: "#C4963C", bgGradient: "linear-gradient(135deg, #C4963C, #A07820)" },
  { pageClass: "page-policy",   accentColor: "#4A7840", bgGradient: "linear-gradient(135deg, #5A8450, #3A6030)" },
  { pageClass: "page-timeline", accentColor: "#3A5C80", bgGradient: "linear-gradient(135deg, #4870A0, #2A4868)" },
  { pageClass: "page-personal", accentColor: "#8A5050", bgGradient: "linear-gradient(135deg, #A06060, #784040)" },
  { pageClass: "page-admin",    accentColor: "#6C7038", bgGradient: "linear-gradient(135deg, #7C8048, #4C5020)" },
];

// ============================================================
// STORAGE KEYS
// ============================================================
export const STORAGE_CUSTOM_DBS      = "czs-ai-custom-databases";
export const STORAGE_ADMIN_OVERRIDES = "czs-ai-admin-databases";
export const STORAGE_ADMIN_PASSWORD  = "czs-ai-admin-password";
export const DEFAULT_ADMIN_PASSWORD  = "staff1234";

// ============================================================
// PASSWORD HELPERS
// ============================================================
export function getAdminPassword(): string {
  if (typeof window === "undefined") return DEFAULT_ADMIN_PASSWORD;
  return localStorage.getItem(STORAGE_ADMIN_PASSWORD) || DEFAULT_ADMIN_PASSWORD;
}

export function setAdminPassword(pw: string): void {
  localStorage.setItem(STORAGE_ADMIN_PASSWORD, pw);
}

// ============================================================
// CUSTOM DATABASE HELPERS
// ============================================================
export function loadCustomDatabases(): DatabaseConfig[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(STORAGE_CUSTOM_DBS);
    return raw ? JSON.parse(raw) : [];
  } catch { return []; }
}

export function saveCustomDatabases(dbs: DatabaseConfig[]): void {
  localStorage.setItem(STORAGE_CUSTOM_DBS, JSON.stringify(dbs));
}

export function generateSlug(name: string): string {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9\u0E00-\u0E7F]+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 40) || `db-${Date.now()}`;
}

export function generateKBId(): string {
  return "kb-" + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
}

// ============================================================
// COMBINED LOOKUP (fixed + custom)
// ============================================================
export function getAllDatabases(): DatabaseConfig[] {
  if (typeof window === "undefined") return FIXED_DATABASES;
  const custom = loadCustomDatabases();
  return [...FIXED_DATABASES, ...custom];
}

export function getDatabaseBySlug(slug: string): DatabaseConfig | undefined {
  return getAllDatabases().find((db) => db.slug === slug);
}

// ============================================================
// ADMIN OVERRIDES (staff edits to Your AI: prompt + examples + KB)
// ============================================================
export interface AdminOverride {
  id: string;
  customSystemPrompt?: string;
  exampleQuestions?: string[];
  notes?: string;
  knowledgeBase?: KnowledgeBaseEntry[];
}

export function loadAdminOverrides(): AdminOverride[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(STORAGE_ADMIN_OVERRIDES);
    return raw ? JSON.parse(raw) : [];
  } catch { return []; }
}

export function saveAdminOverrides(overrides: AdminOverride[]): void {
  localStorage.setItem(STORAGE_ADMIN_OVERRIDES, JSON.stringify(overrides));
}

export function getEffectiveSystemPrompt(db: DatabaseConfig): string {
  if (typeof window === "undefined") return db.systemPrompt;
  const overrides = loadAdminOverrides();
  const override = overrides.find((o) => o.id === db.id);
  return override?.customSystemPrompt?.trim() || db.systemPrompt;
}

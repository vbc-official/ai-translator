import fs from "node:fs";
import path from "node:path";

export interface AiSkillSpec {
  slug: string;
  title: string;
  description: string;
  prompts: string[];
  requiredFields: string[];
}

export const SKILL_SPEC: AiSkillSpec = {
  "slug": "ai-translator",
  "title": "AI Translator - Translate documents while preserving original layout | Dịch tài liệu và giữ bố cục gốc",
  "description": "Translate documents while preserving original layout. Dịch tài liệu và giữ bố cục gốc. Target: Translators / Biên dịch viên.",
  "prompts": [
    "Dịch tài liệu chuyên ngành (Pháp lý/Hợp đồng, Kỹ thuật/API Docs, Marketing/Landing Page, Học thuật/Nghiên cứu) giữa tiếng Việt, tiếng Anh hoặc các ngôn ngữ khác",
    "Dịch các tệp có cấu trúc phức tạp (Markdown, bảng biểu, danh sách lồng nhau, chuỗi giao diện i18n có placeholder {{var}}, %s, <tag>) mà bắt buộc phải giữ nguyên bố cục gốc",
    "Áp dụng Glossary cố định (bảng thuật ngữ riêng của công ty/dự án) để đảm bảo nhất quán 100% xuyên suốt tài liệu dài"
  ],
  "requiredFields": [
    "goal",
    "context",
    "audience",
    "outputFormat"
  ]
};

export function createTemplate(): Record<string, string> {
  const out: Record<string, string> = {};
  for (const f of SKILL_SPEC.requiredFields) out[f] = "";
  return out;
}

export function validateInput(payload: Record<string, unknown>): { slug: string; ready: boolean; missing: string[] } {
  const missing = SKILL_SPEC.requiredFields.filter((f) => {
    const v = payload[f];
    return v === undefined || v === null || String(v).trim() === "";
  });
  return { slug: SKILL_SPEC.slug, ready: missing.length === 0, missing };
}

if (process.argv[1] && process.argv[1].endsWith("skill_runner.ts")) {
  const args = process.argv.slice(2);
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const parsed = JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")) as Record<string, unknown>;
    console.log(JSON.stringify(validateInput(parsed), null, 2));
  } else {
    console.log(JSON.stringify({ slug: SKILL_SPEC.slug, title: SKILL_SPEC.title, fields: SKILL_SPEC.requiredFields }, null, 2));
  }
}

#!/usr/bin/env node
"use strict";

const fs = require("fs");
const path = require("path");
const SKILL_SPEC = {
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

function buildTemplate() {
  const tpl = {};
  for (const f of SKILL_SPEC.requiredFields) tpl[f] = "";
  return tpl;
}

function validateInput(payload) {
  const missing = SKILL_SPEC.requiredFields.filter((f) => payload[f] === undefined || payload[f] === null || String(payload[f]).trim() === "");
  return { slug: SKILL_SPEC.slug, ready: missing.length === 0, missing };
}

if (require.main === module) {
  const args = process.argv.slice(2);
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    fs.writeFileSync(path.resolve(args[tplIdx + 1]), JSON.stringify(buildTemplate(), null, 2) + "\n", "utf8");
  } else {
    console.log(JSON.stringify({ slug: SKILL_SPEC.slug, title: SKILL_SPEC.title, fields: SKILL_SPEC.requiredFields }, null, 2));
  }
}
module.exports = { SKILL_SPEC, buildTemplate, validateInput };

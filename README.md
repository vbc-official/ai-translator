# AI Translator (`AI-11`)

> **Dịch tài liệu và giữ bố cục gốc.** — Dành cho **Biên dịch viên** | Phân nhóm: **Tiềm năng** | Danh mục: `Popular, Writing, Documents`

Dịch tài liệu và giữ bố cục gốc.

---

## Khi nào sử dụng (When to Use)

- Dịch tài liệu chuyên ngành (Pháp lý/Hợp đồng, Kỹ thuật/API Docs, Marketing/Landing Page, Học thuật/Nghiên cứu) giữa tiếng Việt, tiếng Anh hoặc các ngôn ngữ khác.
- Dịch các tệp có cấu trúc phức tạp (Markdown, bảng biểu, danh sách lồng nhau, chuỗi giao diện i18n có placeholder `{{var}}`, `%s`, `<tag>`) mà bắt buộc phải giữ nguyên bố cục gốc.
- Áp dụng **Glossary cố định** (bảng thuật ngữ riêng của công ty/dự án) để đảm bảo nhất quán 100% xuyên suốt tài liệu dài.
- Kiểm tra chất lượng bản dịch thông qua đối chiếu song ngữ (Side-by-Side QA) và dịch ngược (Back-Translation Check) cho các điều khoản nhạy cảm.

## Quy trình thực hiện (Workflow)

1. **Quét cấu trúc & Khóa phần tử bất biến (Structure & Placeholder Lock)**
2. **Hiệu chỉnh văn phong theo lĩnh vực (Register & Tone Calibration)**
3. **Trích xuất & Khóa bảng thuật ngữ (Glossary Lock)**
4. **Dịch thuật & Bảo toàn bố cục (Layout-Preserving Translation)**
5. **Kiểm tra chéo & Dịch ngược (Bilingual QA & Back-Translation)**

## Tài liệu bên trong

- [skills/ai-translator/SKILL.md](./skills/ai-translator/SKILL.md) — Hướng dẫn vận hành, Smart Defaults, cấu trúc đầu ra và Checklist kiểm chứng.
- [skills/ai-translator/references/templates.md](./skills/ai-translator/references/templates.md) — Biểu mẫu copy-ready & ví dụ thực tế tiếng Việt.

---

## Cài đặt (Installation)

```bash
git clone https://github.com/vbc-official/ai-translator.git
```

### Antigravity (dạng Plugin)
Chép thư mục `ai-translator/` vào:
- **Windows:** `%USERPROFILE%\.gemini\config\plugins\ai-translator\`
- **macOS / Linux:** `~/.gemini/config/plugins/ai-translator/`

### Antigravity / Gemini CLI / Claude Code / Codex / Cursor (dạng Skill độc lập)
Chép thư mục `skills/ai-translator/` vào thư mục skills tương ứng (`~/.gemini/config/skills/`, `~/.claude/skills/`, hoặc `.agents/skills/` trong dự án).

---

## Giấy phép

Phát hành theo giấy phép **[MIT License](./LICENSE)** — Copyright (c) 2026 Vietnam Enterprise Community Development Co., Ltd. (Cộng đồng Doanh nghiệp Việt Nam).
Thuộc bộ sưu tập [vbc-official/ai-skills](https://github.com/vbc-official/ai-skills).

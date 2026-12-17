# AI Translator

> **EN:** Translate documents while preserving original layout | **VI:** Dịch tài liệu và giữ bố cục gốc
> **Target Users / Đối tượng:** Translators / Biên dịch viên | **Group:** Tiềm năng | **Categories:** `Popular, Writing, Documents`

Translate documents while preserving original layout. Dịch tài liệu và giữ bố cục gốc.

---

## When to Use / Khi nào sử dụng

- Dịch tài liệu chuyên ngành (Pháp lý/Hợp đồng, Kỹ thuật/API Docs, Marketing/Landing Page, Học thuật/Nghiên cứu) giữa tiếng Việt, tiếng Anh hoặc các ngôn ngữ khác.
- Dịch các tệp có cấu trúc phức tạp (Markdown, bảng biểu, danh sách lồng nhau, chuỗi giao diện i18n có placeholder `{{var}}`, `%s`, `<tag>`) mà bắt buộc phải giữ nguyên bố cục gốc.
- Áp dụng **Glossary cố định** (bảng thuật ngữ riêng của công ty/dự án) để đảm bảo nhất quán 100% xuyên suốt tài liệu dài.
- Kiểm tra chất lượng bản dịch thông qua đối chiếu song ngữ (Side-by-Side QA) và dịch ngược (Back-Translation Check) cho các điều khoản nhạy cảm.

## Workflow / Quy trình thực hiện

1. Quy tắc xử lý các phần tử đặc biệt (Formatting & Edge Cases)

## Inside This Skill / Tài liệu bên trong

- [skills/ai-translator/SKILL.md](./skills/ai-translator/SKILL.md) - Operating manual, Smart Defaults, output blueprint, and validation checklist.
- [skills/ai-translator/references/templates.md](./skills/ai-translator/references/templates.md) - Copy-ready English & Vietnamese templates and worked examples.

---

## Installation / Cài đặt

```bash
git clone https://github.com/vbc-official/ai-translator.git
```

### Antigravity (Plugin)
Copy `ai-translator/` into your plugins directory / Chép thư mục `ai-translator/` vào:
- **Windows:** `%USERPROFILE%\.gemini\config\plugins\ai-translator\`
- **macOS / Linux:** `~/.gemini/config/plugins/ai-translator/`

### Antigravity / Gemini CLI / Claude Code / Codex / Cursor (Standalone Skill)
Copy `skills/ai-translator/` into `~/.gemini/config/skills/`, `~/.claude/skills/`, or `.agents/skills/` in your project.

---

## Core Capabilities & Functional Overview / Chức năng Cốt lõi

1. **Structured AI Execution:** Loads the full operating manual in `skills/ai-translator/SKILL.md` and bilingual templates in `skills/ai-translator/references/templates.md`.
2. **Input Schema Validation:** Validates required context fields (`goal`, `context`, `audience`, `outputFormat`) before execution.
3. **5-Language CLI Tooling (`scripts/`):** Ships ready-to-run utilities in **Python, TypeScript, JavaScript, Shell, and PowerShell**.

### Sample Prompts / Câu lệnh mẫu
- *"Dịch tài liệu chuyên ngành (Pháp lý/Hợp đồng, Kỹ thuật/API Docs, Marketing/Landing Page, Học thuật/Nghiên cứu) giữa tiếng Việt, tiếng Anh hoặc các ngôn ngữ khác"*
- *"Dịch các tệp có cấu trúc phức tạp (Markdown, bảng biểu, danh sách lồng nhau, chuỗi giao diện i18n có placeholder {{var}}, %s, <tag>) mà bắt buộc phải giữ nguyên bố cục gốc"*
- *"Áp dụng Glossary cố định (bảng thuật ngữ riêng của công ty/dự án) để đảm bảo nhất quán 100% xuyên suốt tài liệu dài"*

## Multi-Language CLI Runners (`scripts/`)

| Language | File | Sample Commands |
| :--- | :--- | :--- |
| **Python** | `scripts/run_skill.py` | `python scripts/run_skill.py --template input.json` / `--validate input.json` |
| **TypeScript** | `scripts/skill_runner.ts` | `node scripts/skill_runner.ts --validate input.json` |
| **JavaScript** | `scripts/validate_skill.js` | `node scripts/validate_skill.js --template input.json` |
| **Shell (Bash)** | `scripts/quickstart.sh` | `bash scripts/quickstart.sh --info` |
| **PowerShell** | `scripts/Invoke-Skill.ps1` | `pwsh -File scripts/Invoke-Skill.ps1 -Mode Info` |

---

## License / Giấy phép

Released under the **[MIT License](./LICENSE)** - Copyright (c) 2026 Vietnam Enterprise Community Development Co., Ltd. (VBC).
Published by [Vietnam Enterprise Community Development Co., Ltd. (VBC)](https://github.com/vbc-official).

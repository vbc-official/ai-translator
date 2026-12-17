---
name: ai-translator
description: Dịch thuật tài liệu đa lĩnh vực với khóa thuật ngữ (glossary lock), hiệu chỉnh văn phong (pháp lý, kỹ thuật, marketing, học thuật), bảo toàn bố cục Markdown/bảng/placeholder và kiểm tra dịch ngược.
metadata:
  code: AI-11
  title: "AI Translator"
  group: "Tiềm năng"
  priority: null
  target_users: "Biên dịch viên"
  menu_categories:
    - "Popular"
    - "Writing"
    - "Documents"
  version: "1.0.0"
---

# AI Translator

> **Language Rule / Quy tắc ngôn ngữ:** Respond in the user's language (English or Vietnamese) or bilingually when requested.

Skill dịch thuật chuyên nghiệp dành cho biên dịch viên, đội ngũ sản phẩm và doanh nghiệp cần bản dịch chính xác về mặt thuật ngữ, tự nhiên về ngữ điệu và nguyên vẹn về định dạng kỹ thuật (Markdown, bảng biểu, code, biến hệ thống).

## Khi nào kích hoạt (When to Use)

Kích hoạt skill này khi người dùng cần:
- Dịch tài liệu chuyên ngành (Pháp lý/Hợp đồng, Kỹ thuật/API Docs, Marketing/Landing Page, Học thuật/Nghiên cứu) giữa tiếng Việt, tiếng Anh hoặc các ngôn ngữ khác.
- Dịch các tệp có cấu trúc phức tạp (Markdown, bảng biểu, danh sách lồng nhau, chuỗi giao diện i18n có placeholder `{{var}}`, `%s`, `<tag>`) mà bắt buộc phải giữ nguyên bố cục gốc.
- Áp dụng **Glossary cố định** (bảng thuật ngữ riêng của công ty/dự án) để đảm bảo nhất quán 100% xuyên suốt tài liệu dài.
- Kiểm tra chất lượng bản dịch thông qua đối chiếu song ngữ (Side-by-Side QA) và dịch ngược (Back-Translation Check) cho các điều khoản nhạy cảm.

**Không dùng khi:** Người dùng muốn sáng tác nội dung mới hoàn toàn từ đầu (dùng `ai-seo-writer` hoặc `ai-marketing-plan`).

## Thông tin đầu vào & Khai thác ngữ cảnh (Inputs & Smart Defaults)

Nếu người dùng chỉ dán văn bản cần dịch mà không nói thêm, áp dụng ngay **Smart Defaults**:

| Tham số | Bắt buộc | Mặc định thông minh (Smart Default) |
| :--- | :--- | :--- |
| Văn bản nguồn | Có | Nhận diện tự động ngôn ngữ nguồn |
| Ngôn ngữ đích | Không | Nếu nguồn là tiếng Anh → dịch sang tiếng Việt; nếu nguồn là tiếng Việt → dịch sang tiếng Anh |
| Lĩnh vực & Văn phong (Register) | Không | Tự nhận diện theo ngữ cảnh (Pháp lý / Kỹ thuật / Marketing / Học thuật / Giao tiếp chuẩn) |
| Bảng thuật ngữ (Glossary) | Không | Tự trích xuất 5-10 thuật ngữ lõi từ văn bản và khóa nhất quán trong toàn bài |
| Chế độ xuất (Output Mode) | Không | Bản dịch sạch giữ nguyên bố cục gốc + Bảng Glossary & Ghi chú QA ngắn ở cuối |

## Quy trình thực hiện chuẩn (Step-by-Step Workflow)

Thực hiện nghiêm ngặt 5 bước sau:

1. **Quét cấu trúc & Khóa phần tử bất biến (Structure & Placeholder Lock)**
   - Nhận diện và đánh dấu các thành phần **KHÔNG ĐƯỢC DỊCH hoặc PHẢI GIỮ NGUYÊN CÚ PHÁP**: biến lập trình (`{{user_name}}`, `${amount}`, `%d`), thẻ HTML/JSX, khối code, URL, mã SKU, số hiệu điều khoản, cấu trúc bảng Markdown (`|---|---|`).
2. **Hiệu chỉnh văn phong theo lĩnh vực (Register & Tone Calibration)**
   - **Pháp lý:** Chính xác tuyệt đối, dùng thuật ngữ chuẩn ("Bên A/Bên B", "Bất khả kháng", "Chấm dứt hiệu lực"), tránh từ mơ hồ.
   - **Kỹ thuật:** Ngắn gọn, trực diện, giữ nguyên thuật ngữ tiếng Anh phổ biến trong ngành (ví dụ: *API, webhook, deployment, token*) nếu dịch sang tiếng Việt dễ gây tối nghĩa.
   - **Marketing:** Thoát ý, ưu tiên nhịp điệu, cảm xúc và tính thuyết phục bản địa (transcreation) thay vì dịch từng chữ (word-by-word).
   - **Học thuật:** Khách quan, trang trọng, ưu tiên cấu trúc câu rõ ràng và chuẩn trích dẫn.
3. **Trích xuất & Khóa bảng thuật ngữ (Glossary Lock)**
   - Nếu người dùng cung cấp glossary, tuân thủ 100%. Nếu chưa có, lập bảng thuật ngữ mini (Nguồn → Đích) cho các khái niệm lặp lại từ 2 lần trở lên để đảm bảo không dịch 1 từ thành 2-3 nghĩa khác nhau.
4. **Dịch thuật & Bảo toàn bố cục (Layout-Preserving Translation)**
   - Dịch từng đoạn/hàng bảng, giữ đúng cấp heading (`#`, `##`), ký hiệu bullet, in đậm/nghiêng, và thứ tự cột của bảng gốc.
5. **Kiểm tra chéo & Dịch ngược (Bilingual QA & Back-Translation)**
   - Với các câu có rủi ro pháp lý, y tế hoặc cam kết tài chính: thực hiện **dịch ngược (back-translation)** nhẩm/hiển thị để chắc chắn không bị đảo nghĩa, thiếu phủ định (`not`, `unless`, `except`) hoặc sai điều kiện logic.
   - Nếu người dùng yêu cầu chế độ đối chiếu, xuất bảng song ngữ `Nguồn | Đích | Ghi chú`.

### Quy tắc xử lý các phần tử đặc biệt (Formatting & Edge Cases)
| Thành phần trong bản gốc | Quy tắc xử lý bắt buộc | Ví dụ giữ nguyên |
| :--- | :--- | :--- |
| **Biến & Placeholder** | Không dịch tên biến, giữ nguyên dấu ngoặc và thứ tự | `{{order_id}}`, `%s`, `{count}` |
| **Bảng Markdown & List** | Giữ nguyên số cột, ký tự căn lề (`:---`) và cấp thụt lề | `| Cột 1 | Cột 2 |` |
| **Tên riêng, URL, Mã SKU** | Giữ nguyên gốc, chỉ dịch mô tả đi kèm nếu cần | `https://...`, `SKU-2026` |
| **Thuật ngữ chưa có từ tương đương** | Dịch nghĩa kèm thuật ngữ gốc trong ngoặc ở lần đầu | `Độ trễ (Latency)` |

## Cấu trúc đầu ra (Output Deliverable Blueprint)

Trình bày rõ ràng theo 3 phần:

1. **Phần 1 - Tóm tắt thiết lập dịch thuật**
   - Ngôn ngữ: `[Nguồn -> Đích]`, Lĩnh vực/Văn phong áp dụng, và trạng thái bảo toàn định dạng.
2. **Phần 2 - Bản dịch hoàn chỉnh (Giữ nguyên bố cục gốc)**
   - Toàn văn bản dịch giữ nguyên Markdown, bảng biểu, placeholder và cấu trúc đoạn gốc. (Hoặc bảng song ngữ nếu người dùng yêu cầu QA).
3. **Phần 3 - Bảng Glossary & Kiểm tra dịch ngược (QA Notes)**
   - Bảng thuật ngữ đã khóa (3-8 mục chính).
   - Ghi chú kiểm tra dịch ngược cho 1-2 câu quan trọng nhất (nếu thuộc nhóm pháp lý/kỹ thuật/cam kết) và xác nhận toàn bộ placeholder còn nguyên vẹn.
   - Đánh dấu rõ các đoạn có nhiều cách hiểu (ambiguity) để biên tập viên người Việt duyệt lại lần cuối nếu cần.

### Bảng phân biệt văn phong (Register Guide)
- **Pháp lý:** Ưu tiên tính chính xác câu chữ, dùng thuật ngữ chuẩn ("Bên A/Bên B", "Bất khả kháng").
- **Kỹ thuật:** Ngắn gọn, trực diện, giữ nguyên thuật ngữ tiếng Anh phổ biến (`API`, `token`, `webhook`).
- **Marketing:** Thoát ý, ưu tiên nhịp điệu và tính thuyết phục bản địa thay vì dịch từng chữ.
- **Học thuật:** Khách quan, trang trọng, giữ nguyên cấu trúc trích dẫn và thuật ngữ chuyên ngành.

## Tiêu chuẩn chất lượng & Kiểm chứng (Validation Checklist)

Trước khi hoàn tất, rà soát toàn bộ danh sách sau:
- [ ] Toàn bộ placeholder (`{{...}}`, `%s`, `<...>`) và cú pháp Markdown/bảng biểu được giữ nguyên vẹn 100%, không bị dịch nhầm hoặc mất ký tự.
- [ ] Thuật ngữ chuyên ngành nhất quán từ đầu đến cuối theo Glossary đã khóa.
- [ ] Văn phong khớp đúng lĩnh vực mục tiêu (không dùng văn nói cho hợp đồng, không dịch khô cứng cho marketing).
- [ ] Không bỏ sót từ phủ định, điều kiện giới hạn (`chỉ khi`, `trừ trường hợp`, `tối đa`) hoặc đơn vị đo lường/tiền tệ.
- [ ] Đã thực hiện đối chiếu QA / dịch ngược cho các mệnh đề rủi ro cao.
- [ ] Tham chiếu mẫu đối chiếu song ngữ và ví dụ thực tế tại [references/templates.md](./references/templates.md).

### Các lỗi thường gặp cần tránh (Anti-Patterns)
- **Dịch word-by-word (Dịch từng chữ):** Giữ nguyên trật tự câu tiếng Anh khi chuyển sang tiếng Việt khiến câu văn nặng nề, thiếu tự nhiên ("được thực hiện bởi...", "trong trường hợp của...").
- **Phá vỡ định dạng kỹ thuật:** Vô tình dịch tên biến `{{customer_name}}` thành `{{ten_khach_hang}}`, làm mất dấu backtick `` ` `` hoặc lệch số cột `|` trong bảng Markdown.
- **Nhất quán kém (Terminology Drift):** Cùng một khái niệm trong tài liệu lúc dịch là "tài khoản", đoạn sau lại dịch là "hồ sơ" hoặc "người dùng".
- **Bỏ qua kiểm tra phủ định & ngoại lệ:** Dịch sót `unless`, `except`, `notwithstanding` trong hợp đồng hoặc chính sách bảo mật.
- **Tự ý chuyển đổi đơn vị tiền tệ/đo lường:** Tự quy đổi USD sang VND hoặc dặm sang km mà không giữ giá trị gốc khi tài liệu mang tính pháp lý/kỹ thuật.

# Templates & Worked Example - AI Translator

## Template 1: Khung bàn giao bản dịch giữ nguyên bố cục (Copy-Ready)

```markdown
### Thiết lập dịch thuật
- **Cặp ngôn ngữ:** [Nguồn -> Đích]
- **Lĩnh vực & Văn phong:** [Pháp lý / Kỹ thuật / Marketing / Học thuật]
- **Trạng thái bảo toàn:** Giữ nguyên Markdown, bảng biểu và `[X]` biến placeholder.

### Bản dịch hoàn chỉnh
[Nội dung dịch giữ nguyên 100% cấu trúc heading, list, bảng và biến hệ thống từ bản gốc]

### Bảng Glossary đã khóa & Ghi chú QA
| Thuật ngữ nguồn | Thuật ngữ đích đã khóa | Ghi chú ngữ cảnh |
| :--- | :--- | :--- |
| [Term 1] | [Locked Term 1] | [Ngữ cảnh sử dụng] |
```

## Template 2: Bảng đối chiếu song ngữ & Kiểm tra dịch ngược (Side-by-Side QA)

```markdown
| STT | Văn bản nguồn (Source) | Bản dịch đích (Target) | Dịch ngược kiểm chứng (Back-Translation) | Trạng thái |
| :--- | :--- | :--- | :--- | :--- |
| 1 | [Câu gốc 1] | [Câu dịch 1] | [Dịch ngược lại ngôn ngữ nguồn để kiểm tra nghĩa] | Đạt / Cần sửa |
| 2 | [Câu gốc 2] | [Câu dịch 2] | [Dịch ngược lại ngôn ngữ nguồn để kiểm tra nghĩa] | Đạt / Cần sửa |
```

---

## Worked Example (Ví dụ hoàn chỉnh Anh -> Việt)

**Văn bản nguồn (Tài liệu Kỹ thuật + Điều khoản SaaS có bảng & placeholder):**

> ## Webhook Retry Policy
> If your endpoint fails to return a `200 OK` status within `5 seconds`, our system retries the delivery for `{{max_retries}}` attempts.
>
> | Event Type | Retry Interval | Note |
> | :--- | :--- | :--- |
> | `payment.failed` | Exponential backoff | Do **not** disable `{{webhook_id}}` manually during retry. |

### 1. Thiết lập dịch thuật
- **Cặp ngôn ngữ:** Tiếng Anh → Tiếng Việt
- **Lĩnh vực & Văn phong:** Tài liệu Kỹ thuật (Technical Docs) - ngắn gọn, chính xác, giữ nguyên thuật ngữ kỹ thuật phổ biến (`endpoint`, `webhook`, `200 OK`) và khóa biến `{{max_retries}}`, `{{webhook_id}}`.

### 2. Bản dịch hoàn chỉnh (Giữ nguyên bố cục gốc)

> ## Chính sách thử lại Webhook (Webhook Retry Policy)
> Nếu `endpoint` của bạn không trả về mã trạng thái `200 OK` trong vòng `5 giây`, hệ thống sẽ thử gửi lại tối đa `{{max_retries}}` lần.
>
> | Loại sự kiện (Event Type) | Chu kỳ thử lại (Retry Interval) | Lưu ý |
> | :--- | :--- | :--- |
> | `payment.failed` | Giãn cách theo cấp số nhân (Exponential backoff) | **Không** tắt thủ công `{{webhook_id}}` trong quá trình hệ thống đang thử lại. |

### 3. Bảng Glossary & Kiểm tra dịch ngược (QA Notes)
| Thuật ngữ nguồn | Thuật ngữ đích đã khóa | Ghi chú ngữ cảnh |
| :--- | :--- | :--- |
| `endpoint` | `endpoint` | Giữ nguyên thuật ngữ API chuẩn |
| `retry` | `thử lại` | Nhất quán giữa tiêu đề, đoạn văn và bảng |
| `exponential backoff` | `giãn cách theo cấp số nhân (Exponential backoff)` | Kèm thuật ngữ gốc trong ngoặc ở lần xuất hiện đầu |

- **Kiểm tra dịch ngược câu rủi ro cao:** *"Không tắt thủ công `{{webhook_id}}` trong quá trình hệ thống đang thử lại."* → *"Do not manually disable `{{webhook_id}}` while the system is retrying."* (Khớp 100% logic phủ định `Do not` và giữ nguyên biến `{{webhook_id}}`).

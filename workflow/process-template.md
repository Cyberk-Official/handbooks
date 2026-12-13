---
type: template
tags: [handbook, template, process]
created-date: 2026-08-25
updated-date: 2026-12-13
author: anderson
---

# [Tên quy trình — bắt đầu bằng động từ]

**Người chịu trách nhiệm:** [tên/vai trò — đúng MỘT người]
**Cập nhật lần cuối:** [ngày]
**Trạng thái:** [Nháp / Đang dùng / Ngừng dùng]

## Why

[1–2 câu: quy trình này giải quyết vấn đề gì]

## Trigger

[Điều gì kích hoạt quy trình này]

---

## Flow

<!-- Tối đa 4 bước. Mỗi bước là MỘT từ tiếng Anh viết IN HOA (VD: DEMO → CHANGE → REPORT).
     Không icon, không xuống dòng, không chú thích trong ô. Giải thích để ở Steps. -->

```mermaid
flowchart LR
    A["STEP1"] --> B["STEP2"]
    B --> C["STEP3"]
    C --> D["STEP4"]

    style A fill:#4dabf7,stroke:#333,color:#fff
    style B fill:#ffa94d,stroke:#333,color:#fff
    style C fill:#69db7c,stroke:#333,color:#000
    style D fill:#9775fa,stroke:#333,color:#fff
```

---

## Roles

<!-- Đúng MỘT vai cho một quy trình. Một câu: nhận gì, trả gì. Rồi 3–5 điều "nhất định không" làm,
     cụ thể, lấy từ lỗi thật của quy trình. Gọn, rõ, không giải thích triết lý. Không lập bảng nhiều vai.
     Người khác chỉ tham gia một việc thì ghi tên vai trò ngay trong bullet của bước đó. -->

**[Tên vai]** nhận [đầu vào], trả ra [đầu ra].

[Tên vai] nhất định không:

- [Điều từ chối 1]
- [Điều từ chối 2]
- [Điều từ chối 3]

---

## Steps

<!-- Mỗi bước trong Flow là đúng MỘT mục `###` ở đây, mở đầu bằng tên bước: ### 1. STEP1 — [Mô tả ngắn].
     KHÔNG ghi dòng "Ai làm · Đầu ra": mục Roles đã nói quy trình thuộc về vai nào.
     Tên vai trò chỉ xuất hiện trong bullet khi bước đó có người khác tham gia. Không chia bước theo người.
     Mỗi bullet một việc, cụ thể, không trùng nhau. Không viết thành đoạn văn.
     Cột của Google Sheet ghi ngay trong bước dùng đến nó, đúng tên tab và tên cột trên sheet thật.
     Bảng giải thích (trạng thái, phân loại) để ở trang Handbook/Reference, ở đây chỉ link. -->

### 1. STEP1 — [Mô tả ngắn]

- [Việc 1 — cụ thể, kiểm được]
- [Việc 2 — thời điểm/điều kiện nếu có]
- Điền cột **[Tên cột]** ở tab [TÊN TAB]: [giá trị]

### 2. STEP2 — [Mô tả ngắn]

- [Việc 1]

---

## Rules

<!-- Tối đa 5 quy tắc để anh em nhớ được. Nếu nhiều hơn 5, gộp lại hoặc chuyển hướng dẫn mềm sang Steps / Handbook. -->

| Quy tắc | Lý do |
|---------|-------|
| ... | ... |

---

## Exceptions

| Tình huống | Hành động |
|-----------|----------|
| ... | ... |

---

## Checklist

<!-- CHỈ ghi lỗi đã từng lọt qua thật (kèm nguồn gốc) hoặc lỗi sai rồi không sửa lại được.
     Quy trình mới chưa có lỗi nào như vậy thì XOÁ HẲN mục này. Không tóm tắt lại Steps. -->
- [ ] [Lỗi cần chặn] *(YYYY-MM-DD: chuyện gì đã xảy ra)*

---

## Links

[Link tới handbook, example, reference liên quan — KHÔNG copy nội dung]

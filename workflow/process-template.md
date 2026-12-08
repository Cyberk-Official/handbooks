---
type: template
tags: [handbook, template, process]
created-date: 2026-08-25
updated-date: 2026-12-08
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

| Vai trò | Chịu trách nhiệm gì |
|---------|---------------------|
| ... | ... |

---

## Steps

<!-- Mỗi bước trong Flow là đúng MỘT mục `###` ở đây, mở đầu bằng tên bước: ### 1. STEP1 — [Mô tả ngắn].
     Luôn nêu Ai làm + Đầu ra ngay dưới tiêu đề. Dùng bullet (`-`) cho việc làm, hoặc đánh số (`1.`) nếu thao tác con có thứ tự bắt buộc.
     Thời điểm làm (nếu cần) ghi ngắn ngay trong ý việc làm — không tách mục Timeline. -->

### 1. STEP1 — [Mô tả ngắn]

**Ai làm:** [Vai trò] · **Đầu ra:** [Kết quả cụ thể]

- [Hành động 1 — bắt đầu bằng động từ]
- [Hành động 2 — thời điểm/điều kiện nếu có]

### 2. STEP2 — [Mô tả ngắn]

**Ai làm:** [Vai trò] · **Đầu ra:** [Kết quả cụ thể]

- [Hành động 1 — bắt đầu bằng động từ]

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

<!-- Mỗi bước trong Flow một dòng: - [ ] **Step1:** ... -->
- [ ] **Step1:** ...

---

## Links

[Link tới handbook, example, reference liên quan — KHÔNG copy nội dung]

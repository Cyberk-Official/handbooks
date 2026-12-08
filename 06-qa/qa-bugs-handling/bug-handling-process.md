---
type: qa
tags: [bug-handling, process, workflow]
created-date: 2026-08-25
updated-date: 2026-12-08
author: anderson
status: Nháp
---

# Quy trình xử lý bug

**Owner (DRI):** QA Lead
**Trạng thái:** Nháp

## Why

Khách hàng báo lỗi qua nhiều kênh (Telegram, GitHub). Nếu không có quy trình chuẩn, mỗi QA xử lý một kiểu → khách nhận phản hồi không nhất quán → mất niềm tin. Quy trình này đảm bảo **mọi bug đều được tiếp nhận, theo dõi, và đóng** theo cùng một cách.

## Trigger

Mỗi khi nhận bug report từ khách hàng — bất kể kênh nào.

---

## Flow

```mermaid
flowchart LR
    A["🔔 Nhận bug"] --> B["💬 Reply\ntheo SLA"]
    B --> C["🔍 Validate"]
    C --> D{"Bug thật?"}
    D -->|"Không"| E["Báo khách\n→ Đóng"]
    D -->|"Có"| F["📋 Log Issue"]
    F --> G["📢 Báo khách\n+ Assign Dev"]
    G --> H["🔧 Dev fix"]
    H --> I["✅ QA verify"]
    I --> J{"Pass?"}
    J -->|"Không"| H
    J -->|"Có"| K["Báo khách\n→ Đóng"]

    style A fill:#ff6b6b,stroke:#333,color:#fff
    style B fill:#ffa94d,stroke:#333,color:#fff
    style F fill:#69db7c,stroke:#333,color:#000
    style G fill:#4dabf7,stroke:#333,color:#fff
    style K fill:#9775fa,stroke:#333,color:#fff
```

---

## Roles

| Vai trò | Chịu trách nhiệm |
|---------|-------------------|
| **QA** | Tiếp nhận, reply khách, validate, log bug, verify fix, báo khách kết quả |
| **Developer** | Fix bug trong deadline theo severity |
| **PO** | Escalation point cho P0/P1. Phê duyệt thay đổi severity |

---

## Steps

### 1. Nhận bug từ khách (Telegram / GitHub)

**Ai làm:** QA · **Đầu ra:** Nắm nội dung bug report

### 2. Triage nhanh + Reply

**Ai làm:** QA · **Đầu ra:** Khách biết đã nhận · **Timeline:** **Theo [SLA severity](bug-severity-sla-handbook.md):** P0 ≤30p, P1 ≤1h, P2 ≤4h, P3 ≤1 ngày

- Triage nhanh + Reply xác nhận + mã tracking + timeline. Đọc bug report → đánh giá sơ severity (dựa trên mô tả: hệ thống down = P0, chức năng chính hỏng = P1, có workaround = P2, UI/typo = P3) → reply theo SLA tương ứng

### 3. Tạo task validate trên board, tái hiện bug

**Ai làm:** QA · **Đầu ra:** Kết quả: bug / not bug / cần thêm info · **Timeline:** 2h–1 ngày

### 4. Nếu bug → đóng task validate, tạo Bug Issue trên GitHub (severity, labels, deadline)

**Ai làm:** QA · **Đầu ra:** GitHub Issue chính thức · **Timeline:** Ngay sau validate

### 5. Báo khách: mã bug + link + timeline fix. Assign developer + deadline

**Ai làm:** QA · **Đầu ra:** Khách được cập nhật. Dev được giao việc · **Timeline:** Ngay sau log

### 6. Fix bug

**Ai làm:** Dev · **Đầu ra:** PR/commit · **Timeline:** Theo SLA severity

### 7. Verify fix

**Ai làm:** QA · **Đầu ra:** Bug closed hoặc reopened · **Timeline:** Khi dev fix xong

- Verify fix. Pass → đóng issue + báo khách. Fail → reopen + tag dev

> Nếu bug đến từ **kênh không chính thức** (nhóm chung, DM): reply ngay tại kênh đó, sau đó chuyển về nhóm bugs-report chính thức.

---

## Rules

| Quy tắc | Lý do |
|---------|-------|
| **Triage nhanh + Reply** theo SLA severity ([xem bảng P0–P3](bug-severity-sla-handbook.md)). QA đánh giá sơ severity từ mô tả bug, reply theo SLA tương ứng, kể cả khi chưa validate xong | Im lặng = mất niềm tin. Triage nhanh → acknowledge trước, validate chi tiết sau |
| Mọi bug phải có **GitHub Issue** với severity + deadline | Không có issue = không truy vết được = không ai chịu trách nhiệm |
| QA **tự verify** sau khi dev fix, không tin lời nói | Dev nói "done" không có nghĩa là fix đúng. QA là người gác cổng cuối |
| Không dùng "soon", "ASAP", "shortly" với khách | Mơ hồ = thiếu cam kết. Luôn cho timeline cụ thể |
| **Chưa verify pass → chưa báo khách** | Báo sớm rồi fail = mất niềm tin gấp đôi |

---

## Exceptions

| Tình huống | Hành động |
|-----------|----------|
| Bug **P0** (hệ thống chết) | Gọi trực tiếp Dev + PO + Tech Lead. Không chờ Telegram. |
| Bug **P1** (chức năng cốt lõi) | Nhắn Telegram DEV channel + PO ngay. |
| Không tái hiện được bug | Thử ≥ 3 lần, hỏi khách thêm info. Giữ issue mở 2 ngày theo dõi. |
| Khách yêu cầu nâng priority | PO quyết định. QA không tự nâng/hạ severity. |
| Dev quá hạn deadline | QA escalate lên PO. Không tự gia hạn. |

---

## Checklist

- [ ] Reply khách theo SLA severity (có tracking + timeline)
- [ ] Tạo task validate trên board
- [ ] Validate + chụp evidence
- [ ] Tạo Bug Issue (severity, steps, evidence, labels)
- [ ] Báo khách: mã bug + link + timeline
- [ ] Assign developer + deadline
- [ ] Verify fix → đóng → báo khách

---

## Links

- [Xử lý Bugs — Cẩm nang chi tiết](bug-handling-handbook.md) — Hướng dẫn cách nghĩ, mẫu tin nhắn tốt/tồi
- [Phân loại Severity & SLA](bug-severity-sla-handbook.md) — Bảng P0→P3, chart phân loại, deadline
- [Mẫu tin nhắn](acknowledgment-messages-example.md) — Tất cả mẫu tin nhắn cho mọi tình huống

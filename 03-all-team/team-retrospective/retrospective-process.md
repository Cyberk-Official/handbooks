---
type: process
tags: [retrospective, sprint, team, process]
created-date: 2026-12-01
updated-date: 2026-12-08
author: anderson
status: Nháp
---

# Quy trình Retrospective cuối sprint

**Người chịu trách nhiệm:** PO
**Cập nhật lần cuối:** 2026-12-01
**Trạng thái:** Nháp

## Why

Sprint ở Cyberk dài 1 tuần. Cuối mỗi sprint, cả team nhìn lại cách làm việc: ghi nhận đồng đội, nêu vấn đề của dự án và source code, rồi chốt tối đa 3 action cho tuần sau.

Một buổi retro tốt khi: **ai cũng được ghi nhận những điểm tốt.**

## Trigger

Cuối mỗi sprint (1 tuần), theo lịch Retrospective của từng team dự án.

---

## Flow

```mermaid
flowchart LR
    A["REVIEW"] --> B["WRITE"]
    B --> C["SHARE"]
    C --> D["ACTIONS"]

    style A fill:#4dabf7,stroke:#333,color:#fff
    style B fill:#ffa94d,stroke:#333,color:#fff
    style C fill:#69db7c,stroke:#333,color:#000
    style D fill:#b197fc,stroke:#333,color:#fff
```

---

## Roles

| Vai trò | Chịu trách nhiệm gì |
|---------|---------------------|
| **PO** (Facilitator) | Mở cột retro mới trên Sheet, giữ thời gian, review action tuần trước, dẫn SHARE, chốt và giao action |
| **Member** (Dev, QA, Designer) | Điền cell của mình trong 5 phút WRITE, chia sẻ đủ các phần trong SHARE, nhận và làm action được giao |
| **COO** (khi có mặt) | Tham dự theo [quy trình WATCH](../../12-coo/coo-watch/coo-watch-process.md). Xem mục Exceptions |

---

## Steps

### 0. Trước giờ họp

**Ai làm:** PO · **Đầu ra:** Cột mới nhất luôn hiển thị đầu tiên, mỗi member một cell trống · **Timeline:** Trước giờ họp

- Chèn cột ngày retro mới vào tab `Retrospective` trong file Management, **ngay bên phải cột tên member** (ngoài cùng bên trái). Các cột cũ và cột Template/Example tự lùi dần sang phải

### 1. REVIEW

**Ai làm:** PO · **Đầu ra:** Cell Action tuần trước có trạng thái mới · **Timeline:** Đầu buổi, PO làm trong lúc team bắt đầu WRITE

- Cập nhật trạng thái action của tuần trước ngay trong cell Action của cột tuần trước (ngay bên phải cột mới): Xong / Đang làm / Bỏ (ghi lý do)

### 2. WRITE

**Ai làm:** Member · **Đầu ra:** Mỗi member một cell đã điền đủ · **Timeline:** 5 phút đầu buổi

- Mỗi member copy khung từ cột **Template** vào cell của mình, viết và trả lời các câu hỏi. Trước khi viết phần vấn đề, đọc lướt [các dấu hiệu quản lý dự án chưa tốt](./retrospective-handbook.md#tự-soi-mình-bằng-các-dấu-hiệu-quản-lý-dự-án-chưa-tốt) — dấu hiệu nào đúng với mình tuần này thì viết vào. Bí thì xem cột **Example** ([xem mẫu](https://docs.google.com/spreadsheets/d/1PA2c5UgSfVdYbqnafB0_hLelpRm8gluAt0MIA2W8vlg/edit?gid=502516729#gid=502516729))

### 3. SHARE

**Ai làm:** Member, PO dẫn · **Đầu ra:** Cả team nghe đủ ý của từng người · **Timeline:** ~3 phút/người

- PO đọc nhanh kết quả REVIEW, sau đó lần lượt từng member đọc cell của mình, mở đầu bằng phần ghi nhận đồng đội. Cả team nghe, hỏi lại nếu chưa rõ, không tranh luận ai đúng ai sai

### 4. ACTIONS

**Ai làm:** PO · **Đầu ra:** Cell Action có 1–3 action đã giao người · **Timeline:** 10 phút

- Từ các đề xuất trong SHARE, team chọn tối đa 3 action. Mỗi action ghi: **Ai, làm gì, trước ngày nào, đo bằng gì**, điền vào cell **Action** của cột tuần này

### 5. Ngay sau buổi họp

**Ai làm:** PO · **Đầu ra:** Tin nhắn Telegram · **Timeline:** Ngay sau buổi họp

- Gửi tin chốt lên group Telegram của team: ghi nhận nổi bật, action tuần tới, link tab Retrospective

---

## Rules

| Quy tắc | Lý do |
|---------|-------|
| Không đổ lỗi, chỉ bàn về quy trình | Nếu không an toàn để nói thật thì retro chỉ còn là hình thức |
| Ai cũng phải điền cell và SHARE đủ các phần, không được bỏ trống | Người ít nói cũng có tiếng nói; vấn đề không lộ ra thì không sửa được |
| WRITE trong 5 phút đầu buổi, không yêu cầu điền trước | Ai cũng viết cùng lúc, không phụ thuộc trí nhớ của từng người |
| Mở đầu retro nào cũng REVIEW action của retro trước | Không xem lại thì vòng cải tiến bị đứt, team sẽ thấy retro là "nói cho có" |
| Mỗi sprint tối đa 3 action | Ít mà làm được còn hơn nhiều mà bỏ dở |
| Action phải đo được và có đúng một người phụ trách | Một action không có người phụ trách thì sẽ không ai làm |
| Ghi nhận đồng đội phải nêu tên người và việc cụ thể | Lời khen chung chung thì không ai nhớ |
| Action về code (bug, refactor) phải đưa vào task **Code Refactor** của Milestone trên board, làm theo [CYBERK-DEV-001](../../04-developer/dev-source-code-git/dev-source-code-git-policy.md) | Một nguồn thông tin duy nhất: Sheet để ghi nhận, board để làm |

---

## Exceptions

| Tình huống | Hành động |
|-----------|----------|
| COO tới dự buổi retro | COO có thể mở đầu bằng việc **thông báo và triển khai quy trình mới**, và nhận xét cuối buổi theo [quy trình WATCH](../../12-coo/coo-watch/coo-watch-process.md). PO vẫn dẫn buổi họp như bình thường |
| Member nghỉ đúng ngày retro | Điền cell của mình **trước** buổi họp; PO đọc thay trong SHARE |
| Member mới vào dự án giữa sprint | PO thêm hàng cho member trên tab; member vẫn WRITE và SHARE như mọi người |
| Hết 5 phút WRITE mà có người chưa xong | PO cho thêm tối đa 2 phút; ai vẫn chưa xong thì SHARE phần đã viết và bổ sung cell ngay sau buổi họp |
| Bug Critical phát hiện giữa sprint | Không chờ retro, xử lý theo [quy trình xử lý bug](../../06-qa/qa-bugs-handling/bug-handling-process.md) |
| Sự cố lớn trên Production | Viết [Blameless Postmortem](../../06-qa/blameless-postmortem.md) riêng; retro chỉ dẫn link |
| Action tuần trước bị bỏ | Ghi Bỏ kèm lý do trong REVIEW; team quyết định có đưa lại vào ACTIONS tuần này không |

---

## Checklist

**PO trước giờ họp**
- [ ] Đã chèn cột ngày retro mới ngay bên phải cột tên member trên tab `Retrospective`
- [ ] Mỗi member có một hàng, cell để trống
- [ ] Đã mời Designer phụ trách dự án của team tham dự

**PO cuối buổi**
- [ ] Mọi member đã có cell được điền
- [ ] Action tuần trước đã có trạng thái Xong / Đang làm / Bỏ
- [ ] Mọi member đã SHARE đủ các phần
- [ ] Cell Action tuần này có 1–3 action, mỗi action có người, hạn và cách đo
- [ ] Action về code đã có task trên board
- [ ] Đã gửi tin chốt lên Telegram

---

## Links

- [Template & Example trên Sheet](https://docs.google.com/spreadsheets/d/1PA2c5UgSfVdYbqnafB0_hLelpRm8gluAt0MIA2W8vlg/edit?gid=502516729#gid=502516729) — tab Retrospective trong file TEMPLATE
- [Cẩm nang Retrospective](./retrospective-handbook.md) — cách viết từng câu trả lời, cách dẫn buổi họp
- Mẫu Retrospective — ví dụ tốt/tồi theo từng role *(đang soạn)*
- [Quy trình WATCH của COO](../../12-coo/coo-watch/coo-watch-process.md)
- [Quy chuẩn Source Code & Git — CYBERK-DEV-001](../../04-developer/dev-source-code-git/dev-source-code-git-policy.md)
- [Quy trình xử lý bug](../../06-qa/qa-bugs-handling/bug-handling-process.md)

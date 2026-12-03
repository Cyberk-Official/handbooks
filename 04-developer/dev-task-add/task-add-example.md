---
type: delivery
tags: [tasks, google-sheet, dev, example, board]
created-date: 2026-09-01
updated-date: 2026-12-01
author: anderson
status: Nháp
---

# Mẫu task phát sinh — Chưa tốt vs Tốt

**Người chịu trách nhiệm:** Tech Lead
**Cập nhật lần cuối:** 2026-12-01

> Tình huống chung: Shota đang làm task `Withdraw from Lighter to Helios` (4h) thuộc Milestone `Lighter Platform Integration` của Helios, sprint 16–20/11.

---

## 1. User flow PO bỏ sót

Làm tới nơi, Shota thấy chưa có gì xử lý lúc bridge treo giữa chừng — người dùng mất dấu tiền.

### Mẫu chưa tốt

Shota làm luôn trong task Withdraw, không thêm dòng nào. Task 4 tiếng đứng ở `Doing` 2 ngày; khách nhận PDF nhắn hỏi PO *"withdraw sao lâu vậy?"*, PO phải đi hỏi Shota.

### Mẫu tốt

| Milestones | Tasks | Assignee | Status | Progress | Estimate (h) | Expected done date | Notes |
|---|---|---|---|---|---|---|---|
| Lighter Platform Integration | Withdraw from Lighter to Helios | Shota | Doing | 60% | 4 | 2026-11-18 | |
| Lighter Platform Integration | Show recovery steps when a Lighter withdrawal gets stuck | Shota | Todo | 0% | 3 | 2026-11-19 | Found while building withdraw — no handling for a stuck bridge transfer |

Task mới nằm ngay dưới task gốc, cùng Milestone, khách đọc là hiểu. Notes nói rõ vì sao phát sinh. Shota nêu task này trong Internal Daily sáng hôm sau.

---

## 2. Code Refactor

Hàm làm tròn số tiền dùng chung cho deposit và withdraw làm tròn sai, phải sửa thì withdraw mới đúng số.

### Mẫu chưa tốt

| Milestones | Tasks | Assignee | Status | Progress | Estimate (h) | Expected done date | Notes |
|---|---|---|---|---|---|---|---|
| Lighter Platform Integration | refactor roundUtil + useWithdrawHook | Shota | Doing | 30% | | | |

Tên viết bằng ngôn ngữ dev, khách không hiểu. Không có Estimate, không có ngày. Không biết vì sao phải refactor.

### Mẫu tốt

| Milestones | Tasks | Assignee | Status | Progress | Estimate (h) | Expected done date | Notes |
|---|---|---|---|---|---|---|---|
| Lighter Platform Integration | Code Refactor: fix amount rounding shared by deposit and withdraw | Shota | Todo | 0% | 2 | 2026-11-18 | Withdraw sends slightly less than shown — must fix before withdraw is done |

Tên nói tác dụng, không nói tên hàm. Notes cho PO câu để giải thích với khách nếu được hỏi.

---

## 3. Research

Chưa rõ cách đưa tiền từ Lighter về Helios vì Lighter chưa hỗ trợ đường trực tiếp.

### Mẫu chưa tốt

| Milestones | Tasks | Assignee | Status | Progress | Estimate (h) | Expected done date | Notes |
|---|---|---|---|---|---|---|---|
| Lighter Platform Integration | Research Lighter API | Dennis | Done | 100% | | | |

Không biết đang tìm hiểu để giải quyết chuyện gì, không có Estimate, `Done` mà Notes trống — kết quả nằm trong đầu Dennis.

### Mẫu tốt

| Milestones | Tasks | Assignee | Status | Progress | Estimate (h) | Expected done date | Notes |
|---|---|---|---|---|---|---|---|
| Lighter Platform Integration | Research: how to move funds from Lighter back to Helios | Dennis | Done | 100% | 4 | 2026-11-17 | Report: [link] |

Báo cáo theo mẫu ở [Tạo Milestone — Task research](../../05-product-owner/po-milestone-create/milestone-create-example.md#3-task-research): các cách giải quyết, cách đã chọn và lý do.

---

## 4. "Hôm nay bạn đã làm gì?"

Cuối ngày, David nhắn vào group: *"Hi Shota, what did you work on today? Withdraw still shows in progress."*

### Mẫu chưa tốt

Board của Shota chỉ có dòng `Withdraw from Lighter to Helios — Doing 60%` từ hôm qua. Shota trả lời:

```
Hi David, today I fixed some rounding stuff, looked into the bridge,
and fixed a few other things for withdraw 🙏
```

Tại sao chưa tốt: Shota làm cả ngày, nhưng câu trả lời nghe như thanh minh. "Some rounding stuff", "a few other things" — David không biết đó là việc gì, tốn bao lâu, có liên quan gì tới withdraw. PO cũng không có gì để giải thích thêm.

### Mẫu tốt

Board có đủ các dòng phát sinh ở mục 1–3. Shota trả lời:

```
Hi David! Today on Lighter Platform Integration:
• Fixed amount rounding shared by deposit and withdraw (done) — withdraw was sending slightly less than shown
• Researched how to move funds from Lighter back to Helios (done) — we'll route through the Mayan bridge, report is linked on the board
• Withdraw itself is at 60%, expected done tomorrow, plus recovery steps for stuck transfers
```

Tại sao tốt: mỗi ý là một dòng có thật trên board, khách đọc là hiểu, đối chiếu được với bản PDF. David thấy ngay withdraw chậm vì có lý do chính đáng — không cần hỏi thêm.

---

## 5. Việc lớn — phải báo PO, không tự thêm

Làm Withdraw, Shota thấy hoàn toàn chưa có màn hình lịch sử rút tiền. Không thuộc Milestone nào, ước chừng 10–12h.

### Mẫu chưa tốt

Shota tự tạo Milestone `Withdraw History` với 4 task trên board rồi bắt đầu làm.

Tại sao chưa tốt: Milestone mới là scope mới. Có thể khách chưa cần, có thể đây là Feature Request cần báo giá — Shota vừa quyết thay PO và AM.

### Mẫu tốt

Shota nhắn PO trên group Internal:

```
Anh ơi, làm Withdraw em thấy thiếu hẳn phần lịch sử giao dịch rút tiền —
người dùng không xem lại được lệnh rút nào đã xong, lệnh nào đang treo.
Không thuộc Milestone nào trên board, em ước chừng 10–12h (UI + lưu trạng thái).
Anh xem có cần thêm Milestone không ạ?
```

PO quyết: đây là phần thiếu của scope đã ký → chạy [Tạo Milestone](../../05-product-owner/po-milestone-create/milestone-create-process.md); hoặc là tính năng mới → [Feature Request](../../05-product-owner/po-feature-request/feature-request-process.md).

---

## Tóm tắt nhanh

| Tình huống | Phản xạ sai | Phản xạ đúng |
|---|---|---|
| Nhánh nhỏ bị sót | Làm luôn trong task gốc, không ghi | Thêm task dưới cùng Milestone, Notes ghi lý do |
| Code cũ phải viết lại | Tên task theo tên hàm, không Estimate | `Code Refactor:` + tác dụng, đủ 8 cột |
| Chưa biết cách làm | `Research X`, xong không để lại gì | `Research:` + vấn đề cần giải, link báo cáo |
| Task được giao quá 4 tiếng | Ôm nguyên cục, 3 buổi họp liền không có gì để demo | Tự tách thành task demo được riêng, Notes `Split from ...`, báo PO |
| Bị hỏi *"hôm nay bạn đã làm gì?"* | Kể lại bằng trí nhớ: *"fixed some stuff"* | Mở board, đọc lại các dòng task đã làm — mỗi ý là một task có tên |
| Việc lớn / không thuộc Milestone nào | Tự tạo Milestone mới | Nhắn PO: thiếu gì, ở đâu, ảnh hưởng gì, ước chừng bao nhiêu giờ |

---

## Links

- [Quy trình thêm task phát sinh](./task-add-process.md)
- [Cẩm nang thêm task phát sinh](./task-add-handbook.md)
- [Mẫu Milestone & Task (PO)](../../05-product-owner/po-milestone-create/milestone-create-example.md)

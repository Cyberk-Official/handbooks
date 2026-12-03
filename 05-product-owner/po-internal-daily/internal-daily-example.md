---
type: delivery
tags: [example, dev-daily, client-management, board, google-sheet]
created-date: 2026-11-26
updated-date: 2026-12-03
author: anderson
status: Nháp
---

# Internal Daily — Mẫu Daily Report & Tin nhắn Summary

**Người chịu trách nhiệm:** PO dự án
**Cập nhật lần cuối:** 2026-11-26

> Mỗi mẫu có một bản chưa tốt đặt trước và một bản tốt đặt sau, để so trực tiếp. Daily Report và tin nhắn summary viết bằng tiếng Anh, vì người đọc là khách. Cách nghĩ đằng sau từng mẫu nằm ở [Cẩm nang Internal Daily](./internal-daily-handbook.md). Mẫu Milestone và Task nằm ở [Tạo Milestone — Mẫu](../po-milestone-create/milestone-create-example.md).

---

## 1. Daily Report ở đầu tab sprint

Daily Report trả lời 4 câu hỏi: team đã làm xong những gì, đang gặp vấn đề gì, có những giải pháp nào, team chọn giải pháp nào và tại sao.

### Mẫu chưa tốt

```
Helios Daily Report - Nov 18th

Done:
- Worked on frontend
- Fixed some bugs

Everything is on track.
```

Khách không biết frontend nào, bug nào. "Everything is on track" trong khi chiều rút tiền Lighter → Helios chưa chạy được. Khách sẽ phát hiện ra chuyện này lúc tự dùng thử, và lúc đó là team mất điểm.

### Mẫu tốt

Phỏng theo board Helios ngày 18/11.

```
Helios Daily Report - Nov 18th

What we completed
Lighter Platform Integration: 80% done, on track for the Nov 20 release
- Mainnet trading on Lighter: market orders, rate limits, real order book depth
- New trading UI wired to live data: order book, order ticket, positions
- Smoke test passed for account creation, deposit, internal transfer

What we're stuck on
- HIGH: Withdraw from Lighter back to Helios doesn't work yet. Lighter has no
  direct route back. Impact: users can move funds in but not out.

Options
- A. Wait for Lighter to support the return route. No date from Lighter.
- B. Route funds through the Mayan Swift bridge, reusing our gas sponsorship.
     About 1 day of work.
- C. Release Lighter on Nov 20 with deposit only, add withdraw later.

What we chose and why
- B. Users can't be stuck with funds they can't withdraw, and B fits before
  the Nov 20 release. Dennis starts today, Kate tests it tomorrow.
```

Dòng đầu cho khách biết Milestone đi tới đâu và có kịp ngày release không *(80% là trung bình cột Progress các task của Milestone trên board)*. Phần làm xong ghi những thứ khách mở sản phẩm ra là thấy, đúng tên task `Done` trên board. Phần vấn đề có mức độ, nói thẳng chỗ chưa chạy và ảnh hưởng tới người dùng ra sao. Ba phương án có kèm cái giá của từng cái, nên khách tự đánh giá được. Lý do chọn B nằm ngay cạnh quyết định, kèm tên người làm và ngày test.

---

### Mẫu rất tồi — copy nguyên hướng dẫn của AI vào report

```
Helios Daily Report - Nov 18th

What we completed
- Use generic descriptions like "worked on frontend"
- [Specific task the client can see]
```

PO dùng AI viết nháp rồi export luôn, không đọc lại. Khách đọc được câu hướng dẫn và chỗ trống của template ngay trong PDF. Mỗi dòng trong report phải là một task, một vấn đề hoặc một quyết định có thật.

---

## 2. Production Metrics của dự án đã launch

Nằm ngay sau câu 1 của Daily Report.

### Mẫu chưa tốt

```
Production Metrics
- Có nhiều người dùng mới
- Doanh thu tốt
- Có vài bugs cần fix
```

Không có số, không có nguồn, không có mức độ. *"Doanh thu tốt"* — tốt so với cái gì?

### Mẫu tốt

```
Production Metrics (snapshot Dec 2)
- Users: 1,250 active / 5,000 total / +45 new today (source: Firebase)
- Business: $12,500 trading volume fees / 320 trades (source: internal dashboard)
- Bugs: 12 open (2 critical, 4 high) / 85 fixed / 97 total since launch (source: GitHub Issues)
```

Mỗi dòng có số và nguồn. Bug tính dồn từ ngày launch, chia theo mức độ. Nếu active users hôm nay giảm hơn 20% so với hôm qua, con số đó được đưa lên câu 2 như một vấn đề cần giải pháp.

---

## 3. Tin nhắn summary gửi kèm PDF

Gửi trong group `[Project] - Cyberk devs`, ngay dưới file PDF.

### Mẫu chưa tốt

```
[PDF] Koto_Management_Nov18.pdf
```

hoặc:

```
Dear David,

I hope this message finds you well. Please find attached today's daily report
for the Helios project. Yesterday the team made great progress across several
areas including the trading interface, mainnet integration and testing...

(3 đoạn nữa)

Best regards,
```

Bản thứ nhất bắt khách mở PDF mới biết có gì. Bản thứ hai dài như email, câu quan trọng nhất nằm ở đoạn thứ ba nên khách đọc lướt là bỏ qua.

### Mẫu tốt

```
Hi David, today's report is attached 📎

Done: mainnet trading and the new trading UI on Lighter are live on staging.
Issue: withdraw from Lighter back to Helios isn't possible yet.
We're routing it through the Mayan bridge (~1 day), so the Nov 20 release stays on track.
Details and the other options are in the PDF.
```

Tin nhắn chỉ có bốn dòng, khách đọc trên điện thoại là biết có gì xong, có vấn đề gì, team đang xử lý ra sao, và có cần mở PDF ra xem kỹ không.

---

## 📋 Template Daily Report trống

```
[Project] Daily Report - [Date]

What we completed
[Milestone]: [X]% done, [on track for / N days behind] [date]
- [Task đã Done, đúng tên trên board]
- [Task đã Done, đúng tên trên board]
- [Vấn đề hôm trước]: resolved

Production Metrics (snapshot [Date])   ← bỏ nếu chưa launch
- Users: [active] active / [total] total / +[new] new today (source: [tool])
- Business: [KPI chính] (source: [tool])
- Bugs: [open] open ([critical] critical) / [fixed] fixed / [total] total since launch

What we're stuck on
- [CRITICAL / HIGH / MEDIUM / LOW]: [Vấn đề]. Impact: [ảnh hưởng tới người dùng / ngày bàn giao]
- [Nếu chờ khách]: Waiting for [Tên] to provide [gì] (day [N])

Options
- [Vấn đề]
  A. [Giải pháp] — [thời gian / chi phí / ảnh hưởng]
  B. [Giải pháp] — [thời gian / chi phí / ảnh hưởng]

What we chose and why
- [A/B]. [Lý do]. [Người làm] [việc gì], done by [Date].
- [Nếu cần khách duyệt]: Need [Tên] to confirm by [Date].
```

---

## Nguyên tắc chung

| Chưa tốt | Tốt |
|-----------|-----|
| "Worked on frontend" | "New trading UI wired to live data: order book, order ticket, positions" |
| "Project is progressing well" | "Lighter Platform Integration: 80% done, on track for the Nov 20 release" |
| "Có vấn đề performance" | "HIGH: Withdraw from Lighter back to Helios doesn't work yet. Impact: users can move funds in but not out" |
| "Chưa có risk" | Mở board xem dòng bôi đỏ, task `Pending`, task sắp tới hạn mà Progress còn thấp |
| Chỉ có một giải pháp | Ít nhất 2 giải pháp, mỗi cái kèm cái giá — "Chờ" cũng là một giải pháp |
| "We will handle it" | "B. Dennis starts today, Kate tests it tomorrow" |
| Bỏ qua vấn đề hôm trước | Nêu lại nếu chưa giải quyết, ghi ngày thứ mấy |
| "Users tăng", "Doanh thu tốt" | "1,250 active / 5,000 total / +45 new (source: Firebase)" |
| Có mục Next steps | Không cần — kế hoạch nằm ở cột Expected done date ngay bên dưới |

---

## Links

- [Quy trình Internal Daily](./internal-daily-process.md)
- [Cẩm nang Internal Daily](./internal-daily-handbook.md) — Cách viết từng câu của Daily Report
- [AI Instruction Daily Report](./daily-report-ai-instruction/daily-report-instruction.md)
- [Tạo Milestone — Mẫu](../po-milestone-create/milestone-create-example.md) — Mẫu Milestone và Task

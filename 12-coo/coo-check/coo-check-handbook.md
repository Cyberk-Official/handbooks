---
type: delivery
tags: [handbook, project-management, client-management]
created-date: 2026-11-30
updated-date: 2026-11-30
author: neo
status: Nháp
---

# Sổ tay kiểm tra dự án

**Người chịu trách nhiệm:** COO
**Cập nhật lần cuối:** 2026-11-30
**Trạng thái:** Nháp

Một giờ đầu ngày quyết định cả ngày của bạn. Xem đúng chỗ, bạn biết hôm nay cần hỏi ai, họp với team nào, và báo gì cho Anderson. Trang này giúp bạn đi qua ba bước của [quy trình CHECK](./coo-check-process.md): **LISTEN** nghe khách, **TRACK** theo dõi tiến độ, **SCAN** đọc thay đổi source code — và **phản hồi team ngay** khi thấy vấn đề hoặc thấy team làm tốt.

---

## Dùng AI thế nào cho nhanh?

Một giờ không đủ để tự đọc hết tin nhắn, board và code của mọi dự án. Để AI đọc trước, bạn chỉ đọc phần AI tóm tắt rồi mở nguồn gốc ở chỗ đáng ngờ.

**❌ Cách tồi:**

```
Tóm tắt tin nhắn các group dự án giúp tôi.
```

Tại sao tồi: AI sẽ kể lại mọi thứ, dài như chính các tin nhắn. Bạn vẫn phải tự lọc.

**✅ Cách tốt:**

```
Đọc tin nhắn trong group "[Project] - Cyberk devs" của từng dự án từ 09:00 hôm qua tới giờ.
Với mỗi dự án, chỉ liệt kê: (1) khách phàn nàn gì, (2) khách khen gì,
(3) dấu hiệu bất thường. Không có thì ghi "Không có". Kèm link tin nhắn gốc.
```

Tại sao tốt: AI chỉ trả về đúng thứ bạn cần, có link để bạn tự kiểm chứng.

---

## LISTEN — Đọc tin nhắn khách để thấy gì?

Khách ít khi nói thẳng *"tôi không hài lòng"*. Sự không hài lòng thường lộ ra qua những dấu hiệu nhỏ:

- Khách **hỏi lại** cùng một chuyện nhiều lần
- Khách **nhắc deadline**, nhắc hợp đồng, so sánh với lời hứa ban đầu
- Tin nhắn của khách **ngắn dần**, hoặc khách **im lặng** sau khi nhận báo cáo
- Khách báo lỗi ở những luồng cơ bản *(happy case)*
- Khách đưa **yêu cầu mới** giữa sprint mà chưa ai trả lời

**❌ Cách tồi:**

```
LISTEN: khách Helios không phàn nàn gì.
```

Tại sao tồi: không phàn nàn không có nghĩa là hài lòng. Có thể khách đã ngừng nói vì nói mãi không thấy thay đổi.

**✅ Cách tốt:**

```
LISTEN: khách Helios 2 ngày không trả lời PDF báo cáo, trước đó báo 3 lỗi ở luồng Referral cơ bản.
→ Dấu hiệu khách đang mất niềm tin vào chất lượng. Hỏi PO và QA trong buổi sáng.
```

Tại sao tốt: đọc được ý nghĩa đằng sau sự im lặng, và có việc cần làm ngay.

---

## TRACK — Xem board thế nào cho nhanh?

Mỗi dự án chỉ cần vài phút. Đừng đọc từng task — tìm **điểm bất thường**:

1. **Tiến độ có theo kịp ngày không?** Tiến độ = trung bình cột Progress của mọi dòng task. So với số ngày làm việc còn lại tới hạn Milestone
2. **Board có cập nhật hôm qua không?** Board đứng yên = không đo được tiến độ
3. **Có task nào nằm ở `Doing` quá 2 ngày?** Đó là chỗ team đang kẹt
4. **Khách có nhận Daily Report hôm qua không?** Thiếu một ngày là khách thiếu một ngày thông tin

**❌ Cách tồi:**

```
TRACK: Helios 84%, ổn.
```

Tại sao tồi: 84% của tuần trước, nhưng Milestone mới chỉ 2% và còn 3 ngày làm việc. Nhìn một con số thì không thấy được rủi ro.

**✅ Cách tốt:**

```
TRACK: Helios — Milestone release 03/12 mới 2%, còn 3 ngày làm việc.
Task "Track Monochrome Trading Volume" chờ API từ tuần trước → nguy cơ trễ.
```

Tại sao tốt: so tiến độ với thời gian còn lại, và chỉ ra đúng chỗ đang kẹt.

---

## SCAN — Đọc delta report để biết gì?

Delta report của Asimov Lens cho biết source code thay đổi gì trong ngày hôm trước. Đừng đếm số commit — **đối chiếu code với board**:

| Board | Source code | Nghĩa là |
|-------|-------------|----------|
| Có task chuyển `Done` | Có thay đổi tương ứng | Bình thường |
| Có task chuyển `Done` | Không thay đổi | Task xong trên giấy — cần hỏi đã verify chưa |
| Đứng yên | Thay đổi nhiều | Team làm nhưng không cập nhật board |
| Đứng yên | Không thay đổi | Team có thể đang kẹt hoặc không làm dự án này |

**❌ Cách tồi:**

```
SCAN: repo Flux có 30 commit hôm qua → team làm việc chăm.
```

Tại sao tồi: nhiều commit chưa chắc là đúng việc. Có thể team đang sửa đi sửa lại một lỗi.

**✅ Cách tốt:**

```
SCAN: repo Flux có nhiều thay đổi, nhưng board báo 3 task Done mà không có test đi kèm.
→ Hỏi trong Retro: những phần này đã được verify, demo chưa?
```

Tại sao tốt: đối chiếu hai nguồn, tìm ra câu hỏi đúng để mang vào buổi họp.

---

## Thấy vấn đề — phản hồi team thế nào?

Đừng để dành vấn đề tới buổi Retrospective. Thấy lúc 9h sáng thì team còn cả ngày để sửa. Nhắn ngay trong group Internal của dự án: **vấn đề gì — ở đâu — cần làm gì**.

**❌ Cách tồi:**

```
(Thấy board ORION 2 ngày không cập nhật, ghi vào tab Operation, để thứ Sáu nói trong Retro.)
```

Tại sao tồi: khách thêm 3 ngày không nhận báo cáo. Đến Retro thì vấn đề đã thành chuyện lớn.

**✅ Cách tốt:**

```
📌 Board ORION chưa cập nhật từ 26/11, khách 2 ngày chưa nhận Daily Report.
Team cập nhật board và gửi PDF cho khách trước 12h hôm nay nhé. Vướng gì báo mình.
```

Tại sao tốt: team biết ngay vấn đề, biết cần làm gì và trước khi nào. Vấn đề được sửa trong ngày.

> Phản hồi nói về **việc**, không nói về **người**. Góp ý riêng cho một người thì nhắn riêng.

---

## Thấy team làm tốt — khen thế nào?

Tin tốt cũng là thông tin quan trọng như tin xấu. Khen **ngay** và **cụ thể** thì team biết rõ điều gì đáng làm tiếp.

**❌ Cách tồi:**

```
(Thấy khách Vega khen báo cáo rõ ràng, ghi vào báo cáo cuối ngày, không nói gì với team.)
```

Tại sao tồi: team không biết mình đã làm tốt. Lời khen của khách không đến được người xứng đáng nhận.

**✅ Cách tốt:**

```
👏 Khách Vega vừa khen Daily Report hôm qua rất rõ — nhất là phần tiến độ 37%, ngày 10/54.
Cách viết này hay, mình sẽ chia sẻ để các team khác học theo. Cảm ơn Nikita!
```

Tại sao tốt: khen ngay, nói rõ làm tốt ở chỗ nào, và biến cách làm tốt thành bài học chung.

---

## Ghi vào tab Operation thế nào?

Ghi **ngay khi phát hiện**, mỗi điều một dòng ngắn vào [tab Operation](https://docs.google.com/spreadsheets/d/1LltPRDfQwDAtt2BiXZrYwWxB_6GJZ9I6Fkrd2fqynZ4/edit?gid=859723289#gid=859723289): tiến độ vào dòng *Tiến độ*, điều bất thường vào dòng *Hiện tượng*. Cuối ngày, báo cáo được viết ra từ chính những dòng này.

**❌ Cách tồi:**

```
(Xem hết 6 dự án, gần 9:30 mới ghi một đoạn dài: "Sáng nay em xem các dự án thì thấy...")
```

Tại sao tồi: đến lúc ghi đã quên mất chi tiết, và một đoạn dài thì khó dùng lại cho báo cáo.

**✅ Cách tốt:**

```
Tiến độ:   Helios — Milestone 03/12 mới 2%, còn 3 ngày, chờ API
Hiện tượng: Helios — khách 2 ngày không trả lời PDF, sau 3 lỗi Referral cơ bản
```

Tại sao tốt: ngắn, đúng dòng, đến 16:00 chỉ việc chép sang báo cáo.

---

## Links

- [Quy trình CHECK](./coo-check-process.md) — LISTEN → TRACK → SCAN
- [Cẩm nang báo cáo](../coo-report/coo-report-handbook.md) — cách ước lượng số ngày trễ, viết hiện tượng
- [Vòng tròn một ngày của COO](../README.md)

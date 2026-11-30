---
type: delivery
tags: [handbook, project-management, workflow]
created-date: 2026-11-30
updated-date: 2026-11-30
author: neo
status: Nháp
---

# WATCH — Handbook

**Người chịu trách nhiệm:** COO
**Cập nhật lần cuối:** 2026-11-30
**Trạng thái:** Nháp

Buổi Retrospective là nơi team nói thật về cách mình làm việc. Vai trò của bạn trong buổi họp không phải là người chấm điểm, mà là **người huấn luyện**: giúp team tự thấy vấn đề, tự tìm cách giải quyết, và giao hàng đúng hạn. Trang này giúp bạn đi qua ba bước của [quy trình WATCH](./coo-watch-process.md): **ANNOUNCE**, **WATCH**, **CORRECT**.

---

## ANNOUNCE — Thông báo quy trình mới viết thế nào?

Gửi trước buổi họp, trong group Internal của dự án. Team cần biết **từ hôm nay mình phải làm khác điều gì**, không cần đọc lại cả trang handbook.

**❌ Cách tồi:**

```
Mọi người nhớ làm đúng handbook nhé.
```

Tại sao tồi: không ai biết quy trình nào đổi, đổi ra sao. Buổi họp lại phải giải thích từ đầu.

**✅ Cách tốt:**

```
📌 Retro chiều nay mình thực hành 1 thay đổi mới:
khi mở sprint mới, PO đổi tên tab và tiêu đề Daily Report theo đúng tuần.
Chi tiết: [link]. Đầu buổi mình hướng dẫn nhanh 2 phút.
```

Tại sao tốt: một thay đổi, nói rõ ai làm gì, có link, có hẹn hướng dẫn.

---

## ANNOUNCE — Hướng dẫn bằng lời hay làm mẫu cùng team?

Sửa được gì thì **sửa ngay trong buổi họp, cùng cả team** — tinh thần *lead by example*. Nghe giải thích thì mỗi người hiểu một kiểu. Cùng làm một lần thì cả team biết làm ngay, và có vấn đề gì cũng lộ ra ngay lập tức.

**❌ Cách tồi:**

```
COO: Từ giờ mỗi task cần estimate theo giờ, tối đa 4 tiếng.
     Sau buổi này mọi người tự vào board điền nhé.
```

Tại sao tồi: sau họp mỗi người tự điền, mỗi người hiểu một kiểu. Có người không điền. Chỗ vướng chỉ lộ ra vài ngày sau, khi đã muộn.

**✅ Cách tốt:**

```
COO: Từ giờ mỗi task cần estimate theo giờ. Mình mở board, cùng estimate
     Milestone "Trading Competition" ngay bây giờ nhé.
     → Cả team estimate 12 task trong 15 phút. Phát hiện 3 task quá 4 tiếng
       cần tách nhỏ, 1 task chưa ai hiểu rõ yêu cầu → hỏi khách ngay hôm nay.
```

Tại sao tốt: cả team biết làm ngay. Vấn đề — task quá to, yêu cầu chưa rõ — lộ ra ngay trong buổi họp, xử lý được luôn.

---

## WATCH — Nghe gì, ghi gì?

Trong lúc team họp, bạn chỉ nghe và ghi. Những dấu hiệu nên ghi ngay vào [tab Operation](https://docs.google.com/spreadsheets/d/1LltPRDfQwDAtt2BiXZrYwWxB_6GJZ9I6Fkrd2fqynZ4/edit?gid=859723289#gid=859723289):

- Một vấn đề **lặp lại** từ buổi trước, hoặc ở nhiều team
- Chỗ team phải **tự chế** cách làm vì quy trình không có
- Quy trình mới vừa triển khai: team **có làm theo không**, làm có vướng không
- Chỗ team **im lặng** hoặc nói vòng vo — thường là chỗ có vấn đề thật
- **Ý tưởng hay** từ team mà các team khác cũng nên học

**❌ Cách tồi:**

```
Hiện tượng: Retro Blockwrap ổn, mọi người tham gia nhiệt tình.
```

Tại sao tồi: không có gì để làm tiếp. Đọc lại tuần sau cũng không nhớ buổi họp đã nói gì.

**✅ Cách tốt:**

```
Hiện tượng: Retro Blockwrap — dev phải tự nghĩ design vì Milestone tuần này không có task UX/UI.
Cần kiểm tra: các Milestone khác có cùng tình trạng không.
```

Tại sao tốt: có vấn đề cụ thể, có nguồn, có việc cần làm tiếp.

---

## CORRECT — Hỏi thay vì bảo

Cuối buổi họp, cám dỗ lớn nhất là **đưa luôn đáp án** cho team. Nhưng đáp án của COO chỉ giải quyết được vấn đề hôm nay. Team tự tìm ra cách thì lần sau gặp vấn đề tương tự, team tự xử lý được mà không cần COO.

Mike Rother, trong cuốn *Toyota Kata*, mô tả cách các quản lý ở Toyota huấn luyện nhân viên: không ra lệnh, mà **hỏi 5 câu hỏi** theo đúng thứ tự. Ở Cyberk, dùng 5 câu này để thảo luận cả về quy trình lẫn mục tiêu delivery:

| # | Câu hỏi | Ví dụ ở Cyberk |
|---|---------|----------------|
| 1 | **Mục tiêu là gì?** | Milestone gần nhất cần đạt gì, hạn ngày nào? |
| 2 | **Hiện tại đang ở đâu?** | Tiến độ bao nhiêu %, còn mấy ngày làm việc? |
| 3 | **Điều gì đang cản trở? Mình xử lý cái nào trước?** | Chờ API của khách, thiếu design, QA chưa test kịp... |
| 4 | **Bước tiếp theo là gì? Mong đợi kết quả gì?** | Ai làm gì, xong khi nào, kỳ vọng ra sao |
| 5 | **Khi nào mình xem lại kết quả?** | Internal Daily ngày mai, hoặc Retro tuần sau |

**❌ Cách tồi:**

```
COO: Koto đang chậm. Các em tách Competition ra, release Points System trước,
     QA test luôn tối nay, mai báo khách.
```

Tại sao tồi: team làm theo nhưng không hiểu vì sao. Lần sau gặp chuyện tương tự, team lại chờ COO quyết.

**✅ Cách tốt:**

```
COO: Release 03/12 cần có những gì? — Points System và Competition.
     Giờ đang ở đâu? — Points System xong 70%, Competition 0% vì chưa có API.
     Cái gì đang cản nhất? — API của Monochrome.
     Vậy bước tiếp theo là gì? — Hỏi khách trước 17h; chưa có thì đề xuất release Points System trước.
     Khi nào mình xem lại? — Internal Daily 10h sáng mai.
```

Tại sao tốt: team tự nói ra kế hoạch, nên team hiểu và cam kết với kế hoạch đó. COO chỉ cần bổ sung khi team bỏ sót điều quan trọng.

> **Khác với Toyota:** ở Cyberk, COO không chỉ hỏi về quy trình. Vì mục tiêu cuối cùng là giao hàng đúng hạn và khách hài lòng, câu hỏi số 1 luôn bắt đầu từ **Milestone và cam kết với khách**.

---

## CORRECT — Team không làm theo quy trình thì nói gì?

Đừng vội nhắc nhở. Hỏi **vì sao** trước, rồi xếp vào một trong ba trường hợp ở [cẩm nang báo cáo](../coo-report/coo-report-handbook.md#thấy-team-làm-khác-quy-trình-thì-viết-gì): team chưa làm đúng, quy trình còn hở, hay team làm tốt hơn. Chỉ trường hợp đầu là cần nhắc. Hai trường hợp sau đưa sang [FIX](../coo-fix/coo-fix-process.md).

**❌ Cách tồi:**

```
COO: Tuần này không ai ghi Estimate cho task. Lần sau mọi người nhớ ghi nhé.
```

Tại sao tồi: chưa biết vì sao không ai ghi. Nếu là do quy trình khó làm, nhắc bao nhiêu lần cũng vậy.

**✅ Cách tốt:**

```
COO: Tuần này task chưa có Estimate. Mọi người thấy vướng ở đâu?
Team: Task từ khách đổi liên tục, estimate xong lại phải sửa.
COO: Vậy mình thử estimate ngay trong buổi Planning, cả team cùng làm —
     mình sẽ đề xuất thay đổi này và báo lại team.
```

Tại sao tốt: tìm ra gốc của vấn đề, và đi đúng đường sửa quy trình thay vì nhắc người.

---

## Team im lặng, không ai nói thì sao?

Nhiều buổi Retro trôi qua với câu *"tuần này ổn anh ạ"*. Không phải vì không có vấn đề, mà vì chưa ai muốn nói trước.

**❌ Cách tồi:**

```
COO: Có ai có vấn đề gì không? … Không có thì mình kết thúc nhé.
```

Tại sao tồi: câu hỏi quá chung, không ai biết bắt đầu từ đâu.

**✅ Cách tốt:**

```
COO: Tuần này có task nào nằm ở Doing quá 2 ngày không? Vì sao nó kẹt?
```

Tại sao tốt: hỏi cụ thể từ dữ liệu bạn đã xem ở CHECK. Có câu hỏi cụ thể thì team dễ trả lời thật.

> **Mẹo Poka-yoke:** tab Retrospective trong file Management có sẵn **một dòng cho mỗi người**. Ai chưa viết thì ô trống, cả team đều thấy — mọi người tự nhắc nhau chuẩn bị trước buổi họp.

---

## Links

- [Quy trình WATCH](./coo-watch-process.md) — ANNOUNCE → WATCH → CORRECT
- [Cẩm nang FIX](../coo-fix/coo-fix-handbook.md) — nơi đi tiếp của những vấn đề quy trình
- [Vòng tròn một ngày của COO](../README.md)

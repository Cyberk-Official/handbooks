---
type: delivery
tags: [handbook, project-management, communication]
created-date: 2026-11-30
updated-date: 2026-11-30
author: neo
status: Nháp
---

# Sổ tay báo cáo vận hành

**Người chịu trách nhiệm:** COO
**Cập nhật lần cuối:** 2026-11-30
**Trạng thái:** Nháp

Bạn đã có [quy trình](./coo-report-process.md) và [mẫu](./template/daily-report.md). Trang này giúp bạn viết từng mục cho đúng: viết gì, bỏ gì, và nghĩ thế nào khi gặp tình huống khó.

Nhớ một điều trước khi viết: **mục tiêu của COO là giao được sản phẩm và khách hài lòng**. Quy trình là cách để tới đó. Báo cáo tốt giúp Anderson thấy ngay dự án nào sắp có chuyện với khách, và quy trình nào cần sửa để chuyện đó không lặp lại.

---

## Mục Tiến độ viết thế nào?

Mỗi dự án **một dòng**: trạng thái, trễ khoảng bao nhiêu ngày, vấn đề critical. Anderson không cần biết từng task — PO đã gửi khách bản đó rồi. Anderson cần biết **có kịp không, và nếu không thì vướng ở đâu**.

**❌ Cách tồi:**

```
- Helios hơi chậm, team đang cố.
- Helios: Volume Collector Todo 0%, Points calculation Doing 40%, Leaderboard UI Todo 0%...
```

Tại sao tồi: dòng đầu không có số, Anderson phải hỏi lại "chậm bao nhiêu?". Dòng sau chép task list của PO — chỗ quan trọng bị chìm giữa 25 task.

**✅ Cách tốt:**

```
- Helios — 🟡 Có nguy cơ trễ ~2 ngày. Release 03/12 đang chờ API của Monochrome.
- Vega — 🟢 Đúng hạn. 37%, ngày 10/54.
```

Tại sao tốt: đọc một dòng là biết dự án đang ở đâu, trễ bao nhiêu, vì sao.

---

## Làm sao biết dự án trễ bao nhiêu ngày?

Không cần tính chính xác. Ước lượng là đủ, miễn có cơ sở:

1. Mở file Management, xem Milestone gần nhất: **hạn** và **tiến độ**

   > **Tiến độ (%) tính thế nào?** Lấy **trung bình cột Progress của tất cả các dòng task** trong dự án. VD: dự án có 4 task với Progress 100%, 50%, 0%, 0% → tiến độ = (100 + 50 + 0 + 0) / 4 = **37,5%**. Con số 37% của Vega trong mẫu được tính theo cách này. Muốn xem tiến độ một Milestone thì chỉ lấy trung bình các dòng thuộc Milestone đó.

2. Đếm **số ngày làm việc còn lại** đến hạn
3. So với **tốc độ team mấy ngày qua**. VD: còn 60% việc, mỗi ngày team làm được khoảng 20% → cần 3 ngày; còn 2 ngày → trễ ~1 ngày

Nếu board không cập nhật nên không có số để so → ghi **⚪ Không đo được**. Đừng đoán thay PO. Không đo được tự nó đã là một vấn đề cần báo.

---

## Hiện tượng khác vấn đề ở chỗ nào?

**Vấn đề** là một chuyện ở một dự án: Helios chờ API. Nó nằm ở mục Tiến độ.

**Hiện tượng** là một dấu hiệu lặp lại trong cách team làm việc, thường sinh ra từ quy trình: *nhiều team cùng mắc một kiểu*, hoặc *áp dụng quy trình A thì ra kết quả B*. Nó nằm ở mục Hiện tượng, và là đầu vào để sửa handbook.

Khi viết hiện tượng, trả lời đủ 3 ý trong một gạch đầu dòng: **thấy gì — ở đâu — vì sao**.

**❌ Cách tồi:**

```
- PO Helios và PO Lyra cẩu thả, không sửa tiêu đề.
```

Tại sao tồi: đổ lỗi cho người. Nhắc 2 PO thì tuần sau PO thứ ba vẫn mắc đúng lỗi đó — vì quy trình vẫn để hở.

**✅ Cách tốt:**

```
- Tab sprint mới copy từ tab cũ nhưng giữ tiêu đề tuần trước (Helios, Lyra)
  → PDF gửi khách bị sai ngày. Quy trình mở sprint không có bước đổi tiêu đề.
```

Tại sao tốt: nói về quy trình, có phạm vi (2 team), có hệ quả với khách, có nguyên nhân.

---

## Thấy team làm khác quy trình thì viết gì?

Đừng vội ghi là lỗi. Hỏi **vì sao** trước, rồi xếp vào một trong ba trường hợp:

| Trường hợp | Dấu hiệu | Viết vào Giải pháp |
|-----------|----------|--------------------|
| **Team chưa làm đúng** | Quy trình rõ, team biết nhưng bỏ qua | Nhắc team, kèm cặp. Thường không cần sửa handbook |
| **Quy trình còn hở** | Quy trình chưa lường tới tình huống này | **Sửa / Thêm** vào handbook |
| **Team làm tốt hơn** | Cách team tự làm giúp khách tốt hơn quy trình hiện tại | **Đưa cách đó vào** handbook |

**❌ Cách tồi:**

```
- 3/3 PO không viết Daily Report theo chuẩn 4 câu. Cần nhắc làm đúng.
```

Tại sao tồi: coi tuân thủ là mục tiêu. Ép Vega quay về 4 câu là làm báo cáo cho khách tệ đi để đúng quy trình.

**✅ Cách tốt:**

```
- Daily Report mỗi PO viết một kiểu. Chuẩn 4 câu thiếu tiến độ tổng — thứ khách
  cần nhất — nên PO tự chế thêm. Cách của Vega (37%, ngày 10/54) khách đọc dễ nhất.
```

Tại sao tốt: thấy được quy trình còn hở, và tìm ra cách làm tốt ngay trong team để học theo.

---

## Giải pháp viết sao cho đúng?

Giải pháp chỉ cần nói **quy trình nên đổi thế nào**, bằng một câu đơn giản. Không cần ghi sửa file nào, dòng nào — việc sửa chi tiết nằm ở bước [FIX](../coo-fix/coo-fix-process.md). Việc cần Anderson chọn thì ghi vào dòng nhắc **Chờ quyết định** cuối báo cáo.

**❌ Cách tồi:**

```
- Cần cải thiện quy trình Daily Report.
- Sửa board-create-process.md, bảng Các bước, sau bước 3 thêm dòng 3a "Đổi tiêu đề
  tab", cập nhật checklist dòng 4, sửa TEMPLATE ô A1 thành công thức =TODAY()...
```

Tại sao tồi: dòng đầu là mong muốn, không phải đề xuất — không biết đổi cái gì. Dòng sau thì ngược lại: quá chi tiết, COO mất nửa tiếng viết vào báo cáo một việc thuộc về bước FIX.

**✅ Cách tốt:**

```
- Khi tạo task, quy trình cần bổ sung bước review.
- Khi mở sprint mới, quy trình cần thêm bước đổi tên tab và tiêu đề.
```

Tại sao tốt: một câu là đủ hiểu quy trình cần đổi gì. Anderson đọc xong trả lời được "OK" hoặc "Không" ngay.

---

## Chờ quyết định viết thế nào?

**Chờ quyết định** là một dòng nhắc nhỏ cuối báo cáo, để Anderson không bỏ sót. Ghi vào đây những việc **vượt quá quyền của COO**: lùi deadline với khách, đổi người trong dự án, thay đổi scope, chi tiền, duyệt thay đổi quy trình. Viết thành **câu hỏi** Anderson trả lời được bằng "OK" hoặc "Không", kèm lựa chọn bạn đề xuất.

**❌ Cách tồi:**

```
- Helios có thể trễ, anh xem thế nào.
```

Tại sao tồi: Anderson phải tự nghĩ ra các phương án rồi mới trả lời được.

**✅ Cách tốt:**

```
- Chưa có API trước 10:00 ngày 01/12 thì cho Helios release Points System đúng hạn,
  lùi Competition ~2 ngày?
```

Tại sao tốt: có sẵn phương án và mốc thời gian. Anderson chỉ cần "OK" hoặc "Không".

---

## Hôm nay không có gì để báo thì sao?

Vẫn gửi đúng 16:30. Viết ngắn:

```
1. Tiến độ: 4 dự án đều 🟢 đúng hạn.
2. Hiện tượng: không có.
3. Giải pháp: không có.
Chờ quyết định: không có.
```

"Mọi thứ ổn" cũng là thông tin — Anderson yên tâm mà không phải hỏi. Báo cáo đều đặn mỗi ngày mới tạo được thói quen, theo đúng tinh thần [Horenso](../../03-all-team/team-communicate/communicate-handbook.md).

---

## Khi nào không chờ đến 16:30?

Khi chuyện có thể làm khách mất niềm tin hoặc làm trễ cam kết: khách phàn nàn, Milestone chắc chắn trễ, sự cố production. **Báo Anderson ngay**, rồi ghi lại trong báo cáo cuối ngày.

Tin xấu báo sớm thì Anderson còn xoay được. Đợi đến 16:30 có khi đã hết giờ để xử lý.

---

## Links

- [Quy trình viết báo cáo](./coo-report-process.md) — GATHER → WRITE → SEND
- [Mẫu trống](./template/daily-report.md) · [Mẫu đã điền](./template/daily-report-dummy.md)
- [Vòng tròn một ngày của COO](../README.md)

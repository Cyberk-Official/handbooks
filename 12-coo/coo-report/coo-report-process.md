---
type: delivery
tags: [process, project-management, communication, workflow]
created-date: 2026-11-30
updated-date: 2026-11-30
author: neo
status: Nháp
---

# REPORT — Process

**Người chịu trách nhiệm:** COO
**Cập nhật lần cuối:** 2026-11-30
**Trạng thái:** Nháp

## Why

Nhiệm vụ cuối cùng của COO là **giao được sản phẩm và làm khách hàng hài lòng với dịch vụ của Cyberk**. Tuân thủ quy trình là cách để đạt mục tiêu đó, không phải mục tiêu.

Daily Report của PO trả lời khách: *"Dự án của tôi tới đâu?"*. Báo cáo này trả lời Anderson: *"Các dự án có kịp hạn không, quy trình đang sinh ra hiện tượng gì, và cần sửa gì?"*. Báo cáo là bước **REPORT** trong [vòng tròn một ngày của COO](../README.md): gom những gì thấy ở CHECK, nghe ở WATCH, nghĩ ra ở FIX thành **một trang gạch đầu dòng**, 4 mục khớp với tab Operation: Tiến độ · Hiện tượng · Giải pháp · Chờ quyết định.

Gửi lúc **16:30** để vẫn còn giờ làm việc: vấn đề nào cần trao đổi thì bàn luôn trong ngày, chưa kịp thì thành việc đầu tiên của CHECK sáng hôm sau.

## Trigger

Mỗi ngày làm việc, **16:00 – 16:30**.

---

## Flow

```mermaid
flowchart LR
    A["GATHER\n16:00"] --> B["WRITE\n16:10"]
    B --> C["SEND\n16:30"]

    style A fill:#4dabf7,stroke:#333,color:#fff
    style B fill:#ffa94d,stroke:#333,color:#fff
    style C fill:#69db7c,stroke:#333,color:#000
```

---

## Roles

| Vai trò | Chịu trách nhiệm gì |
|---------|---------------------|
| **COO** | Gom dữ liệu vào Cyberk Overviews, viết báo cáo theo mẫu, gửi đúng 16:30 |
| **AI** | Xuất PDF từ báo cáo bằng skill `export-pdf` (`coo/skills/export-pdf/`) |
| **Anderson** | Đọc báo cáo, trả lời mục **Chờ quyết định** |
| **PO** | Giữ board đúng thực tế để COO đo được tiến độ. Không phải viết gì thêm |

---

## Steps

| # | Việc làm | Ai làm | Đầu ra |
|---|----------|--------|--------|
| 1 | **GATHER — Gom dữ liệu vào tab Operation của file [Cyberk Overviews](https://docs.google.com/spreadsheets/d/1LltPRDfQwDAtt2BiXZrYwWxB_6GJZ9I6Fkrd2fqynZ4/edit?gid=859723289#gid=859723289):** *(16:00 – 16:10)*<br>• Mở file Management từng dự án: Milestone gần nhất, hạn, tiến độ. **Tiến độ (%) = trung bình cột Progress của tất cả các dòng task trong dự án** — xem [cách tính](./coo-report-handbook.md#làm-sao-biết-dự-án-trễ-bao-nhiêu-ngày)<br>• Xem lại ghi chú CHECK buổi sáng và các buổi họp WATCH trong ngày<br>• Xem lại báo cáo hôm qua: vấn đề nào còn treo, giải pháp nào Anderson đã duyệt<br>Ghi những gì gom được vào tab **Operation**, cột ngày hôm nay, theo 4 dòng **Tiến độ · Hiện tượng · Giải pháp · Chờ quyết định** — đây là nơi lưu dữ liệu vận hành chung của Ban điều hành, báo cáo được viết ra từ đây | COO | Dữ liệu trong ngày đã có trong Cyberk Overviews |
| 2 | **WRITE — Viết báo cáo** *(16:10 – 16:25)* bằng cách copy [mẫu trống](./template/daily-report.md), điền 4 mục bằng gạch đầu dòng, khớp với 4 dòng của tab Operation:<br>**1. Tiến độ** — mỗi dự án một dòng: [trạng thái](#status), trễ khoảng bao nhiêu ngày, vấn đề critical<br>**2. Hiện tượng** — dấu hiệu không ổn: áp dụng quy trình nào thì sinh ra hiện tượng gì; dự án mới hoặc có thay đổi thì có hệ quả lạ gì. Báo cả kết quả triển khai các quy trình vừa [DEPLOY](../coo-fix/coo-fix-process.md)<br>**3. Giải pháp** — đề xuất quy trình nên đổi thế nào, mỗi đề xuất một câu đơn giản<br>**4. Chờ quyết định** — việc vượt quá quyền của COO, viết thành câu hỏi Anderson trả lời được bằng "OK" hoặc "Không"<br>Xem [mẫu đã điền](./template/daily-report-dummy.md) nếu chưa quen | COO | Báo cáo 1 trang |
| 3 | **SEND — Dùng skill `export-pdf` xuất PDF thẳng từ báo cáo và gửi Anderson trên Telegram lúc 16:30.** Không cần chỉnh tay định dạng. Bản `.md` lưu vào `coo/reports/daily/YYYY-MM-DD.md` | COO + AI | Anderson nhận PDF + bản lưu theo ngày |

### Status

| Trạng thái | Khi nào |
|------------|---------|
| 🟢 **Đúng hạn** | Milestone gần nhất kịp ngày đã cam kết với khách |
| 🟡 **Có nguy cơ trễ** | Tiến độ không theo kịp số ngày còn lại, nhưng còn xoay được |
| 🔴 **Trễ ~N ngày** | Đã qua hạn hoặc chắc chắn trễ. Luôn ghi khoảng bao nhiêu ngày |
| ⚪ **Không đo được** | Board không cập nhật, không biết đúng hạn hay không |

---

## Rules

| Quy tắc | Lý do |
|---------|-------|
| **Tối đa 1 trang, chỉ gạch đầu dòng** | Anderson đọc trong 2 phút. COO viết trong 15 phút, không bị ngợp |
| **Tiến độ luôn đứng đầu** | Giao hàng và khách hài lòng là mục tiêu, quy trình là cách |
| **Dự án trễ luôn ghi trễ khoảng bao nhiêu ngày** | "Hơi chậm" không giúp ai ra quyết định |
| **Hiện tượng nói về quy trình, không nói về người** | Sửa một người chỉ sửa được một lần. Sửa quy trình thì cả công ty không lặp lại |
| **Thấy lệch quy trình thì hỏi "vì sao" trước** | Có khi team làm khác vì cách đó tốt hơn cho khách — khi đó cần sửa handbook, không phải sửa team |
| **Gửi đúng 16:30, ngày nào cũng gửi** | "Không có vấn đề" cũng là thông tin. Anderson không phải đi hỏi |

---

## Exceptions

| Tình huống | Hành động |
|-----------|----------|
| Vấn đề **critical** giữa ngày *(khách phàn nàn, chắc chắn trễ, sự cố production)* | Báo Anderson ngay, không chờ 16:30. Báo cáo cuối ngày ghi lại |
| Một dự án 🔴 hoặc ⚪ **hai ngày liên tiếp** | Ở mục Chờ quyết định, đề xuất cách xử lý cho Anderson quyết thay vì tiếp tục nhắc PO |
| COO **nghỉ** hoặc họp khách cả ngày | Vẫn gửi 16:30 bản ngắn; nghỉ cả ngày thì báo Anderson từ hôm trước |

---

## Checklist

- [ ] Mỗi dự án có một dòng tiến độ, dự án trễ có số ngày trễ
- [ ] Hiện tượng không nhắm vào một người cụ thể
- [ ] Mục Chờ quyết định viết thành câu hỏi có lựa chọn đề xuất, hoặc ghi "Không có"
- [ ] Vừa 1 trang
- [ ] Dữ liệu trong ngày đã ghi vào tab Operation của Cyberk Overviews
- [ ] Đã lưu vào `coo/reports/daily/YYYY-MM-DD.md`

---

## Links

- [Mẫu trống](./template/daily-report.md) · [Mẫu đã điền](./template/daily-report-dummy.md)
- [Cyberk Overviews](https://docs.google.com/spreadsheets/d/1LltPRDfQwDAtt2BiXZrYwWxB_6GJZ9I6Fkrd2fqynZ4/edit?gid=859723289#gid=859723289) — tab Operation, nơi gom dữ liệu vận hành ở bước GATHER
- [Vòng tròn một ngày của COO](../README.md) — CHECK → WATCH → FIX → REPORT
- [Daily Report của PO](../../04-developer/dev-daily-report/daily-report-process.md) — báo cáo gửi khách, khác báo cáo này
- [Horenso](../../03-all-team/team-communicate/communicate-handbook.md) — báo cáo định kỳ, tin xấu báo sớm

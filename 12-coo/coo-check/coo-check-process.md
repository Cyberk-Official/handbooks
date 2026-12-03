---
type: delivery
tags: [process, project-management, client-management, workflow]
created-date: 2026-11-30
updated-date: 2026-11-30
author: neo
status: Nháp
---

# Quy trình kiểm tra dự án mỗi sáng

**Người chịu trách nhiệm:** COO
**Cập nhật lần cuối:** 2026-11-30
**Trạng thái:** Nháp

## Why

Nếu chỉ chờ PO báo cáo, COO chỉ biết những gì PO kể — và PO thường kể khi mọi chuyện đã rõ, có khi đã muộn. Ở Toyota, người quản lý tự đi xem tận nơi (*Genchi Genbutsu*) thay vì nghe kể lại.

Bước **CHECK** trong [vòng tròn một ngày của COO](../README.md) là lúc COO tự xem dữ liệu thật của mọi dự án, từ ba nguồn: **khách hàng nói gì**, **board ghi gì**, và **source code thay đổi gì**. Ba nguồn này cho COO một bức tranh chân thực, để chủ động phát hiện vấn đề trước khi nó thành chuyện lớn — và **phản hồi cho team ngay**, thay vì chờ tới buổi Retrospective.

## Trigger

Mỗi ngày làm việc, **08:30 – 09:30** — đến sớm, xong trước giờ họp của các team.

---

## Flow

```mermaid
flowchart LR
    A["LISTEN"] --> B["TRACK"]
    B --> C["SCAN"]

    style A fill:#4dabf7,stroke:#333,color:#fff
    style B fill:#ffa94d,stroke:#333,color:#fff
    style C fill:#69db7c,stroke:#333,color:#000
```

---

## Roles

| Vai trò | Chịu trách nhiệm gì |
|---------|---------------------|
| **COO** | Đọc tin nhắn với khách (*Listen*), kiểm tra tiến độ trên file Management (*Track*), đọc delta report source code (*Scan*), ghi ngay những gì phát hiện được và phản hồi team ngay |
| **AI** | Đọc nhanh tin nhắn các group khách, file Management và delta report từ Asimov Lens; tóm tắt điểm bất thường cho COO |

---

## Steps

| # | Việc làm | Ai làm | Đầu ra |
|---|----------|--------|--------|
| 1 | **LISTEN — Nghe khách hàng nói gì:** *(08:30 – 08:50)* đọc tin nhắn trong group `[Project] - Cyberk devs` của từng dự án từ hôm qua tới giờ. Tìm **phàn nàn**, **khen ngợi** và **dấu hiệu bất thường** *(khách hỏi lại nhiều lần, im lặng bất thường, yêu cầu mới, nhắc deadline)*. Đây là cách COO tự nắm sự hài lòng của khách, thay vì chờ PO báo cáo | COO + AI | Mức hài lòng của khách từng dự án |
| 2 | **TRACK — Theo dõi tiến độ:** *(08:50 – 09:10)* mở file Management từng dự án: tiến độ *(trung bình cột Progress của mọi dòng task)*, Milestone gần nhất và hạn, board có cập nhật hôm qua không, task nào nằm ở `Doing` quá 2 ngày, khách có nhận Daily Report không | COO + AI | Tiến độ và điểm bất thường từng dự án |
| 3 | **SCAN — Đọc thay đổi source code:** *(09:10 – 09:30)* đọc **delta report của Asimov Lens** ngày hôm trước: repo nào có cập nhật, repo nào đứng yên. Đối chiếu với board — board ghi xong mà code không đổi, hoặc code đổi nhiều mà board đứng yên, đều là dấu hiệu cần hỏi | COO + AI | Team nào đang làm việc, team nào đứng yên |

**Ở cả ba bước:** phát hiện điều gì mới thì **ghi ngay** vào tab Operation của [Cyberk Overviews](https://docs.google.com/spreadsheets/d/1LltPRDfQwDAtt2BiXZrYwWxB_6GJZ9I6Fkrd2fqynZ4/edit?gid=859723289#gid=859723289), cột ngày hôm nay — tiến độ vào dòng **Tiến độ**, điều bất thường vào dòng **Hiện tượng**.

**Phản hồi team ngay** trong group Internal của dự án, không đợi tới buổi Retrospective hay báo cáo:

- Thấy **vấn đề** → nói cho team biết ngay: vấn đề gì, ở đâu, cần làm gì
- Thấy team **làm tốt** điều gì → khen ngay

---

## Rules

| Quy tắc | Lý do |
|---------|-------|
| **Tự xem nguồn gốc, không chờ PO báo** | Nghe kể lại thì đã qua một lớp lọc. Tận mắt xem tin nhắn khách, board và code mới là sự thật |
| **Ghi ngay khi phát hiện** | Xem xong cả ba nguồn mới ghi thì sẽ quên chi tiết |
| **Thấy vấn đề thì phản hồi team ngay, không chờ Retrospective** | Vấn đề phát hiện lúc 9h sáng thì team còn cả ngày để sửa. Chờ tới Retrospective thì có khi đã trễ cả tuần |
| **Thấy team làm tốt thì khen ngay** | Khen đúng lúc thì team biết rõ điều gì đáng làm tiếp. Ghi lại để các team khác học theo |
| **Xong trước 09:30** | CHECK là để chuẩn bị cho cả ngày. Kéo dài thì không còn thời gian cho các bước sau |

---

## Exceptions

| Tình huống | Hành động |
|-----------|----------|
| Khách **phàn nàn nghiêm trọng** hoặc nhắc tới deadline, hợp đồng | Báo PO và Anderson ngay, không chờ báo cáo 16:30 |
| Board **không đọc được** hoặc không cập nhật quá 1 ngày làm việc | Ghi dự án đó là ⚪ Không đo được, nhắn PO cập nhật trong buổi sáng |
| Chưa có **delta report** của Asimov Lens | Bỏ qua SCAN hôm đó, ghi rõ trong báo cáo cuối ngày |

---

## Checklist

- [ ] Đã đọc tin nhắn group khách của mọi dự án đang chạy
- [ ] Đã xem tiến độ và Milestone gần nhất trên file Management của từng dự án
- [ ] Đã đọc delta report source code ngày hôm trước
- [ ] Mọi điều mới phát hiện đã ghi vào tab Operation
- [ ] Vấn đề phát hiện được đã phản hồi cho team ngay
- [ ] Team làm tốt đã được khen ngay
- [ ] Xong trước 09:30

---

## Links

- [Vòng tròn một ngày của COO](../README.md) — CHECK → WATCH → FIX → REPORT
- [Lập 4 group chat](../../13-bootstrap/create-chat-groups/chat-groups-handbook.md) — COO là admin group `Devs` và `Internal` của mọi dự án
- [Khởi tạo Board](../../05-product-owner/po-board-create/board-create-handbook.md) — các cột và tab của file Management
- [Báo cáo cuối ngày](../coo-report/coo-report-process.md) — nơi tổng hợp những gì thấy ở CHECK

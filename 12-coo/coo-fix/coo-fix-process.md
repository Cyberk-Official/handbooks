---
type: delivery
tags: [process, project-management, workflow, handbook]
created-date: 2026-11-30
updated-date: 2026-11-30
author: neo
status: Nháp
---

# Quy trình sửa quy trình

**Người chịu trách nhiệm:** COO
**Cập nhật lần cuối:** 2026-11-30
**Trạng thái:** Nháp

## Why

Cyberk có nhiều handbook, nhưng phần lớn mới được viết và còn ở trạng thái **Nháp** — chưa được áp dụng triệt để. Handbook chỉ trở nên tốt khi được dùng thật, thấy chỗ vướng, rồi sửa. Vì vậy quy trình cần được **đẽo gọt liên tục** để ra phiên bản tốt nhất tại thời điểm đó — đúng tinh thần *Kaizen*: sửa từng chút, mỗi ngày.

Bước **FIX** trong [vòng tròn một ngày của COO](../README.md) biến những gì COO thấy ở CHECK và nghe ở WATCH thành thay đổi trong handbook, thống nhất với Anderson, rồi đưa xuống các team để ngày hôm sau quy trình chạy tốt hơn.

## Trigger

Khi COO thấy một hiện tượng thuộc một trong hai loại:

- **Quy trình còn hở** — quy trình chưa lường tới tình huống team đang gặp
- **Team làm tốt hơn** — team tự làm khác quy trình và cách đó tốt hơn cho khách

Nếu là **team chưa làm đúng** một quy trình đã rõ ràng thì không cần sửa handbook — COO nhắc và kèm cặp ở bước [WATCH](../coo-watch/coo-watch-process.md).

---

## Flow

```mermaid
flowchart LR
    A["FIX"] --> B["DISCUSS"]
    B --> C["DEPLOY"]

    style A fill:#4dabf7,stroke:#333,color:#fff
    style B fill:#ffa94d,stroke:#333,color:#fff
    style C fill:#69db7c,stroke:#333,color:#000
```

---

## Roles

| Vai trò | Chịu trách nhiệm gì |
|---------|---------------------|
| **COO** | Sửa handbook theo hiện tượng thấy được (*Fix*), mang thay đổi đi thảo luận (*Discuss*), triển khai xuống các team (*Deploy*) |
| **Anderson** | Thảo luận và duyệt thay đổi trước khi triển khai (*Discuss*) |
| **PO, Dev** | Góp ý cho COO trong các buổi họp. Áp dụng quy trình mới sau khi được triển khai |

---

## Steps

| # | Việc làm | Ai làm | Đầu ra |
|---|----------|--------|--------|
| 1 | **FIX — Sửa quy trình:** *(Sau các buổi họp, trước 16:30)* sửa trang handbook liên quan cho khớp với cách làm cần có. Sửa nhỏ, mỗi lần một thay đổi. Ưu tiên cách **chống sai lỗi** theo [Poka-yoke](./coo-fix-handbook.md#fix--sửa-thế-nào-để-lỗi-không-lặp-lại-poka-yoke): bỏ bước, tự động, chặn, hoặc để lỗi tự lộ ra — trước khi thêm một lời nhắc. Thay đổi lớn *(đổi cách làm hằng ngày của nhiều team)* thì ghi rõ là **thử trên 1 team trong 1 tuần** trước | COO | Bản handbook đã sửa, chờ duyệt |
| 2 | **DISCUSS — Thảo luận & duyệt:** *(Trong ngày; chưa kịp thì nêu trong mục Giải pháp của [báo cáo 16:30](../coo-report/coo-report-process.md))* trao đổi với Anderson về thay đổi: hiện tượng nào dẫn tới thay đổi này, sửa gì, vì sao. Anderson trả lời một trong ba: **Duyệt** · **Không** · **Thử trước** trên 1 team. Chưa duyệt thì chưa triển khai | COO + Anderson | Thay đổi được duyệt, bỏ, hoặc chuyển sang thử |
| 3 | **DEPLOY — Triển khai xuống các team:** *(Ngay sau khi được duyệt)* báo trên Telegram cho các team liên quan, nói rõ từ bây giờ ai làm khác điều gì, kèm link trang handbook. Nhắc lại và hướng dẫn trong buổi họp của team ở bước WATCH. **Kết quả triển khai** — team đã làm theo chưa, hiện tượng cũ còn không — báo trong mục **Hiện tượng** của báo cáo cuối ngày | COO | Team biết và làm theo quy trình mới |

---

## Rules

| Quy tắc | Lý do |
|---------|-------|
| **Chưa duyệt thì chưa triển khai** | Một thay đổi chưa duyệt mà team đã làm theo sẽ tạo ra quy trình "ngầm", khác với handbook |
| **Sửa quy trình, không sửa người** | Sửa một người chỉ sửa được một lần. Sửa quy trình thì người mới vào cũng không mắc lại |
| **Lỗi đã lặp lại thì không sửa bằng lời nhắc** | Lời nhắc vẫn dựa vào trí nhớ. Xem [Poka-yoke](./coo-fix-handbook.md#fix--sửa-thế-nào-để-lỗi-không-lặp-lại-poka-yoke) |
| **Sửa nhỏ, mỗi lần một thay đổi** | Team kịp làm quen, và biết được thay đổi nào có tác dụng |
| **Đã duyệt thì phải triển khai tới team** | Handbook đổi mà team không biết thì sửa cũng như không |
| **Kết quả triển khai phải được báo lại** | Không báo lại thì không biết thay đổi có giúp được gì — vòng Kaizen bị đứt |

---

## Exceptions

| Tình huống | Hành động |
|-----------|----------|
| Thay đổi **ảnh hưởng tới khách hoặc tiền** *(giá, cam kết, hợp đồng)* | Thảo luận trực tiếp với Anderson trước khi sửa handbook |
| Anderson trả lời **"Thử trước"** | Chọn 1 team thử trong 1 tuần, báo kết quả ở mục Hiện tượng. Có ích thì thảo luận lại để triển khai cho tất cả |
| Thay đổi **chưa được duyệt** sau 2 ngày | Nêu lại trong mục Giải pháp của báo cáo hôm sau |
| Đã triển khai mà hiện tượng **vẫn lặp lại** | Báo ở mục Hiện tượng, quay lại FIX với cách sửa khác |

---

## Checklist

- [ ] Thay đổi xuất phát từ hiện tượng "quy trình còn hở" hoặc "team làm tốt hơn"
- [ ] Handbook đã sửa, mỗi lần một thay đổi
- [ ] Đã hỏi "làm sao để không thể sai?" trước khi thêm lời nhắc
- [ ] Đã thảo luận và được duyệt trước khi triển khai
- [ ] Team liên quan đã được báo trên Telegram, kèm link
- [ ] Kết quả triển khai đã có trong mục Hiện tượng của báo cáo

---

## Links

- [Vòng tròn một ngày của COO](../README.md) — CHECK → WATCH → FIX → REPORT
- [Cẩm nang FIX](./coo-fix-handbook.md) — cách sửa, thảo luận và triển khai
- [Báo cáo cuối ngày](../coo-report/coo-report-process.md) — nơi báo kết quả triển khai và thay đổi chờ duyệt
- [Quy trình đề xuất & duyệt handbook](../../02-about-handbook/contributing-process.md) — quy trình chung cho mọi người đóng góp handbook

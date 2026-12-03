---
type: delivery
tags: [handbook, process, project-management, workflow]
created-date: 2026-11-30
updated-date: 2026-12-03
author: neo
status: Nháp
---

# COO

Tại Cyberk, **PO** cầm lái từng dự án, còn **COO** cầm lái **cách tất cả các dự án được làm**. COO không làm thay PO, không giao task thay Tech Lead. Việc của COO là đảm bảo quy trình **DEV + PO** chạy đúng mỗi ngày, và khi quy trình chạy chưa tốt thì sửa quy trình, không đi chữa cháy từng dự án.

Cách làm việc của COO học từ **Toyota**. Ở Toyota, giám đốc nhà máy không ngồi trong phòng đọc báo cáo. Họ xuống xưởng (*Gemba*), tận mắt nhìn máy móc và công nhân (*Genchi Genbutsu*), sửa quy trình từng chút một mỗi ngày (*Kaizen*), rồi tự nhìn lại mình (*Hansei*). Nhà máy của Cyberk là các **dự án**. Máy móc là **board, source code, sản phẩm đang chạy**. Công nhân là **team dự án**.

> **Mục tiêu cuối cùng:** COO bàn giao được sản phẩm và làm khách hàng hài lòng với chất lượng dịch vụ của Cyberk. **Tuân thủ quy trình là cách để đạt mục tiêu, không phải mục tiêu.**
>
> **Tinh thần:** Lỗi là của quy trình trước, của con người sau. Khi một PO làm sai, câu hỏi đầu tiên của COO là *"Quy trình nào đã để chuyện này xảy ra?"* — đúng câu hỏi gốc của handbook: *"Làm thế nào để vấn đề này không lặp lại?"*

---

## Daily Loop

```mermaid
flowchart LR
    C["1. CHECK\nĐến sớm, xem hiện trạng"] --> W["2. WATCH\nHọp Retrospective cùng team"]
    W --> F["3. FIX\nSửa & triển khai quy trình"]
    F --> R["4. REPORT\nBáo cáo cuối ngày"]
    R -.->|"Ngày hôm sau"| C

    style C fill:#4dabf7,stroke:#333,color:#fff
    style W fill:#ffa94d,stroke:#333,color:#fff
    style F fill:#9775fa,stroke:#333,color:#fff
    style R fill:#69db7c,stroke:#333,color:#000
```

| Bước | Tinh thần Toyota | COO làm gì | Khi nào | Đầu ra |
|------|------------------|------------|---------|--------|
| **1. CHECK** | *Genchi Genbutsu* — tận mắt xem dữ liệu thật | Tự xem dữ liệu thật từ 3 nguồn: **tin nhắn khách hàng** (khách hài lòng không), **file Management** (tiến độ, bất thường), **delta report của Asimov Lens** (source code có cập nhật không). Phát hiện gì mới thì ghi ngay vào tab Operation và **phản hồi team ngay** — vấn đề thì nhắc, làm tốt thì khen, không chờ tới Retrospective | **08:30 – 09:30** — đến sớm, xong trước giờ họp của các team | Danh sách dự án cần để ý và điểm quy trình bị lệch → mang vào WATCH |
| **2. WATCH** | *Gemba* — xuống tận hiện trường | Tham gia họp **Retrospective** cùng các team: thông báo quy trình mới cần thực hành, lắng nghe team họp và các vấn đề của team, cuối buổi chỉ ra vấn đề và thảo luận cùng team cách khắc phục — cả về quy trình lẫn cách giải quyết vấn đề cho khách để giao hàng đúng hạn | **Theo lịch Retrospective** của từng team | Vấn đề và ý tưởng cải tiến ghi trong tab Operation |
| **3. FIX** | *Kaizen* — sửa từng chút, mỗi ngày | Từ những gì thấy ở CHECK và nghe ở WATCH, COO đi qua 3 bước: **FIX** sửa handbook, **DISCUSS** thảo luận và xin duyệt của Anderson, **DEPLOY** triển khai xuống các team. Chưa duyệt thì chưa triển khai | **Sau các buổi họp, trước 16:30** | Handbook đã sửa, được duyệt và triển khai tới team |
| **4. REPORT** | *Hansei* — tự nhìn lại | Viết **Báo cáo Vận hành & Tuân thủ Quy trình** 1 trang, gạch đầu dòng: **Tiến độ** các dự án, **Hiện tượng** quan sát được (gồm kết quả triển khai quy trình), **Giải pháp** đề xuất. Xuất PDF gửi Anderson | **Gửi lúc 16:30** | Báo cáo cuối ngày gửi Anderson |

> **Vì sao gửi lúc 16:30?** Vẫn còn giờ làm việc. Vấn đề nào trong báo cáo cần trao đổi thì Anderson và COO trao đổi luôn trong ngày. Chưa kịp thì chuyển thành việc đầu tiên của CHECK sáng hôm sau.

> **Vì sao là vòng tròn?** REPORT hôm nay là đầu vào của CHECK ngày mai. Việc "mai theo dõi" trong báo cáo tối nay là việc đầu tiên COO kiểm tra sáng mai. Nhờ vậy không vấn đề nào bị bỏ quên giữa hai ngày.

---

## Rules

| Quy tắc | Lý do |
|---------|-------|
| **CHECK trước WATCH.** Không vào họp với team khi chưa xem board và dữ liệu của dự án đó | Vào họp tay trắng thì chỉ nghe team kể. Đã xem trước thì COO hỏi đúng chỗ đang lệch |
| **FIX là sửa quy trình, không phải sửa người** | Sửa một người thì chỉ sửa được một lần. Sửa quy trình thì cả công ty không lặp lại lỗi đó |
| **Sửa quy trình theo Poka-yoke — làm sao để không thể sai, thay vì nhắc đừng sai** | Con người luôn quên, nhất là khi bận. Xem [Poka-yoke](./coo-fix/coo-fix-handbook.md#fix--sửa-thế-nào-để-lỗi-không-lặp-lại-poka-yoke) |
| **Mọi thay đổi quy trình được Anderson duyệt ở bước DISCUSS trước khi triển khai** | Handbook là nguồn sự thật duy nhất của cả công ty. Một thay đổi chưa duyệt mà đã áp dụng sẽ tạo ra hai phiên bản quy trình |
| **Viết vào handbook trước, thông báo sau** | Theo [Playbook](https://github.com/cyberk-io/gitbook/blob/main/workflow/playbook.md) 1.1: quyết định chỉ nằm trên Telegram sẽ trôi mất |
| **Ngày nào cũng REPORT lúc 16:30, kể cả ngày không có vấn đề** | "Không có vấn đề" cũng là thông tin. Báo cáo đều đặn tạo thói quen, theo đúng tinh thần [Horenso](../03-all-team/team-communicate/communicate-handbook.md) |

---

## Contents

| Thứ tự | Folder | Bước | Nội dung cốt lõi | Trạng thái |
|:------:|--------|------|------------------|------------|
| **1** | [`coo-check/`](./coo-check/coo-check-process.md) | CHECK | `LISTEN → TRACK → SCAN`: tin nhắn khách, tiến độ file Management, delta report source code | 🟢 Đã có bản nháp |
| **2** | [`coo-watch/`](./coo-watch/coo-watch-process.md) | WATCH | `ANNOUNCE → WATCH → CORRECT` trong buổi Retrospective của các team | 🟢 Đã có bản nháp |
| **3** | [`coo-fix/`](./coo-fix/coo-fix-process.md) | FIX | `FIX → DISCUSS → DEPLOY`: sửa handbook, thảo luận & duyệt, triển khai xuống team | 🟢 Đã có bản nháp |
| **4** | [`coo-report/`](./coo-report/coo-report-process.md) | REPORT | Báo cáo cuối ngày 3 phần: Tiến độ → Hiện tượng → Giải pháp | 🟢 Đã có bản nháp |


---

## Audience

- **Đọc chương này:** COO
- **Nên biết chương này:** PO, Tech Lead *(để hiểu COO kiểm tra gì và vì sao)*, Anderson *(người duyệt thay đổi quy trình)*

---

## Links

- [Cẩm nang PO](../05-product-owner/README.md) — Quy trình PO mà COO kiểm tra
- [Cẩm nang Developer](../04-developer/README.md) — Quy trình DEV mà COO kiểm tra
- [Giao tiếp trong team — Horenso](../03-all-team/team-communicate/communicate-handbook.md) — Gốc của cách báo cáo
- [Quy trình đề xuất & duyệt handbook](../02-about-handbook/contributing-process.md) — Đường đi của một đề xuất FIX
- [Lập 4 group chat](../13-bootstrap/create-chat-groups/chat-groups-handbook.md) — COO là admin group `Devs` và `Internal` của mọi dự án

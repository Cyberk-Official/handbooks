---
type: delivery
tags: [process, project-management, workflow]
created-date: 2026-11-30
updated-date: 2026-11-30
author: neo
status: Nháp
---

# Quy trình dự Retrospective cùng team

**Người chịu trách nhiệm:** COO
**Cập nhật lần cuối:** 2026-11-30
**Trạng thái:** Nháp

## Why

Board và báo cáo cho COO biết **chuyện gì** đang xảy ra. Chỉ khi ngồi cùng team, COO mới biết **vì sao** nó xảy ra. Ở Toyota, giám đốc nhà máy không ngồi trong phòng đọc báo cáo — họ xuống xưởng (*Gemba*), đứng cạnh công nhân, nhìn tận nơi.

Buổi **Retrospective** là lúc team tự nhìn lại cách mình làm việc — nơi các vấn đề của quy trình lộ ra rõ nhất. Bước **WATCH** trong [vòng tròn một ngày của COO](../README.md) là lúc COO tham gia những buổi họp này: nhắc team thực hành quy trình mới, lắng nghe team họp và các vấn đề của team, rồi từ đó đưa ra cải tiến về quy trình.

**Khác với Toyota**, COO ở Cyberk không chỉ quan sát quy trình. COO còn **thảo luận cùng team cách giải quyết vấn đề cho khách hàng và mục tiêu delivery**, để team giao hàng đúng hạn. Vì mục tiêu cuối cùng là giao được sản phẩm và khách hài lòng — quy trình chỉ là cách để tới đó.

## Trigger

Mỗi buổi họp **Retrospective** của các team dự án, theo lịch của từng team.

---

## Flow

```mermaid
flowchart LR
    A["ANNOUNCE"] --> B["WATCH"]
    B --> C["CORRECT"]

    style A fill:#4dabf7,stroke:#333,color:#fff
    style B fill:#ffa94d,stroke:#333,color:#fff
    style C fill:#69db7c,stroke:#333,color:#000
```

---

## Roles

| Vai trò | Chịu trách nhiệm gì |
|---------|---------------------|
| **COO** | Thông báo quy trình mới cần thực hành (*Announce*), lắng nghe và ghi chú (*Watch*), chỉ ra vấn đề quy trình và thảo luận cùng team cách khắc phục, cách giải quyết vấn đề cho khách và giữ mục tiêu delivery (*Correct*) |
| **PO** | Dẫn buổi Retrospective như bình thường |
| **Team dự án** | Thực hành quy trình mới, chia sẻ thẳng thắn những gì chưa ổn |

---

## Steps

| # | Việc làm | Ai làm | Đầu ra |
|---|----------|--------|--------|
| 1 | **ANNOUNCE — Thông báo quy trình cần thực hành:** *(Trước và đầu buổi họp)* gửi team **trước buổi họp** những quy trình mới team cần thực hành *(từ bước [DEPLOY](../coo-fix/coo-fix-process.md))*, kèm link handbook. Khi buổi họp bắt đầu, hướng dẫn mọi người cách làm. Sửa được gì thì **sửa ngay cùng team** theo tinh thần *lead by example* — VD quy trình mới yêu cầu estimate theo giờ cho mỗi task → ngồi estimate một Milestone cùng cả team ngay trong buổi họp | COO | Team biết cần thực hành quy trình nào |
| 2 | **WATCH — Lắng nghe & ghi chú:** *(Trong buổi họp)* để team tự họp Retrospective, COO lắng nghe. **Ngay khi** phát hiện vấn đề mới hoặc ý tưởng cải tiến mới, ghi vào tab Operation của [Cyberk Overviews](https://docs.google.com/spreadsheets/d/1LltPRDfQwDAtt2BiXZrYwWxB_6GJZ9I6Fkrd2fqynZ4/edit?gid=859723289#gid=859723289) | COO | Ghi chú vấn đề và ý tưởng cải tiến trong tab Operation |
| 3 | **CORRECT — Chỉ ra vấn đề & thảo luận cách khắc phục:** *(Cuối buổi họp)* COO cho team biết team đang gặp vấn đề ở quy trình nào, buổi họp chưa ổn ở chỗ nào, rồi thảo luận cùng team cách khắc phục. Nếu chính quy trình không ổn khiến mọi người không thể làm theo → thảo luận biện pháp sửa quy trình, đưa sang [FIX](../coo-fix/coo-fix-process.md).<br>Cùng team thảo luận **cách giải quyết vấn đề cho khách hàng và mục tiêu delivery**: Milestone nào có nguy cơ trễ, cần làm gì để kịp hạn, cần ai hỗ trợ | COO + team | Cách khắc phục quy trình và kế hoạch giữ deadline đã thống nhất với team |

---

## Rules

| Quy tắc | Lý do |
|---------|-------|
| **Gửi thông báo trước buổi họp** | Team có thời gian đọc trước, buổi họp không mất thời gian giải thích lại từ đầu |
| **Sửa được gì thì làm mẫu và sửa ngay cùng team** | Cả team cùng biết làm ngay, có vấn đề gì cũng lộ ra ngay lập tức — thay vì mỗi người tự làm sau họp rồi mỗi người hiểu một kiểu |
| **PO dẫn họp, COO lắng nghe đến cuối buổi** | COO lên tiếng giữa chừng thì team ngại nói thật. Để team tự họp, vấn đề mới lộ ra |
| **Ghi chú ngay khi phát hiện** | Đợi họp xong mới ghi thì sẽ quên mất chi tiết |
| **Nói về quy trình, không nói về người** | Nhắc một người trước cả team làm mọi người ngại chia sẻ ở buổi sau |
| **Không đổi quy trình ngay trong buổi họp** | Biện pháp sửa quy trình phải qua [FIX](../coo-fix/coo-fix-process.md) và được duyệt. Đổi ngay tại chỗ thì mỗi team một quy trình |

---

## Exceptions

| Tình huống | Hành động |
|-----------|----------|
| Hai buổi Retrospective **trùng giờ** | Ưu tiên team đang có vấn đề trong CHECK. Team còn lại đọc tab Retrospective trong file Management sau buổi họp |
| Phát hiện vấn đề **critical** *(chắc chắn trễ, khách phàn nàn)* | Báo Anderson ngay sau buổi họp, không chờ báo cáo 16:30 |
| Team **không có quy trình mới** nào cần thực hành | Bỏ qua ANNOUNCE, vào thẳng WATCH |

---

## Checklist

- [ ] Đã gửi team quy trình mới cần thực hành trước buổi họp
- [ ] Đã cùng team làm mẫu ngay trong buổi họp những gì sửa được
- [ ] Vấn đề và ý tưởng cải tiến đã ghi vào tab Operation ngay khi phát hiện
- [ ] Cuối buổi đã chỉ ra vấn đề quy trình và thống nhất cách khắc phục với team
- [ ] Quy trình không làm theo được đã được đưa sang FIX
- [ ] Đã thống nhất với team cách giữ mục tiêu delivery cho Milestone gần nhất

---

## Links

- [Vòng tròn một ngày của COO](../README.md) — CHECK → WATCH → FIX → REPORT
- [FIX](../coo-fix/coo-fix-process.md) — nơi đi tiếp của những biện pháp sửa quy trình
- [Báo cáo cuối ngày](../coo-report/coo-report-process.md) — nơi tổng hợp những gì thấy ở WATCH

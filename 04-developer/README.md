# 💻 04 — Developer

Tài liệu dành cho **Developer** tại Cyberk. Mọi quy trình, cẩm nang và hướng dẫn dưới đây được viết cho người trực tiếp viết code.

---

## Thứ tự đọc — theo hành trình dự án

```
0. dev-source-code-git ← Quy chuẩn Git bắt buộc (CYBERK-DEV-001) — đọc trước khi commit dòng đầu tiên
        ↓
1. dev-new-repo       ← Tạo repository đúng chuẩn (ai cũng đọc được)
        ↓
2. dev-bootstrap      ← Bootstrap nền tảng: ERD, auth, admin, API (CTO viết, team đọc)
        ↓
3. dev-daily          ← Làm việc hàng ngày: board, task, daily meeting
        ↓
4. dev-tasks-logs     ← Phát sinh việc khi đang làm → tự thêm task vào Milestone đã có
        ↓
5. dev-project-offboarding ← Bàn giao code, task và quyền khi rời dự án
```

> **Ghi chú:** [dev-project-onboarding/](./dev-project-onboarding/) và [dev-daily-report/](./dev-daily-report/) đọc song song từ bước 3 trở đi.
>
> **Phát sinh yêu cầu mới khi đang code?** Báo PO — BRD do PO viết theo [quy trình Feature Request](../05-product-owner/po-feature-request/feature-request-process.md). Dev cung cấp context kỹ thuật cho PO.
>
> **Theo loại dự án:** làm program Solana thì đọc thêm [dev-solana-contract/](./dev-solana-contract/).

---

## Contents
| # | Folder | Nội dung | Ai đọc |
|---|--------|----------|--------|
| 0 | [dev-source-code-git/](./dev-source-code-git/) | Quy chuẩn Quản lý Source Code và Git — branch, commit, PR, tag, AI Agent (`CYBERK-DEV-001`) | Bắt buộc với mọi người viết code |
| 1 | [dev-new-repo/](./dev-new-repo/) | Tạo repository mới — đặt tên, cấu hình GitHub, branch protection | Bất kỳ ai |
| 2 | [dev-bootstrap/](./dev-bootstrap/) | Bootstrap dự án — ERD, auth, admin, API scaffold (3–5 ngày sau ký HĐ) | CTO viết, cả team đọc |
| 3 | [dev-daily/](./dev-daily/) | Quản lý công việc cá nhân hàng ngày — board, task, daily meeting | Developer |
| 3 | [dev-project-onboarding/](./dev-project-onboarding/) | Tham gia dự án đã có — setup local, first PR trong 24h | Developer mới vào dự án |
| 3 | [dev-daily-report/](./dev-daily-report/) | Viết Daily Report gửi khách hàng — format, ví dụ | Developer |
| 4 | [dev-tasks-logs/](./dev-tasks-logs/) | Thêm task phát sinh (user flow bị sót, Code Refactor, Research) vào Milestone đã có — không tạo Milestone mới | Developer |
| 5 | [dev-project-offboarding/](./dev-project-offboarding/) | Rời dự án — đóng gói code/task, tài liệu, kiểm chứng và chuyển quyền | Developer rời dự án |
| — | [dev-solana-contract/](./dev-solana-contract/) | Làm dự án Solana contract — Thiết kế → Spike → Build → Audit → Launch, giới hạn runtime | Lead, Dev, Reviewer của dự án Solana |

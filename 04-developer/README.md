# Developer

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
3. dev-routine        ← Daily Routine: DEMO → CODE → TEST → UPDATE
        ↓
3b. dev-test         ← Bước TEST chia nhỏ: CODE → TEST → REPORT vào tab Testcase
        ↓
4. dev-task-add       ← Phát sinh việc khi đang làm → tự thêm task vào Milestone đã có
        ↓
5. dev-project-offboarding ← Bàn giao code, task và quyền khi rời dự án
```

> **Ghi chú:** [dev-project-onboarding/](./dev-project-onboarding/dev-project-onboarding-process.md) đọc song song từ bước 3 trở đi. Daily Report gửi khách do PO viết — xem [Internal Daily](../05-product-owner/po-internal-daily/internal-daily-handbook.md#viết-daily-report-thế-nào).
>
> **Phát sinh yêu cầu mới khi đang code?** Báo PO — BRD do PO viết theo [quy trình Feature Request](../05-product-owner/po-feature-request/feature-request-process.md). Dev cung cấp context kỹ thuật cho PO.
>
> **Theo loại dự án:** làm program Solana thì đọc thêm [dev-solana-contract/](../14-contract-dev/dev-solana-contract/dev-solana-contract-process.md).

---

## Contents
| # | Folder | Nội dung | Ai đọc |
|---|--------|----------|--------|
| 0 | [dev-source-code-git/](./dev-source-code-git/dev-source-code-git-policy.md) | Quy chuẩn Quản lý Source Code và Git — branch, commit, PR, tag, AI Agent (`CYBERK-DEV-001`) | Bắt buộc với mọi người viết code |
| 1 | [dev-new-repo/](../13-bootstrap/dev-new-repo/dev-new-repo-process.md) | Tạo repository mới — đặt tên, cấu hình GitHub, branch protection | Bất kỳ ai |
| 2 | [dev-bootstrap/](../13-bootstrap/dev-bootstrap/dev-bootstrap-process.md) | Bootstrap dự án — ERD, auth, admin, API scaffold (3–5 ngày sau ký HĐ) | CTO viết, cả team đọc |
| 3 | [dev-routine/](./dev-routine/routine-process.md) | Daily Routine — làm và tự test hôm nay, demo hôm sau | Developer |
| 3 | [dev-project-onboarding/](./dev-project-onboarding/dev-project-onboarding-process.md) | Tham gia dự án đã có — setup local, first PR trong 24h | Developer mới vào dự án |
| 3 | [dev-test/](./dev-test/dev-test-process.md) | Test cho Developer — bước TEST của Daily Routine chia nhỏ: `CODE → TEST → REPORT`. Chạy test, log bug lên GitHub, report kết quả và Bug ID vào tab `Testcase` trước khi chuyển `Done` | Developer |
| 4 | [dev-task-add/](./dev-task-add/task-add-process.md) | Thêm task phát sinh (user flow bị sót, Code Refactor, Research, tách task quá 4 tiếng) vào Milestone đã có — không tạo Milestone mới | Developer |
| 5 | [dev-project-offboarding/](./dev-project-offboarding/dev-project-offboarding-process.md) | Rời dự án — đóng gói code/task, tài liệu, kiểm chứng và chuyển quyền | Developer rời dự án |
| — | [dev-solana-contract/](../14-contract-dev/dev-solana-contract/dev-solana-contract-process.md) | Làm dự án Solana contract — Thiết kế → Spike → Build → Audit → Launch, giới hạn runtime | Lead, Dev, Reviewer của dự án Solana |

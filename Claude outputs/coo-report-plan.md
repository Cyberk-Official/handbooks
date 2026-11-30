---
type: plan
tags: [plan, coo, handbook, process, project-management]
created-date: 2026-11-30
updated-date: 2026-11-30
author: neo
status: superseded
---

> **Đã thay thế (30/11/2026):** cấu trúc thực tế nằm ở `handbook/12-coo/` — vòng tròn CHECK → WATCH → FIX → REPORT. Báo cáo 1 trang hằng ngày 16:30: `12-coo/coo-report/`.

# Kế hoạch: Handbook COO — bắt đầu với `12-coo/coo-report/`

## Mục tiêu

Viết mục **12-coo** trong handbook cho vị trí COO. Trọng tâm: **quản trị và đảm bảo quy trình DEV + PO chạy đúng**. Trang đầu tiên là **COO Report** — quy trình COO kiểm tra sức khỏe quy trình của từng dự án và báo cáo lên CEO.

Cách làm (theo `AGENTS.md` + Playbook 1.7): duyệt kế hoạch → tạo template trống, duyệt cấu trúc → viết từng file, mỗi file Anderson duyệt rồi mới sang file sau. **Mỗi lần chỉ hỏi một câu.**

---

## 1. Đã đọc để viết đúng form

| Nguồn | Lấy gì |
|---|---|
| `workflow/playbook.md` v2.1 | 7 loại tài liệu, combo tối thiểu Process + Handbook, quy tắc đặt tên `[chủ-đề]-[loại].md`, checklist Phần 4, công thức 4B |
| `workflow/process-template.md`, `handbook-template.md` | Khung trang: Tại sao → Trigger → Luồng chính (mermaid) → Vai trò → Các bước (5 cột) → Quy tắc cứng + lý do → Ngoại lệ → Checklist → Liên kết |
| `05-product-owner/po-internal-daily/` | Mẫu chuẩn mới nhất (26/11): luồng 3 chữ in hoa `DEMO → CHANGE → REPORT`, giọng văn, cách link triết lý Cyberk Way |
| `coo/workflows/project-reporting.md` | Nhịp hiện tại: Dashboard + báo cáo CEO **thứ 2 hằng tuần**, review tổng hợp **ngày 1 hằng tháng**, trạng thái 🟢🟡🔴, escalate khi 🔴 |
| `coo/active-projects.md`, `coo/templates/project-detail.md` | Format dashboard dự án đang dùng (Milestones / Schedule / Risks & Issues) |
| `coo/improvements/project-scoring-framework.md` | Khung chấm 4 trụ cột — có thể dùng cho review tháng |
| `03-all-team/team-communicate/communicate-handbook.md` | Horenso: báo cáo định kỳ, phân tích không liệt kê, tin xấu báo sớm, đến kèm đề xuất |
| `00-account/team-chat-groups/` | COO là admin group `[Project] - Cyberk devs` và `Cyberk Internal` → đây là "radar" của COO |
| Quy trình DEV + PO hiện có | Các quy tắc cứng COO sẽ soát (xem mục 3) |

---

## 2. Cấu trúc đề xuất

```
handbook/12-coo/
├── README.md                         ← Mục lục chương COO (viết sau, khi có ≥ 2 folder)
└── coo-report/
    ├── README.md                     ← Mục lục + audience
    ├── coo-report-process.md         ← Process: luồng, vai trò, bước, quy tắc cứng, checklist
    ├── coo-report-handbook.md        ← Handbook: cách đọc tín hiệu trên board/group, báo cáo tốt vs tồi
    └── coo-report-example.md         ← Example: mẫu báo cáo tuần gửi CEO (tốt / chưa tốt + template trống)
```

Để sau (khi quy trình chạy ổn): `coo-report-ai-instruction/` cho AI tổng hợp báo cáo từ board + group.

Cập nhật kèm: `handbook/README.md` (cây thư mục, mục "Đọc thế nào"), `02-about-handbook/owners-reference.md` (thêm dòng COO Report).

---

## 3. Phác thảo nội dung `coo-report-process.md` (giả định — chờ chốt)

**Luồng chính:** `COLLECT → CHECK → REPORT` (+ nhánh ESCALATE khi có 🔴)

| # | Bước | COO làm gì | Đầu ra |
|---|---|---|---|
| 1 | **COLLECT** | Mở board Google Sheet từng dự án, lướt group `[Project] - Cyberk devs` và `Cyberk Internal`, GitHub Issues | Bức tranh thật của từng dự án |
| 2 | **CHECK** | Soát quy trình DEV + PO theo bảng kiểm (link tới quy tắc gốc, không copy) | Mỗi dự án một trạng thái 🟢🟡🔴 + lỗi quy trình cụ thể |
| 3 | **REPORT** | Viết báo cáo cho CEO: trạng thái, lỗi quy trình, rủi ro, việc cần CEO quyết | Báo cáo tuần |

**Bảng kiểm dự kiến — rút từ quy tắc cứng đang có:**

| Nhóm | Điểm soát | Nguồn |
|---|---|---|
| PO | Mỗi ngày làm việc có PDF + tin nhắn summary trong group devs | `po-internal-daily` |
| PO | Daily Report đầu tab sprint đủ 4 câu, vấn đề có ≥ 2 giải pháp + ngày xong | `dev-daily-report` |
| PO | Task `Doing` > 2 ngày đã bôi đỏ | `po-internal-daily` |
| PO | Yêu cầu mới ≥ 8h đi qua Feature Request, không lặng lẽ nhét vào sprint | `po-feature-request` |
| PO | Milestone có nguy cơ trễ đã báo AM trước khi gửi khách | `po-internal-daily` |
| DEV | Board = thực tế: tối đa 2 `Doing`/người, có `Done` mỗi ngày, blocker ở `Pending` có Notes | `dev-daily` |
| DEV | Branch, commit, PR đúng `CYBERK-DEV-001` | `dev-source-code-git` |
| QA | Bug nằm trên GitHub Issue, có task sửa trên board | `qa-bugs-logs` |

---

## 4. Câu hỏi cần Anderson chốt (hỏi lần lượt, mỗi lần một câu)

1. **Nhịp & người nhận:** COO Report là báo cáo tuần gửi CEO (thứ 2, trước/trong buổi COO Sync 13:30)? Có thêm bản tháng không?
2. **Kênh & nơi lưu:** Báo cáo gửi qua Telegram (group nào?) hay viết file trong `coo/`? File nào là nguồn sự thật — `coo/active-projects.md` hay file báo cáo theo tuần?
3. **Nhịp soát của COO:** COO soát quy trình mỗi ngày (vd. cuối ngày kiểm PDF đã gửi chưa) rồi tổng hợp tuần, hay chỉ soát 1 lần/tuần?
4. **COO làm gì khi thấy lỗi quy trình:** nhắc thẳng PO trong group Internal ngay, hay gom vào báo cáo? Ngưỡng nào thì escalate CEO?
5. **Người chịu trách nhiệm trang:** Brian (COO) hay Anderson?

---

## 5. Thứ tự thực hiện

1. Chốt câu hỏi mục 4 → cập nhật kế hoạch
2. Tạo template trống 4 file trong `12-coo/coo-report/` → Anderson duyệt cấu trúc
3. Viết `coo-report-process.md` → duyệt
4. Viết `coo-report-handbook.md` → duyệt
5. Viết `coo-report-example.md` → duyệt
6. Cập nhật `handbook/README.md`, `owners-reference.md`
7. Anderson commit & push

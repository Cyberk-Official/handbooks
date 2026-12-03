# 🔍 06 — QA

Tài liệu dành cho **QA** tại Cyberk. QA là người đảm bảo chất lượng sản phẩm — từ phân loại bug đến quy trình xử lý và ghi nhận.

---

## Contents

| Folder / File | Nội dung | Khi nào dùng |
|---------------|----------|--------------|
| [qa-ai-testing/](./qa-ai-testing/) | Quy trình AI testing: Scenario → Run → Report | Viết test case, chạy regression, tổng hợp kết quả |
| [qa-bugs-handling/](./qa-bugs-handling/) | Xử lý bug — phân loại severity, SLA, escalation | Khi phát hiện bug |
| [qa-bugs-logs/](./qa-bugs-logs/) | Logging bug lên GitHub Issues — format chuẩn | Khi log bug |
| [qa-bugs-report/](./qa-bugs-report/) | Báo cáo kết quả test cho khách — quy trình, template, ví dụ | Sau mỗi lần chạy test cần báo khách |
| [blameless-postmortem.md](./blameless-postmortem.md) | Quy trình Postmortem sau incident | Sau khi có sự cố lớn |

---

## Đọc theo tình huống

- **Viết test case / chạy test bằng AI** → [qa-ai-testing/](./qa-ai-testing/)
- **Vừa phát hiện bug** → [qa-bugs-handling/](./qa-bugs-handling/) — phân loại P0/P1/P2/P3 trước
- **Cần log bug lên GitHub** → [qa-bugs-logs/](./qa-bugs-logs/)
- **Chạy test xong, cần báo cáo cho khách** → [qa-bugs-report/](./qa-bugs-report/)
- **Sau incident production** → [blameless-postmortem.md](./blameless-postmortem.md)

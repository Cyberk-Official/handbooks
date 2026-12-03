# QA Bugs Report: Báo cáo QA cho khách

> **Đối tượng:** QA, AI agent làm báo cáo
> **Mục đích:** Chuẩn hoá cách làm và trình bày báo cáo kết quả test gửi khách: một nguồn nội bộ (Markdown), một bản cho khách (HTML/PDF) đúng brand Cyberk.
> **Trạng thái:** Nháp

## Tài liệu

| File / Folder | Loại | Mô tả |
|---|---|---|
| [qa-bugs-report-handbook.md](./qa-bugs-report-handbook.md) | Handbook | Quy trình từ lúc chạy test xong đến lúc gửi khách: ai làm gì, khi nào, cách viết |
| [template/theme.md](./template/theme.md) | Chuẩn trình bày | Màu, font, bố cục A4 ngang, giới hạn chữ, quy tắc ẩn thông tin nội bộ, checklist |
| [template/template.html](https://github.com/cyberk-io/gitbook/blob/main/06-qa/qa-bugs-report/template/template.html) | Template | 14 mẫu trang. Theme nằm sẵn trong file, copy ra là dùng được |
| [example/](./example/helios-qa-report-2026-12-01.md) | Ví dụ | Báo cáo Helios 1–2 Dec 2026: bản nội bộ `.md` và bản khách `.html` hoàn chỉnh |

## Đọc theo tình huống

- **Vừa chạy test xong, cần làm báo cáo** → [qa-bugs-report-handbook.md](./qa-bugs-report-handbook.md)
- **Đang dựng HTML, không chắc dùng class / màu / bố cục nào** → [template/theme.md](./template/theme.md)
- **Muốn xem báo cáo "đúng chuẩn" trông thế nào** → mở [example/helios-qa-report-2026-12-01.html](./example/helios-qa-report-2026-12-01.md) bằng Chrome

## Links

- [Phân loại bug & SLA](../qa-bugs-handling/bug-severity-sla-handbook.md): severity P0–P3 dùng trong báo cáo
- [Log bug trên GitHub](../qa-bugs-logs/): tạo ticket cho P0/P1 trước khi gửi báo cáo

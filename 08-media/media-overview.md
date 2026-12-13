---
type: media
tags: [media, overview, role, daily]
created-date: 2026-12-13
updated-date: 2026-12-13
author: anderson
status: Nháp
---

# Tổng quan team Media

**Người chịu trách nhiệm:** Media Manager (Editor Lead)
**Cập nhật lần cuối:** 2026-12-13
**Trạng thái:** Nháp

## Mục đích của team

Kể câu chuyện Cyberk làm sản phẩm như thế nào, bằng video lấy từ chính công việc hằng ngày của các team dự án.

Mỗi video đi qua đúng 4 chặng: **`HUNT → SCRIPT → PRODUCE → PUBLISH`**. Trang này trả lời ba câu: **ai làm gì**, **ai chịu trách nhiệm chặng nào**, và **một ngày của Content Writer trông ra sao**. Chi tiết từng chặng nằm trong trang Quy trình của chặng đó.

> **Quy trình có trước, người lấp dần sau.** Một người có thể kiêm nhiều việc. Nhưng ở mỗi chặng, chỉ **một** người chịu trách nhiệm.

```mermaid
flowchart LR
    S1["HUNT"] --> S2["SCRIPT"]
    S2 --> S3["PRODUCE"]
    S3 --> S4["PUBLISH"]
    S4 -.->|Bài học| S1

    style S1 fill:#ff6b6b,stroke:#333,color:#fff
    style S2 fill:#4dabf7,stroke:#333,color:#fff
    style S3 fill:#9775fa,stroke:#333,color:#fff
    style S4 fill:#69db7c,stroke:#333,color:#000
```

---

## Các vai trò

| Vai trò | Chịu trách nhiệm gì |
|---------|---------------------|
| **Content Writer** (Huy) | Săn video viral và chép text gốc (HUNT); đi lấy chuyện, viết kịch bản (SCRIPT); duyệt bản dựng (REVIEW vòng 1), đăng bài, chạy ads, rút bài học (PUBLISH) |
| **VJ** (Video Jockey) | Lên hình, quay theo kịch bản, dựng thô, đóng gói source (PRODUCE) |
| **Editor** | Lưu source lên NAS, dựng hoàn chỉnh, làm thumbnail (PRODUCE); sửa theo góp ý, export final (đầu PUBLISH) |
| **Media Manager** (Editor Lead) | Giữ nhịp cả quy trình, chịu trách nhiệm chặng PRODUCE, chốt bài học tại New Media Meeting |
| **Anna** | Duyệt video trước khi lên kênh, kiểm tra xin phép khách hàng, điền đủ tab Lịch đẩy vid, chốt đăng (REVIEW vòng 2) |
| **Anderson** (CEO) | Quyết khi video có vấn đề về hình ảnh Cyberk hoặc pháp lý; duyệt ngân sách ads |

---

## Ai chịu trách nhiệm chặng nào

Cả quy trình chỉ có **một bước duyệt**, ở đầu chặng PUBLISH, gồm hai vòng: Huy duyệt bản dựng, Anna duyệt trước khi lên kênh. **Người duyệt không phải người làm.**

| Chặng | Luồng | Người chịu trách nhiệm | Người tham gia | Đọc thêm |
|-------|-------|------------------------|----------------|----------|
| HUNT | `SCROLL → DECODE → TEXT` | Content Writer | Bất kỳ ai thả link video viral | [Quy trình](./media-hunt/hunt-process.md) |
| SCRIPT | `IDEAS → CONTENT` | Content Writer | Anderson / Marketing (thông điệp), PO dự án (chuyện thật, số liệu) | [Quy trình](./media-script/script-process.md) |
| PRODUCE | `SHOOT → PACK → EDIT` | Media Manager | VJ, Editor | [Quy trình](./media-produce/produce-process.md) |
| PUBLISH | `REVIEW → POST → BOOST` | Content Writer | Anna (duyệt cuối, chốt đăng), Editor (sửa, export final), Anderson (duyệt ngân sách ads) | [Quy trình](./media-publish/publish-process.md) |

---

## Điểm bàn giao giữa các chặng

| Từ → Đến | Bàn giao cái gì | Qua đâu |
|----------|-----------------|---------|
| HUNT → SCRIPT | Video viral `done` (giải mã + text gốc) | Tab HUNT |
| SCRIPT → PRODUCE | Kịch bản `Đã xong` + lịch quay | Tab SCRIPT + Telegram |
| VJ → Editor | Gói source; Editor lưu lên NAS `sources/` | Telegram → NAS, tab PRODUCE |
| PRODUCE → PUBLISH | Link bản dựng hoàn chỉnh để Huy duyệt | Telegram |
| Duyệt → Đăng | Video final Anna đã chốt trong NAS `social/`, hàng đã điền đủ | NAS, tab Lịch đẩy vid |
| PUBLISH → HUNT, SCRIPT | Bài học: khung kể nào hiệu quả, video chết ở giây nào | New Media Meeting |

Mọi tab nằm trong Google Sheet `Media-Team` ([mở bảng](https://docs.google.com/spreadsheets/d/1coHEhiNpW9bvqZFh3xiozlcXkS3iJjGUTVXe7DOnNFE/edit)).

> 📝 TODO: Tên group Telegram của team Media.

---

## Một ngày của Content Writer

Việc cố định mỗi ngày là **săn, tìm chuyện, viết**. Việc duyệt và đăng làm ngay khi có video tới lượt, không để dồn.

| Việc | Khi nào | Đầu ra | Xem |
|------|---------|--------|-----|
| **HUNT**: săn video | Mỗi ngày | **5 video tiềm năng** đã giải mã trong tab HUNT | [Săn video viral](./media-hunt/hunt-process.md) |
| **IDEAS**: tìm chuyện đáng kể ở Cyberk | Mỗi ngày | Idea mới trong tab `ideas` | [Viết kịch bản](./media-script/script-process.md) |
| **SCRIPT**: viết kịch bản | Mỗi ngày | Kịch bản trên Figma, tab SCRIPT `Đã xong` | [Viết kịch bản](./media-script/script-process.md) |
| **REVIEW vòng 1**: duyệt bản dựng | Khi Editor gửi link | Một danh sách góp ý có timestamp gửi Editor | [Đăng & chạy ads](./media-publish/publish-process.md) |
| **POST**: đăng video | Khi Anna chốt | Video trên kênh, đã điền Link Tik Tok | [Đăng & chạy ads](./media-publish/publish-process.md) |

Content Writer không làm dự án, nhưng phải hiểu việc các dự án đang làm: phỏng vấn anh em, xem demo, đi họp, lấy tài liệu, nhận ra cái gì đáng kể.

**Checklist cuối ngày**
- [ ] Đã săn và giải mã 5 video tiềm năng
- [ ] Đã thu thập chất liệu mới từ Cyberk
- [ ] Đã viết kịch bản
- [ ] Không có bản dựng nào chờ Huy duyệt quá 1 ngày; video Anna đã chốt đều đã đăng

---

## Links

- [Cẩm nang Team Media](./README.md)
- [Quy chuẩn NAS](./media-produce/source-management-policy.md)

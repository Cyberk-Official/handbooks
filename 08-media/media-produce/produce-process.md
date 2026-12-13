---
type: media
tags: [media, produce, process]
created-date: 2026-11-28
updated-date: 2026-12-13
author: anderson
status: Nháp
---

# PRODUCE: quay và dựng video

**Người chịu trách nhiệm:** Media Manager (Editor Lead)
**Cập nhật lần cuối:** 2026-12-13
**Trạng thái:** Nháp

## Why

Kịch bản hay vẫn có thể thành video dở nếu quay thiếu cảnh, thiếu sáng, source thất lạc, hoặc Editor dựng sai ý.

Quy trình này nối VJ và Editor thành một luồng liền mạch, từ lúc bấm máy đến lúc có **file final trên NAS**, sẵn sàng cho bước duyệt ở đầu chặng [PUBLISH](../media-publish/publish-process.md). Mục tiêu đã ghi trên tab PUBLISH: **trong tuần phải quay và dựng xong video của tuần tiếp theo**.

## Trigger

Kịch bản đã ở trạng thái `Đã xong` trong tab SCRIPT (cuối chặng [Viết kịch bản](../media-script/script-process.md)), có lịch quay trong cột *Cần kiểm tra / ghi chú*.

---

## Flow

```mermaid
flowchart LR
    A["SHOOT"] --> B["PACK"]
    B --> C["EDIT"]

    style A fill:#4dabf7,stroke:#333,color:#fff
    style B fill:#9775fa,stroke:#333,color:#fff
    style C fill:#69db7c,stroke:#333,color:#000
```

---

## Roles

**Producer** nhận kịch bản `Đã xong`, trả ra file final đáng để đăng.

Producer nhất định không:

- Quay khi kịch bản tồi. Trả lại Content Writer, không cố quay cho kịp lịch
- Quay khi trang phục, ngoại hình của VJ không ổn
- Quay khi góc máy bừa bộn hoặc khung hình tối
- Đưa output của AI vào video khi chưa tự xem lại
- Gửi duyệt một bản dựng mà chính mình thấy chưa đáng đăng

---

## Steps

Mọi cột dưới đây nằm trong Google Sheet `Media-Team` ([mở bảng](https://docs.google.com/spreadsheets/d/1coHEhiNpW9bvqZFh3xiozlcXkS3iJjGUTVXe7DOnNFE/edit)).

### 1. SHOOT

1. Kiểm tra [trang phục, ngoại hình](./produce-handbook.md#trang-phuc-khi-quay) của VJ. Không ổn thì **nhất định không quay**
2. Chọn góc máy: lấy góc đẹp nhất, dọn bàn và nền phía sau cho gọn
3. Chỉnh ánh sáng: quay ban ngày hoặc bật đèn, quay thử một đoạn để xem khung hình có sáng không
4. Quay thêm hậu trường làm b-roll
5. Ghi lại câu VO đã sửa khi quay, gửi Content Writer
6. Cập nhật sheet: thêm hàng ở tab PRODUCE (**Video**), tick **Đã quay** ở tab SCRIPT, **+1** *Số vid source chưa dựng* ở tab PUBLISH

### 2. PACK

1. VJ dựng thô, đóng gói theo [quy chuẩn NAS](./source-management-policy.md) (`source/` + dựng thô + kịch bản), bàn giao cho Editor
2. Editor lưu lên NAS `sources/YYYY-MM-DD/`
3. Cập nhật sheet: **Input Source URI** ở tab PRODUCE

### 3. EDIT

1. Dựng theo Visual và Sound của kịch bản
2. Xem lại output của AI trước khi đưa vào video
3. Làm sub: soát chính tả, đặt chữ trong safe zone của TikTok
4. Làm thumbnail: text đúng vị trí, nhân vật có biểu cảm, có logo Cyberk
5. Tự xem lại bản dựng theo tiêu chí của [bước REVIEW](../media-publish/publish-process.md)
6. Export final vào NAS `social/` đúng [chuẩn đặt tên](./source-management-policy.md)
7. Cập nhật sheet: **Thumpnail**, **Output source URI**, **Date** ở tab PRODUCE, tick **Đã dựng** ở tab SCRIPT, **−1** *Số vid source chưa dựng* ở tab PUBLISH
8. Gửi link bản dựng cho Huy và Anna qua Telegram
9. Review `Failed`: sửa theo góp ý, export đè file final, gửi lại

---

## Rules

| Quy tắc | Lý do |
|---------|-------|
| **Quay đủ mọi SCENE trong kịch bản** trước khi đóng gói | Thiếu một cảnh là phải hẹn quay lại, cả dây chuyền chờ |
| **Mọi source phải nằm trên NAS công ty, đủ 3 thành phần, đặt tên đúng chuẩn.** Không giữ source riêng trên máy cá nhân hay gửi file qua Telegram | Source mất là không dựng lại hay tái sử dụng được. Xem thêm lý do trong [quy chuẩn NAS](./source-management-policy.md) |
| **Bản dựng phải tự đạt tiêu chí của bước REVIEW trước khi gửi duyệt** | Editor và người duyệt dùng chung một bộ tiêu chí. Mỗi lần `Failed` là mất một vòng sửa và trễ lịch đăng |
| **Cập nhật sheet ngay khi xong việc** | Media Manager nhìn bảng là biết tuần sau đủ video chưa, không phải hỏi |

---

## Exceptions

| Tình huống | Hành động |
|-----------|----------|
| Tới buổi quay mới thấy một cảnh không quay được (thiếu người, đồ, địa điểm) | Quay các cảnh còn lại. Báo Content Writer ngay để sửa cảnh đó hoặc hẹn quay bù. Không tự bỏ cảnh |
| Editor không hiểu ý một SCENE | Hỏi Content Writer qua Telegram, kèm số SCENE. Không tự đoán |
| *Số vid source chưa dựng* dồn ứ, Editor không kịp dựng | Media Manager báo tại New Media Meeting, điều chỉnh lịch quay tuần sau |
| Không đủ video cho tuần sau | Media Manager báo tại New Media Meeting, kéo thêm kịch bản `Đã xong` lên quay |

---

## Links

- [Cẩm nang Quay & Dựng](./produce-handbook.md)
- [Quản lý Nguồn Media & NAS](./source-management-policy.md)
- [Chặng trước: SCRIPT](../media-script/script-process.md)
- [Chặng tiếp theo: PUBLISH](../media-publish/publish-process.md)

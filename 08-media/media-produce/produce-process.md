---
type: media
tags: [media, produce, process]
created-date: 2026-11-28
updated-date: 2026-12-08
author: anderson
status: Nháp
---

# PRODUCE: quay và dựng video

**Người chịu trách nhiệm:** Media Manager (Editor Lead)
**Cập nhật lần cuối:** 2026-11-28
**Trạng thái:** Nháp

> 📋 **Output của chặng PRODUCE:** tab **PRODUCE** trong Google Sheet `Media-Team` ([mở bảng](https://docs.google.com/spreadsheets/d/1coHEhiNpW9bvqZFh3xiozlcXkS3iJjGUTVXe7DOnNFE/edit)). Mỗi video là một hàng:
>
> | Cột | Bước | Ai điền | Điền gì |
> |-----|------|---------|---------|
> | **Video** | SHOOT | VJ | Đúng **Tên video** bên tab SCRIPT |
> | **Input Source URI** | PACK | Editor | Đường dẫn gói source trên NAS `sources/YYYY-MM-DD/...` |
> | **Thumpnail** | EDIT | Editor | Link thumbnail |
> | **Output source URI** | REVIEW (đầu PUBLISH) | Editor | Đường dẫn file final trên NAS `social/`, sau khi video được duyệt |
> | **Date** | REVIEW (đầu PUBLISH) | Editor | Ngày video final được chốt |
>
> Ngoài ra: VJ tick **Đã quay**, Editor tick **Đã dựng** ở tab SCRIPT, và cập nhật *Số vid source chưa dựng* ở tab PUBLISH (+N khi quay xong, −N khi dựng xong).

## Why

Kịch bản hay vẫn có thể thành video dở nếu quay thiếu cảnh, thiếu sáng, source thất lạc, hoặc Editor dựng sai ý.

Quy trình này nối VJ và Editor thành một luồng liền mạch, từ lúc bấm máy đến lúc có **bản dựng hoàn chỉnh**, sẵn sàng cho bước duyệt ngay trước khi đăng ở đầu chặng [PUBLISH](../media-publish/publish-process.md). Mục tiêu đã ghi trên tab PUBLISH: **trong tuần phải quay và dựng xong video của tuần tiếp theo**.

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

| Vai trò | Chịu trách nhiệm gì |
|---------|---------------------|
| **Media Manager** | Giữ nhịp chặng PRODUCE: đủ video cho tuần sau, cột *Số vid source chưa dựng* không dồn ứ |
| **VJ** | Quay theo kịch bản (*Shoot*); dựng thô, đóng gói, bàn giao cho Editor (*Pack*) |
| **Editor** | Lưu source lên NAS công ty đúng quy chuẩn (*Pack*); dựng hoàn chỉnh, gửi bản dựng (*Edit*). Ở đầu chặng PUBLISH: sửa theo góp ý, export final |

---

## Steps

### 1. SHOOT

- Đúng [trang phục](./produce-handbook.md#trang-phục-khi-quay); góc quay cố định, ưu tiên ban ngày, trong văn phòng thì thêm đèn; người nói luôn có trong khung hình
- VO: nói theo giọng mình, giữ nguyên ý; câu nào sửa thì ghi lại cho Content Writer. Riêng `[HOOK – KHÔNG ĐỔI]` nói **đúng từng chữ**
- Quay dư hậu trường và những lần quay hỏng, làm b-roll
- Thêm hàng ở tab PRODUCE, điền **Video**, tick **Đã quay**, **+1** vào *Số vid source chưa dựng*

### 2. PACK

- VJ dựng thô, đóng gói theo [quy chuẩn NAS](./source-management-policy.md) (`source/` + dựng thô + kịch bản), gửi Editor qua Telegram
- Editor lưu lên `sources/YYYY-MM-DD/`, điền **Input Source URI**

### 3. EDIT

- Dựng theo Visual và Sound của kịch bản. Dùng AI được, nhưng xem lại output trước khi đưa vào video
- Thumbnail: đúng chuẩn, có logo Cyberk, **hứa cùng một điều với hook và Tên video**; điền link vào **Thumpnail**
- Gửi link bản dựng cho Huy và Anna qua Telegram

> Xong EDIT là sang PUBLISH, không chờ ai cho phép.

---

## Rules

| Quy tắc | Lý do |
|---------|-------|
| **Quay đủ mọi SCENE trong kịch bản** trước khi đóng gói | Thiếu một cảnh là phải hẹn quay lại, cả dây chuyền chờ |
| **Mọi source phải nằm trên NAS công ty, đủ 3 thành phần, đặt tên đúng chuẩn.** Không giữ source riêng trên máy cá nhân hay gửi file qua Telegram | Source mất là không dựng lại hay tái sử dụng được. Xem thêm lý do trong [quy chuẩn NAS](./source-management-policy.md) |
| **Output của công cụ AI phải được Editor xem lại** trước khi đưa vào video | AI tìm stock footage và làm motion nhanh, nhưng dễ ra hình lệch ý hoặc trông "slop". Video gắn với tên Cyberk |
| **Câu hook nói đúng từng chữ như kịch bản** | Câu mở đầu quyết định ai ở lại, đã được viết kỹ từ trước. Các câu VO khác được nói theo giọng VJ |
| **Thumbnail và hook phải hứa cùng một điều** | Thumbnail hứa một đằng, video mở đầu một nẻo thì người xem thấy bị lừa và bấm thoát ngay |
| **Thumbnail căn lề, cỡ chữ nhất quán, có logo Cyberk** | Thumbnail cũ lệch, cỡ chữ lung tung, không có logo; người xem không nhận ra là kênh Cyberk |
| **Tab PRODUCE, cột Đã quay, Đã dựng và *Số vid source chưa dựng* phải cập nhật ngay** khi xong việc | Media Manager nhìn bảng là biết tuần sau đủ video chưa, không phải hỏi |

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
- [Chặng trước: Viết kịch bản](../media-script/script-process.md)
- [Chặng tiếp theo: Đăng & Chạy ads](../media-publish/publish-process.md)

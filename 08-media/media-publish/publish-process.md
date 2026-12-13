---
type: media
tags: [media, publish, ads, process]
created-date: 2026-11-28
updated-date: 2026-12-13
author: anderson
status: Nháp
---

# PUBLISH: duyệt, đăng và chạy ads

**Người chịu trách nhiệm:** Content Writer
**Cập nhật lần cuối:** 2026-11-28
**Trạng thái:** Nháp

## Why

Đây là **bước duyệt duy nhất** của cả quy trình, đặt ngay trước khi đăng. Đăng xong mới là nửa việc: nửa còn lại là học từ người xem, để video sau tốt hơn video trước. Các video bài giảng ở tuần 39–42 phần lớn chỉ được 200–700 view; video con mèo kể chuyện thật theo khung viral đạt **5,276 view**. Những con số như vậy chỉ có ý nghĩa khi có người đọc và mang bài học về.

Chỉ đo **3 chỉ số**:

| Chỉ số | Đo cái gì | Ngưỡng *(đề xuất, theo PAAST/VCL)* |
|--------|-----------|------------------------------------|
| **Giữ chân đầu video** (3s; Ads Manager đo 2s/6s) | Hook có giữ được người xem không | 3s ≥ 65% |
| **Completion rate** | Nhịp và câu chuyện có giữ người xem tới cuối không | ≥ 20% |
| **Save & share rate** | Video có đáng lưu lại, gửi bạn bè không | ≥ 4% |

**Ngưỡng chạy ads:** video đạt cả 3 chỉ số sau 72h đăng organic *(đề xuất)*.

## Trigger

Editor đã export final và gửi link bản dựng (cuối chặng [PRODUCE](../media-produce/produce-process.md)).

---

## Flow

```mermaid
flowchart LR
    R["REVIEW"] --> A["POST"]
    A --> B["BOOST"]

    style R fill:#ffa94d,stroke:#333,color:#fff
    style A fill:#4dabf7,stroke:#333,color:#fff
    style B fill:#69db7c,stroke:#333,color:#000
```

---

## Roles

| Vai trò | Chịu trách nhiệm gì |
|---------|---------------------|
| **Content Writer (Huy)** | Duyệt video (*Review*); đăng (*Post*); theo dõi số liệu, chạy ads, tổng hợp bài học (*Boost*) |
| **Editor** | Sửa và export lại khi Review `Failed` (xem bước EDIT của [PRODUCE](../media-produce/produce-process.md)) |
| **Anna** | Duyệt video, độc lập với Huy (*Review*) |
| **Anderson** | Quyết khi video có vấn đề về hình ảnh Cyberk hoặc pháp lý (*Review*); duyệt ngân sách ads (*Boost*) |
| **Media Manager** | Chốt bài học tại New Media Meeting (*Boost*) |

---

## Steps

Mọi cột dưới đây nằm trong Google Sheet `Media-Team` ([mở bảng](https://docs.google.com/spreadsheets/d/1coHEhiNpW9bvqZFh3xiozlcXkS3iJjGUTVXe7DOnNFE/edit)).

### 1. REVIEW

- Đảm bảo Hook: 3 giây đầu hứa một điều rõ ràng, và video giữ đúng lời hứa đó tới cuối
- Đảm bảo Thumbnail: text đúng vị trí, không bị cắt khi upload, nhân vật có biểu cảm, lời hứa hấp dẫn và liên quan trực tiếp tới Hook
- Đảm bảo Visual: hình ảnh chuyên nghiệp, sáng sủa, không tối
- Đảm bảo Nhịp: không quãng nào quá 5 giây mà không có điểm mới
- Đảm bảo Ranh giới: không chính trị, không quyền lợi người khác, không lộ thông tin khách
- Đảm bảo Xin phép: video có tên dự án, tên khách hàng, logo hay màn hình sản phẩm của khách thì khách phải duyệt trước khi đăng; ghi vào cột **permission** ở tab PUBLISH ([giải thích trạng thái](./publish-handbook.md#trang-thai-cot-permission))
- Điền cột **Review** ở tab PUBLISH: `Passed` / `Failed`; `Failed` thì gửi góp ý cho Editor

### 2. POST

- Chỉ đăng khi **Review** = `Passed` và **permission** là `K cần xin phép` hoặc `KH đã duyệt`
- File từ **Output source URI**, đúng **Kênh**, **Ngày up**; caption từ **Caption idea**, cover đúng thumbnail
- Tab PUBLISH: điền **Link Tik Tok**, **Trạng thái** = `Đã upload`

### 3. BOOST

- Xem 3 chỉ số sau 24h, 72h; sau 7 ngày điền **View (first 1 week)** ở tab PUBLISH
- Chạy ads chỉ khi đạt ngưỡng: điền bản **Kế hoạch** ở tab ADS, Anderson duyệt ngân sách, test nhỏ trước; mỗi ngày ghi một dòng **Theo dõi hằng ngày**, xét ngưỡng dừng sau 2 ngày; điền **Ads budget** ở tab PUBLISH
- Tại New Media Meeting: điền **Drop rate** (giây người xem rời đi nhiều nhất, VD `0:01`), tìm câu hoặc cảnh gây ra nó, chuyển bài học về đúng chặng (hook yếu → SCRIPT, khung kể yếu → HUNT, hình tiếng lỗi → PRODUCE)

---

## Rules

| Quy tắc | Lý do |
|---------|-------|
| **Huy và Anna duyệt độc lập, cùng một bộ tiêu chí. Cả hai đạt mới đăng** | Hai người nhìn riêng thì bắt được lỗi người kia bỏ qua. Cùng tiêu chí nên không ai phải nhớ phần của ai |
| **Video có tên dự án, khách hàng, logo hay sản phẩm của khách chỉ được đăng khi permission = `KH đã duyệt`.** `Cần xin phép`, `Chờ duyệt` thì chưa đăng; `Bị từ chối` thì không đăng | Đăng khi khách chưa đồng ý có thể vi phạm thoả thuận bảo mật và làm mất lòng tin của khách |
| **Cover, tên video, hook và content phải hứa cùng một điều** | Cover hứa một đằng, video nói một nẻo là người xem bấm thoát, thuật toán đẩy video ít đi |
| **Ads chỉ chạy cho video đạt ngưỡng, có Kế hoạch trong tab ADS, Anderson đã duyệt ngân sách, chạy qua TikTok Ads Manager** (không dùng Promote), **test nhỏ trước** | Ads không cứu được video có hook yếu. Có giả thuyết, ngân sách và ngưỡng dừng từ trước thì mới biết ads thành hay bại |
| **Mỗi video phải ra một bài học**, chuyển về đúng chặng | Không có bài học thì video sau lặp lại đúng lỗi của video trước |

---

## Exceptions

| Tình huống | Hành động |
|-----------|----------|
| Góp ý của Huy và Anna trái nhau | Hai người tự thống nhất. Vấn đề về hình ảnh Cyberk hoặc pháp lý thì hỏi Anderson quyết |
| Khách `Bị từ chối` | Không đăng. Bỏ video, hoặc trả Editor cắt hết phần dính tới khách rồi duyệt lại |
| Video đã lỡ đăng khi chưa có `KH đã duyệt` | Chuyển video sang riêng tư ngay, báo Media Manager và Anderson, rồi xin khách. Khách đồng ý thì mở lại, không thì xoá |
| Sửa quá 2 vòng vẫn chưa đạt | Mang ra New Media Meeting để cả team xem và chốt hướng sửa. Thường vấn đề nằm ở kịch bản hoặc cảnh quay, không phải ở dựng |
| Video bị nền tảng gỡ, hoặc ads bị từ chối | Báo Media Manager ngay qua Telegram, kèm lý do nền tảng đưa ra. Không tự sửa rồi đăng lại khi chưa hỏi |
| Bình luận tiêu cực, video bắt đầu thành tranh cãi | Không trả lời vội. Báo Media Manager và Anderson để thống nhất cách phản hồi |
| Ads chạm ngưỡng dừng | Dừng ads, ghi kết quả vào tab ADS. Đây không phải thất bại: giả thuyết đã được kiểm chứng |

---

## Checklist

Chỉ ghi những lỗi đã từng lọt qua thật, hoặc sai thì không sửa lại được. Mỗi lần có lỗi mới lọt qua, chốt thêm một dòng tại New Media Meeting, kèm nguồn gốc trong ngoặc.

### Trước khi đăng
- [ ] Video không dính chính trị, quyền lợi người khác, thông tin của khách
- [ ] **permission** là `K cần xin phép` hoặc `KH đã duyệt` thì mới đăng *(2026-12-13: video có tên dự án lên TikTok khi khách chưa đồng ý)*

---

## Links

- [Cẩm nang Duyệt, Đăng & Chạy ads](./publish-handbook.md)
- [Chặng trước: Quay & Dựng](../media-produce/produce-process.md)
- [Vòng lặp: Săn video viral](../media-hunt/hunt-process.md) · [Viết kịch bản](../media-script/script-process.md)

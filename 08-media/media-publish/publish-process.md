---
type: media
tags: [media, publish, ads, process]
created-date: 2026-11-28
updated-date: 2026-12-13
author: anderson
status: Nháp
---

# Quy trình đăng video và chạy ads

**Người chịu trách nhiệm:** Content Writer
**Cập nhật lần cuối:** 2026-11-28
**Trạng thái:** Nháp

> 📋 **Output của chặng PUBLISH** trên Google Sheet `Media-Team` ([mở bảng](https://docs.google.com/spreadsheets/d/1coHEhiNpW9bvqZFh3xiozlcXkS3iJjGUTVXe7DOnNFE/edit)):
> - **Tab PRODUCE:** sau khi duyệt, Editor điền **Output source URI** và **Date**.
> - **Tab Lịch đẩy vid:** mỗi video đăng là một hàng, Anna điền đủ ở vòng duyệt 2, Huy điền phần sau khi đăng: **Ngày up**, **Kênh**, **Xin phép KH**, **Trạng thái** (`Đã upload`), **Link Tik Tok**, **View (first 1 week)**, **Drop rate** (mốc người xem rời đi nhiều nhất, VD `0:01`).
> - **Tab ADS:** mỗi lần chạy ads là một bản **Kế hoạch** (mục tiêu, giả thuyết, nhắm mục tiêu, ngân sách, ngưỡng dừng, ngưỡng đạt, người bật/tắt ads, người duyệt ngân sách) và một bảng **Theo dõi hằng ngày**.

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

Editor đã gửi link bản dựng hoàn chỉnh (cuối chặng [Quay & Dựng](../media-produce/produce-process.md)).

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
| **Content Writer (Huy)** | Duyệt bản dựng sau khi Editor dựng xong (*Review vòng 1*); đăng đúng kênh, đúng lịch (*Post*); theo dõi số liệu, lên kế hoạch và chạy ads, tổng hợp bài học (*Boost*) |
| **Editor** | Sửa theo góp ý, export final vào NAS `social/` (*Review vòng 1*) |
| **Anna** | Duyệt video trước khi lên kênh, kiểm tra xin phép khách hàng, điền đủ tab Lịch đẩy vid, **chốt đăng** (*Review vòng 2*) |
| **Anderson** | Quyết khi video có vấn đề về hình ảnh Cyberk hoặc pháp lý (*Review*); duyệt ngân sách ads (*Boost*) |
| **Media Manager** | Chốt bài học tại New Media Meeting (*Boost*) |

---

## Steps

### 1. REVIEW — Duyệt video trước khi đăng

Hai vòng, hai người khác nhau. Người duyệt không phải người làm.

**Vòng 1. Duyệt bản dựng**
**Ai làm:** Content Writer (Huy) duyệt, Editor sửa · **Đầu ra:** File final trong NAS `social/`

Ngay khi Editor gửi link bản dựng, Huy xem hết video, đối chiếu với kịch bản. Hai câu hỏi đầu tiên: *3 giây đầu có đúng lời hứa của Tên video và thumbnail không?* và *có quãng nào quá 15 giây mà không có điểm mới không?* Huy **gộp mọi góp ý thành một danh sách**, mỗi ý có **timestamp + muốn sửa thành gì**, gửi Editor. Editor sửa, gửi lại. Đạt thì Editor export final vào NAS `social/` đúng [chuẩn đặt tên](../media-produce/source-management-policy.md), điền **Output source URI**, **Date**, tick **Đã dựng**, **−1** vào *Số vid source chưa dựng*, rồi báo Anna

**Vòng 2. Duyệt trước khi lên kênh**
**Ai làm:** Anna · **Đầu ra:** Hàng đã điền đủ trong tab Lịch đẩy vid, video được chốt đăng

Anna xem bản final trong NAS `social/` như một người xem lần đầu, và kiểm tra ranh giới: chính trị, quyền lợi của người khác, thông tin của khách. **Kiểm tra bắt buộc:** video có nhắc tên dự án, tên khách hàng, logo, giao diện hay màn hình sản phẩm của khách không? Điền cột **Xin phép KH**:

- `K cần xin phép`: video không dính gì tới khách → đăng được.
- `Cần xin phép`: có dính tới khách, chưa hỏi → gửi xin ngay, **chưa đăng**.
- `Chờ duyệt`: đã gửi xin, khách chưa trả lời → **chưa đăng**.
- `KH đã duyệt`: khách đồng ý bằng văn bản (email/tin nhắn), dán link vào ô ghi chú → đăng được.
- `Bị từ chối`: khách không đồng ý → **không đăng**. Bỏ video, hoặc trả Editor cắt hết phần dính tới khách rồi duyệt lại.

Anna **điền đầy đủ hàng của video trong tab Lịch đẩy vid** (Ngày up, Kênh, Xin phép KH, link xác nhận của khách nếu có). Có lỗi thì gửi lại Huy kèm timestamp; đạt thì Anna chốt và báo Huy đăng

### 2. POST — Đăng video

**Ai làm:** Content Writer (Huy) · **Đầu ra:** Video trên kênh, hàng trong tab Lịch đẩy vid

Chỉ đăng video Anna đã chốt, và **Xin phép KH** là `K cần xin phép` hoặc `KH đã duyệt`. Lấy file từ **Output source URI**. Đăng đúng **Kênh**, đúng **Ngày up** trong tab Lịch đẩy vid. Caption lấy từ **Caption idea** của kịch bản; cover dùng đúng thumbnail. Đăng xong: điền **Link Tik Tok**, **Trạng thái** = `Đã upload`

### 3. BOOST — Theo dõi, chạy ads, rút bài học

**Ai làm:** Content Writer (chạy, tổng hợp), Anderson (duyệt ngân sách), Media Manager (chốt bài học) · **Đầu ra:** View (first 1 week); kế hoạch và số liệu ads; bài học chuyển về đúng chặng

- **Theo dõi:** xem 3 chỉ số sau 24h và 72h; sau 7 ngày ghi **View (first 1 week)**
- **Chạy ads** (chỉ khi video đạt ngưỡng): điền bản Kế hoạch trong tab ADS, Anderson duyệt ngân sách, gửi video lên TikTok Ads Manager duyệt trước vài ngày. **Test nhỏ trước**, tốt thì tăng. Mỗi ngày ads chạy ghi một dòng vào bảng Theo dõi hằng ngày; xét ngưỡng dừng sau 2 ngày
- **Rút bài học** tại New Media Meeting: so 3 chỉ số với ngưỡng; mở biểu đồ retention, ghi mốc người xem rời đi nhiều nhất vào **Drop rate**, đối chiếu với câu, cảnh nào trong kịch bản. Mỗi video ra **một bài học**, chuyển về đúng chặng: hook yếu → SCRIPT; khung kể không giữ được người xem → HUNT; hình, tiếng có vấn đề → PRODUCE

> **Anna chốt xong là Huy đăng luôn,** không có bước chờ nào ở giữa.

---

## Rules

| Quy tắc | Lý do |
|---------|-------|
| **Huy duyệt bản dựng, Anna chốt đăng.** Không ai tự duyệt việc mình làm | Mỗi bước đúng một người chịu trách nhiệm. Người thứ hai nhìn bằng mắt người xem, bắt được lỗi người làm quen mắt bỏ qua |
| **Góp ý phải có timestamp + muốn sửa thành gì,** gộp thành **một danh sách** gửi Editor | Góp ý kiểu "đoạn giữa chưa ổn" bắt Editor đoán. Hai người góp ý trái nhau thì Editor không biết theo ai |
| **Video có tên dự án, khách hàng, logo hay sản phẩm của khách chỉ được đăng khi Xin phép KH = `KH đã duyệt`.** `Cần xin phép`, `Chờ duyệt` thì chưa đăng; `Bị từ chối` thì không đăng | Đăng khi khách chưa đồng ý có thể vi phạm thoả thuận bảo mật và làm mất lòng tin của khách |
| **Chỉ đăng file đã chốt**, lấy đúng từ NAS `social/` | File lấy chỗ khác dễ là bản cũ chưa sửa |
| **Cover, tên video và hook phải hứa cùng một điều** | Cover hứa một đằng, video nói một nẻo là người xem bấm thoát, thuật toán đẩy video ít đi |
| **Ads chỉ chạy cho video đạt ngưỡng, có Kế hoạch trong tab ADS, Anderson đã duyệt ngân sách, chạy qua TikTok Ads Manager** (không dùng Promote), **test nhỏ trước** | Ads không cứu được video có hook yếu. Có giả thuyết, ngân sách và ngưỡng dừng từ trước thì mới biết ads thành hay bại |
| **Mỗi video phải ra một bài học**, chuyển về đúng chặng | Không có bài học thì video sau lặp lại đúng lỗi của video trước |

---

## Exceptions

| Tình huống | Hành động |
|-----------|----------|
| Góp ý của Huy và Anna trái nhau | Anna quyết, vì Anna chốt đăng. Vấn đề về hình ảnh Cyberk hoặc pháp lý thì hỏi Anderson quyết |
| Khách `Bị từ chối` | Không đăng. Bỏ video, hoặc trả Editor cắt hết phần dính tới khách; Anna duyệt lại và đổi thành `K cần xin phép` |
| Video đã lỡ đăng khi chưa có `KH đã duyệt` | Chuyển video sang riêng tư ngay, báo Media Manager và Anderson, rồi xin khách. Khách đồng ý thì mở lại, không thì xoá |
| Sửa quá 2 vòng vẫn chưa đạt | Mang ra New Media Meeting để cả team xem và chốt hướng sửa. Thường vấn đề nằm ở kịch bản hoặc cảnh quay, không phải ở dựng |
| Video bị nền tảng gỡ, hoặc ads bị từ chối | Báo Media Manager ngay qua Telegram, kèm lý do nền tảng đưa ra. Không tự sửa rồi đăng lại khi chưa hỏi |
| Bình luận tiêu cực, video bắt đầu thành tranh cãi | Không trả lời vội. Báo Media Manager và Anderson để thống nhất cách phản hồi |
| Ads chạm ngưỡng dừng | Dừng ads, ghi kết quả vào tab ADS. Đây không phải thất bại: giả thuyết đã được kiểm chứng |

---

## Checklist

### REVIEW vòng 1 (Huy)
- [ ] 3 giây đầu đúng lời hứa của Tên video và thumbnail
- [ ] Góp ý có timestamp, gộp thành một danh sách
- [ ] File final trong NAS `social/`, Editor đã điền Output source URI và Date, đã báo Anna

### REVIEW vòng 2 (Anna)
- [ ] Không dính chính trị, quyền lợi người khác, thông tin của khách
- [ ] Đã điền **Xin phép KH**; nếu dính tới khách thì đã có `KH đã duyệt` kèm link xác nhận
- [ ] Đã điền đủ hàng trong tab Lịch đẩy vid; đã chốt và báo Huy đăng

### POST (Huy)
- [ ] Anna đã chốt; Xin phép KH là `K cần xin phép` hoặc `KH đã duyệt`
- [ ] Đúng Kênh, đúng Ngày up; caption và cover đúng
- [ ] Đã điền Link Tik Tok, Trạng thái `Đã upload`

### BOOST
- [ ] Đã xem 3 chỉ số sau 24h, 72h; đã ghi View (first 1 week)
- [ ] Nếu chạy ads: đạt ngưỡng, có Kế hoạch trong tab ADS, Anderson đã duyệt ngân sách, ghi Theo dõi hằng ngày
- [ ] Đã ghi Drop rate; mỗi video có một bài học, đã chuyển về đúng chặng

---

## Links

- [Cẩm nang Duyệt, Đăng & Chạy ads](./publish-handbook.md)
- [Chặng trước: Quay & Dựng](../media-produce/produce-process.md)
- [Vòng lặp: Săn video viral](../media-hunt/hunt-process.md) · [Viết kịch bản](../media-script/script-process.md)

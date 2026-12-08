---
type: sales
tags: [sales, process, broker, client-audit, concept-24h, proposal]
created-date: 2026-12-06
updated-date: 2026-12-08
author: anderson
status: Nháp
---

# Quy trình bán hàng

**Người chịu trách nhiệm:** Anderson
**Cập nhật lần cuối:** 2026-12-06
**Trạng thái:** Nháp

## Why

Một khách mới cần những kỹ năng khác với một dự án đã chạy: kiểm tra khách có thật không, quyết định có đầu tư làm demo không, dẫn buổi gặp đầu tiên và trình bày giá. Quy trình này giữ cả chặng đó trong tay Sales, từ lúc nhận lead tới lúc ký, rồi mới bàn giao cho PO.

## Trigger

- Một broker giới thiệu khách mới cho Cyberk.
- Khách tự liên hệ Cyberk qua website, Telegram hoặc người quen.

---

## Flow

```mermaid
flowchart LR
    A["AUDIT"] --> B["CONCEPT"]
    B --> C["MEET"]
    C --> D["PROPOSE"]

    style A fill:#4dabf7,stroke:#333,color:#fff
    style B fill:#ffa94d,stroke:#333,color:#fff
    style C fill:#69db7c,stroke:#333,color:#000
    style D fill:#9775fa,stroke:#333,color:#fff
```

---

## Roles

| Vai trò | Chịu trách nhiệm gì |
|---------|---------------------|
| **Sales** (nội bộ Cyberk) | Dẫn cả 4 bước: audit khách, xin brief, dẫn buổi gặp và buổi proposal. Là đầu mối duy nhất với khách cho tới khi ký |
| **Broker** | Giới thiệu Cyberk với khách trước khi gặp. Cho Sales biết cảm nhận của mình về khách và có nên làm demo không |
| **Anderson** | Duyệt hạng A và C ở bước AUDIT. Quyết định có làm concept không. Duyệt giá trước buổi proposal |
| **Team Asimov** | Một principal dev dẫn các agent AI build concept trong 24 giờ, hoặc chuẩn bị bản demo dựng sẵn |
| **PO** | Nhận bàn giao sau khi ký và dẫn [Kick-off](../../05-product-owner/po-kick-off/kick-off-process.md) |

---

## Steps

### 1. AUDIT — Kiểm tra khách trước khi bỏ công

**Ai làm:** Sales, Anderson duyệt hạng A và C · **Đầu ra:** Một dòng trong tab Audit. Chi tiết: [Quy trình audit khách mới](../sales-audit/audit-process.md) · **Timeline:** Trong ngày nhận lead, khoảng 30 phút

- xin brief trong nhóm chat, tra thông tin công khai về pháp nhân, vốn, ý định build và lịch sử làm việc với Cyberk. Hỏi broker cảm nhận về khách. Chấm MEDDIC sơ bộ. Xếp hạng A/B/C, rồi quyết định demo: build mới, dùng bản dựng sẵn, hay không demo

### 2. CONCEPT — Làm concept và tập trước buổi gặp

**Ai làm:** Sales, Team Asimov · **Đầu ra:** Câu hỏi SPIN. Link concept kèm Research Report, UX/UI Report, Concept Summary. Chi tiết: [Quy trình làm concept](../sales-concept/concept-process.md) · **Timeline:** 24 giờ sau khi có brief

- soạn câu hỏi SPIN từ các ô MEDDIC còn trống trong client note. Tập một lượt buổi gặp, có demo hay không. Nếu có demo, Team Asimov build 24-Hour Concept hoặc chọn bản dựng sẵn. Chuẩn bị câu trả lời cho các câu hỏi vận hành và pháp lý. Chốt lịch call

### 3. MEET — Buổi gặp đầu tiên

**Ai làm:** Sales, principal dev tham dự nếu có demo · **Đầu ra:** Lịch PROPOSE. MEDDIC cập nhật. Link và báo cáo, hoặc PRD nháp gửi khách. Chi tiết: [Quy trình buổi gặp đầu tiên](../sales-meet/meet-process.md) · **Timeline:** Tài liệu gửi trong 24 giờ sau buổi gặp

- mở đầu bằng một câu hỏi. Có demo thì để khách tự bấm thử. Không có demo thì nói nhịp làm việc và mở sản phẩm đã ship. Hỏi SPIN để lấp MEDDIC, trả lời theo Q&A playbook. Không báo giá. Kết thúc bằng lịch buổi proposal có ngày cụ thể

### 4. PROPOSE — Trình bày proposal và ký

**Ai làm:** Sales, team kỹ thuật, Anderson · **Đầu ra:** Hợp đồng đã ký. Cọc đã nhận. PO đã nhận gói bàn giao. Chi tiết: [Quy trình trình bày proposal](../sales-propose/propose-process.md) · **Timeline:** File proposal: 2 ngày làm việc sau MEET

- gửi đầu vào cho team kỹ thuật làm file proposal (quy trình nội bộ). Đọc hết file, Anderson duyệt giá, tập trình bày. Họp proposal: vấn đề, phạm vi, timeline, rồi mới giá. Khách đồng ý thì gửi email xác nhận trong ngày, ký hợp đồng, nhận cọc. Bàn giao cho PO

---

## Rules

| Quy tắc | Lý do |
|---------|-------|
| Không làm concept khi chưa xong AUDIT | Mỗi concept tốn khoảng $450 token và 24 giờ của một principal dev. Khách không có thật hoặc không có tiền thì công đó mất trắng |
| Không hứa concept với khách trước buổi MEET | Concept là bất ngờ của buổi call đầu tiên. Hứa trước thì mất hiệu ứng, và khách nào cũng sẽ đòi |
| Không công bố concept là miễn phí | Cyberk chọn khách để đầu tư. Công bố miễn phí thì Cyberk mất quyền chọn |
| Demo dựng sẵn chỉ dùng concept Cyberk tự build trước khi khách trả tiền | Khách đã trả tiền sở hữu 100% code và thiết kế. Đem bản của họ đi demo cho người khác là vi phạm cam kết |
| Bỏ brand và dữ liệu của khách cũ trước khi dùng lại bản dựng sẵn | Khách mới không được nhìn thấy sản phẩm hay tên của người khác |
| Không sang PROPOSE khi chưa rõ Economic buyer và Decision process trong MEDDIC | Demo ấn tượng chưa đủ để chốt. Không biết ai ký và họ duyệt theo bước nào thì buổi proposal dễ rơi vào khoảng trống |
| Không báo giá qua tin nhắn | Con số gửi qua chat thì khách đọc một mình, không ai giải thích, dễ sốc. Giá chỉ nói trong buổi PROPOSE |
| Sales là đầu mối duy nhất với khách cho tới khi ký | Nhiều người cùng nhắn khách thì thông tin lệch nhau, khách không biết nghe ai |
| Mọi lead đều ghi vào tab Audit, kể cả lead bị loại | Biết được vì sao loại, và broker nào thường gửi lead tốt |

---

## Exceptions

| Tình huống | Hành động |
|-----------|----------|
| Khách chưa có brief | Sales hỏi theo vài câu ngắn qua tin nhắn. AI dựng brief nháp từ câu trả lời, khách xác nhận lại |
| Khách hạng C nhưng broker khẳng định khách nghiêm túc | Anderson quyết. Ghi lý do vào tab Audit |
| Khách hỏi thẳng "có làm demo không?" trước khi gặp | Không hứa. Đề nghị một call ngắn trước, rồi mới quyết |
| Không có principal dev rảnh trong 24 giờ | Dùng bản dựng sẵn gần nhất, hoặc gặp không demo. Báo broker |
| Khách hỏi về vận hành, pháp lý (DR plan, giấy đăng ký kinh doanh) mà chưa trả lời được ngay | Ghi lại câu hỏi, trả lời bằng văn bản trong 24 giờ. Thêm câu đó vào danh sách chuẩn bị ở bước CONCEPT |
| Khách đã có source code | Chuyển sang Source Code Rescue |
| Yêu cầu nằm ngoài dịch vụ của Cyberk | Cảm ơn và dừng. Nếu biết, giới thiệu khách sang đơn vị phù hợp |

---

## Checklist

- [ ] **AUDIT:** đã có brief. Đã tra pháp nhân, vốn, ý định build, lịch sử với Cyberk. Đã hỏi broker. Đã chấm MEDDIC, có hạng A/B/C, quyết định demo và client note
- [ ] **CONCEPT:** đã có bộ câu hỏi SPIN. Concept hoặc bản dựng sẵn đã chạy, đã bỏ brand khách cũ. Đã có 3 báo cáo. Đã chuẩn bị câu trả lời vận hành và pháp lý. Đã chốt lịch call
- [ ] **MEET:** khách đã tự bấm thử demo, hoặc đã kể đủ về sản phẩm. Đã cập nhật MEDDIC trong client note. Đã gửi link, báo cáo hoặc PRD. Đã có lịch PROPOSE
- [ ] **PROPOSE:** Anderson đã duyệt giá. Khối lượng việc trình bày trước giá. Đã gửi email xác nhận và hợp đồng. Đã bàn giao cho PO

---

## Links

- Cách làm từng bước, mẫu tin nhắn: [Sổ tay bán hàng](./sales-handbook.md)
- AUDIT: [Quy trình](../sales-audit/audit-process.md) · [Sổ tay](../sales-audit/audit-handbook.md)
- CONCEPT: [Quy trình](../sales-concept/concept-process.md) · [Sổ tay](../sales-concept/concept-handbook.md)
- Tài liệu gửi khách về concept: `marketing/services/concept-24h/cyberk-concept-24h-en.pdf`
- MEET: [Quy trình](../sales-meet/meet-process.md) · [Sổ tay](../sales-meet/meet-handbook.md)
- PROPOSE: [Quy trình](../sales-propose/propose-process.md) · [Sổ tay](../sales-propose/propose-handbook.md)
- Sau khi ký: [Quy trình làm một dự án tại Cyberk](../../02-about-handbook/delivery-map/delivery-map-process.md) · [Kick-off](../../05-product-owner/po-kick-off/kick-off-process.md)
- Quy tắc "Proposal là một buổi họp": [Feature Request](../../05-product-owner/po-feature-request/feature-request-process.md)
- Dịch vụ và giá: `marketing/services/readme.md`

---
type: sales
tags: [sales, process, concept-24h, spin, demo, rehearsal]
created-date: 2026-12-06
updated-date: 2026-12-08
author: anderson
status: Nháp
---

# Quy trình làm concept cho khách

**Người chịu trách nhiệm:** Sales
**Cập nhật lần cuối:** 2026-12-06
**Trạng thái:** Nháp

## Why

Buổi gặp đầu tiên chỉ có một lần. Ở bước này Cyberk build concept cho khách đáng đầu tư, để khách thấy ý tưởng của mình chạy được ngay trong buổi gặp. Khách chưa đủ điều kiện làm concept thì ít nhất cả team cũng tập trước những gì đã chuẩn bị: câu hỏi, câu trả lời, case study.

Đây là bước thứ hai của [Quy trình bán hàng](../sales-process/sales-process.md), sau [AUDIT](../sales-audit/audit-process.md).

## Trigger

AUDIT xong: client note đã có trong `clients/<Tên>.md`, khách được xếp hạng A hoặc B.

---

## Flow

```mermaid
flowchart LR
    A["SPIN"] --> B["BUILD"]
    B --> C["REHEARSE"]

    style A fill:#4dabf7,stroke:#333,color:#fff
    style B fill:#ffa94d,stroke:#333,color:#fff
    style C fill:#69db7c,stroke:#333,color:#000
```

---

## Roles

| Vai trò | Chịu trách nhiệm gì |
|---------|---------------------|
| **Sales** | Chạy SPIN và REHEARSE. Giao việc BUILD cho Team Asimov. Chốt lịch gặp |
| **Team Asimov** | Một principal dev dẫn các agent AI build concept trong 24 giờ, hoặc chuẩn bị bản dựng sẵn. Tham dự buổi gặp nếu có demo |
| **AI** | Soạn nháp câu hỏi SPIN từ client note. Soạn nháp các câu trả lời vận hành và pháp lý |
| **Broker** | Giúp chốt lịch, giúp mời đúng người ra quyết định nếu cần |

---

## Steps

### 1. SPIN — Soạn câu hỏi từ chỗ còn trống

**Ai làm:** Sales, AI soạn nháp · **Đầu ra:** 8–10 câu hỏi, lưu trong client note · **Timeline:** 30 phút

- lấy các ô MEDDIC còn Đoán hoặc Chưa biết trong client note, biến thành câu hỏi theo SPIN. Bỏ qua câu hỏi bối cảnh vì AUDIT đã có. Thêm câu hỏi về người quyết định và quy trình duyệt

### 2. BUILD — Làm demo (chỉ hạng A)

**Ai làm:** Team Asimov · **Đầu ra:** Link concept, tài khoản demo, Research Report, UX/UI Report, Concept Summary · **Timeline:** 24 giờ

- giao Team Asimov build 24-Hour Concept từ brief và client note, hoặc chọn bản dựng sẵn rồi bỏ brand và dữ liệu khách cũ. Hạng B bỏ qua bước này

### 3. REHEARSE — Tập trước buổi gặp

**Ai làm:** Sales, principal dev · **Đầu ra:** Lịch gặp đã chốt. Q&A playbook đã duyệt. Một lượt tập 30 phút. Demo đã kiểm tra · **Timeline:** Trước giờ gặp

- soạn Q&A playbook cho khách: copy playbook mẫu cùng ngành trong `example/` nếu đã có, thêm câu hỏi riêng của khách do AI đóng vai CTO, compliance, nhà đầu tư của khách liệt kê từ brief và client note. Principal dev duyệt câu trả lời kỹ thuật. Chốt lịch, mời đủ người ra quyết định. Tập một lượt buổi gặp: Sales hỏi bộ câu SPIN, principal dev đóng vai khách hỏi vặn theo playbook, chạy demo trên link thật. Kiểm tra demo lần cuối trong vòng 1 giờ trước giờ gặp

📝 TODO: khi concept là bất ngờ, 3 báo cáo gửi khách một lần sau buổi gặp, hay gửi dần theo từng mốc giờ? Anderson chốt.

---

## Rules

| Quy tắc | Lý do |
|---------|-------|
| Chỉ BUILD cho khách hạng A đã được Anderson duyệt | Mỗi concept tốn khoảng $450 token và 24 giờ của một principal dev |
| Concept bám đúng 1–2 luồng chính trong brief | Concept để khách thấy ý tưởng của họ chạy được. Thêm tính năng khách không nhắc tới thì tốn giờ và làm khách rối |
| Bản dựng sẵn phải bỏ hết brand và dữ liệu của khách cũ | Khách mới không được nhìn thấy sản phẩm hay tên của người khác |
| Bản dựng sẵn chỉ lấy từ concept Cyberk tự build trước khi khách trả tiền | Khách đã trả tiền sở hữu 100% code và thiết kế |
| Kiểm tra demo trên link thật trong vòng 1 giờ trước buổi gặp | Demo có thể tự chết sau 24 giờ vì bot, token hay dữ liệu hết hạn mà không ai biết |
| Lịch hẹn không nhắc tới demo | Giữ bất ngờ cho buổi gặp |
| Tập một lượt trước mọi buổi gặp, có demo hay không | Câu hỏi khó nhất thường đến từ khách. Bị hỏi vặn khi tập thì không bị bất ngờ khi gặp thật |
| Mời người ra quyết định vào buổi gặp nếu đã biết người đó là ai | Demo cho người không có quyền quyết thì phải demo lại lần nữa, và mất hiệu ứng lần đầu |
| Mỗi câu trả lời về tính năng ghi rõ một trạng thái: có sẵn hôm nay, trong kế hoạch build, hay tích hợp | Khách so sánh với bên khác bằng trạng thái này. Nói mập mờ thì khách hỏi lại, và mất tin khi phát hiện ra |
| Chỉ nói con số đã đo. Chưa đo thì gọi là mục tiêu thiết kế và hứa đo trước khi ký | Một con số sai bị khách kiểm tra lại là mất cả buổi gặp |
| Không biết thì hẹn trả lời bằng văn bản kèm ngày cụ thể | Tự bịa câu trả lời kỹ thuật nguy hiểm hơn thừa nhận chưa biết |
| Lần đầu làm loại sản phẩm này thì nói ra ngay từ đầu | Khách tự phát hiện thì mất tin. Nói trước thì thành điểm minh bạch |
| Sau mỗi buổi gặp, lưu playbook ngành vào `example/` (bỏ phần riêng của khách) hoặc bổ sung vào bản đã có | Mỗi lần bid làm giàu kho câu trả lời. Khách cùng ngành tuần sau đã có sẵn phần lớn câu trả lời |

---

## Exceptions

| Tình huống | Hành động |
|-----------|----------|
| Không có principal dev rảnh trong 24 giờ | Dùng bản dựng sẵn gần nhất. Không có thì chuyển buổi gặp sang nhánh không demo, báo broker |
| Concept chưa xong trước giờ gặp | Không dời lịch khách. Gặp theo nhánh không demo, gửi concept sau buổi gặp như một bất ngờ thứ hai |
| Khách đổi brief giữa lúc build | Build tiếp theo bản cũ nếu khác biệt nhỏ. Khác biệt lớn thì Sales hỏi Anderson có build lại không |
| Demo lỗi khi kiểm tra trước giờ gặp | Principal dev sửa ngay. Không kịp thì mở bản ghi video demo đã quay khi build xong |
| Khách dời buổi gặp | Giữ demo chạy. Kiểm tra lại demo trước giờ gặp mới |
| Không biết ai là người ra quyết định | Thêm câu hỏi đó vào bộ SPIN. Không ép khách mời thêm người |
| Khách hạng B, không có demo | Bỏ qua BUILD. Vẫn làm REHEARSE: tập bộ câu hỏi, Q&A playbook và case study sẽ mở trong buổi gặp |

---

## Checklist

- [ ] **SPIN:** đã có 8–10 câu hỏi từ các ô MEDDIC còn trống, lưu trong client note
- [ ] **BUILD:** (hạng A) concept hoặc bản dựng sẵn đã chạy, đã bỏ brand khách cũ, có tài khoản demo và 3 báo cáo. Đã quay video demo dự phòng
- [ ] **REHEARSE:** đã có Q&A playbook cho khách, principal dev đã duyệt câu trả lời kỹ thuật, mỗi tính năng có trạng thái. Đã chốt lịch và mời đủ người. Đã tập một lượt buổi gặp. Đã kiểm tra demo trên link thật trong vòng 1 giờ trước giờ gặp

---

## Links

- Cách soạn câu hỏi, giao việc build, tập trước buổi gặp: [Sổ tay làm concept cho khách](./concept-handbook.md)
- Q&A playbook: [Template](./template/qa-playbook-template.md) · Playbook mẫu: [CEX](./example/cex-playbook.md)
- Bước trước: [Quy trình audit khách mới](../sales-audit/audit-process.md)
- Bước sau: [Quy trình buổi gặp đầu tiên](../sales-meet/meet-process.md) · [Sổ tay](../sales-meet/meet-handbook.md)
- Tài liệu 24-Hour Concept: `marketing/services/concept-24h/cyberk-concept-24h-en.pdf`

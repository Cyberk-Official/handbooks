---
type: sales
tags: [sales, process, proposal, pricing, contract, handover]
created-date: 2026-12-06
updated-date: 2026-12-06
author: anderson
status: Nháp
---

# Quy trình trình bày phương án và ký hợp đồng

**Người chịu trách nhiệm:** Sales
**Cập nhật lần cuối:** 2026-12-06
**Trạng thái:** Nháp

## Why

Sau buổi gặp đầu, khách đã thấy Cyberk làm được gì. Bước này biến điều đó thành một phương án khách đồng ý: làm gì, trong bao lâu, ai làm, giá bao nhiêu. Giá chỉ hợp lý khi khách thấy khối lượng việc trước, nên phương án luôn được trình bày trong một buổi họp. Ký xong, Sales bàn giao trọn vẹn cho PO để khách không phải kể lại từ đầu.

Đây là bước cuối của [Quy trình bán hàng](../sales-process/sales-process.md), sau [MEET](../sales-meet/meet-process.md).

## Trigger

MEET xong và đã có lịch buổi proposal. Client note đã rõ Economic buyer và Decision process.

---

## Flow

```mermaid
flowchart LR
    A["SCOPE"] --> B["PRICE"]
    B --> C["CONFIRM"]
    C --> D["HANDOVER"]

    style A fill:#4dabf7,stroke:#333,color:#fff
    style B fill:#ffa94d,stroke:#333,color:#fff
    style C fill:#69db7c,stroke:#333,color:#000
    style D fill:#9775fa,stroke:#333,color:#fff
```

---

## Roles

| Vai trò | Chịu trách nhiệm gì |
|---------|---------------------|
| **Sales** | Soạn phương án, dẫn buổi proposal, gửi email xác nhận, theo hợp đồng và cọc, bàn giao cho PO |
| **Principal dev** | Duyệt scope kỹ thuật, kiến trúc và ước lượng. Tham dự buổi proposal khi phương án có phần kỹ thuật khó |
| **Anderson** | Duyệt giá và mọi giảm giá trước buổi proposal. Duyệt hợp đồng |
| **AI** | Soạn nháp PRD, scope, ước lượng và tài liệu proposal bằng các skill trong `proposal/skills/` |
| **PO** | Nhận bàn giao, vào nhóm chat với khách, dẫn Kick-off |

---

## Steps

| # | Việc làm | Ai làm | Đầu ra | Timeline |
|---|----------|--------|--------|----------|
| 1 | **SCOPE — Soạn phương án:** từ client note, ghi chú buổi gặp, góp ý trên concept và PRD, chọn gói dịch vụ trong `marketing/services/`. Tạo thư mục bidding (`bun run init-bidding [tên]` trong `proposal/`). Chạy các skill define-scope, define-team, design-architecture, estimate-cost, assess-risks rồi assemble-proposal. Principal dev duyệt scope và ước lượng | Sales, AI soạn nháp, principal dev duyệt | Bản proposal nháp: vấn đề của khách, phạm vi làm và không làm, timeline, team, giá, rủi ro. Lưu trong `proposal/bidding/[tên]/` | Trong 2 ngày làm việc sau MEET |
| 2 | **PRICE — Duyệt giá và họp proposal:** Anderson duyệt giá trước buổi họp. Trong buổi họp, đi theo thứ tự: nhắc lại vấn đề của khách, phạm vi (mở lại concept nếu có), timeline và team, rồi mới tới giá. Trả lời theo Q&A playbook. Khách muốn đổi thì ghi lại, không chốt giá mới ngay trong buổi họp | Sales, Anderson duyệt giá | Khách đồng ý phương án, hoặc danh sách điều chỉnh | Buổi họp 45 phút |
| 3 | **CONFIRM — Xác nhận bằng văn bản và ký:** khách đồng ý thì gửi email xác nhận ngay trong ngày (CC Anderson): phạm vi, giá, timeline, điều khoản thanh toán. Khách reply xác nhận. Soạn hợp đồng theo `agreements/workflows/02-contracting/`, xuất hóa đơn cọc theo `agreements/workflows/03-invoicing/`. Khách muốn điều chỉnh thì sửa proposal trong 24 giờ | Sales, Anderson duyệt hợp đồng | Email khách xác nhận. Hợp đồng đã ký. Khách đã trả cọc | Email: trong ngày. Hợp đồng: trong 3 ngày làm việc |
| 4 | **HANDOVER — Bàn giao cho PO:** gửi PO gói bàn giao: client note, PRD, proposal, hợp đồng, concept và 3 báo cáo, Q&A playbook, danh sách điều đã hứa với khách. Giới thiệu PO trong nhóm chat. Cập nhật tab Audit, lưu bidding vào `archived/won/`. PO bắt đầu [Internal Planning](../../05-product-owner/po-planning/planning-process.md) rồi [Kick-off](../../05-product-owner/po-kick-off/kick-off-process.md) | Sales, PO | PO đã nhận đủ gói bàn giao. Khách đã gặp PO trong nhóm chat | Trong ngày nhận cọc |

📝 TODO: điều khoản thanh toán mặc định (tỷ lệ cọc, các mốc thanh toán). Anderson chốt, ghi vào `marketing/services/`.

---

## Rules

| Quy tắc | Lý do |
|---------|-------|
| Không gửi giá qua tin nhắn hay email trước buổi họp | Một con số gửi qua chat, khách đọc một mình, không ai giải thích, rất dễ sốc. Trong buổi họp khách thấy khối lượng việc trước khi thấy giá |
| Nói phạm vi trước, giá sau | Khách thấy rõ mình trả tiền cho cái gì thì mới thấy mức giá hợp lý |
| Giá lấy từ `marketing/services/` và phải được Anderson duyệt trước buổi họp | Một Sales tự đưa giá thì các khách cùng loại nhận giá khác nhau |
| Không giảm giá trong buổi họp. Khách mặc cả thì đề xuất bớt phạm vi trước | Giảm giá ngay làm khách nghĩ giá ban đầu không thật. Bớt phạm vi giữ được giá trị mỗi giờ làm việc |
| Phương án ghi rõ phần không làm | Khách nhớ những gì họ muốn, không nhớ những gì đã bị bỏ. Phần không làm ghi rõ thì sau này không thành tranh cãi |
| Mọi thứ đồng ý trong buổi họp phải có email xác nhận và khách reply | Lời nói trong buổi họp mỗi bên nhớ một kiểu. Email là thứ hai bên cùng đọc lại được |
| Không bắt đầu build trước khi ký hợp đồng và nhận cọc | Concept 24 giờ là khoản đầu tư có chủ đích. Mọi việc sau đó là việc khách trả tiền |
| Mọi điều đã hứa với khách nằm trong gói bàn giao | PO không biết lời hứa thì không giữ được. Khách mất tin vào cả Cyberk, không chỉ vào Sales |
| Deal thua cũng ghi lý do vào tab Audit và lưu bidding vào `archived/failed/` | Biết vì sao thua thì lần sau chuẩn bị tốt hơn |

---

## Exceptions

| Tình huống | Hành động |
|-----------|----------|
| Khách đòi gửi giá qua email trước | Đề nghị một buổi họp 30 phút: "I'd rather walk you through the scope first, so the number makes sense." Khách vẫn từ chối thì Anderson quyết |
| Khách mặc cả trong buổi họp | Ghi lại mức khách muốn. Đưa ra các phần có thể bớt. Hẹn trả lời trong 24 giờ sau khi hỏi Anderson |
| Khách muốn đổi phạm vi lớn | Sửa proposal, họp lại. Đổi nhỏ thì sửa proposal và gửi kèm email xác nhận |
| Khách im lặng sau buổi họp | Follow-up lần 1 sau 3–5 ngày, lần 2 sau 5–7 ngày nữa, lần 3 là tin nhắn đóng lại lịch sự. Không quá 3 lần. Song song hỏi broker. Mẫu tin nhắn: `proposal/skills/_knowledge/bd-playbook.md` |
| Khách cần NDA trước khi chia sẻ chi tiết | Ký NDA theo `agreements/workflows/01-confidentiality/` |
| Khách muốn dùng mẫu hợp đồng của họ | Anderson đọc và duyệt trước khi ký |
| Khách chọn bên khác | Hỏi lý do một cách lịch sự. Ghi vào tab Audit, lưu bidding vào `archived/failed/`, báo broker |
| Không có PO rảnh để nhận dự án | Báo Anderson trước buổi proposal, không sau khi ký. Timeline trong phương án phải tính theo ngày PO bắt đầu được |

---

## Checklist

- [ ] **SCOPE:** đã chọn gói dịch vụ. Proposal nháp có vấn đề của khách, phạm vi làm và không làm, timeline, team, giá, rủi ro. Principal dev đã duyệt scope và ước lượng
- [ ] **PRICE:** Anderson đã duyệt giá. Buổi họp đi phạm vi trước, giá sau. Không giảm giá ngay trong buổi họp
- [ ] **CONFIRM:** đã gửi email xác nhận trong ngày, khách đã reply. Hợp đồng đã ký. Khách đã trả cọc
- [ ] **HANDOVER:** PO đã nhận đủ gói bàn giao, gồm danh sách điều đã hứa. Đã giới thiệu PO trong nhóm chat. Đã cập nhật tab Audit và lưu bidding

---

## Links

- Cách soạn phương án, dẫn buổi họp, mẫu email: [Sổ tay trình bày phương án](./propose-handbook.md)
- Bước trước: [Quy trình buổi gặp đầu tiên](../sales-meet/meet-process.md)
- Sau khi bàn giao: [Internal Planning](../../05-product-owner/po-planning/planning-process.md) · [Kick-off](../../05-product-owner/po-kick-off/kick-off-process.md)
- Quy tắc "Proposal là một buổi họp" của PO: [Feature Request](../../05-product-owner/po-feature-request/feature-request-process.md)
- Dịch vụ và giá: `marketing/services/readme.md`
- Workspace proposal và các skill: `proposal/README.md` · `proposal/skills/registry.md`
- Hợp đồng và hóa đơn: `agreements/workflows/`

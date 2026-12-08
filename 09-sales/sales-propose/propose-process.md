---
type: sales
tags: [sales, process, proposal, pricing, contract, handover]
created-date: 2026-12-06
updated-date: 2026-12-08
author: anderson
status: Nháp
---

# Quy trình trình bày proposal và ký hợp đồng

**Người chịu trách nhiệm:** Sales
**Cập nhật lần cuối:** 2026-12-06
**Trạng thái:** Nháp

## Why

Sau buổi gặp đầu, khách đã thấy Cyberk làm được gì. Bước này biến điều đó thành một phương án khách đồng ý: làm gì, trong bao lâu, ai làm, giá bao nhiêu. Team kỹ thuật làm file proposal theo quy trình nội bộ. Sales là người hiểu khách nhất, nên Sales đưa đầu vào cho team, đọc kỹ file, và trình bày nó trong một buổi họp. Giá chỉ hợp lý khi khách thấy khối lượng việc trước. Ký xong, Sales bàn giao trọn vẹn cho PO để khách không phải kể lại từ đầu.

Đây là bước cuối của [Quy trình bán hàng](../sales-process/sales-process.md), sau [MEET](../sales-meet/meet-process.md).

> 🔒 **Quy trình làm file proposal là quy trình nội bộ, không công khai.** Team kỹ thuật phân tích yêu cầu, chốt phạm vi, kiến trúc, ước lượng và xuất file proposal trong một workspace riêng. Trang này chỉ mô tả phần việc của Sales: đưa đầu vào, nhận file, trình bày, xác nhận và bàn giao. Cần quyền truy cập workspace thì hỏi Anderson.

## Trigger

MEET xong và đã có lịch buổi proposal. Client note đã rõ Economic buyer và Decision process.

---

## Flow

```mermaid
flowchart LR
    A["PREPARE"] --> B["PRESENT"]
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
| **Sales** | Đưa đầu vào cho team làm proposal. Đọc và góp ý file. Tập và dẫn buổi proposal. Gửi email xác nhận, theo hợp đồng và cọc. Bàn giao cho PO |
| **Team kỹ thuật** (principal dev) | Làm file proposal theo quy trình nội bộ: phạm vi, kiến trúc, team, ước lượng, rủi ro. Tham dự buổi proposal khi phương án có phần kỹ thuật khó |
| **Anderson** | Duyệt giá và mọi giảm giá trước buổi proposal. Duyệt hợp đồng |
| **PO** | Nhận bàn giao, vào nhóm chat với khách, dẫn Kick-off |

---

## Steps

### 1. PREPARE — Chuẩn bị proposal

**Ai làm:** Sales, team kỹ thuật làm file, Anderson duyệt giá · **Đầu ra:** File proposal đã duyệt. Một lượt tập trình bày · **Timeline:** Đầu vào: trong ngày sau MEET. File: 2 ngày làm việc. Tập: trước buổi họp

- gửi team kỹ thuật đầu vào: client note (MEDDIC, nỗi lo của khách), ghi chú buổi gặp, góp ý của khách trên concept, PRD nếu có, gói dịch vụ dự kiến và ngân sách khách đã nói. Nhận file proposal, đọc kỹ: phạm vi viết bằng lời của khách, có phần không làm, timeline, team, giá, rủi ro. Chỗ nào khách sẽ hỏi mà file chưa trả lời thì gửi lại team sửa. Anderson duyệt giá. Tập trình bày một lượt, có người đóng vai khách mặc cả

### 2. PRESENT — Trình bày proposal

**Ai làm:** Sales, principal dev nếu cần · **Đầu ra:** Khách đồng ý phương án, hoặc danh sách điều chỉnh · **Timeline:** Buổi họp 45 phút

- buổi họp 45 phút, share màn hình file proposal. Đi theo thứ tự: nhắc lại vấn đề của khách, phạm vi (mở lại concept nếu có), timeline và team, rồi mới tới giá. Trả lời theo Q&A playbook. Khách muốn đổi hay mặc cả thì ghi lại, không chốt giá mới ngay trong buổi họp

### 3. CONFIRM — Xác nhận bằng văn bản và ký

**Ai làm:** Sales, Anderson duyệt hợp đồng · **Đầu ra:** Email khách xác nhận. Hợp đồng đã ký. Khách đã trả cọc · **Timeline:** Email: trong ngày. Hợp đồng: trong 3 ngày làm việc

- khách đồng ý thì gửi email xác nhận ngay trong ngày (CC Anderson): phạm vi, giá, timeline, điều khoản thanh toán. Khách reply xác nhận. Gửi hợp đồng và hóa đơn cọc. Khách muốn điều chỉnh thì nhờ team sửa file và gửi lại trong 24 giờ

### 4. HANDOVER — Bàn giao cho PO

**Ai làm:** Sales, PO · **Đầu ra:** PO đã nhận đủ gói bàn giao. Khách đã gặp PO trong nhóm chat · **Timeline:** Trong ngày nhận cọc

- gửi PO gói bàn giao: client note, file proposal đã ký, hợp đồng, concept và 3 báo cáo, Q&A playbook, danh sách điều đã hứa với khách và điều khách lo nhất. Giới thiệu PO trong nhóm chat. Cập nhật tab Audit. PO bắt đầu [Internal Planning](../../05-product-owner/po-planning/planning-process.md) rồi [Kick-off](../../05-product-owner/po-kick-off/kick-off-process.md)

📝 TODO: điều khoản thanh toán mặc định (tỷ lệ cọc, các mốc thanh toán). Anderson chốt, ghi vào `marketing/services/`.

---

## Rules

| Quy tắc | Lý do |
|---------|-------|
| Sales đọc hết file proposal trước khi trình bày, và trả lời được mọi dòng trong đó | Khách hỏi một dòng mà Sales không giải thích được thì khách nghi cả file |
| Không gửi file proposal hay giá qua tin nhắn, email trước buổi họp | Một con số gửi qua chat, khách đọc một mình, không ai giải thích, rất dễ sốc. Trong buổi họp khách thấy khối lượng việc trước khi thấy giá |
| Nói phạm vi trước, giá sau | Khách thấy rõ mình trả tiền cho cái gì thì mới thấy mức giá hợp lý |
| Giá phải được Anderson duyệt trước buổi họp | Một Sales tự đưa giá thì các khách cùng loại nhận giá khác nhau |
| Không giảm giá trong buổi họp. Khách mặc cả thì đề xuất bớt phạm vi trước | Giảm giá ngay làm khách nghĩ giá ban đầu không thật. Bớt phạm vi giữ được giá trị mỗi giờ làm việc |
| Sales không tự sửa phạm vi hay ước lượng trong file. Mọi thay đổi đi qua team kỹ thuật | Phạm vi và ước lượng là cam kết của team làm. Sales sửa tay thì con số không còn ai chịu trách nhiệm |
| Mọi thứ đồng ý trong buổi họp phải có email xác nhận và khách reply | Lời nói trong buổi họp mỗi bên nhớ một kiểu. Email là thứ hai bên cùng đọc lại được |
| Không bắt đầu build trước khi ký hợp đồng và nhận cọc | Concept 24 giờ là khoản đầu tư có chủ đích. Mọi việc sau đó là việc khách trả tiền |
| Mọi điều đã hứa với khách nằm trong gói bàn giao | PO không biết lời hứa thì không giữ được. Khách mất tin vào cả Cyberk, không chỉ vào Sales |
| Deal thua cũng ghi lý do vào tab Audit | Biết vì sao thua thì lần sau chuẩn bị tốt hơn |

---

## Exceptions

| Tình huống | Hành động |
|-----------|----------|
| File proposal chưa xong trước giờ họp | Báo khách sớm, dời buổi họp 1–2 ngày. Không trình bày bản nháp chưa duyệt giá |
| Khách đòi gửi file trước buổi họp | Đề nghị một buổi họp 30 phút: "I'd rather walk you through the scope first, so the number makes sense." Gửi file ngay sau buổi họp. Khách vẫn từ chối thì Anderson quyết |
| Khách mặc cả trong buổi họp | Ghi lại mức khách muốn. Đưa ra các phần có thể chuyển sang phase sau. Hẹn trả lời trong 24 giờ sau khi hỏi Anderson và team |
| Khách muốn đổi phạm vi lớn | Team sửa file, họp lại. Đổi nhỏ thì team sửa file, Sales gửi kèm email xác nhận |
| Khách hỏi câu kỹ thuật sâu về kiến trúc hay ước lượng | Principal dev trả lời nếu có mặt. Không có thì hẹn trả lời bằng văn bản trong 24 giờ |
| Khách im lặng sau buổi họp | Follow-up lần 1 sau 3–5 ngày, lần 2 sau 5–7 ngày nữa, lần 3 là tin nhắn đóng lại lịch sự. Không quá 3 lần. Song song hỏi broker |
| Khách cần NDA trước khi chia sẻ chi tiết | Hỏi Anderson, ký NDA trước buổi proposal |
| Khách muốn dùng mẫu hợp đồng của họ | Anderson đọc và duyệt trước khi ký |
| Khách chọn bên khác | Hỏi lý do một cách lịch sự. Ghi vào tab Audit, báo broker |
| Không có PO rảnh để nhận dự án | Báo Anderson trước buổi proposal, không sau khi ký. Timeline trong file phải tính theo ngày PO bắt đầu được |

---

## Checklist

- [ ] **PREPARE:** đã gửi đầu vào cho team. Đã nhận file và đọc hết, trả lời được mọi dòng. Phạm vi có phần không làm. Anderson đã duyệt giá. Đã tập trình bày một lượt
- [ ] **PRESENT:** đã đi vấn đề, phạm vi, timeline, rồi mới giá. Không giảm giá ngay trong buổi họp. Đã ghi lại mọi điều chỉnh khách muốn
- [ ] **CONFIRM:** đã gửi email xác nhận trong ngày, khách đã reply. Hợp đồng đã ký. Khách đã trả cọc
- [ ] **HANDOVER:** PO đã nhận đủ gói bàn giao, gồm danh sách điều đã hứa. Đã giới thiệu PO trong nhóm chat. Đã cập nhật tab Audit

---

## Links

- Cách đọc file, dẫn buổi họp, nói giá, mẫu email: [Sổ tay trình bày proposal](./propose-handbook.md)
- Bước trước: [Quy trình buổi gặp đầu tiên](../sales-meet/meet-process.md)
- Sau khi bàn giao: [Internal Planning](../../05-product-owner/po-planning/planning-process.md) · [Kick-off](../../05-product-owner/po-kick-off/kick-off-process.md)
- Quy tắc "Proposal là một buổi họp" của PO: [Feature Request](../../05-product-owner/po-feature-request/feature-request-process.md)
- Dịch vụ và giá: `marketing/services/readme.md`

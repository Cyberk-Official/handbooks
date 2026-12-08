---
type: sales
tags: [sales, process, first-call, demo, spin, meddic]
created-date: 2026-12-06
updated-date: 2026-12-08
author: anderson
status: Nháp
---

# Quy trình buổi gặp đầu tiên với khách

**Người chịu trách nhiệm:** Sales
**Cập nhật lần cuối:** 2026-12-06
**Trạng thái:** Nháp

## Why

Buổi gặp đầu tiên có hai việc: để khách thấy Cyberk làm được gì, và lấp những chỗ còn trống trong MEDDIC để biết có nên đi tiếp tới proposal không. Khách nói nhiều hơn Sales là dấu hiệu tốt. Buổi gặp kết thúc bằng lịch PROPOSE có ngày cụ thể, hoặc bằng một quyết định dừng rõ ràng.

Đây là bước thứ ba của [Quy trình bán hàng](../sales-process/sales-process.md), sau [CONCEPT](../sales-concept/concept-process.md).

## Trigger

CONCEPT xong: lịch gặp đã chốt, có bộ câu hỏi SPIN, Q&A playbook đã duyệt, demo đã kiểm tra (nếu có).

---

## Flow

```mermaid
flowchart LR
    A["GREET"] --> B["SHOW"]
    B --> C["LISTEN"]
    C --> D["BOOK"]

    style A fill:#4dabf7,stroke:#333,color:#fff
    style B fill:#ffa94d,stroke:#333,color:#fff
    style C fill:#69db7c,stroke:#333,color:#000
    style D fill:#9775fa,stroke:#333,color:#fff
```

---

## Roles

| Vai trò | Chịu trách nhiệm gì |
|---------|---------------------|
| **Sales** | Dẫn buổi gặp. Hỏi SPIN, trả lời theo Q&A playbook. Chốt lịch PROPOSE. Gửi tài liệu sau buổi gặp |
| **Principal dev** | Tham dự khi có demo. Trả lời câu kỹ thuật sâu mà Sales chuyển sang |
| **AI** | Ghi chú buổi gặp. Soạn nháp PRD (nhánh không demo), cập nhật MEDDIC và tin nhắn sau buổi gặp |
| **Broker** | Tham dự nếu muốn. Không trả lời thay Cyberk về kỹ thuật hay giá |

---

## Steps

### 1. GREET — Chào hỏi và mời khách kể

**Ai làm:** Sales · **Đầu ra:** Khách đã kể vấn đề và ý tưởng bằng lời của họ · **Timeline:** 5–10 phút đầu

- đây là lần đầu hai bên gặp nhau. Chào hỏi, giới thiệu ngắn những người bên Cyberk có mặt (tên và vai trò, một câu mỗi người). Không giới thiệu công ty, broker đã làm việc đó. Mời khách giới thiệu về họ, vấn đề họ gặp và ý tưởng sản phẩm

### 2. SHOW — Cho khách thấy

**Ai làm:** Sales, principal dev nếu có demo · **Đầu ra:** Khách đã tự bấm demo, hoặc đã xem sản phẩm thật · **Timeline:** 10–20 phút

- có demo thì gửi link concept vào chat, để khách tự bấm, Sales im lặng và chỉ trả lời khi được hỏi. Không demo thì nói nhịp làm việc ngày/tuần/tháng, một đầu mối PO, và mở 2–3 sản phẩm đã ship gần với bài toán của khách

### 3. LISTEN — Lắng nghe và lấp MEDDIC

**Ai làm:** Sales · **Đầu ra:** Góp ý của khách. Câu trả lời cho các ô MEDDIC. Danh sách câu hỏi còn nợ · **Timeline:** Phần lớn thời gian còn lại

- hỏi "What feels right, and what feels wrong?" (có demo). Hỏi bộ câu SPIN, ưu tiên người ra quyết định và quy trình duyệt. Trả lời câu hỏi của khách theo Q&A playbook. Câu chưa trả lời được thì ghi lại, hẹn trả lời bằng văn bản

### 4. BOOK — Chốt bước tiếp theo

**Ai làm:** Sales, AI soạn nháp · **Đầu ra:** Lịch PROPOSE. Client note cập nhật. Tin nhắn sau buổi gặp kèm link và báo cáo, hoặc PRD nháp · **Timeline:** Lịch: cuối buổi gặp. Tài liệu và câu trả lời: trong 24 giờ

- không báo giá. Chốt lịch PROPOSE có ngày giờ. Sau buổi gặp: cập nhật MEDDIC trong client note, gửi tài liệu, trả lời câu còn nợ, cập nhật playbook ngành trong `example/`

📝 TODO: 3 báo cáo của concept (Research, UX/UI, Concept Summary) gửi một lần sau buổi gặp, hay gửi dần? Anderson chốt. Đề xuất: gửi cùng tin nhắn sau buổi gặp.

📝 TODO: số ngày tối đa từ MEET tới PROPOSE. Anderson chốt.

---

## Rules

| Quy tắc | Lý do |
|---------|-------|
| Không báo giá trong buổi gặp đầu, kể cả khi khách hỏi thẳng | Khách chưa thấy khối lượng việc thì con số nào cũng có vẻ đắt. Giá nói trong buổi PROPOSE |
| Có demo thì để khách tự bấm, Sales không share màn hình thuyết trình | Khách tự khám phá thì nhớ lâu và thấy đó là sản phẩm của mình. Góp ý trên sản phẩm thật chính xác hơn góp ý trên slide |
| Không đoán câu trả lời kỹ thuật hay pháp lý. Hẹn trả lời bằng văn bản trong 24 giờ | Buổi gặp MB 11/2026: khách thích demo nhưng không ký vì câu hỏi vận hành và pháp lý không có câu trả lời rõ |
| Nói thẳng cái giá khách phải trả: một khung giờ cố định mỗi ngày | Khách không theo được nhịp này thì biết trước khi ký là tốt cho cả hai bên |
| Ghi đúng vai trò của Cyberk trong mỗi case study | Nói quá vai trò thì khách kiểm tra lại là mất tin. Ví dụ Alchemy: Cyberk chỉ làm audit |
| Kết thúc bằng lịch PROPOSE có ngày, hoặc quyết định dừng | "Để em gửi thêm thông tin" không phải bước tiếp theo. Không có ngày thì lead nguội |
| Cập nhật MEDDIC trong client note ngay trong ngày | Ghi chậm thì quên. PROPOSE cần biết ai ký và duyệt theo bước nào |
| Câu hỏi mới của khách được thêm vào playbook ngành trong `example/` | Mỗi buổi gặp làm giàu kho câu trả lời cho khách cùng ngành sau |

---

## Exceptions

| Tình huống | Hành động |
|-----------|----------|
| Demo lỗi ngay trong buổi gặp | Không sửa trước mặt khách. Mở video demo dự phòng, hẹn gửi lại link khi chạy ổn |
| Khách hỏi giá ngay đầu buổi | Hỏi lại phạm vi và ngân sách. Hẹn buổi PROPOSE: "I'd rather walk you through the scope first, so the number makes sense" |
| Người ra quyết định không có mặt | Hỏi ai sẽ quyết và theo bước nào. Mời người đó vào buổi PROPOSE. Không demo lại riêng trừ khi Anderson đồng ý |
| Khách không theo được nhịp họp hằng ngày | Nói thẳng là cách làm này có thể không hợp. Ghi vào client note. Anderson quyết có đi tiếp không |
| Khách muốn ký ngay trong buổi gặp | Vẫn chốt lịch PROPOSE sớm nhất có thể. Giá cần Anderson duyệt trước |
| Khách đã có source code | Chuyển sang gói Source Code Rescue, mở nhóm case study Tech Audit |
| Sau buổi gặp, MEDDIC cho thấy khách không đủ điều kiện | Báo Anderson. Dừng lịch sự, ghi lý do vào tab Audit, báo broker |

---

## Checklist

- [ ] **GREET:** đã chào hỏi, giới thiệu người bên Cyberk. Khách đã kể vấn đề và ý tưởng trước khi Cyberk nói về mình
- [ ] **SHOW:** khách đã tự bấm demo, hoặc đã xem 2–3 sản phẩm thật. Đã nói cái giá khách phải trả (họp mỗi ngày)
- [ ] **LISTEN:** đã hỏi bộ câu SPIN. Đã biết hoặc đã hỏi ai là người ra quyết định và quy trình duyệt. Đã ghi lại câu hỏi còn nợ
- [ ] **BOOK:** đã có lịch PROPOSE có ngày. Không báo giá. Trong 24 giờ: đã cập nhật MEDDIC, đã gửi link và báo cáo hoặc PRD nháp, đã trả lời câu còn nợ bằng văn bản, đã cập nhật playbook ngành

---

## Links

- Lời thoại, case study, câu khách hay hỏi: [Sổ tay buổi call đầu tiên](./meet-handbook.md)
- Bước trước: [Quy trình làm concept cho khách](../sales-concept/concept-process.md)
- Q&A playbook: [Template](../sales-concept/template/qa-playbook-template.md) · [Playbook mẫu](../sales-concept/example/cex-playbook.md)
- Bước sau: PROPOSE trong [Quy trình bán hàng](../sales-process/sales-process.md)
- Gói Zero to Product: `marketing/services/zero-to-product/cyberk-zero-to-product-en.pdf`

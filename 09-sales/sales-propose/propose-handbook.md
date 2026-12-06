---
type: sales
tags: [sales, handbook, proposal, pricing, contract, handover]
created-date: 2026-12-06
updated-date: 2026-12-06
author: anderson
status: Nháp
---

# Sổ tay trình bày phương án và ký hợp đồng

**Người chịu trách nhiệm:** Anderson
**Cập nhật lần cuối:** 2026-12-06
**Trạng thái:** Nháp

Khách đã gặp Cyberk, đã bấm thử concept hoặc đã kể đủ về sản phẩm, và đã đồng ý một buổi proposal. Trang này nói bạn soạn phương án thế nào, nói giá thế nào, và bàn giao cho PO thế nào. Đây là bước PROPOSE trong [Quy trình bán hàng](../sales-process/sales-process.md).

> 🔒 **Quy trình chi tiết là quy trình nội bộ, không công khai.** Các bước soạn phương án, ước lượng, hợp đồng và hóa đơn được quản lý trong workspace proposal riêng, chỉ người phụ trách được truy cập. Cần quyền truy cập thì hỏi Anderson. Trang này chỉ là sổ tay tham khảo: cách nghĩ, cách nói và mẫu tin nhắn cho buổi proposal.

---

## Chọn gói dịch vụ nào?

Bắt đầu từ bài toán của khách, không bắt đầu từ gói đắt nhất.

| Khách đang ở đâu | Gói |
|---|---|
| Có ý tưởng, cần thiết kế UX/UI trước | Product Design |
| Có thiết kế và scope rõ, cần build xong trong 30 ngày | Product Build |
| Có ý tưởng, scope còn thay đổi, muốn ra sản phẩm theo vòng lặp | Zero to Product |
| Đã có sản phẩm, cần team lâu dài | Tech Labs |
| Đã có code nhưng chạy không ổn | Source Code Rescue |

Giá và điều kiện của từng gói chỉ lấy từ file chính trong `marketing/services/`. Hai chỗ lệch nhau thì file chính đúng.

Khách đã dùng concept thì gói thường là Zero to Product: phần concept đã làm trở thành điểm bắt đầu.

---

## Viết phạm vi thế nào?

Phạm vi viết bằng lời của khách, không bằng tên module kỹ thuật. Khách đọc phải nhận ra sản phẩm của mình.

**❌ Cách tồi:**

> *"Module 3: User management (CRUD, RBAC, JWT auth)."*

Tại sao tồi: khách không biết sau khi xong họ có gì trong tay.

**✅ Cách tốt:**

> *"Your traders can sign up, pass KYC, and get approved by your ops team from the admin panel. Out of scope for this phase: social login and referral rewards."*

Tại sao tốt: khách thấy người dùng của họ làm được gì. Dòng cuối ghi rõ phần không làm, để sau này không thành tranh cãi.

Một proposal đủ có 6 phần:

1. Vấn đề của khách, bằng lời họ đã kể trong buổi gặp
2. Phạm vi làm và không làm
3. Timeline theo mốc, ví dụ design ngày 6, launch ngày 28
4. Team: ai làm, PO là đầu mối duy nhất
5. Giá và điều khoản thanh toán
6. Rủi ro và giả định: những điều khách cần cung cấp, những gì phụ thuộc bên thứ ba

AI soạn nháp được cả 6 phần bằng công cụ trong workspace proposal. Bạn đọc lại, sửa giọng theo luật viết của Cyberk (`marketing/skills/docs/writing-rules.md`), rồi gửi principal dev duyệt phạm vi và ước lượng.

---

## Dẫn buổi proposal thế nào?

Buổi họp khoảng 45 phút. Share màn hình proposal, đi theo đúng thứ tự:

| # | Phần | Thời lượng |
|---|---|---|
| 1 | Nhắc lại vấn đề của khách, hỏi "Did we get this right?" | 5 phút |
| 2 | Phạm vi: làm gì, không làm gì. Có concept thì mở lại, chỉ vào phần sẽ làm tiếp | 15 phút |
| 3 | Timeline, team, cách làm việc hằng ngày | 5 phút |
| 4 | Giá và điều khoản thanh toán | 5 phút |
| 5 | Câu hỏi của khách | 10 phút |
| 6 | Bước tiếp theo | 5 phút |

Phần 1 quan trọng hơn vẻ ngoài của nó. Khách gật đầu với vấn đề thì cũng dễ gật đầu với phạm vi giải quyết vấn đề đó.

---

## Nói giá thế nào?

Nói con số một lần, rõ ràng, rồi dừng lại. Đừng xin lỗi cho con số, đừng tự giảm trước khi khách hỏi.

**❌ Cách tồi:**

> *"So the price is around 30k, but we're flexible, we can probably do something about it…"*

Tại sao tồi: "around" và "flexible" nói với khách rằng con số chưa thật. Khách sẽ mặc cả, kể cả khi họ đã thấy hợp lý.

**✅ Cách tốt:**

> *"For the scope we just walked through, the price is $30,000, paid in [số] milestones. That covers design, development and launch, plus 30 days of bug fixes after go-live."*

Tại sao tốt: con số gắn với phạm vi vừa trình bày, và khách biết con số đó gồm những gì. Sau câu này, im lặng chờ khách nói.

---

## Khách mặc cả thì sao?

Không giảm giá trong buổi họp. Đưa khách ra lựa chọn về phạm vi, rồi hẹn trả lời.

> *"I understand. Rather than cutting the price for the same scope, we could move [phần X] to a second phase. That brings the first phase down. Let me confirm the exact numbers with Anderson and come back to you by tomorrow."*

Tại sao như vậy:

- Bớt phạm vi giữ được giá trị mỗi giờ làm việc. Giảm giá cho cùng một phạm vi làm khách nghĩ giá ban đầu không thật.
- Hẹn trả lời sau buổi họp cho bạn thời gian hỏi Anderson, và cho khách thấy con số được tính cẩn thận.

Khách hỏi "why are you more expensive than X?" thì trả lời bằng những gì khách đã thấy: concept chạy được sau 24 giờ, design và dev trong một team, demo mỗi ngày. Không nói xấu bên kia.

---

## Viết email xác nhận thế nào?

Gửi ngay trong ngày khách đồng ý, CC Anderson. Viết ngắn, chỉ những gì đã đồng ý.

> *"Hi Mark,*
>
> *Thanks for today's meeting. To confirm what we agreed:*
>
> *- Scope: as in the attached proposal (v2), including the changes we discussed: [thay đổi]*
> *- Price: $[số], paid in [số] milestones: [các mốc]*
> *- Timeline: start on [ngày], launch on [ngày]*
> *- Next step: we send the contract by [ngày]*
>
> *Could you reply to confirm? Once confirmed, we'll send the contract and the deposit invoice.*
>
> *Best,*
> *Anderson"*

Tại sao tốt: khách reply một chữ là đủ để hai bên có cùng một bản ghi. Mọi thay đổi bàn trong buổi họp đều có mặt, không ai phải nhớ.

---

## Bàn giao cho PO thế nào?

Khách đã kể câu chuyện của họ cho Sales. Họ không nên phải kể lại cho PO. Gói bàn giao gồm:

| Tài liệu | Ở đâu |
|---|---|
| Client note, gồm MEDDIC và lịch sử | `clients/[Tên].md` |
| PRD và proposal đã ký | Workspace proposal |
| Hợp đồng, hóa đơn cọc | Workspace proposal |
| Concept, tài khoản demo, 3 báo cáo | Link trong client note |
| Q&A playbook của khách | Client note |
| Những điều đã hứa với khách, kể cả hứa miệng | Viết thành danh sách trong tin nhắn bàn giao |
| Những điều khách lo nhất | Viết thành danh sách trong tin nhắn bàn giao |

Gửi PO trong nhóm nội bộ:

> "Bàn giao dự án [Tên] cho [PO]. Khách đã ký, đã cọc ngày [ngày]. Gói bàn giao ở [link]. Đã hứa với khách: (1) demo hằng ngày lúc 10h giờ Singapore, (2) gửi DR plan trước tuần 2. Khách lo nhất: chi phí vận hành sau launch. Hẹn 15 phút chiều nay để mình kể thêm."

Sau đó giới thiệu PO trong nhóm chat với khách:

> *"Hi Mark, meet Linh, your product owner from today. Linh has our full notes from every conversation, so you won't need to repeat anything. Linh will set up the kick-off with you this week."*

Bạn vẫn ở trong nhóm chat tới sau Kick-off, rồi lùi ra. Khách hỏi bạn sau đó thì chuyển câu hỏi cho PO.

---

## Khách im lặng sau buổi proposal thì sao?

Im lặng thường là bận, chưa chắc là từ chối. Follow-up tối đa 3 lần:

| Lần | Khi nào | Nội dung |
|---|---|---|
| 1 | 3–5 ngày sau buổi họp | Nhắc nhẹ, hỏi có câu hỏi gì không |
| 2 | 5–7 ngày sau lần 1 | Hỏi thẳng hơn: phạm vi, timeline hay ngân sách cần chỉnh? |
| 3 | 7 ngày sau lần 2 | Tin nhắn đóng lại lịch sự, để cửa mở |

Mẫu tin nhắn cho cả 3 lần nằm trong workspace proposal. Song song, hỏi riêng broker xem khách đang nghĩ gì.

---

## Tóm lại

| Bước | Một câu cần nhớ |
|---|---|
| Soạn phương án | Viết phạm vi bằng lời của khách, ghi rõ phần không làm. Principal dev duyệt ước lượng |
| Họp proposal | Trong một buổi họp. Vấn đề, phạm vi, rồi mới giá. Nói con số một lần rồi im lặng |
| Xác nhận | Email xác nhận trong ngày, khách reply. Không build trước khi ký và cọc |
| Bàn giao | Khách không phải kể lại cho PO. Mọi lời hứa nằm trong gói bàn giao |

---

## Links

- [Quy trình bán hàng](../sales-process/sales-process.md)
- Bước trước: [Sổ tay buổi call đầu tiên](../sales-meet/meet-handbook.md)
- Sau khi bàn giao: [Kick-off](../../05-product-owner/po-kick-off/kick-off-handbook.md)
- Dịch vụ và giá: `marketing/services/readme.md`
- Luật viết: `marketing/skills/docs/writing-rules.md`

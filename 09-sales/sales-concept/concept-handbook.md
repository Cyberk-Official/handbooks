---
type: sales
tags: [sales, handbook, concept-24h, spin, meddic, demo, rehearsal]
created-date: 2026-12-06
updated-date: 2026-12-06
author: anderson
status: Nháp
---

# Sổ tay làm concept cho khách

**Người chịu trách nhiệm:** Sales
**Cập nhật lần cuối:** 2026-12-06
**Trạng thái:** Nháp

AUDIT đã cho bạn một client note: khách là ai, có gì, còn thiếu gì. Trang này nói cách biến client note đó thành một concept chạy được và một buổi gặp đầu tiên mà khách nhớ, theo [Quy trình làm concept cho khách](./concept-process.md).

---

## Biến chỗ trống MEDDIC thành câu hỏi thế nào?

Mỗi ô MEDDIC còn Đoán hoặc Chưa biết trong client note là một điều bạn phải hỏi. SPIN là cách đặt các câu hỏi đó theo thứ tự để khách tự nói ra, thay vì cảm thấy bị phỏng vấn.

| SPIN | Hỏi để làm gì | Lấp ô MEDDIC nào |
|---|---|---|
| **S**ituation (bối cảnh) | Hiểu khách đang có gì | Bỏ qua. AUDIT đã có, hỏi lại thì khách thấy Cyberk không chuẩn bị |
| **P**roblem (vấn đề) | Khách đang vướng ở đâu | Identify pain |
| **I**mplication (hệ quả) | Vướng đó làm khách mất gì nếu để kéo dài | Identify pain, Metrics |
| **N**eed-payoff (lợi ích) | Giải được thì khách được gì | Metrics |

Hai ô Decision criteria và Decision process không nằm trong SPIN. Hỏi ở cuối buổi gặp, khi khách đã thoải mái.

**❌ Cách tồi:**

> 1. What does your company do?
> 2. What's your budget?
> 3. Who is the decision maker?

Tại sao tồi: câu 1 khách đã kể trong brief, hỏi lại là lộ việc không đọc. Câu 2 và 3 hỏi thẳng như điều tra. Khách sẽ trả lời ngắn và đề phòng.

**✅ Cách tốt:**

> 1. *(Problem)* "In your brief you mentioned traders leave after the first deposit. What do you think is stopping them?"
> 2. *(Implication)* "If that keeps going for another quarter, what does it do to your next raise?"
> 3. *(Need-payoff)* "If we fix that, what number would tell you it worked?"
> 4. *(Decision process)* "Who else will look at this with you before you decide?"

Tại sao tốt: câu 1 cho thấy bạn đã đọc brief. Câu 2 để khách tự nói ra cái giá của việc chậm trễ. Câu 3 cho bạn ô Metrics bằng chính lời của khách. Câu 4 hỏi về người quyết định một cách tự nhiên.

Cho AI soạn nháp từ client note, rồi bạn sửa lại bằng giọng của mình. Giữ 8–10 câu là đủ, buổi gặp không phải bài phỏng vấn.

---

## Build mới hay dùng bản dựng sẵn?

| Tình huống | Chọn |
|---|---|
| Cyberk đã có concept cùng loại sản phẩm (sàn giao dịch, launchpad, CRM…) và khách không cần gì quá khác | Bản dựng sẵn. Bỏ brand và dữ liệu của khách cũ, thay brand của khách mới nếu kịp |
| Sản phẩm của khách có điểm khác biệt rõ, hoặc khách hạng A đang so sánh nhiều bên | Build mới trong 24 giờ |
| Không có principal dev rảnh trong 24 giờ | Bản dựng sẵn gần nhất, hoặc gặp không demo |

Bản dựng sẵn chỉ lấy từ concept Cyberk tự build trước khi khách trả tiền, kể cả concept của khách không ký. Không bao giờ dùng code hay thiết kế của khách đã ký hợp đồng.

---

## Giao việc build cho Team Asimov thế nào?

Principal dev có 24 giờ. Mỗi giờ hỏi lại là một giờ mất.

**❌ Cách tồi:**

> "Bro, client X wants an exchange. Can you build a demo by tomorrow?"

Tại sao tồi: không có brief, không biết luồng nào quan trọng, không biết brand. Principal dev sẽ đoán, và concept sẽ giống một sàn giao dịch bất kỳ chứ không phải của khách.

**✅ Cách tốt:**

> "Concept for ABC Labs, call on Thursday 3pm.
> - Brief and client note: [link]
> - Main flows: sign up → deposit → first trade. Nothing else.
> - Brand: logo and colors attached. Their audience is retail traders in SEA.
> - What the client is worried about: users leaving after the first deposit.
> - Need by Thursday 2pm, so we have 1 hour to check."

Tại sao tốt: principal dev biết build gì, cho ai, đến khi nào, và điều gì làm khách lo. Dòng cuối chừa sẵn 1 giờ để kiểm tra demo trước buổi gặp.

---

## Chuẩn bị gì cho những câu demo không trả lời được?

Demo trả lời câu hỏi "Cyberk có làm được không?". Nhưng khách nghiêm túc sẽ hỏi tiếp về vận hành và pháp lý. Ở một buổi demo sàn giao dịch tháng 11/2026, khách rất thích bản demo nhưng không ký, vì các câu hỏi về DR plan, pháp nhân ký hợp đồng và kinh nghiệm vận hành chưa có câu trả lời ngay trong buổi gặp. Sau buổi đó team soạn lại toàn bộ câu hỏi khách có thể hỏi kèm câu trả lời: đó là [CEX playbook](./example/cex-playbook.md), playbook mẫu đầu tiên trong thư mục `example/`.

Mỗi buổi gặp có một Q&A playbook, soạn từ [template](./template/qa-playbook-template.md). Playbook gồm ba phần:

| Phần | Nội dung | Lấy từ đâu |
|---|---|---|
| Câu hỏi chung (Mục 3) | 20 câu mọi khách hay hỏi: về Cyberk, quy trình, giá và hợp đồng, kỹ thuật, kết thúc buổi gặp | Có sẵn trong template, giữ nguyên |
| Câu theo ngành (Mục 1, 4, 5, 6) | Định vị, kiến trúc, Q&A theo chủ đề, câu nên tránh | Playbook mẫu cùng ngành trong `example/`. Chưa có thì soạn mới |
| Câu riêng của khách (Mục 7) | Câu AI đóng vai khách hỏi, cộng chỗ còn trống trong client note | Soạn mới cho mỗi khách |

### Mỗi lần bid thêm một playbook

Kho `example/` lớn dần qua mỗi buổi gặp. Sau buổi gặp, Sales bỏ Mục 7 (thông tin riêng của khách), sửa những câu trả lời bị khách hỏi vặn mà chưa trôi, rồi:

- Ngành mới: lưu thành `example/<ngành>-playbook.md`.
- Ngành đã có: thêm câu hỏi mới vào playbook ngành đó.

Lần sau gặp khách cùng ngành, phần lớn câu hỏi đã có câu trả lời.

### Cho AI đóng vai khách

Đưa AI brief, client note và playbook ngành (nếu có), rồi yêu cầu:

> "Bạn là [CTO / người phụ trách compliance / nhà đầu tư] của [tên khách]. Đọc brief và client note. Liệt kê 15 câu khó nhất bạn sẽ hỏi Cyberk trước khi ký, xếp theo mức nguy hiểm cho Cyberk. Mỗi câu ghi vì sao bạn hỏi."

Chạy một lần cho mỗi vai. Gộp lại, bỏ câu trùng với playbook ngành, phần còn lại đưa vào Mục 7 của playbook. Sales soạn câu trả lời, principal dev duyệt mọi câu kỹ thuật.

### Ba trạng thái của một tính năng

Mỗi câu trả lời về tính năng ghi đúng một trạng thái:

| Trạng thái | Nghĩa |
|---|---|
| Available today | Có trong sản phẩm, mở demo được |
| In build plan | Làm trong phạm vi dự án |
| Integration | Kết nối nhà cung cấp bên thứ ba, khách tự ký hợp đồng với họ |

**❌ Cách tồi:**

> "Yes, we support futures."

Tại sao tồi: khách hiểu là có sẵn. Khi biết là chưa có, khách nghi cả những câu trả lời khác.

**✅ Cách tốt:**

> "Futures is in our build plan, not live today. We'd launch spot first, then add futures in phase two."

Tại sao tốt: khách biết chính xác cái gì có, cái gì sẽ có, và khi nào.

### Câu nên tránh

| Đừng nói | Nói thay |
|---|---|
| Con số hiệu năng chưa đo | "We size for [X] and prove it in a load test before signature" |
| "We've done this before" khi chưa làm | Nói thẳng là lần đầu, rồi nói vì sao vẫn an toàn |
| Trả lời ngay câu kỹ thuật mình không chắc | "We'll follow up in writing by [date]" |

## Vì sao phải kiểm tra demo ngay trước giờ gặp?

Demo chạy tốt lúc build xong chưa chắc còn chạy lúc gặp. Bot tạo dữ liệu có thể chết khi token đăng nhập hết hạn, dữ liệu mẫu có thể hết, một dịch vụ bên ngoài có thể đổi. Một demo sàn giao dịch của Cyberk từng có biểu đồ giá đứng yên nhiều ngày mà không ai biết, vì bot tạo thanh khoản chết đúng 24 giờ sau khi deploy.

Trong vòng 1 giờ trước buổi gặp, principal dev mở link thật, đăng nhập bằng tài khoản demo, chạy qua từng luồng chính. Lỗi thì sửa ngay, không kịp thì dùng video demo dự phòng đã quay khi build xong.

---

## Tập trước buổi gặp thế nào?

Tập một lượt khoảng 30 phút, có demo hay không. Khách hạng B không có concept thì đây là phần chuẩn bị quan trọng nhất.

1. Sales chạy đúng kịch bản buổi gặp: câu mở đầu trong playbook, mở demo hoặc case study, bộ câu hỏi SPIN.
2. Principal dev đóng vai khách, hỏi vặn bằng những câu khó nhất trong Q&A playbook, ưu tiên câu ở Mục 7 (riêng của khách).
3. Sales trả lời thành tiếng, mỗi câu khoảng 30 giây. Câu nào chưa trôi, sai trạng thái hay dùng câu nên tránh thì ghi lại và sửa trong playbook.
4. Có demo thì chạy demo trên link thật, bằng đúng tài khoản sẽ gửi khách.

Nếu đi gặp bằng tiếng Anh mà chưa quen, tập riêng 5 câu khó nhất thêm vài lần trước buổi tập chung.

Mục tiêu không phải thuộc lòng kịch bản. Mục tiêu là không có câu hỏi nào làm bạn bất ngờ lần đầu ngay trước mặt khách.

---

## Gửi lịch hẹn thế nào?

Lịch hẹn có hai việc: mời đúng người, và không làm lộ demo.

**❌ Cách tồi:**

> "Hi Mark, let's meet Thursday 3pm. We'll show you a demo we built for you!"

Tại sao tồi: lộ demo nên hết bất ngờ. Chỉ mời Mark, trong khi client note ghi Economic buyer còn chưa rõ.

**✅ Cách tốt:**

> "Hi Mark, thanks for the brief! Shall we meet Thursday 3pm (SGT) for 45 minutes? We'd like to hear more about your product and share a few ideas. If anyone else on your side will be involved in the decision, they're very welcome to join."

Tại sao tốt: "share a few ideas" đủ để khách chờ đợi mà không lộ demo. Câu cuối mời người quyết định một cách tự nhiên, không ép.

---

## Tóm lại

| Bước | Một câu cần nhớ |
|---|---|
| SPIN | Không hỏi lại điều AUDIT đã có. Mỗi câu hỏi lấp một ô MEDDIC còn trống |
| BUILD | Giao việc có brief, luồng chính, brand, nỗi lo của khách và hạn chót. Chỉ hạng A |
| REHEARSE | Soạn Q&A playbook: playbook ngành + câu riêng của khách do AI đóng vai khách hỏi. Mỗi tính năng ghi rõ trạng thái. Mời người quyết định. Tập một lượt có người hỏi vặn. Kiểm tra demo trong 1 giờ trước giờ gặp |

---

## Links

- [Quy trình làm concept cho khách](./concept-process.md)
- [Q&A playbook template](./template/qa-playbook-template.md) · Playbook mẫu: [CEX](./example/cex-playbook.md)
- Bước trước: [Sổ tay audit khách mới](../sales-audit/audit-handbook.md)
- Bước sau: [Quy trình buổi gặp đầu tiên](../sales-meet/meet-process.md) · [Sổ tay](../sales-meet/meet-handbook.md)

---
type: delivery
tags: [handbook, dev-daily, board, google-sheet]
created-date: 2026-11-26
updated-date: 2026-12-03
author: anderson
status: Nháp
---

# Internal Daily Meeting — Cẩm nang cho PO

**Người chịu trách nhiệm:** PO dự án
**Cập nhật lần cuối:** 2026-11-26
**Trạng thái:** Nháp

Mỗi ngày, PO dẫn team đi qua 3 bước `DEMO → CHANGE → REPORT`: cả team xem sản phẩm đã làm hôm qua, PO sửa board theo những gì vừa thấy, rồi gửi khách bản PDF export từ board. Trang này nói cách dẫn từng bước, các dấu hiệu cần sửa ngay trên board, và cách viết Daily Report gửi khách.

---

## Vì sao buổi DEMO phải mở sản phẩm ra xem?

Vì *"Trăm nghe không bằng một thấy"*. Chúng ta không nói "sắp xong rồi", chúng ta cho nhau thấy sản phẩm chạy được. Điều này triệt tiêu mọi hiểu lầm và đảm bảo chúng ta không bao giờ đi sai hướng quá một ngày.

Chất lượng không phải là trách nhiệm của riêng QA. Trong buổi Demo, cả team cùng đặt mình vào vị trí người dùng và trải nghiệm sản phẩm. Vấn đề được phát hiện và sửa ngay từ khi mới manh nha — mỗi tính năng trước khi đến tay khách hàng đã được chính chúng ta dùng đi dùng lại hàng chục lần.

Câu hay nghe nhất khi bỏ qua phần xem: *"Phần này mình làm, cả team biết rồi, cần gì xem nữa."* Nhưng người làm ra tính năng là người khó thấy lỗi của nó nhất. Mình biết phải bấm vào đâu, biết phải nhập gì, nên luồng nào mình thử cũng chạy. Bỏ qua phần xem là để sự chủ quan đó đi thẳng tới khách. Khách bấm theo cách khác, và lỗi lộ ra trước mặt khách thay vì trước mặt team. Vì vậy mỗi phần làm xong đều được mở ra trên sản phẩm đang chạy, để một người khác trong team bấm thử, kể cả khi nó chỉ là một nút bấm.

Demo không dừng ở luồng chạy đúng. Người dùng thật sẽ nhập sai, bấm nhầm, mất mạng giữa chừng. Mỗi tính năng khi demo, ngoài luồng chạy đúng, cả team thử thêm các trường hợp lỗi liên quan tới nó. Danh sách dưới đây là những trường hợp hay bị bỏ qua nhất:

| Nhóm | Thử gì trong buổi Demo |
|------|------------------------|
| Form & nhập liệu | Để trống rồi bấm submit · nhập sai định dạng (email thiếu `@`, số điện thoại có chữ) · nhập rất dài, có ký tự đặc biệt hoặc emoji · số âm, số `0`, số thập phân nhiều chữ số · bấm submit 2 lần liên tiếp |
| Đăng nhập & quyền | Sai mật khẩu · tài khoản không tồn tại · link quên mật khẩu đã hết hạn · session hết hạn khi đang thao tác · mở thẳng URL của trang cần đăng nhập |
| Mạng & server | Tắt mạng giữa chừng · server trả lỗi hoặc timeout: có thông báo không, bấm lại được không · mạng chậm: có trạng thái loading không |
| Dữ liệu | Danh sách rỗng · danh sách rất dài · reload trang giữa lúc đang điền form · bấm nút back của trình duyệt |
| Ví & giao dịch | Số dư không đủ · từ chối ký trên ví · ví đang ở sai chain · giao dịch pending lâu hoặc failed · lệnh bị sàn từ chối |
| Thiết bị | Mở trên điện thoại · xoay ngang màn hình · trình duyệt khác (Safari, Chrome) |

Không cần thử hết cả bảng cho mọi tính năng. Tính năng đăng nhập thì thử nhóm Đăng nhập. Tính năng rút tiền thì thử nhóm Ví & giao dịch và Mạng & server. Trường hợp nào chưa xử lý thì lên board thành task ở bước Change.

Cách tồi:

```
Shota: "Hôm qua em làm xong phần TP/SL rồi anh, chiều em push."
PO: "Ok, next."
```

Tại sao tồi: Cả team chỉ nghe Shota nói là xong, chưa ai thấy nó chạy thế nào. Hai ngày sau khách dùng thử và phát hiện lỗi.

Cách tốt:

```
Shota mở staging, đặt một lệnh Limit có TP/SL, kéo SL trên chart.
Kate: "Kéo SL xuống dưới giá entry mà vẫn cho đặt — cái này phải chặn."
PO ghi lại: bug [P1] cho Milestone Lighter Platform Integration.
```

Tại sao tốt: Lỗi bị bắt ngay trên sản phẩm, trong 1 phút, trước khi khách nhìn thấy.

---

## Sau buổi DEMO, cần sửa gì trên board?

Buổi Demo luôn sinh ra việc: một màn hình cần sửa, một luồng còn thiếu, một bug vừa thấy. Nếu những việc đó chỉ nằm trong đầu PO hoặc trong tin nhắn, board sẽ không còn đúng với thực tế.

Sau mỗi buổi Demo, PO đi qua board với 3 việc:

- Luôn cập nhật task mới nhất lên board. Việc mới phát hiện trong buổi Demo lên tab sprint trong ngày. Bug mới thì chụp ảnh, đưa thẳng lên GitHub Issue, rồi tạo task sửa cho đúng bug đó.
- Bỏ các tasks đã outdate. Task không còn đúng với sản phẩm hiện tại thì bỏ, đừng để board phình ra bằng những việc không ai làm nữa.
- Task mới, kể cả task sửa bug, luôn đầy đủ thông tin: đủ 8 cột, đúng Board Rule *(xem [Cẩm nang Board](../po-board-create/board-create-handbook.md))*.

Rồi điều chỉnh các task đang có cho hợp lý: task trễ thì đổi Expected done date, người quá tải thì chuyển bớt, việc không kịp tuần này thì đưa sang sprint sau với ngày cụ thể.

Cách tồi:

```
PO nhắn riêng Shota: "Nhớ fix cái SL nhé."
Board không đổi gì.
```

Tại sao tồi: Việc không lên board thì không có Estimate, QA cũng không biết để test lại. Khách đọc PDF không biết team đã thấy lỗi này.

Một lỗi hay gặp khác: cả buổi họp xong mà không ai đụng vào board, vì ai cũng đã biết việc của mình. Task xong vẫn để `Doing`, việc mới nằm trong đầu PO. Khách chỉ thấy bản PDF, và nếu PDF hôm nay giống hệt hôm qua thì khách hiểu là team không làm gì, dù thực tế cả team vừa có một ngày làm việc tốt. Hai ba ngày như vậy là khách bắt đầu hỏi dồn, rồi nghĩ team lười.

Cách tốt:

```
Sau Demo, PO thêm 2 dòng vào sprint_2:
  Lighter Platform Integration | [P1] Block stop-loss below entry price | Shota | Todo | 0% | 2 | 2026-11-19
  Lighter Platform Integration | QA: retest TP/SL drag on chart          | Kate  | Todo | 0% | 1 | 2026-11-20
Task "Leverage presets" của Shota dời Expected done date sang thứ 5.
```

Tại sao tốt: Board phản ánh đúng những gì vừa thấy trong buổi Demo. Bản PDF gửi khách hôm nay đã có cả bug và kế hoạch sửa.

### Đọc board mỗi sáng thế nào?

PO mở tab sprint ra mỗi sáng — 10 giây biết:
- Còn bao nhiêu task `Todo`? (chưa ai bắt đầu)
- Task `Doing` nào kéo dài bất thường? (đang nghẽn)
- Số task `Done` có đang tăng? (team đang tiến triển)

Nếu thứ 4 mà chưa có task nào `Done` — sprint đang có vấn đề. Không cần ai nói, board tự nói.

Thứ 2 có 8 task `Todo`, chưa task nào `Doing` hay `Done`. Đến thứ 5 còn 2 `Todo`, 3 `Doing`, 3 `Done`. Sprint này đang ổn.

Một sprint khác, đến thứ 5 có 1 `Todo`, 7 `Doing`, 0 `Done`. Bảy task đang làm dở mà chưa cái nào xong, nên gần như chắc chắn sprint này trễ.

### Những dấu hiệu cần sửa ngay trên board

Ở mỗi buổi Change, PO nhìn board tìm 4 dấu hiệu dưới đây. Gặp dấu hiệu nào thì sửa ngay trong buổi đó:

- **Task treo `Doing` > 2 ngày liên tục** — Task quá lớn cần breakdown, hoặc bị block mà không báo. PO bôi đỏ dòng task đó ngay ở bước Change.
- Task tạo ra không có Estimate, Expected done date, Milestone.
- **Task không gắn Milestone** — không ai biết nó thuộc tính năng nào, không verify được scope.
- Todo bị Abandoned, không có ai làm, hoặc có quá nhiều / quá ít Todo.

> Các dấu hiệu phải nhìn cả tuần mới thấy *(task treo từ tuần này qua tuần khác, cả tuần không có task `Done`, một người gánh team...)* được cả team tự soi ở buổi [Retrospective](../../03-all-team/team-retrospective/retrospective-handbook.md#tự-soi-mình-bằng-các-dấu-hiệu-quản-lý-dự-án-chưa-tốt) cuối sprint.

### Chuẩn bị sprint tiếp theo

Ở buổi họp thứ 5 – thứ 6, sau bước Change, PO mở sẵn tab sprint tuần tới: kiểm tra đã có đủ task chưa, estimate chưa, assign chưa. Việc chưa kịp xong của tuần này cũng chuyển sang đây, với ngày cụ thể.

---

## Viết Daily Report thế nào?

Khách không ngồi trong buổi Demo. Thứ khách nhận được mỗi ngày là **bản PDF export từ tab sprint**, với Daily Report ở đầu trang và bảng tiến độ bên dưới, cùng một tin nhắn summary ngắn. Daily Report viết tốt thì khách yên tâm. Viết mơ hồ thì tối nào khách cũng nhắn hỏi.

Daily Report trả lời **4 câu hỏi cố định**, luôn đúng thứ tự. Dự án đã launch thì thêm **Production Metrics** ngay sau câu 1:

```
1. What we completed       — Team đã làm xong những gì?
   Production Metrics      — (nếu đã launch)
2. What we're stuck on     — Đang gặp vấn đề gì?
3. Options                 — Có những giải pháp nào?
4. What we chose and why   — Chọn giải pháp nào, tại sao?
```

Câu 1 cho khách thấy tiến độ. Ba câu sau cho khách thấy team đang suy nghĩ thế nào. Khách đọc được vấn đề cùng các phương án và lý do chọn, thì khi cần quyết, khách quyết được ngay trong ngày thay vì phải hẹn một buổi họp.

Daily Report viết bằng **tiếng Anh**, vì người đọc là khách. Mẫu đầy đủ của từng phần nằm ở [Internal Daily — Mẫu](./internal-daily-example.md).

### 1. What we completed — Liệt kê cụ thể từng việc

Mở đầu bằng **một dòng tiến độ** của Milestone đang chạy: xong bao nhiêu %, đúng hay chậm so với kế hoạch. **% tiến độ = trung bình cột Progress của các task trong Milestone** — cùng cách COO đọc board ở bước [CHECK](../../12-coo/coo-check/coo-check-process.md), nên con số PO báo khách và con số COO thấy luôn khớp nhau. Đúng hay chậm kế hoạch thì so với Expected done date của Milestone.

Sau đó liệt kê việc đã xong kể từ báo cáo trước. Mỗi dòng là **một task đã chuyển sang `Done`**, đúng tên task trên board, là thứ khách mở sản phẩm ra là thấy. Vấn đề hôm trước đã giải quyết thì ghi ở đây.

```
❌ Tồi:
- Worked on frontend
- Fixed some bugs
Project is progressing well

✅ Tốt:
Lighter Platform Integration: 80% done, on track for the Nov 20 release
- Mainnet trading on Lighter: market orders, rate limits, real order book depth
- New trading UI wired to live data: order book, order ticket, positions
- Smoke test passed for account creation, deposit, internal transfer
```

*"Worked on frontend"* — frontend có 50 component, làm cái nào? *"Fixed some bugs"* — bug nào? *"Progressing well"* — so với cái gì? Khách đọc xong vẫn phải nhắn hỏi PO.

> Câu 1 chỉ đúng khi member log đủ việc trên board — mỗi việc làm trong ngày là một task có tên, kể cả task phát sinh *(xem [Dev Tasks Logs](../../04-developer/dev-tasks-logs/dev-tasks-logs-handbook.md))*. Board thiếu việc thì Daily Report cũng thiếu.

### Production Metrics — Khi dự án đã launch

Sau launch, khách không chỉ hỏi *"dev xong bao nhiêu %"* — khách cần biết sản phẩm **đang sống thế nào**. PO lấy **snapshot cuối ngày hôm trước** của 3 nhóm số, mỗi số ghi rõ nguồn:

| Nhóm | Số liệu | Nguồn |
|------|---------|-------|
| **Users** | Active / Total / New today | Firebase, Mixpanel… |
| **Business** | Revenue / Transactions *(hoặc KPI chính của dự án)* | Stripe, dashboard nội bộ… |
| **Bugs** | Open *(theo mức độ)* / Fixed / Total từ ngày launch | GitHub Issues |

Chưa lấy được số thì ghi `Awaiting data`, không bỏ trống, không đoán. *"Users tăng"*, *"Doanh thu tốt"* không phải số liệu.

**Biến động bất thường** — users giảm hơn 20%, doanh thu tụt, bug critical tăng — là một vấn đề: đưa lên câu 2 và tìm giải pháp như mọi vấn đề khác.

### 2. What we're stuck on — Phần quan trọng nhất

Mở board ra tìm: dòng bôi đỏ *(task `Doing` quá 2 ngày)*, task `Pending`, task sắp tới Expected done date mà Progress còn thấp. Gần như ngày nào cũng có ít nhất một thứ đáng viết. *"No risks so far"* thường có nghĩa là chưa nhìn kỹ board.

Mỗi vấn đề có:
- **Mức độ:** Critical / High / Medium / Low
- **Ảnh hưởng** tới người dùng hoặc ngày bàn giao, bằng con số nếu có
- **Ngày thứ mấy** nếu là vấn đề hôm trước chưa giải quyết
- **Việc khách cần làm** nếu vấn đề phụ thuộc khách *(VD: Waiting for Jon to provide the Google dev account — day 3)*

```
❌ Tồi:
- Có một số vấn đề về performance
- Chưa có risk gì đáng kể

✅ Tốt:
- HIGH: Withdraw from Lighter back to Koto doesn't work yet. Lighter has no
  direct route back. Impact: users can move funds in but not out.
```

Viết vấn đề thật, kể cả khi đó là tin xấu. Mục vấn đề để trống cả tuần vì sợ khách lo, rồi đến ngày bàn giao Milestone trễ 3 ngày và khách nghe tin lần đầu, thì mất niềm tin rất khó lấy lại. Khách chấp nhận được một vấn đề khi biết sớm.

> **Vấn đề biến mất khỏi report không có nghĩa là biến mất khỏi dự án.** Chưa giải quyết thì nêu lại, ghi rõ ngày thứ mấy.

### 3. Options — Cho khách thấy team đã cân nhắc

Mỗi vấn đề có **ít nhất 2 giải pháp**, đánh A, B, C, mỗi giải pháp kèm **cái giá**: mất bao lâu, tốn gì, ảnh hưởng gì. Một giải pháp duy nhất thì khách không biết team có nghĩ tới cách khác không. Giải pháp không có cái giá thì khách không tự so được.

**"Chờ" cũng là một giải pháp** — đưa vào danh sách để khách thấy cái giá của việc không làm gì.

```
❌ Tồi:
- Fix the bug
- Ask the client

✅ Tốt:
- A. Wait for Lighter to support the return route. No date from Lighter.
- B. Route funds through the Mayan Swift bridge, reusing our gas sponsorship. About 1 day of work.
- C. Release Lighter on Nov 20 with deposit only, add withdraw later.
```

### 4. What we chose and why — Quyết định có lý do

Ghi giải pháp đã chọn, **lý do**, **người làm** và **ngày xong**. Không có ngày thì không có cam kết. Lý do nằm ngay cạnh quyết định, để khách hiểu vì sao không chọn cách khác. Giải pháp cần khách duyệt *(tốn thêm chi phí, đổi scope)* thì ghi rõ khách cần trả lời trước ngày nào.

```
❌ Tồi:
- We will handle it.

✅ Tốt:
- B. Users can't be stuck with funds they can't withdraw, and B fits before
  the Nov 20 release. Dennis starts today, Kate tests it tomorrow.
```

### Next steps đi đâu?

Daily Report **không có mục Next Steps**. Kế hoạch đã nằm trên board: mỗi task có Expected done date, và bảng task nằm ngay dưới Daily Report trong cùng bản PDF. Viết lại danh sách đó chỉ làm report dài thêm và dễ lệch với board. Kế hoạch nào thay đổi vì một vấn đề thì ghi ở câu 4 kèm ngày mới, rồi sửa Expected done date trên board cho khớp.

### Dùng AI viết nháp Daily Report

Đưa cho AI tab sprint đã cập nhật, ghi chú buổi Demo và Daily Report hôm trước, kèm [AI Instruction Daily Report](./daily-report-ai-instruction/daily-report-instruction.md). AI ra bản nháp đúng 4 câu, PO đọc lại trước khi export.

Lỗi hay gặp nhất khi dùng AI: **copy nguyên câu hướng dẫn vào report** — kiểu *"Use generic descriptions like 'worked on frontend'"* nằm chình ình trong PDF gửi khách. Luôn đọc lại từng dòng: dòng nào không phải là một task, một vấn đề hay một quyết định có thật thì xoá.

### Tin nhắn summary gửi kèm PDF

Tin nhắn summary không lặp lại cả bản PDF. Nó là 3–5 dòng để khách đọc trên điện thoại là biết hôm nay có gì quan trọng, và có cần mở PDF ra xem kỹ không. Gửi mỗi file PDF thì khách phải mở ra mới biết có gì, mà đọc trên điện thoại nhiều khi khách không mở. Summary dài 3 đoạn, có lời chào và lời kết như email, thì khách đọc lướt rồi bỏ qua đúng câu quan trọng.

> 📖 Mẫu Daily Report, Production Metrics và tin nhắn summary: xem [Internal Daily — Mẫu](./internal-daily-example.md)

---

## Tóm lại

| Câu hỏi | Trả lời |
|---------|---------|
| Buổi họp để làm gì? | Xem sản phẩm hôm qua, sửa board cho đúng, gửi khách báo cáo từ board |
| DEMO show gì? | Sản phẩm đang chạy — không phải code, không phải lời kể |
| CHANGE làm gì? | Cập nhật task mới nhất, bỏ task outdate, điều chỉnh task cho hợp lý, viết Daily Report |
| Daily Report có gì? | Dòng tiến độ (trung bình Progress của Milestone) + 4 câu: đã xong, vấn đề, giải pháp, chọn & tại sao. Đã launch thì thêm Production Metrics. Không có Next steps |
| REPORT gửi gì? | PDF export từ tab sprint + tin nhắn summary 3–5 dòng |
| Khi nào soi dấu hiệu quản lý chưa tốt? | Mỗi buổi Change: 4 dấu hiệu nhìn thấy ngay trên board. Dấu hiệu theo tuần: cả team tự soi ở Retrospective |
| Khi nào chuẩn bị sprint tới? | Buổi họp thứ 5 – thứ 6 |

---

## Links

- [Quy trình Internal Daily](./internal-daily-process.md) — Luồng `DEMO → CHANGE → REPORT`, quy tắc cứng, checklist
- [Internal Daily — Mẫu](./internal-daily-example.md) — Mẫu Daily Report, Production Metrics, tin nhắn summary, template trống
- [AI Instruction Daily Report](./daily-report-ai-instruction/daily-report-instruction.md) — Cho AI viết nháp Daily Report từ board
- [Retrospective](../../03-all-team/team-retrospective/retrospective-handbook.md) — Nơi cả team soi các dấu hiệu theo tuần
- [Cẩm nang Board](../po-board-create/board-create-handbook.md) — 8 cột, Board Rule, các tab
- [Tạo Milestone](../po-milestone-create/milestone-create-handbook.md) — Đặt tên Milestone, tách task, estimate khi có việc mới
- [Trăm nghe không bằng một thấy](../../01-cyberk-way/3.3-tram-nghe-khong-bang-mot-thay.md) — Gốc triết lý của Daily Demo & Daily Meeting

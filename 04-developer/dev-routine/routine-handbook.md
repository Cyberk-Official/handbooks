---
type: handbook
tags: [handbook, dev-daily, personal-management, board, google-sheet]
created-date: 2026-09-02
updated-date: 2026-12-08
author: anderson
status: Nháp
---

# Sổ tay Daily Routine

**Người chịu trách nhiệm:** Anderson
**Cập nhật lần cuối:** 2026-12-08
**Trạng thái:** Nháp

Bạn là developer tại Cyberk. Theo tinh thần Agile, bạn không phải người **chờ được giao việc** — bạn là người **tự giao việc cho mình**. PO định hướng Milestone và sprint, nhưng việc chọn task nào làm trước, breakdown ra sao, cập nhật board thế nào — đó là trách nhiệm của bạn.

Một lập trình viên chuyên nghiệp không đợi ai mở board giúp mình. Bạn tự mở, tự chọn, tự quản lý — và board chính là công cụ để bạn làm điều đó.

Việc của bạn được chia theo Milestone ngay từ đầu tuần, trong buổi Retro — bạn là owner phần module đó, chịu trách nhiệm nó chạy tốt. Còn nhịp hằng ngày là **24 giờ**: làm và tự test hôm nay, buổi họp hôm sau bạn mở sản phẩm ra demo để cả team cùng soi, cùng bắt bug. Không phải "đang làm", không phải "sắp xong" — mà là thứ chạy được để cả team cùng nhìn. Đó là cách Cyberk [phản hồi mỗi ngày](../../01-cyberk-way/5.1-sprint-mot-ngay.md): sai hướng bị bắt sau một ngày, không phải sau một tuần.

Trang này hướng dẫn bạn **cách nghĩ** và **cách làm** trong từng tình huống hàng ngày.

---

## Ma trận Ưu tiên — Cách chọn task đầu ngày

Mở board ra thấy 5 task `Todo`, câu hỏi không phải *"làm cái nào dễ?"* mà là *"cái nào phải làm trước?"*. Trả lời bằng hai câu hỏi, mỗi câu chỉ có **Có** hoặc **Không**:

- **Quan trọng?** — Task này thuộc Milestone đang chạy, nằm trong Key Success Features, hoặc có người đang chờ kết quả của nó *(QA chờ build, Dev khác chờ API)*.
- **Khẩn cấp?** — Không xong trước buổi họp ngày mai thì có thiệt hại thật: trễ ngày bàn giao, người khác ngồi chờ, người dùng đang gặp lỗi.

Hai câu hỏi chia mọi task vào bốn ô:

| | **Khẩn cấp** | **Không khẩn cấp** |
|---|---|---|
| **Quan trọng** | **① Làm ngay**<br>Chuyển `Doing` đầu tiên, làm trước mọi việc khác.<br>*Bug `[P0]` trên production · task QA đang chờ để test · việc đang chặn người khác* | **② Lên lịch**<br>Phần lớn thời gian trong ngày nên ở đây. Chọn task để mai có thứ demo.<br>*Tính năng chính của Milestone · Code Refactor của Milestone · review PR của đồng đội* |
| **Không quan trọng** | **③ Làm nhanh, gom lại**<br>Làm trong khoảng trống giữa hai task lớn, không để chiếm cả buổi.<br>*Trả lời câu hỏi trên Telegram · sửa chữ, chỉnh màu · cập nhật tài liệu nhỏ* | **④ Để sau**<br>Để ở tab sprint tuần sau. Chỉ kéo lên khi đã hết việc.<br>*Tối ưu chưa ai cần · ý tưởng "có thì hay" · refactor không ảnh hưởng ai* |

**Thứ tự chọn mỗi sáng:** ① trước → rồi ② → ③ gom lại làm một lần trong ngày → ④ không đụng tới trong sprint này.

> **⚠️ Cái bẫy của ô ③.** Việc ③ ồn ào nhất — tin nhắn, ping, sửa lặt vặt — nên rất dễ chiếm cả ngày. Cuối ngày bạn bận rộn từ sáng đến tối, nhưng buổi họp hôm sau không có gì để demo, vì task ② chưa ai đụng. Sprint trễ không phải vì làm chậm, mà vì làm sai ô.

---

## Board của bạn đang khỏe hay đang bệnh?

Nhìn vào phần task của một developer trên board 5 giây là biết developer đang làm việc hiệu quả hay đang có vấn đề. Dưới đây là 5 cặp ví dụ — bạn đang ở phía nào?

### 1. Số lượng Todo

**❌ Board bệnh:** Todo có **15 tasks** — từ sửa màu một nút bấm cho đến viết lại cả phần đăng nhập. Nhìn vào là thấy ngợp, không biết bắt đầu từ đâu. Board trở thành "danh sách mong ước", không phải kế hoạch.

**✅ Board khỏe:** Todo có **4 tasks** cho tuần này — rõ ràng, đếm được trên một bàn tay. Còn lại nằm gọn ở tab sprint tuần sau, khi nào xong mới kéo thêm.

> **Ngưỡng:** 3–5 tasks trong Todo. Quá 10 → đẩy bớt sang sprint sau. Chỉ 0–1 → bạn đang reactive, chờ người khác giao thay vì chủ động kéo task.

### 2. Số lượng Doing

**❌ Board bệnh:** Doing có **5 tasks** — form đăng nhập, sửa giao diện dashboard, viết lại hàm tiện ích, viết test, tích hợp thanh toán. Thực tế? Không task nào được tập trung. Context switching liên tục, mỗi lần chuyển task mất 15–25 phút để lấy lại focus.

**✅ Board khỏe:** Doing có **1–2 tasks**. Xong cái này → chuyển sang cái tiếp theo. Một lúc chỉ chiến một mặt trận.

> **Ngưỡng:** Tối đa **3** task `Doing` cùng lúc. Nhiều hơn = không task nào thực sự được làm.

### 3. Task treo quá lâu

**❌ Board bệnh:** Task `Integrate payment gateway` nằm ở `Doing` đã **5 ngày**. Notes trống, không update. Team nghĩ bạn đang làm, bạn thì đang kẹt mà ngại nói.

**✅ Board khỏe:** Task bị kẹt → **ngay lập tức** chuyển `Pending`, ghi Notes `Waiting for payment provider API key — pinged PO at 10:00`. Đồng thời pick task khác làm trong lúc chờ — board luôn có task đang chuyển động.

> **Ngưỡng:** Task `Doing` quá 2 ngày → PO bôi đỏ ở bước CHANGE của [Internal Daily](../../05-product-owner/po-internal-daily/internal-daily-process.md). Tách nhỏ hoặc báo blocker ngay.

### 4. Không có task Done

**❌ Board bệnh:** Nhiều ngày liền không có task nào chuyển sang `Done`. Board trông như đang đứng im. PO nhìn vào không biết bạn đang làm gì — đang code chăm chỉ hay đang kẹt.

**✅ Board khỏe:** Mỗi ngày có ít nhất **1 task nhỏ Done**. Board có nhịp chuyển động, cả team thấy progress rõ ràng.

> **Ngưỡng:** 2 ngày không có Done → task của bạn quá to, tách thành task làm xong được trong ngày *(theo [Dev Task Add](../dev-task-add/task-add-process.md))*.

### 5. Làm việc "ngoài board"

**❌ Board bệnh:** Đang làm withdraw, bạn phát hiện phải sửa lại hàm làm tròn số, rồi phải tìm hiểu thêm về bridge — mất cả ngày. Board vẫn chỉ có đúng một dòng withdraw ở `Doing`. PO hỏi *"hôm nay làm gì?"* — bạn kể một đống việc không có trên board. Board nói dối.

**✅ Board khỏe:** Phát hiện việc mới → **thêm task trên board TRƯỚC** (chỉ mất 2 phút) theo [Dev Task Add](../dev-task-add/task-add-process.md), rồi mới làm. Xong → chuyển `Done`. Board luôn phản ánh đúng thực tế — 100% thời gian.

> **Nguyên tắc:** Nếu một việc không có trên board, team không biết, PO không biết — khi có vấn đề, không ai giúp bạn được.

> Các dấu hiệu phải nhìn cả tuần mới thấy *(task treo từ tuần này qua tuần khác, cả tuần không có Done...)* được cả team tự soi ở [Retrospective](../../03-all-team/team-retrospective/retrospective-handbook.md#tự-soi-mình-bằng-các-dấu-hiệu-quản-lý-dự-án-chưa-tốt) cuối sprint.

---

## Đầu ngày mở board thì làm gì?

Mở board ra là nhìn toàn cảnh — không phải để "biết mình có việc gì" (cái đó bạn biết rồi), mà để **chọn đúng việc quan trọng nhất** cho hôm nay. Não bạn sáng sớm còn tỉnh, đừng phí nó vào việc nhỏ.

Cách đọc board: quét nhanh cột Status (`Todo` → `Doing` → `Done`, cộng `Pending`) trên tab sprint hiện tại. Tập trung vào `Todo` và `Doing` — đó là chiến trường hôm nay.

**❌ Cách tồi:**

```
Mở IDE → thấy branch hôm qua đang dở → code tiếp luôn
(Không mở board, không check task nào ưu tiên hơn)
→ Code 3 tiếng cho một task nice-to-have
→ Cuối ngày mới nhận ra task payment API deadline ngày mai chưa đụng
→ Buổi họp hôm sau không có gì để demo
```

Tại sao tồi: Làm theo quán tính, không theo ưu tiên. Task quan trọng bị bỏ qua vì "cái đang làm dở thì làm nốt cho xong". Sprint trễ vì sai thứ tự.

**✅ Cách tốt:**

```
Mở tab sprint, lọc cột Assignee theo tên mình → thấy 5 task `Todo`.
Tự hỏi: "Cái nào quan trọng nhất? Cái nào có deadline gần nhất?"
→ Chọn task "Integrate payment provider API" (deadline ngày mai, QA đang chờ để test)
→ Tự hỏi tiếp: "Buổi họp ngày mai mình demo được gì?" → "Thanh toán thử thành công trên staging"
→ Chuyển Status sang `Doing`
→ Mở IDE, bắt đầu code task đó
```

Tại sao tốt: Chọn theo ưu tiên, không theo sở thích. Task quan trọng + gấp được làm trước. Biết trước ngày mai sẽ demo gì, nên cả ngày làm có đích. Board cập nhật trước khi code — team nhìn vào biết bạn đang làm gì.

---

## Task quá lớn hoặc không rõ thì sao?

Nếu bạn nhìn vào một task mà cảm giác "không biết bắt đầu từ đâu" hoặc "cái này chắc mất 2–3 ngày" — đó là dấu hiệu task cần breakdown. Đừng cố ôm nguyên cục — chia nhỏ rồi chiến từng phần.

Quy tắc: **task tốt không quá 4 giờ** — đủ nhỏ để xong trong ngày và demo được ở buổi họp hôm sau. Nếu lớn hơn → tự tách theo [Dev Task Add](../dev-task-add/task-add-process.md), rồi báo PO. Nếu mô tả mơ hồ → hỏi ngay, đừng đoán.

**❌ Cách tồi:**

```
Task: "User profile page" (Estimate 10h)
→ Nghĩ: "OK để làm xem sao"
→ Code 3 ngày, task vẫn Doing
→ Internal Daily 3 ngày liên tiếp không có gì để demo: "Vẫn đang làm profile page"
→ PO hỏi "còn bao lâu?" — trả lời: "Chắc sắp xong"
```

Tại sao tồi: Không ai biết bạn đang ở đâu trong task. "Sắp xong" là câu trả lời vô nghĩa. Task to khiến bạn khó estimate, PO khó lập kế hoạch, sprint dễ trễ.

**✅ Cách tốt:**

```
Task: "User profile page" (Estimate 10h)
→ Nghĩ: "Cái này bao gồm giao diện + lưu dữ liệu + kiểm tra form + upload avatar... chắc 2 ngày"
→ Tách thành 4 task cùng Milestone, mỗi task demo được riêng:
  1. Profile page: layout and navigation (2h)
  2. Profile page: load and save profile details (3h)
  3. Profile page: form validation and error messages (2h)
  4. Profile page: avatar upload with preview (3h)
→ Thêm 4 dòng lên board, Notes ghi "Split from User profile page (10h)"
→ Báo PO trên Telegram: "Task User profile page 10h em tách thành 4 task trên board, mai demo được phần layout"
```

Tại sao tốt: Mỗi task đủ nhỏ để Done trong ngày, nên buổi họp nào cũng có thứ để demo thay vì "vẫn đang làm cái profile page". Estimate chính xác hơn. PO biết ngay task đã được tách, không phải tự phát hiện trên board.

---

## Task làm lâu hơn Estimate thì sao?

Estimate là dự đoán, thực tế mới là sự thật. Task ước 3 giờ mà làm 7 giờ là chuyện bình thường — **không bình thường là board vẫn ghi 3 giờ.** Khi đã làm lâu hơn Estimate, **tăng Estimate lên đúng số giờ thực tế, kể cả khi vượt 4 tiếng**, và ghi nguyên nhân vào cột Notes để cả team biết vì sao.

Quy tắc 4 tiếng vẫn giữ: nhìn trước thấy task to thì tách *(xem phần trên)*. Nhưng giờ đã làm thì không tách ngược lại được — số giờ đã bỏ ra phải hiện đúng trên board.

**❌ Cách tồi:**

```
Task: "Connect wallet with WalletConnect" — Estimate 3h
Thực tế: 8h vì thư viện v2 đổi API, phải đọc lại docs và sửa adapter.
Board: Estimate vẫn 3h, Status Done, Notes trống.
```

Tại sao tồi: Board nói task này mất 3 giờ. PO dựa vào đó tính các task WalletConnect còn lại cũng 3 giờ — sai ngày bàn giao. Tab `Members` cho thấy bạn làm ít hơn thực tế. Lần sau làm dự án ví khác, team lại estimate 3 giờ và lại lố đúng chỗ đó, vì không ai biết lý do.

**✅ Cách tốt:**

```
Task: "Connect wallet with WalletConnect" — Estimate 3h → sửa thành 8h
Notes: "Estimate 3h → 8h: WalletConnect v2 đổi API session, phải viết lại adapter. Các task ví còn lại nên cộng thêm 2h."
Nhắn PO trên Telegram: "Task WalletConnect lố 5h vì v2 đổi API, em đã ghi Notes. Các task ví sau anh tính thêm giúp em."
```

Tại sao tốt: Board đúng thực tế, PO chỉnh được ngày bàn giao ngay hôm nay thay vì phát hiện ở cuối sprint. Nguyên nhân nằm ở Notes — người sau gặp lại WalletConnect đọc là biết, estimate lần sau sát hơn.

> **Hậu quả khi giấu số giờ thật:** PO chốt ngày với khách dựa trên con số sai → trễ hạn mà không ai báo trước. Báo giá dự án sau dùng Estimate của dự án này làm mốc → báo giá thấp, team lại phải chạy đuổi. Giấu giờ không làm bạn trông nhanh hơn; nó chỉ chuyển cái trễ sang người khác.

---

## Khi nào task, Milestone mới được tính là xong?

Code chạy được trên máy bạn chưa phải là xong. Ở Cyberk, "xong" có điều kiện rõ:

| | Chỉ được đánh dấu xong khi |
|---|---|
| **Task** | Code xong và **test ngay**: dev đã **tự tay chạy hết test case của task đó** trong tab `Testcase`, report kết quả. Task chưa có test case → **tự viết case** đúng format, **báo QA Tổng (Hương) ngay** trên Telegram, rồi chạy |
| **Milestone** | Mọi task dev đã `Done`, đã [chạy lại toàn bộ case của Milestone](../dev-test/dev-test-process.md#test-theo-milestone), và **các task QA của Milestone *(QA UI và QA)* đã `Done`** |

Phần QA tương ứng chưa xong → **không được đánh dấu là xong**, dù code đã merge.

**❌ Cách tồi:**

```
Thứ 5: Dev code xong 3 task của Milestone "Deposit", merge PR, chuyển cả 3 sang Done.
Chưa chạy test case nào — "mai QA test".
Task QA của Milestone còn Todo. PO thấy board toàn Done, báo khách: "Deposit đã xong."
Thứ 6: khách thử nạp tiền bằng USDT → số dư không cập nhật.
```

Tại sao tồi — và hậu quả:
- Khách là người đầu tiên test sản phẩm — đúng điều Cyberk không bao giờ muốn.
- PO đã báo "xong" với khách, giờ phải xin lỗi và rút lại; uy tín mất trước khi bug kịp sửa.
- Dev phải bỏ task đang làm, quay lại code đã quên, sửa gấp — tốn gấp nhiều lần so với test ngay hôm qua.
- Board nói dối: Daily Report, tab `Members`, ngày bàn giao đều sai theo.

**✅ Cách tốt:**

```
Code xong task "Deposit USDT" → chạy ngay TC_070 – TC_076 → TC_073 Fail (số dư không cập nhật khi token 6 decimals)
→ log #210, sửa, chạy lại → Pass → report → Done.
Task "Deposit history" chưa có test case → tự viết TC_077 – TC_079, nhắn chị Hương:
  "Chị ơi, em vừa thêm TC_077 – TC_079 cho Deposit history, chị xem giúp em." → chạy → Done.
Cả 3 task Done → chạy lại toàn bộ case của Milestone Deposit → sạch.
Task QA của Milestone Deposit chuyển Done → PO báo khách: "Deposit đã xong."
```

Tại sao tốt: Bug decimals bị bắt trong 10 phút sau khi code, không phải sau khi khách nạp tiền thật. Mỗi `Done` trên board đều có kết quả test đứng sau. Khi PO nói "xong" với khách, "xong" đó là thật.

---

## Code UI xong thì nộp evidence gì?

Code UI xong, bạn phải chứng minh UI đã đúng design: **ảnh Expected** *(màn hình trong design)* đặt cạnh **ảnh Actual** *(màn hình bạn vừa code, chụp trên môi trường dev)*, đính kèm vào Pull Request — theo [Quy chuẩn Git](../dev-source-code-git/dev-source-code-git-policy.md). Task QA UI của Milestone cũng do chính bạn làm — người code UI là người hiểu rõ nhất mình đã làm gì.

**Tại sao phải có cả Expected lẫn Actual?** Để người review **so sánh ngay trong PR, không cần mở lại design**. Chỉ có ảnh Actual thì reviewer vẫn phải mở Figma, tìm đúng màn, đúng trạng thái rồi so bằng mắt giữa hai cửa sổ — mất thời gian nên thường bị bỏ qua, và PR được approve chỉ vì code trông ổn. Đặt hai ảnh cạnh nhau thì lệch màu, lệch khoảng cách, thiếu trạng thái hiện ra trong vài giây.

**Không có design thì sao?** Vẫn nộp ảnh Actual, và **ghi chú rõ trong mô tả PR**: *"Không có design — Expected: …"*, kèm mô tả giao diện mong đợi hoặc màn hình đang dùng làm tham chiếu *(VD dùng lại style của màn Settings)*. Ghi chú để reviewer biết đây là thiếu design chứ không phải bạn quên ảnh, và để PO/Designer biết có màn cần bổ sung design.

**❌ Cách tồi:**

```
PR: feat(profile): add profile page (#231)
Mô tả: "Done theo Figma."
```

Tại sao tồi: "Theo Figma" không ai kiểm được nếu không tự mở cả hai ra so. Reviewer approve vì code ổn, nhưng nút Save lệch màu, khoảng cách form sai, trạng thái lỗi chưa làm — đến buổi DEMO hoặc tới tay khách mới lộ. **Hậu quả:** Designer và QA phải soát lại từng màn, bạn mở lại task đã đóng để sửa.

**✅ Cách tốt:**

```
PR: feat(profile): add profile page (#231)
Mô tả:
  Closes #231
  | Expected (design)        | Actual (dev)            |
  | [ảnh Figma màn Profile]  | [ảnh màn Profile đã code] |
  | [ảnh Figma trạng thái lỗi] | [ảnh trạng thái lỗi đã code] |
  Màn "Đổi avatar": Không có design — Expected: dùng lại style modal của màn Settings.
  | [ảnh modal Đổi avatar đã code] |
```

Tại sao tốt: Reviewer và QA nhìn hai cột là thấy ngay đúng hay lệch, không phải tự mở Figma. Bạn tự so trước khi nộp nên bắt được lỗi giao diện ngay lúc còn nhớ code. Ảnh nằm trong PR nên sau này ai hỏi "màn này từng làm đúng chưa?" đều tra lại được.

---

## Bị block thì sao?

Blocker là bình thường — chờ API từ team khác, chờ design, chờ approval. Vấn đề không phải là bị block, mà là **bị block mà im lặng**. Một blocker 5 phút có thể trở thành bottleneck 2 ngày nếu không ai biết.

Nguyên tắc: **báo ngay trên Telegram** + **ghi vào cột Notes của task** + **pick task khác làm trong lúc chờ**.

**❌ Cách tồi:**

```
Đang làm task "Integrate payment provider API"
→ Cần API key, chưa có
→ Lướt web chờ... rồi fix mấy cái CSS nhỏ nhỏ... rồi xem tutorial
→ Buổi họp hôm sau không có gì để demo: "Ờ hôm qua mình bị block vì chờ API key"
→ PO: "Sao không nói sớm? Mình có thể gọi provider ngay hôm qua mà"
```

Tại sao tồi: Mất nguyên 1 ngày vì không báo. PO không biết nên không giúp được. Board vẫn hiện "Doing" nhưng thực tế bạn không progress gì cả. Cả team mất ít nhất 1 ngày vì một tin nhắn 30 giây không được gửi.

**✅ Cách tốt:**

```
Đang làm task "Integrate payment provider API"
→ Cần API key từ payment provider, đã gửi mail từ hôm qua nhưng chưa có reply
→ Hành động:
  1. Chuyển task sang `Pending`, ghi ở Notes: "Waiting for Stripe API key — followed up at 10:00"
  2. Gửi Telegram cho PO: "Task payment API bị block vì chờ API key Stripe.
     Em đã follow up. Trong lúc chờ, em chuyển sang task Withdraw history screen"
  3. Giữ task payment API ở `Pending`, chuyển task Withdraw history screen sang `Doing`
```

Tại sao tốt: Team biết blocker ngay lập tức. PO có thể escalate nếu cần. Bạn không ngồi chờ — vẫn productive với task khác. Board phản ánh đúng thực tế.

---

## Xong task sớm thì làm gì?

Xong sớm là tốt — nhưng "rảnh" không có nghĩa là "chờ". Developer chuyên nghiệp không bao giờ chờ ai giao việc. Board luôn có task ở `Todo` của sprint này hoặc ở tab sprint tuần sau — tự pick.

**❌ Cách tồi:**

```
Xong "Withdraw history screen" lúc 3h chiều
→ "Hôm nay xong việc rồi"
→ Lướt YouTube, đọc blog, chờ buổi họp ngày mai
→ Hoặc: ngồi refactor code cũ không ai yêu cầu, 
   không tạo task, không báo ai
```

Tại sao tồi: 2 tiếng lãng phí. Hoặc tệ hơn — refactor không có trên board, team không biết, PO không biết. Nếu refactor gây bug → không ai trace được vì "việc này không tồn tại" trên board.

**✅ Cách tốt:**

```
Xong "Withdraw history screen" lúc 3h chiều, còn 2 tiếng
→ Mở board → thấy "Deposit confirmation email" đang Todo (deadline tuần sau)
→ Chuyển sang `Doing`, bắt đầu làm — mai demo luôn cả hai
→ Nếu hết task trong Todo → review PR của đồng nghiệp (góc phần tư ③)
→ Nếu hết PR → mở tab sprint tuần sau, báo PO kéo task tiếp về sprint hiện tại
→ Nếu sprint sau cũng hết → báo PO: "Em hết task, cần việc mới"
```

Tại sao tốt: Chủ động, không chờ. Mỗi phút đều productive. PO và Tech Lead thấy bạn tự quản lý được — tin tưởng giao Milestone lớn hơn. Sprint nhanh hơn kế hoạch.

---

## Cập nhật board lúc nào?

**Ngay lúc việc xảy ra** — không có bước "dọn board cuối ngày". Mỗi lần trạng thái thay đổi, board thay đổi theo, mất 10 giây:

| Lúc | Cập nhật gì |
|-----|-------------|
| Bắt đầu làm task | Status → `Doing` |
| Phát hiện việc mới | Thêm task **trước** khi bắt tay làm |
| Làm lâu hơn Estimate | Tăng Estimate theo giờ thực tế, ghi nguyên nhân ở Notes |
| Bị block | Status → `Pending`, Notes ghi chờ gì, chờ ai; báo Telegram |
| Code xong | Progress *(VD `80%` — code xong, chờ test)* → sang TEST ngay |
| Test xong | Điền `Result`, `Executor`, `Execute date`, `Bug ID` vào tab `Testcase` → task `Done`, Progress `100%` |
| Trước buổi họp | Liếc lại phần task của mình 2 phút, mở sẵn phần sẽ demo |

**❌ Cách tồi:**

```
10:00 — code xong "Deposit confirmation email", board vẫn Todo 0%.
14:00 — test xong, ghi nhớ "lát điền Testcase".
16:30 — task "Leverage presets" lố 3h, định "cuối ngày sửa Estimate".
17:00 — có việc gấp, tắt máy. Board: 1 task Todo đã xong, Testcase trống, Estimate sai.
Sáng hôm sau: PO viết Daily Report từ board cũ, báo khách Deposit email "chưa bắt đầu".
```

Tại sao tồi: Dồn cập nhật về cuối ngày thì chỉ cần một ngày bận là board sai cả ngày. PO, QA, khách đều nhìn một board nói dối. Kết quả test chỉ nằm trong trí nhớ — sáng hôm sau đã quên case nào pass, case nào fail.

**✅ Cách tốt:**

```
10:00 — code xong "Deposit confirmation email" → Progress 80% → test ngay.
10:40 — test xong TC_081 – TC_084, điền Result vào tab Testcase → Done, 100%.
14:30 — "Leverage presets" lố → Estimate 3h → 6h, Notes: "Phải xử lý leverage theo từng market, API trả khác nhau."
Sáng hôm sau trước giờ họp: liếc board 2 phút — đã đúng sẵn — mở staging chờ demo.
```

Tại sao tốt: Board đúng ở mọi thời điểm, không phụ thuộc vào việc bạn có nhớ "dọn" hay không. PO viết Daily Report đúng, QA biết case nào đã chạy, và bạn bước vào buổi DEMO với mọi thứ sẵn sàng.

---

## Tóm lại

| Tình huống | Nguyên tắc |
|-----------|-----------|
| **Nhịp 24 giờ** | Làm và tự test hôm nay → buổi họp hôm sau demo được kết quả, cả team cùng bắt bug |
| **Board khỏe** | Todo 3–5 task, `Doing` tối đa 3, task `Doing` không quá 2 ngày, mỗi ngày có task Done, không có việc ngoài board |
| **Đầu ngày** | Mở board TRƯỚC, chọn task theo ưu tiên và tự hỏi "mai demo được gì?", KHÔNG mở IDE trước |
| **Task quá to** | Tự tách, mỗi task không quá 4 giờ, rồi báo PO. "Vẫn đang làm" không phải progress |
| **Làm lâu hơn Estimate** | Tăng Estimate theo giờ thực tế, kể cả quá 4 tiếng; ghi nguyên nhân ở Notes, báo PO |
| **Code UI xong** | Nộp ảnh Expected *(design)* + Actual *(đã code)* trong Pull Request để reviewer so ngay, không cần mở design. Không có design → vẫn nộp Actual, ghi chú rõ. Task QA UI do chính dev code UI đó làm |
| **Xong là gì** | Task: tự tay chạy hết test case của task *(chưa có case → tự viết, báo QA Tổng Hương)*. Milestone: các task QA UI và QA đã `Done`. Chưa xong phần QA → không đánh dấu xong |
| **Bị block** | Báo Telegram NGAY + chuyển `Pending`, ghi Notes + pick task khác |
| **Xong sớm** | Tự pick task tiếp. Không chờ ai giao. Board trống → báo PO |
| **Cập nhật board** | Ngay lúc việc xảy ra: code xong → Progress; test xong → điền `Testcase`, `Done`. Không dồn cuối ngày. Trước giờ họp liếc lại 2 phút, mở sẵn phần demo |

> **Một câu gói gọn tất cả:** Board là sự thật — nếu board không biết, team không biết. Cập nhật board không phải là "việc thêm", mà là cách bạn chứng minh mình đang làm việc.

---

## Links

- [Dev Routine Process — Quy trình từng bước](routine-process.md)
- [Cẩm nang Board — Tổng quan quản lý dự án](../../05-product-owner/po-board-create/board-create-handbook.md)
- [Daily Report — Quy trình báo cáo (PO)](../../05-product-owner/po-internal-daily/internal-daily-process.md)
- [Dev Task Add — Thêm task phát sinh, tách task quá 4 tiếng](../dev-task-add/task-add-process.md)
- [Quy trình test cho Developer](../dev-test/dev-test-process.md) — chạy test case, viết case còn thiếu, test theo Milestone
- [Retrospective — Dấu hiệu theo tuần](../../03-all-team/team-retrospective/retrospective-handbook.md)

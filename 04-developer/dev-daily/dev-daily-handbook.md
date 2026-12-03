---
type: handbook
tags: [handbook, dev-daily, personal-management, board, google-sheet]
created-date: 2026-09-02
updated-date: 2026-12-03
author: anderson
status: Nháp
---

# Quản lý công việc cá nhân — Cẩm nang cho Developer

**Người chịu trách nhiệm:** Anderson
**Cập nhật lần cuối:** 2026-12-03
**Trạng thái:** Nháp

Bạn là developer tại Cyberk. Theo tinh thần Agile, bạn không phải người **chờ được giao việc** — bạn là người **tự giao việc cho mình**. PO định hướng Milestone và sprint, nhưng việc chọn task nào làm trước, breakdown ra sao, cập nhật board thế nào — đó là trách nhiệm của bạn.

Một lập trình viên chuyên nghiệp không đợi ai mở board giúp mình. Bạn tự mở, tự chọn, tự quản lý — và board chính là công cụ để bạn làm điều đó.

Và nhịp của bạn là **24 giờ**: task nhận ở buổi họp hôm nay, buổi họp hôm sau bạn mở sản phẩm ra demo kết quả. Không phải "đang làm", không phải "sắp xong" — mà là thứ chạy được để cả team cùng nhìn. Đó là cách Cyberk [phản hồi mỗi ngày](../../01-cyberk-way/5.1-sprint-mot-ngay.md): sai hướng bị bắt sau một ngày, không phải sau một tuần.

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

> **Ngưỡng:** 2 ngày không có Done → task của bạn quá to, tách thành task làm xong được trong ngày *(theo [Dev Tasks Logs](../dev-tasks-logs/dev-tasks-logs-process.md))*.

### 5. Làm việc "ngoài board"

**❌ Board bệnh:** Đang làm withdraw, bạn phát hiện phải sửa lại hàm làm tròn số, rồi phải tìm hiểu thêm về bridge — mất cả ngày. Board vẫn chỉ có đúng một dòng withdraw ở `Doing`. PO hỏi *"hôm nay làm gì?"* — bạn kể một đống việc không có trên board. Board nói dối.

**✅ Board khỏe:** Phát hiện việc mới → **thêm task trên board TRƯỚC** (chỉ mất 2 phút) theo [Dev Tasks Logs](../dev-tasks-logs/dev-tasks-logs-process.md), rồi mới làm. Xong → chuyển `Done`. Board luôn phản ánh đúng thực tế — 100% thời gian.

> **Nguyên tắc:** Nếu một việc không có trên board, team không biết, PO không biết — khi có vấn đề, không ai giúp bạn được.

> Các dấu hiệu phải nhìn cả tuần mới thấy *(task treo từ tuần này qua tuần khác, cả tuần không có Done...)* được cả team tự soi ở [Retrospective](../../03-all-team/team-retrospective/retrospective-handbook.md#tự-soi-mình-bằng-các-dấu-hiệu-quản-lý-dự-án-chưa-tốt) cuối sprint.

---

## Tình huống 1 — Đầu ngày mở board ra, nhìn thấy gì và làm gì?

Mở board ra là nhìn toàn cảnh — không phải để "biết mình có việc gì" (cái đó bạn biết rồi), mà để **chọn đúng việc quan trọng nhất** cho hôm nay. Não bạn sáng sớm còn tỉnh, đừng phí nó vào việc nhỏ.

Cách đọc board: quét nhanh cột Status (`Todo` → `Doing` → `Done`, cộng `Pending`) trên tab sprint hiện tại. Tập trung vào `Todo` và `Doing` — đó là chiến trường hôm nay.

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

**❌ Cách tồi:**

```
Mở IDE → thấy branch hôm qua đang dở → code tiếp luôn
(Không mở board, không check task nào ưu tiên hơn)
→ Code 3 tiếng cho một task nice-to-have
→ Cuối ngày mới nhận ra task payment API deadline ngày mai chưa đụng
→ Buổi họp hôm sau không có gì để demo
```

Tại sao tồi: Làm theo quán tính, không theo ưu tiên. Task quan trọng bị bỏ qua vì "cái đang làm dở thì làm nốt cho xong". Sprint trễ vì sai thứ tự.

---

## Tình huống 2 — Task quá lớn hoặc không rõ ràng thì xử lý thế nào?

Nếu bạn nhìn vào một task mà cảm giác "không biết bắt đầu từ đâu" hoặc "cái này chắc mất 2–3 ngày" — đó là dấu hiệu task cần breakdown. Đừng cố ôm nguyên cục — chia nhỏ rồi chiến từng phần.

Quy tắc: **task tốt không quá 4 giờ** — đủ nhỏ để xong trong ngày và demo được ở buổi họp hôm sau. Nếu lớn hơn → tự tách theo [Dev Tasks Logs](../dev-tasks-logs/dev-tasks-logs-process.md), rồi báo PO. Nếu mô tả mơ hồ → hỏi ngay, đừng đoán.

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

**❌ Cách tồi:**

```
Task: "User profile page" (Estimate 10h)
→ Nghĩ: "OK để làm xem sao"
→ Code 3 ngày, task vẫn Doing
→ Internal Daily 3 ngày liên tiếp không có gì để demo: "Vẫn đang làm profile page"
→ PO hỏi "còn bao lâu?" — trả lời: "Chắc sắp xong"
```

Tại sao tồi: Không ai biết bạn đang ở đâu trong task. "Sắp xong" là câu trả lời vô nghĩa. Task to khiến bạn khó estimate, PO khó lập kế hoạch, sprint dễ trễ.

---

## Tình huống 3 — Bị block, không làm tiếp được thì sao?

Blocker là bình thường — chờ API từ team khác, chờ design, chờ approval. Vấn đề không phải là bị block, mà là **bị block mà im lặng**. Một blocker 5 phút có thể trở thành bottleneck 2 ngày nếu không ai biết.

Nguyên tắc: **báo ngay trên Telegram** + **ghi vào cột Notes của task** + **pick task khác làm trong lúc chờ**.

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

**❌ Cách tồi:**

```
Đang làm task "Integrate payment provider API"
→ Cần API key, chưa có
→ Lướt web chờ... rồi fix mấy cái CSS nhỏ nhỏ... rồi xem tutorial
→ Buổi họp hôm sau không có gì để demo: "Ờ hôm qua mình bị block vì chờ API key"
→ PO: "Sao không nói sớm? Mình có thể gọi provider ngay hôm qua mà"
```

Tại sao tồi: Mất nguyên 1 ngày vì không báo. PO không biết nên không giúp được. Board vẫn hiện "Doing" nhưng thực tế bạn không progress gì cả. Cả team mất ít nhất 1 ngày vì một tin nhắn 30 giây không được gửi.

---

## Tình huống 4 — Xong task trước deadline, còn thời gian rảnh?

Xong sớm là tốt — nhưng "rảnh" không có nghĩa là "chờ". Developer chuyên nghiệp không bao giờ chờ ai giao việc. Board luôn có task ở `Todo` của sprint này hoặc ở tab sprint tuần sau — tự pick.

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

**❌ Cách tồi:**

```
Xong "Withdraw history screen" lúc 3h chiều
→ "Hôm nay xong việc rồi"
→ Lướt YouTube, đọc blog, chờ buổi họp ngày mai
→ Hoặc: ngồi refactor code cũ không ai yêu cầu, 
   không tạo task, không báo ai
```

Tại sao tồi: 2 tiếng lãng phí. Hoặc tệ hơn — refactor không có trên board, team không biết, PO không biết. Nếu refactor gây bug → không ai trace được vì "việc này không tồn tại" trên board.

---

## Tình huống 5 — Cuối ngày, cần cập nhật gì trên board?

Cuối ngày là lúc "dọn dẹp" board — đảm bảo mọi thứ phản ánh đúng thực tế, và biết sáng mai mình sẽ demo gì. Board cũng là dữ liệu PO dùng để viết Daily Report gửi khách — board sai thì report sai. Mất 5 phút, nhưng tiết kiệm 30 phút sáng hôm sau khi phải nhớ lại "hôm qua mình làm gì nhỉ?".

**✅ Cách tốt:**

```
16:55 — trước khi tắt máy:
1. ✅ Task "Deposit confirmation email" đã xong → chuyển `Done`, Progress 100%, Notes ghi "PR #127 merged"
2. ✅ Task "Leverage presets" đang làm dở → giữ `Doing`, cập nhật Progress, ghi Notes:
   "Done: API endpoint + validation. Remaining: unit test (~1h sáng mai)"
3. ✅ Không có blocker → không cần báo
4. ✅ Đối chiếu: mọi việc làm hôm nay đều có một task mang đúng tên việc đó
5. ✅ Chuẩn bị sẵn demo cho buổi họp sáng mai: email xác nhận nạp tiền trên staging
→ Board sạch, PO có dữ liệu viết Daily Report, sáng mai mở ra biết ngay làm gì tiếp
```

Tại sao tốt: Board luôn đúng, nên Daily Report PO gửi khách cũng đúng. Demo sáng mai đã sẵn sàng. Sáng hôm sau mở board ra — tiếp tục ngay, không mất thời gian "ờ hôm qua mình đang ở đâu nhỉ".

**❌ Cách tồi:**

```
17:00 — tắt máy luôn:
→ Task đã xong nhưng vẫn Doing trên board
→ Task mới nhận trong ngày chưa tạo trên board
→ Sáng hôm sau mở board ra: "Ủa cái này mình xong rồi mà?
   Cái kia mình đang làm dở ở đâu nhỉ?"
→ Buổi họp: không biết demo gì, "Ờ hôm qua mình làm mấy cái... quên rồi"
```

Tại sao tồi: Board nói dối — task xong vẫn hiện đang làm, task mới không có. PO nhìn board thấy sai. Buổi họp không có gì để demo vì không nhớ đã làm gì. Mọi dữ liệu trong sprint đều bị nhiễu.

---

## Tóm lại

| Tình huống | Nguyên tắc |
|-----------|-----------|
| **Nhịp 24 giờ** | Task nhận ở buổi họp hôm nay → buổi họp hôm sau demo được kết quả |
| **Board khỏe** | Todo 3–5 task, `Doing` tối đa 3, task `Doing` không quá 2 ngày, mỗi ngày có task Done, không có việc ngoài board |
| **Đầu ngày** | Mở board TRƯỚC, chọn task theo ưu tiên và tự hỏi "mai demo được gì?", KHÔNG mở IDE trước |
| **Task quá to** | Tự tách, mỗi task không quá 4 giờ, rồi báo PO. "Vẫn đang làm" không phải progress |
| **Bị block** | Báo Telegram NGAY + chuyển `Pending`, ghi Notes + pick task khác |
| **Xong sớm** | Tự pick task tiếp. Không chờ ai giao. Board trống → báo PO |
| **Cuối ngày** | 5 phút dọn board: Done đúng, Doing đúng, không có việc "không tên", biết mai demo gì |

> **Một câu gói gọn tất cả:** Board là sự thật — nếu board không biết, team không biết. Cập nhật board không phải là "việc thêm", mà là cách bạn chứng minh mình đang làm việc.

---

## Links

- [Dev Daily Process — Quy trình từng bước](dev-daily-process.md)
- [Cẩm nang Board — Tổng quan quản lý dự án](../../05-product-owner/po-board-create/board-create-handbook.md)
- [Daily Report — Quy trình báo cáo (PO)](../../05-product-owner/po-internal-daily/internal-daily-process.md)
- [Dev Tasks Logs — Thêm task phát sinh, tách task quá 4 tiếng](../dev-tasks-logs/dev-tasks-logs-process.md)
- [Retrospective — Dấu hiệu theo tuần](../../03-all-team/team-retrospective/retrospective-handbook.md)

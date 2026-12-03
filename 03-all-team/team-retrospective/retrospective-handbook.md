---
type: handbook
tags: [retrospective, sprint, team, handbook]
created-date: 2026-12-01
updated-date: 2026-12-03
author: anderson
status: Nháp
---

# Retrospective — Cẩm nang cho cả team

**Người chịu trách nhiệm:** PO
**Cập nhật lần cuối:** 2026-12-01
**Trạng thái:** Nháp

Bạn sắp ngồi vào buổi Retrospective cuối sprint. [Quy trình](./retrospective-process.md) cho bạn biết buổi họp có 4 bước: **REVIEW → WRITE → SHARE → ACTIONS**. Trang này hướng dẫn cách viết từng phần trong cell của bạn.

> **Xem mẫu trước khi đọc:** mở [tab Retrospective trong file TEMPLATE](https://docs.google.com/spreadsheets/d/1PA2c5UgSfVdYbqnafB0_hLelpRm8gluAt0MIA2W8vlg/edit?gid=502516729#gid=502516729). Cột **Template** là khung câu hỏi để copy, cột **Example** là cell đã điền mẫu.

> **Lưu ý:** COO có thể tới dự buổi retro để thông báo và triển khai quy trình mới, sau đó lắng nghe và cùng team thảo luận cách cải tiến (xem [quy trình WATCH](../../12-coo/coo-watch/coo-watch-process.md)). Khi đó PO vẫn dẫn buổi họp như bình thường, team cứ WRITE và SHARE như mọi tuần.

---

## Bắt đầu cell của mình từ đâu?

**Luôn bắt đầu bằng ghi nhận nỗ lực của anh em.** Trước khi nói chuyện gì chưa ổn, hãy nói ai đã làm tốt, ai đã tiến bộ, ai đã giúp mình trong tuần.

Lý do: mở đầu bằng lời cảm ơn thì mọi người dễ nói thật về vấn đề hơn. Và nỗ lực được người khác nhìn thấy thì người ta muốn làm tiếp.

Ghi nhận cả **tiến bộ**, không chỉ kết quả lớn. Ai code tuần này tốt hơn tuần trước cũng đáng được nhắc tên.

Công thức: **Ai, làm gì cụ thể, giúp được gì hoặc tiến bộ ra sao.**

**Cách tốt:**

```
- Thái đã có tiến bộ rõ ở code FE: tuần này tách component Leaderboard gọn gàng,
  PR chỉ còn 2 comment review thay vì 10 comment như tuần trước.
- Toản code Contract gần như không có bug: QA chạy hết test case của module Burning, không case nào fail.
- Phong tự viết script seed data cho staging, cả team tiết kiệm ~30' mỗi lần reset DB.
```

Tại sao tốt: nêu đúng tên người, đúng việc, có bằng chứng. Người được ghi nhận biết chính xác điều mình làm tốt để giữ lại.

**Cách tồi:**

```
- Cảm ơn mọi người đã cố gắng.
- Team tuần này làm tốt.
```

Tại sao tồi: không nhắc tên ai, không nhắc việc gì, nên không ai biết mình được ghi nhận vì điều gì.

---

## Tự soi mình bằng các dấu hiệu quản lý dự án chưa tốt

Trước khi viết phần vấn đề, đọc lướt danh sách dưới đây và tự hỏi: **tuần này dấu hiệu nào đúng với mình, với team mình?** Những dấu hiệu này phải nhìn cả tuần mới thấy, nên buổi Internal Daily không bắt được — retro là lúc soi chúng.

Dấu hiệu nào đúng thì viết vào phần *"Vấn đề mới của dự án"* bên dưới, theo đúng công thức: mình đã làm gì, hậu quả là gì, lần sau làm gì.

### Dấu hiệu ở cấp team / dự án

- Bạn không rõ, mơ hồ, hoặc không biết mục tiêu cuối cùng của dự án là gì (Scope)? Tháng này phải bàn giao tính năng nào cho khách hàng, tại sao?
- Không rõ việc cần làm và chờ người quản lý giao việc cho bạn? hoặc bạn không biết mình cần phải làm gì.
- Bạn không biết đâu là task quan trọng nhất cần phải làm ngay trong hôm nay?
- Bạn không rõ rủi ro, tính năng nào có rủi ro gì cần lưu ý. Chỗ nào là điểm nóng cần phải giải quyết ngay?
- Bạn là "Tôn Ngộ Không" gánh team, trong khi những người còn lại là Trư Bát Giới, Sa Tăng.
- Bạn không có task nào, hoặc task của bạn chỉ có đủ đến hết tuần, và bạn không rõ mình cần làm gì về mặt dài hạn.
- Bạn được assign task-by-task thay vì theo một Milestone cụ thể.
- Task của bạn treo từ tuần này qua tuần khác.

### Dấu hiệu ở cấp cá nhân

- **Quá nhiều Todo (> 10 tasks)** — Board thành danh sách mong ước, không phải kế hoạch. Developer bị choáng ngợp, không biết bắt đầu từ đâu.
- **Quá ít Todo (0–1 tasks)** — Developer đang reactive, chờ ai đó giao việc. Thiếu chủ động review Milestone và tự kéo task.
- **`Doing` > 3 tasks cùng lúc** — Multitasking giả. Context switching giết năng suất. Thực tế không task nào được tập trung.
- **Không có task `Done` trong cả tuần** — Hoặc không cập nhật board, hoặc task quá lớn chưa xong. Cả hai đều là vấn đề.
- **Board không được mở đầu ngày** — Developer code theo quán tính, không theo ưu tiên. Đây là dấu hiệu nghiêm trọng nhất.

> 📖 Cách tự kiểm tra board cá nhân mỗi ngày: xem [Dev Routine — Quản lý công việc cá nhân](../../04-developer/dev-routine/routine-process.md). Các dấu hiệu nhìn thấy ngay trên board trong ngày *(task `Doing` quá 2 ngày, task thiếu Estimate)* thì PO xử lý ở bước CHANGE của [Internal Daily](../../05-product-owner/po-internal-daily/internal-daily-handbook.md).

---

## Viết "Vấn đề mới của dự án" thế nào?

**Bắt đầu từ chính mình.** Trước khi nhìn sang người khác, hãy tự hỏi: *tuần này mình đã làm sót, làm chậm hay làm sai ở đâu?*

Retro ở Cyberk **không đổ lỗi**. Nói ra vấn đề của mình là để sửa quy trình, không phải để bị phạt. Khi một người nói *"em đã quên"*, người khác cũng dễ nói thật hơn. Còn nếu ai cũng chỉ ra lỗi của người khác, buổi họp sẽ thành tranh luận.

Công thức: **Mình đã làm gì (hoặc quên gì), hậu quả là gì, lần sau mình sẽ làm gì.**

**Cách tốt:**

```
- Em đã quên không làm error message ở màn Login: nhập sai mật khẩu thì màn hình không báo gì,
  QA phải log bug, khách thấy lỗi lúc demo. Lần sau em sẽ tự test các case nhập sai
  trước khi chuyển task sang QA.
```

Tại sao tốt: người viết tự nêu phần của mình, nói rõ hậu quả và đã có hướng sửa.

**Cách tồi:**

```
- QA không báo sớm nên màn Login bị lỗi lúc demo.
```

Tại sao tồi: đẩy vấn đề sang người khác. Người bị nhắc tên sẽ phản bác, buổi họp chuyển thành tranh luận ai đúng ai sai.

**Cũng chưa tốt:**

```
- Tuần này ổn, không có vấn đề gì.
```

Tại sao chưa tốt: tuần nào cũng có chỗ làm tốt hơn được. Nếu thật sự không nghĩ ra, hãy xem lại các task mình làm trong tuần: task nào bị làm lại, task nào QA trả về, task nào trễ hạn? Và đọc lại [các dấu hiệu quản lý dự án chưa tốt](#tự-soi-mình-bằng-các-dấu-hiệu-quản-lý-dự-án-chưa-tốt) ở trên.

### Khi nêu vấn đề, giữ 3 nguyên tắc

| Nguyên tắc | Không nên | Nên |
|------------|-----------|-----|
| **Tập trung vào hiện tượng** | "Build lúc nào cũng trễ." | "3/5 ngày build lên staging sau 16h30, demo lúc 17h." |
| **Tránh công kích cá nhân** | "Tài code ẩu nên bug nhiều." | "Module Points có 3 bug reopen trong tuần, chưa có unit test." |
| **Đưa ra giải pháp và hành động, không đổ lỗi** | "Tại QA test chậm nên khách thấy lỗi." | "Đề xuất code freeze 15h để QA có 2 tiếng test trước demo." |

Lý do: hiện tượng có số liệu thì cả team cùng nhìn thấy một sự thật, không ai phải tự vệ. Nói về người thì người đó sẽ phản bác, còn nói về việc thì cả team cùng tìm cách sửa. Một vấn đề đi kèm giải pháp thì PO chuyển thành action được ngay.

> **Nói về vấn đề của người khác thì sao?** Được, nhưng nói về **việc** và **quy trình**, không nói về con người. Thay vì *"Hà giao design chậm"*, hãy viết *"Màn Claim chưa có design khi bắt đầu code, Dev phải tự đoán UI"*.

---

## Viết "Chỗ code nào mình muốn sửa lại" thế nào?

Dev tự nêu bug, code chắp vá hoặc chỗ cần tái cấu trúc. QA và Designer viết về chỗ **sản phẩm** hoặc **design** mình muốn làm lại.

Công thức: **Vị trí, triệu chứng, bằng chứng.**

**Cách tốt:**

```
- points.service.ts (~700 dòng): logic tính điểm và gọi API nằm chung,
  sửa 1 rule là vỡ leaderboard (2 lần tuần này).
```

**Cách tồi:**

```
- Code backend hơi rối, cần refactor.
```

Tại sao: viết như cách tốt thì Tech Lead biết ngay sửa ở đâu và vì sao cần ưu tiên.

---

## Viết cách giải quyết và chọn cách thế nào?

Đưa ra **2–3 cách** làm được ngay, rồi **chọn một cách** kèm lý do và cách đo. Có nhiều cách thì team so sánh được. Chọn sẵn một cách thì PO chuyển thành action nhanh hơn.

**Cách tốt:**

```
Có những cách giải quyết nào:
a) Build lên staging trước demo ít nhất 2h
b) QA test trực tiếp trên preview của PR
Bạn chọn cách nào:
Chọn (a): không tốn setup mới, chỉ cần chốt "code freeze 15h". Đo: tuần sau 0 lỗi lộ ra lúc demo.
```

**Cách tồi:**

```
Cần phối hợp tốt hơn. Cách nào cũng được.
```

---

## PO dẫn phần SHARE thế nào?

- **Mời Designer của dự án đi họp.** Designer thường làm cho nhiều team nên dễ bị quên mời. PO phải gửi lịch retro cho Designer phụ trách dự án của team mình. Nhiều vấn đề trong retro nằm ở khâu bàn giao design cho Dev (thiếu màn, thiếu trạng thái, design đến muộn), nên Designer cần nghe trực tiếp và cùng chốt action.
- **Mở bằng REVIEW:** đọc nhanh trạng thái action tuần trước (Xong / Đang làm / Bỏ) trước khi mời từng người chia sẻ.
- **Mỗi người đọc đủ cell của mình,** bắt đầu từ phần ghi nhận. Không ai được bỏ qua phần nào.
- **Nghe trước, hỏi sau.** Chỉ hỏi lại cho rõ, không tranh luận ai đúng ai sai trong lúc người khác đang chia sẻ.
- **PO làm mẫu:** nếu team còn ngại, PO là người đầu tiên tự nói ra một vấn đề của chính mình.
- **Nghe thấy ai bị chỉ tay,** PO kéo lại về việc và quy trình: *"Mình nói về chuyện màn Claim thiếu design, không nói về người nhé."*

---

## Chốt action thế nào?

Từ các cách mọi người đã chọn, team gộp lại và chốt **tối đa 3 action**. Mỗi action có đúng một người phụ trách.

Công thức: **Ai, làm gì, trước ngày nào, đo bằng gì.**

**Cách tốt:**

```
1. Phong: chốt "code freeze 15h" trước demo, báo nhóm Telegram, trước T2 08/12
   Đo: 5/5 ngày QA nhận build trước 15h · Trạng thái: Chưa làm
```

**Cách tồi:**

```
1. Cả team cố gắng test kỹ hơn.
```

Tại sao tồi: "cả team" thì không ai phụ trách, "cố gắng" thì không đo được.

> Action về code (bug, refactor) phải được đưa vào task **Code Refactor** của Milestone trên board, làm theo [CYBERK-DEV-001](../../04-developer/dev-source-code-git/dev-source-code-git-policy.md).

---

## Tóm lại

| Phần trong cell | Bắt đầu từ | Công thức |
|-----------------|-----------|-----------|
| Ghi nhận đồng đội | Nỗ lực, tiến bộ của anh em | Ai, làm gì, giúp được gì |
| Tự soi dấu hiệu | Danh sách dấu hiệu cấp team và cá nhân | Dấu hiệu nào đúng tuần này → viết vào phần vấn đề |
| Vấn đề mới của dự án | **Chính mình** | Mình đã làm/quên gì, hậu quả, lần sau làm gì |
| Chỗ code/design muốn sửa | Code, sản phẩm mình đã chạm vào | Vị trí, triệu chứng, bằng chứng |
| Cách giải quyết | 2–3 hướng làm được ngay | a) b) c) |
| Chọn cách nào | Một cách | Chọn một cách, lý do, cách đo |
| Action (PO chốt) | Tối đa 3 | Ai, làm gì, trước ngày, đo bằng gì |

---

## Links

- [Quy trình Retrospective](./retrospective-process.md) — REVIEW → WRITE → SHARE → ACTIONS
- [Template & Example trên Sheet](https://docs.google.com/spreadsheets/d/1PA2c5UgSfVdYbqnafB0_hLelpRm8gluAt0MIA2W8vlg/edit?gid=502516729#gid=502516729) — tab Retrospective trong file TEMPLATE
- [Mẫu Retrospective](./retrospective-example.md) — cell mẫu theo từng role *(đang soạn)*
- [Quy trình WATCH của COO](../../12-coo/coo-watch/coo-watch-process.md)
- [Blameless Postmortem](../../06-qa/blameless-postmortem.md) — khi có sự cố lớn

---
type: delivery
tags: [tasks, google-sheet, dev, handbook, board]
created-date: 2026-09-01
updated-date: 2026-12-01
author: anderson
status: Nháp
---

# Thêm task phát sinh lên Board — Cẩm nang cho Dev

**Người chịu trách nhiệm:** Tech Lead
**Cập nhật lần cuối:** 2026-12-01
**Trạng thái:** Nháp

Task trên board phần lớn do PO tạo, cùng Tech Lead estimate từ trước. Nhưng bạn là người duy nhất nhìn thấy những việc chỉ lộ ra khi bắt tay vào code. Trang này giúp bạn đưa những việc đó lên board đúng cách — và biết lúc nào phải dừng lại để PO xử lý.

---

## Vì sao phải đưa việc phát sinh lên board?

Bạn nhận task `Withdraw from Lighter to Helios` 4 tiếng. Làm tới nơi mới thấy: hàm làm tròn số cũ sai, phải viết lại; và chưa ai nghĩ tới lúc bridge treo giữa chừng thì người dùng thấy gì. Hai ngày sau task mới xong.

Nếu hai việc kia không lên board:
- **Khách** nhận PDF thấy task 4 tiếng đứng ở `Doing` 2 ngày → nhắn hỏi PO.
- **PO** không biết vì sao, phải đi hỏi bạn, rồi giải thích lại cho khách.
- **Lần báo giá sau** vẫn estimate thiếu đúng chỗ đó, vì dữ liệu cũ không ghi lại.
- **Bạn** làm thêm 12 tiếng mà không có dòng nào ghi nhận công sức đó.

Thêm 2 dòng lên board mất 2 phút. Không thêm thì cả team trả giá.

### "Hôm nay bạn đã làm gì?"

Bạn đi làm cả ngày, nhưng mở board ra không có dòng nào mang tên việc bạn đã làm. Rồi PO hỏi — hoặc tệ hơn, khách hỏi thẳng trong group — *"Hôm nay bạn đã làm gì?"*

Lúc đó bạn chỉ còn cách kể lại bằng trí nhớ: *"Em sửa cái hàm làm tròn, rồi tìm hiểu bridge, rồi fix thêm mấy chỗ..."*. Không có tên task, không có số giờ, không có link báo cáo — nghe như đang **thanh minh**, dù bạn làm thật và làm nhiều. Khách không thấy được công sức của bạn, PO không có gì để bảo vệ bạn, và chính bạn cuối tuần cũng không nhớ nổi 5 ngày qua đã đi đâu.

**Việc không có tên trên board là việc vô hình.** Tránh mọi kiểu làm việc "không tên":
- Làm một việc mà không có task nào mang tên việc đó.
- Nhét việc mới vào task cũ cho đỡ phải thêm dòng — task gốc phình ra, không ai hiểu vì sao trễ.
- Ghi task chung chung kiểu `Fix bugs`, `Research`, `Update code` — có dòng nhưng vẫn không trả lời được câu hỏi.

Log đủ thì câu trả lời có sẵn trên board, bạn chỉ cần mở ra:

```
Hôm nay em làm 3 việc trên board, Milestone Lighter Platform Integration:
- Code Refactor: fix amount rounding shared by deposit and withdraw — Done, 2h
- Research: how to move funds from Lighter back to Helios — Done, 4h, báo cáo ở Notes
- Withdraw from Lighter to Helios — Doing 60%, dự kiến xong mai
```

Không cần giải thích, không cần nhớ — board nói thay bạn.

Board còn là **context cho AI**: AI đọc board để viết Daily Report, tìm task trễ, tổng hợp effort. Board thiếu việc thật thì AI báo cáo sai.

---

## 4 loại task bạn được tự thêm

### 1. User flow PO bỏ sót

Một nhánh nhỏ **của chính tính năng đang làm** mà task hiện có chưa bao gồm: trạng thái rỗng, một trường hợp lỗi, một bước xác nhận. Khách đã yêu cầu tính năng này — chỉ là lúc tách task chưa ai nghĩ tới nhánh đó.

Tên task viết như mọi task khác: hành động + đối tượng, khách đọc là hiểu — `Show recovery steps when a Lighter withdrawal gets stuck`.

> **Ranh giới:** nhánh nhỏ của tính năng **khách đã yêu cầu** → bạn thêm. Một **tính năng mới** khách chưa yêu cầu, dù bạn thấy rất nên có → báo PO. Đó là [Feature Request](../../05-product-owner/po-feature-request/feature-request-process.md), có thể là cơ hội mở rộng hợp đồng — không phải việc làm thêm miễn phí.

### 2. Code Refactor

Mỗi Milestone đã có sẵn một task Code Refactor. Nhưng có lúc bạn gặp một đoạn code cũ **phải viết lại thì mới làm tiếp được**, hoặc thấy nợ kỹ thuật sẽ sinh lỗi nếu để lâu. Thêm task riêng, bắt đầu bằng `Code Refactor:`, và viết tên theo **tác dụng**, không theo tên hàm:

- ✅ `Code Refactor: fix amount rounding shared by deposit and withdraw`
- ❌ `refactor roundUtil + useOrderHook`

Chưa chắc có đáng refactor ngay không → hỏi Tech Lead trước khi thêm.

### 3. Research

Chưa biết cách làm thì đừng đoán, và đừng ngồi tìm hiểu "chui". Thêm task bắt đầu bằng `Research:`, tên nói rõ **đang tìm cách giải quyết chuyện gì**: `Research: how to move funds from Lighter back to Helios`, không phải `Research Lighter API`.

Task research cũng không quá 4 tiếng, và **phải kết thúc bằng một báo cáo ngắn**:
1. Có những cách giải quyết nào?
2. Chọn cách nào, tại sao?

Link báo cáo ở cột Notes. Nếu cách được chọn sinh ra thêm việc lớn → báo PO để estimate cùng Tech Lead. Xem [mẫu báo cáo research](../../05-product-owner/po-milestone-create/milestone-create-example.md#3-task-research).

### 4. Tách task quá 4 tiếng

Nhịp của bạn là **24 giờ**: task nhận ở buổi họp hôm nay, buổi họp hôm sau demo được kết quả *(xem [Dev Routine](../dev-routine/routine-process.md))*. Task được giao mà bạn thấy không thể xong kịp — Estimate quá 4 tiếng, hoặc làm tới nơi mới thấy lớn hơn nhiều — thì **tự tách**, đừng ôm nguyên cục rồi 3 ngày liền đi họp "vẫn đang làm".

- Tách thành các task cùng Milestone, mỗi task không quá 4 tiếng và **demo được riêng**: `Profile page: layout and navigation`, `Profile page: avatar upload with preview`.
- Xoá task gốc, hoặc đổi task gốc thành một trong các task con — để tổng Estimate không bị đếm hai lần.
- Notes ghi `Split from [tên task gốc] ([X]h)`.
- **Báo PO** trên Telegram hoặc trong buổi họp gần nhất: tổng giờ sau khi tách có làm trễ Expected done date của Milestone không.

---

## Lúc nào phải dừng lại báo PO thay vì tự thêm?

Bạn **chỉ thêm task vào Milestone đã có**. Không tạo Milestone mới, kể cả khi bạn chắc chắn cần. Dừng lại báo PO khi:

| Dấu hiệu | Vì sao |
|---|---|
| Việc phát sinh **không thuộc Milestone nào** đang có | Có thể là một Milestone bị thiếu — PO chạy [Tạo Milestone](../../05-product-owner/po-milestone-create/milestone-create-process.md) |
| Việc **mới** ước chừng **từ 8 giờ trở lên**, hoặc phải thêm nhiều task cho cùng một nhánh mới *(tách task đã được giao thì không tính)* | Đủ lớn để ảnh hưởng timeline và chi phí — cần PO và AM quyết |
| Là **tính năng mới** khách chưa yêu cầu, hoặc **khách nhắn thẳng** cho bạn | Đi theo [Feature Request](../../05-product-owner/po-feature-request/feature-request-process.md) |
| Là **bug** | Đưa lên GitHub Issue, báo PO — PO tạo task sửa theo [Internal Daily](../../05-product-owner/po-internal-daily/internal-daily-process.md) |

**Cách báo PO tốt:**

```
Anh ơi, làm Withdraw em thấy thiếu hẳn phần lịch sử giao dịch rút tiền —
người dùng không xem lại được lệnh rút nào đã xong, lệnh nào đang treo.
Không thuộc Milestone nào trên board, em ước chừng 10–12h (UI + lưu trạng thái).
Anh xem có cần thêm Milestone không ạ?
```

Có đủ: thiếu gì, ở đâu, ảnh hưởng gì, ước chừng bao nhiêu giờ. PO cầm tin nhắn này là chạy được Tạo Milestone ngay.

---

## Thêm xong rồi thì sao?

Nêu task vừa thêm trong buổi [Internal Daily](../../05-product-owner/po-internal-daily/internal-daily-process.md) gần nhất. PO xác nhận ở bước CHANGE: giữ nguyên, chỉnh tên, dời sprint, hoặc chuyển thành Milestone riêng nếu thấy lớn hơn bạn nghĩ.

Nếu task phát sinh **làm trễ ngày xong** của task khác hoặc của Milestone → nhắn PO ngay trên group Internal. PO cần biết trước khi gửi PDF cho khách, không phải sau.

---

## Tóm lại

| Câu hỏi | Trả lời |
|---------|---------|
| Được tự thêm gì? | Task phát sinh: user flow bị sót, Code Refactor, Research, tách task quá 4 tiếng — vào Milestone đã có |
| Không được làm gì? | Tạo Milestone mới, thêm tính năng khách chưa yêu cầu, sửa/xoá task của người khác |
| Thêm lúc nào? | Trước khi bắt tay làm |
| Vì sao phải log đủ? | Khi PO / khách hỏi *"hôm nay bạn đã làm gì?"*, board trả lời thay bạn. Việc không có tên trên board là việc vô hình |
| Task cần gì? | Đủ 8 cột, không quá 4 tiếng, tên khách đọc là hiểu, Notes ghi lý do phát sinh |
| Từ 8 giờ trở lên? | Dừng, báo PO |
| Thêm xong? | Báo PO trong Internal Daily; trễ tiến độ thì nhắn ngay |

---

## Links

- [Quy trình thêm task phát sinh](./task-add-process.md) — `CHECK → ADD → NOTIFY`
- [Mẫu task phát sinh](./task-add-example.md)
- [Tạo Milestone (PO)](../../05-product-owner/po-milestone-create/milestone-create-handbook.md) — Cách PO tách task gốc
- [Cẩm nang Board](../../05-product-owner/po-board-create/board-create-handbook.md) — 8 cột, Status, Notes
- [Dev Routine](../dev-routine/routine-process.md)

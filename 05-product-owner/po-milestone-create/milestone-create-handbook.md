---
type: delivery
tags: [handbook, milestone, estimate, board, google-sheet]
created-date: 2026-11-26
updated-date: 2026-12-01
author: anderson
status: Nháp
---

# Sổ tay tạo Milestone

**Người chịu trách nhiệm:** PO dự án
**Cập nhật lần cuối:** 2026-11-26
**Trạng thái:** Nháp

Trang này dùng mỗi khi PO cần đưa một Milestone mới lên board: lúc dựng board từ PRD, hoặc giữa dự án khi khách chốt thêm một đợt việc. Nội dung gồm cách đặt tên, độ lớn của một Milestone, cách tách thành task và cách estimate cùng Dev.

---

## Milestone là gì, lớn cỡ nào?

Milestone là mốc bàn giao hoặc một đợt việc trong proposal: `Lighter Platform Integration`, `Monochrome Trading Competition Launch`, `Smart Contract Audit Report Cover`.

- Đủ nhỏ sao cho như là một tính năng, hoặc một cập nhật chỉnh sửa, đủ lớn để 1 người hoặc 1 team < 5 người làm việc dưới 1 tuần.
- Luôn có 1 và chỉ 1 người chịu trách nhiệm cho 1 Milestone tại 1 thời điểm.
- Có thêm Milestone có nghĩa là cần mở rộng effort, thay đổi scope. Khi cần có thêm Milestone hãy báo cáo ngay cho quản lý.
- Khi khách hàng có thêm Milestone có nghĩa là có cơ hội mở rộng hợp đồng, cần giúp khách hàng làm rõ, tư vấn, và báo cáo cho quản lý để đàm phán hợp đồng — xem [Feature Request](../po-feature-request/feature-request-process.md).

---

## Đặt tên Milestone thế nào?

Tên Milestone phải cụ thể và đủ khái quát, để đọc lên là cả team và khách hình dung ra ngay cần làm gì. Tên tốt có hai phần: **đối tượng** cụ thể và **việc cần làm** với nó — `Lighter Platform Integration`, `Vault Contracts & Privy Sign-in Setup`. Tên như `M3`, `BE phase 2` thì không ai đoán được bên trong có gì. Tên như `Lighter - Trading` mới cho biết chủ đề, chưa cho biết việc.

Xem [mẫu đặt tên Milestone](./milestone-create-example.md#1-milestone).

---

## Năm task Milestone nào cũng phải có

Đây là 4 luật đầu tiên trong Board Rule *(nằm ở tab `README` của mọi board, xem đủ ở phần quy tắc cứng của [quy trình Khởi tạo Board](../po-board-create/board-create-process.md))*. Bốn luật này là bốn việc **dễ bị quên nhất** — không có dòng trên board thì không ai làm:

- **UX/UI** — Dev code xong mới phát hiện chưa có design cho trạng thái lỗi, trạng thái rỗng. Có task UX/UI ngay từ đầu Milestone = design đi trước code.
- **QA UI** — Task QA tổng chỉ kiểm kết quả cuối cùng: tính năng chạy đúng hay sai. Giao diện lệch design *(sai khoảng cách, sai màu, thiếu trạng thái loading/rỗng/lỗi, vỡ trên màn hình nhỏ)* vẫn "chạy đúng" nên dễ lọt tới khách. Mỗi Milestone có ít nhất 1 task QA UI, giao cho **chính dev đã code UI đó**: soát giao diện trên sản phẩm thật so với design, nộp ảnh Expected *(design)* và Actual *(đã code)* trong Pull Request = sản phẩm xịn và đúng chuẩn, không chỉ chạy được.
- **QA** — Không có task QA, đến ngày bàn giao mới thấy chưa ai test. Có task QA với Expected done date sau các task dev = QA có chỗ đứng trong kế hoạch, không phải "làm thêm nếu còn thời gian".
- **Code Refactor** — Refactor là nợ kỹ thuật mà **chỉ dev biết** — code cũ cần viết lại, performance cần tối ưu, dependency cần cập nhật. Không có task riêng, refactor sẽ luôn bị đẩy xuống cuối vì không "gấp" bằng feature mới — rồi nợ chồng nợ cho đến khi hệ thống quá chậm hoặc quá khó maintain. Mỗi Milestone một task refactor = trả nợ đều đặn, không để dồn.

Ngoài 4 luật trên, khi tách Milestone thành task, hãy kiểm thêm **xử lý lỗi**. Task thường chỉ được viết cho luồng người dùng làm đúng và mạng chạy ổn: đặt lệnh thành công, rút tiền thành công. Lúc lệnh bị từ chối, sàn trả lỗi, giao dịch treo giữa chừng thì không có task nào, nên cũng không có giờ nào trong Estimate. Tách xử lý lỗi thành task riêng thì nó được estimate, được làm, và được QA test. Xem [mẫu danh sách task của một Milestone](./milestone-create-example.md#danh-sách-task-của-một-milestone--mẫu-chưa-tốt).

---

## Khi nào cần task research, và research xong thì nộp gì?

Có những việc chưa estimate được vì chưa biết cách làm: tích hợp một bên thứ ba chưa có tài liệu rõ, một công nghệ team chưa dùng bao giờ, một yêu cầu có nhiều cách hiểu về kỹ thuật. Đoán số giờ cho những việc này thì gần như chắc chắn sai.

Lúc đó, tạo trước một **task research**. Nghiên cứu cũng tốn thời gian thật, nên task research được đối xử như mọi task khác: nằm dưới Milestone mà nó phục vụ, có người nhận, có Estimate không quá 4 tiếng, có Expected done date.

Đầu ra của task research là **một bản báo cáo ngắn**, trả lời 2 câu hỏi:

1. Có những cách giải quyết nào?
2. Chọn cách nào, và tại sao?

Báo cáo xong thì đặt link ở cột Notes của task. Có cách giải quyết đã chọn, PO cùng Tech Lead mới estimate phần làm thật. Một task research mà kết thúc bằng câu *"em tìm hiểu xong rồi anh"* thì không ai dùng lại được, và lần sau gặp vấn đề tương tự lại phải tìm hiểu từ đầu.

Xem [mẫu task research và báo cáo](./milestone-create-example.md#3-task-research).

---

## Dùng AI tách task từ BRD — PO và Tech Lead chốt lại

Có BRD hoặc PRD rồi thì bạn không cần tự gõ từng dòng task. Đưa cho AI đầu vào của Milestone kèm [AI Instruction tách task](./template/milestone-create-ai-instruction.md):

```
Đọc AI instruction đính kèm. Milestone: Referral & Fee Rebate Rollout (dự án Helios).
Đầu vào: BRD FR-001 đính kèm (Mục 1–3).
Tách thành task để dán vào board.
```

AI trả về bảng `Milestones · Tasks · Estimate (h) · Notes` đúng cột của board, đã có đủ task UX/UI, QA, Code Refactor và xử lý lỗi, kèm danh sách *task nào phục vụ BR nào*, các trường hợp đặc biệt AI **gợi ý** nhưng không tự thêm, và câu hỏi mở. Bảng này là **bản nháp** — bạn và Tech Lead vẫn ngồi soát ở bước ESTIMATE.

Khi soát bản nháp, kiểm 4 điều:

1. **Mỗi task truy ngược được về một yêu cầu** trong BRD *(một `BR-XXX` hoặc một mục In Scope)*. Task không truy ngược được là scope thừa — bỏ đi. Một BR không có task nào là bị sót — thêm vào.
2. **Không bỏ sót tầng.** Đi lần lượt: thiết kế → dữ liệu → xử lý phía server → giao diện → xử lý lỗi → kiểm thử → refactor. Tầng nào cần mà chưa có task là chỗ Estimate sẽ hụt.
3. **Tên task = hành động + đối tượng cụ thể**, người khác nhận task đọc là biết phải làm gì, khách đọc là hiểu. `Trading` hay `Do backend work` thì chưa đạt.
4. **Số giờ AI gợi ý chỉ là điểm bắt đầu.** Tech Lead chốt lại từng dòng — AI không biết code hiện tại của dự án, không biết task nào đụng vào phần hệ thống đang mong manh.

> **AI không thay được buổi ngồi cùng Tech Lead.** AI giúp bạn có bảng đủ hạng mục trong 2 phút thay vì 30 phút, để thời gian ngồi với Tech Lead dành cho việc quan trọng: tìm phần còn thiếu và chốt số giờ thật.

---

## Vì sao PO estimate cùng Tech Lead / Dev?

PO hiểu khách cần gì. Dev hiểu hệ thống cần gì. Estimate một mình thì chỉ thấy một nửa bức tranh.

Việc estimate thường diễn ra từ lúc làm proposal, khi team dự án chưa được thành lập. Lúc đó PO ngồi cùng Tech Lead hoặc một senior của Team Asimov. Khi có team, Dev nhận task xem lại số giờ của task mình.

- **PO estimate một mình** sẽ sót hạng mục kỹ thuật — rồi giữa sprint mới nghe *"cái này phải viết thêm migration nữa anh ơi"*, *"phải cấu hình lại server mới chạy được"*.
- **Dev estimate một mình** sẽ sót hạng mục khách cần — màn hình trạng thái lỗi, email thông báo, trang hướng dẫn — những thứ không nằm trong code nhưng khách nhìn thấy đầu tiên.

Cách tồi:

```
PO tự điền Estimate cho 30 task trong 15 phút, gửi link board vào group:
"Mọi người xem task tuần này nhé."
→ Thứ Tư Dev báo: "Task deposit này phải 2 ngày chứ không phải 4h đâu anh."
```

Tại sao tồi: Estimate theo cảm giác, nên mới giữa tuần sprint đã trễ.

Cách tốt:

```
PO mở PRD, đi qua từng Milestone cùng Tech Lead.
PO: "Milestone Withdraw có 3 task: form rút tiền, xác nhận, lịch sử giao dịch."
TL: "Thiếu task xử lý rút tiền bị treo ở bridge, cái đó mất 4h. Form rút tiền cũng phải tách đôi — 6h là quá 4h rồi."
→ Board có đủ hạng mục, không task nào quá 4 tiếng.
```

Tại sao tốt: Dev chỉ ra phần PO không thấy. Task được tách nhỏ ngay khi estimate, không phải đợi tới lúc làm mới biết.

---

## Bỏ trống Estimate thì sao?

*"Task nhỏ thôi, điền giờ làm gì."* Rồi đến cuối tuần, board có 30 task mà không ai biết team đã bỏ ra bao nhiêu giờ.

Khi khách hỏi effort của tuần này, PO không có số để trả lời. Khó thấy hơn là chuyện Estimate còn là dữ liệu để đánh giá team và để báo giá dự án sau. Cột Estimate bỏ trống hoặc điền đại thì số liệu đánh giá và thực tế không khớp nhau, và lần báo giá tới lại phải đoán.

Vì vậy task mới lên board lúc nào cũng có số giờ, ước lượng cùng người sẽ làm — kể cả task phát sinh giữa sprint trong buổi [Internal Daily](../po-internal-daily/internal-daily-process.md), và task Dev tự thêm khi phát hiện việc trong lúc làm *(user flow bị sót, Code Refactor, Research, tách task quá 4 tiếng — xem [Dev Task Add](../../04-developer/dev-task-add/task-add-process.md))*. Dev chỉ được thêm task vào Milestone đã có; Milestone mới luôn đi qua quy trình này.

---

## Tóm lại

| Câu hỏi | Trả lời |
|---------|---------|
| Milestone lớn cỡ nào? | Một tính năng, 1 người hoặc team < 5 người làm dưới 1 tuần |
| Ai chịu trách nhiệm? | Đúng 1 người cho 1 Milestone tại 1 thời điểm |
| Đặt tên thế nào? | Đối tượng cụ thể + việc cần làm: `Lighter Platform Integration` |
| Tách task cần đủ gì? | UX/UI, QA UI, QA, Code Refactor, xử lý lỗi, mỗi task ≤ 4 tiếng |
| Estimate với ai? | PO ngồi cùng Tech Lead / Dev có kinh nghiệm. Ghi giờ thật, buffer cộng ở bước báo giá |
| Chưa biết cách làm thì sao? | Tạo task research ≤ 4 tiếng, nộp báo cáo: các cách giải quyết, cách chọn và lý do |
| Dùng AI tách task được không? | Được — AI ra bản nháp đủ hạng mục; PO soát truy ngược về BRD, đủ tầng, tên task; Tech Lead chốt số giờ |
| Dev phát hiện thêm việc khi đang làm? | Dev tự thêm task vào Milestone đã có. Milestone mới thì Dev báo PO, PO chạy quy trình này |

---

## Links

- [Quy trình Tạo Milestone](./milestone-create-process.md) — `DEFINE → BREAKDOWN → ESTIMATE`
- [Mẫu Milestone & Task](./milestone-create-example.md)
- [AI Instruction tách task](./template/milestone-create-ai-instruction.md) — Đưa cho AI cùng BRD/PRD để có bản nháp danh sách task
- [Dev Task Add](../../04-developer/dev-task-add/task-add-process.md) — Dev thêm task phát sinh vào Milestone đã có
- [Khởi tạo Board](../po-board-create/board-create-process.md) — Board Rule, 8 cột
- [Feature Request](../po-feature-request/feature-request-process.md) — Khi khách thêm Milestone mới

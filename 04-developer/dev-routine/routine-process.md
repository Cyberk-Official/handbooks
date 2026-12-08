---
type: process
tags: [process, dev-daily, personal-management, board, google-sheet]
created-date: 2026-09-02
updated-date: 2026-12-04
author: anderson
status: Nháp
---

# Quy trình Daily Routine

**Người chịu trách nhiệm:** Brian
**Cập nhật lần cuối:** 2026-12-04
**Trạng thái:** Nháp

## Why

Hầu hết con người có trí nhớ rất kém. Chúng ta không thể nhớ hết việc cần làm — đặc biệt khi làm việc trong nhiều Milestone, nhiều dự án cùng lúc. Não bộ giỏi *suy nghĩ*, nhưng tệ ở việc *lưu trữ*. Nếu bạn đang giữ danh sách công việc trong đầu, bạn sẽ quên — không phải "có thể quên", mà là **chắc chắn sẽ quên**.

Vì vậy, việc đầu tiên của một developer chuyên nghiệp không phải là code giỏi — mà là **quản lý công việc cá nhân**. Và công cụ để làm điều đó chính là **phần task của mình trên board** — tab sprint trong file Google Sheet `[Project]-Management`, nơi mọi thứ bạn cần làm, đang làm, và đã xong đều hiển thị rõ ràng trong 1 click.

> Phần task của bạn trên board là "bộ nhớ ngoài" của bạn. Não bạn dùng để giải quyết vấn đề, board dùng để nhớ.

## Trigger

**Mỗi ngày làm việc — phản xạ đầu tiên.**

Đảm bảo rằng phản xạ đầu tiên khi ngồi vào bàn làm việc của developer **không phải là mở IDE và code**, mà là **mở phần task của mình trên board** để:
1. Nhìn tổng quan công việc của mình
2. Lựa chọn việc **quan trọng và khẩn cấp nhất** để làm trước
3. Cập nhật trạng thái cho những gì đã thay đổi

Nếu bạn ngồi xuống và lập tức bắt đầu code mà không kiểm tra board — bạn đang làm việc theo quán tính, không phải theo ưu tiên.

---

## Flow

Việc của tuần đã được chia theo Milestone ngay từ đầu tuần, trong buổi [Retro](../../03-all-team/team-retrospective/retrospective-process.md): mỗi người nhận trọn phần Milestone, phần module của mình, và chịu trách nhiệm module đó chạy tốt. Trong tuần, một ngày của developer là một vòng **24 giờ** khép kín: **làm và tự test hôm nay, buổi họp hôm sau demo cho cả team cùng soi.** Board là trung tâm — mọi bước bắt đầu và kết thúc ở board.

```mermaid
flowchart LR
    A["DEMO"] --> B["CODE"]
    B --> C["TEST"]
    C --> D["UPDATE"]
    D -.-> A

    style A fill:#4dabf7,stroke:#333,color:#fff
    style B fill:#ffa94d,stroke:#333,color:#fff
    style C fill:#69db7c,stroke:#333,color:#000
    style D fill:#9775fa,stroke:#333,color:#fff
```

**Nguyên tắc cốt lõi:** Developer luôn phải đảm bảo **mọi công việc** của mình — cần làm, đang làm, đã xong — được hiển thị rõ ràng trên board. Nếu một việc tồn tại mà board không biết, thì việc đó không tồn tại trong mắt team.

---

## Roles

| Vai trò | Chịu trách nhiệm gì |
|---------|---------------------|
| **Developer** | Owner của phần Milestone, phần module mình nhận từ đầu tuần — đảm bảo module đó chạy tốt, kể cả sửa bug của nó. Chủ động quản lý phần task của mình trên board: chọn task theo ưu tiên, cập nhật Status và Progress, báo blocker, thêm task phát sinh theo [Dev Task Add](../dev-task-add/task-add-process.md) |
| **PO** | Chia việc theo Milestone cho cả tuần ở buổi [Retro](../../03-all-team/team-retrospective/retrospective-process.md) đầu tuần; dẫn buổi [Internal Daily](../../05-product-owner/po-internal-daily/internal-daily-process.md); cùng owner module lên plan sửa bug bắt được trong DEMO; xác nhận task phát sinh; viết Daily Report gửi khách từ board |
| **Tech Lead** | Hỗ trợ khi dev bị block, xem lại task refactor / research, giúp tách task khó |

---

## Steps

| # | Việc làm | Ai làm | Đầu ra | Timeline |
|---|----------|--------|--------|----------|
| 1 | **DEMO — Show kết quả, cùng bắt bug, lên plan sửa luôn:** Trong buổi [Internal Daily](../../05-product-owner/po-internal-daily/internal-daily-process.md), mở sản phẩm đang chạy và show phần mình làm xong từ buổi họp hôm qua — bằng sản phẩm thật, không bằng lời kể. Cả team dùng thử, cả luồng đúng lẫn trường hợp lỗi, và nói thẳng **đúng hay chưa đúng** so với yêu cầu:<br>• Chưa đúng yêu cầu → ghi lại phản hồi, chỉnh trong hôm nay<br>• Bug → log GitHub Issue theo [quy trình log bug](../../06-qa/qa-bugs-logs/qa-bugs-logs-process.md), **lên plan sửa ngay trong buổi**: owner của module nhận sửa, có task sửa trong Milestone đó, có ngày xong<br>• Việc phát sinh của mình *(user flow bị sót, Code Refactor, Research)* → thêm task theo [Dev Task Add](../dev-task-add/task-add-process.md)<br>DEMO **không phải buổi chia việc** — việc đã chia theo Milestone từ đầu tuần | Developer *(cả team cùng soi)* | Team thấy tận mắt kết quả 24 giờ qua; mọi bug bắt được đã có issue, người sửa và ngày sửa | Giờ họp cố định của team |
| 2 | **CODE — Chọn task rồi làm, board chạy cùng nhịp:** Trước khi mở IDE, mở tab sprint, lọc cột Assignee theo tên mình — đó là phần Milestone bạn đã nhận từ đầu tuần, cộng task sửa bug vừa lên plan ở DEMO. Dùng [ma trận Quan trọng – Khẩn cấp](./routine-handbook.md#ma-tran-uu-tien-—-cach-chon-task-đau-ngay) để chọn task, và tự hỏi: *"Đến buổi họp ngày mai, mình show được gì?"* Task không xong kịp trong 24 giờ → tách nhỏ trước khi làm. Chuyển task đã chọn sang `Doing` *(tối đa 3 task)*, rồi tập trung code:<br>• Phát hiện việc mới → thêm task **trước** khi bắt tay làm<br>• Gặp blocker → chuyển `Pending`, ghi ở Notes đang chờ gì, chờ ai, nhắn Telegram cho PO ngay. Chọn task khác trong lúc chờ<br>• Xong code → lint, unit test xanh, commit → sang TEST, chưa chuyển `Done` | Developer | Task của 24 giờ tới ở `Doing`; code đã commit | Ngay sau buổi họp và trong ngày |
| 3 | **TEST — Tự test, log bug, report vào tab `Testcase`:** Làm theo [Quy trình test cho Developer](../dev-test/dev-test-process.md) *(`CODE → TEST → REPORT`)*: chạy đúng các test case trong tab `Testcase` *(manual test, không test theo cảm tính)*, bug bắt được log lên GitHub theo [quy trình log bug](../../06-qa/qa-bugs-logs/qa-bugs-logs-process.md), kết quả và Bug ID report vào tab `Testcase` trên board. Làm xong task nào test **ngay** task đó, không gom nhiều task test một lần. Report xong mới chuyển task `Done`, Progress `100%`, rồi quay lại CODE với task tiếp theo. CODE ↔ TEST lặp liên tục cho đến khi xong Milestone; task cuối xong thì [chạy lại toàn bộ case của Milestone](../dev-test/dev-test-process.md#test-theo-milestone) trước khi báo Milestone xong | Developer | Tab `Testcase` đúng thực tế; task `Done` | Ngay sau khi xong code mỗi task |
| 4 | **UPDATE — Dọn board trước khi tắt máy:** Status, Progress đúng thực tế; mọi việc làm hôm nay đều có một task mang đúng tên việc đó; chuẩn bị sẵn thứ sẽ demo ở buổi họp hôm sau. Board là dữ liệu PO dùng để viết Daily Report gửi khách | Developer | Board sạch, không có việc "không tên", sẵn sàng cho DEMO | Cuối ngày |

> **Tại sao là 24 giờ?**
> Cyberk chạy sprint 1 tuần nhưng [phản hồi mỗi ngày](../../01-cyberk-way/5.1-sprint-mot-ngay.md). Task nhận hôm nay mà ba ngày sau mới show thì ba ngày đó team, PO và khách đều không biết bạn đang đi đúng hay sai hướng. Task xong trong 24 giờ thì sai hướng bị bắt ngay hôm sau — sửa mất vài giờ, không phải vài ngày. Đó cũng là lý do mỗi task không quá 4 tiếng.

> **Tại sao phải ghi việc lên board ngay trong buổi họp?**
> Sau buổi họp, bạn sẽ mở IDE, bắt đầu code — và những gì vừa thảo luận sẽ **chìm vào quên lãng** trong vòng 30 phút. Ghi lên board mất 2 phút. Quên việc rồi phải hỏi lại mất 2 ngày.

---

## Rules

| Quy tắc | Lý do |
|---------|-------|
| **Phản xạ đầu ngày: mở Board, không phải IDE** | Code trước khi check board = có thể đang làm sai việc |
| **Board = thực tế — mọi lúc** | Board nói dối → team nhìn sai → quyết định sai |
| **Việc làm hôm nay → buổi họp hôm sau demo được kết quả** | Phản hồi mỗi ngày: sai hướng bị bắt sau 24 giờ, không phải sau 3 ngày. Demo càng nhiều, sản phẩm càng ổn định |
| **DEMO để show và bắt bug, không để chia việc** | Việc đã chia theo Milestone từ đầu tuần. Biến DEMO thành buổi giao việc thì không còn thời gian soi sản phẩm, và mất tính ownership |
| **Bug trong module của mình là việc của mình** | Owner hiểu module nhất, sửa nhanh nhất. Ownership nghĩa là chịu trách nhiệm module chạy tốt, không chỉ là code xong task |
| **Tối đa 3 task `Doing` cùng lúc** | Nhiều hơn = không task nào được tập trung. Context switching giết năng suất |
| **Chưa TEST và report vào tab `Testcase` thì chưa được chuyển `Done`** | `Done` mà không có kết quả test chỉ là "em nghĩ là xong" — lỗi sẽ để QA hoặc khách bắt hộ |
| **Blocker → chuyển `Pending`, ghi Notes, báo Telegram ngay — không chờ buổi họp hôm sau** | Chờ 1 ngày = cả team mất 1 ngày |
| **Mọi việc phải có trên board, mang đúng tên việc đó** | Việc "vô hình" = không ai giúp được khi kẹt, và không trả lời được *"hôm nay bạn đã làm gì?"* |

---

## Exceptions

| Tình huống | Hành động |
|-----------|----------|
| Không có task nào trên board | Chủ động review Milestone còn lại, mở tab sprint tuần sau. Vẫn hết task → **báo PO ngay** trong buổi sáng, không chờ hết ngày |
| Task bị block bởi người khác *(Design chưa xong, API chưa có)* | Chuyển `Pending`, ghi ở Notes đang chờ gì, chờ ai; báo Telegram. **Không ngồi chờ** — pick task khác trong lúc đợi |
| **Khách nhắn thẳng** nhờ làm gấp *(hotfix, yêu cầu mới)* | Không tự nhận làm. Chuyển cho PO ngay — PO xử lý theo [Internal Daily](../../05-product-owner/po-internal-daily/internal-daily-process.md) *(bug)* hoặc [Feature Request](../../05-product-owner/po-feature-request/feature-request-process.md) *(yêu cầu mới)* |
| Task **không kịp demo** ở buổi họp hôm sau *(VD tưởng 2 giờ hoá ra mất 2 ngày)* | Show phần đã chạy được và nói rõ còn lại gì. Cập nhật Estimate, Progress, Expected done date; tách phần còn lại theo [Dev Task Add](../dev-task-add/task-add-process.md) và báo PO |
| Task hôm qua **không có giao diện để show** *(backend, hạ tầng, research)* | Show kết quả chạy được: API trả về đúng, test pass, log chạy thật, hoặc link báo cáo research. Chưa có gì chạy được → nói rõ đang kẹt ở đâu |
| **Vắng buổi họp** *(nghỉ phép, ốm)* | Báo PO trên Telegram trước giờ họp. Board phải đúng từ tối hôm trước để PO hoặc người nhận bàn giao demo thay. Ngày quay lại chạy lại đủ 4 bước |

---

## Checklist

**DEMO**
- [ ] Đã show trên sản phẩm phần làm xong từ buổi họp hôm qua
- [ ] Phản hồi đúng / chưa đúng đã ghi lại
- [ ] Mỗi bug bắt được đã có GitHub Issue, người sửa và ngày sửa

**CODE**
- [ ] Đã mở tab sprint trước khi mở IDE, lọc theo tên mình
- [ ] Task đã chọn demo được ở buổi họp hôm sau; task quá to đã tách
- [ ] Đã chuyển sang `Doing` *(không quá 3 task)*
- [ ] Việc phát sinh đã thành task trước khi bắt tay làm
- [ ] Task bị block đã ở `Pending`, Notes ghi đang chờ gì, chờ ai, đã báo Telegram

**TEST**
- [ ] Đã chạy test theo [Quy trình test cho Developer](../dev-test/dev-test-process.md); bug bắt được đã có GitHub Issue
- [ ] Kết quả và Bug ID đã report vào tab `Testcase` trước khi chuyển `Done`

**UPDATE**
- [ ] Task xong đã `Done`, `100%`; task dở đã cập nhật Progress
- [ ] Mọi việc làm hôm nay đều có một task mang đúng tên việc đó
- [ ] Đã biết ngày mai mình sẽ demo gì

---

## Links

- [Dev Routine Handbook — Cẩm nang cách nghĩ](./routine-handbook.md) — Ma trận ưu tiên, board khỏe hay bệnh, các tình huống hằng ngày
- [Dev Task Add](../dev-task-add/task-add-process.md) — Thêm task phát sinh, tách task quá 4 tiếng
- [Quy trình test cho Developer](../dev-test/dev-test-process.md) — bước TEST chia nhỏ: `CODE → TEST → REPORT`
- [Internal Daily (PO)](../../05-product-owner/po-internal-daily/internal-daily-process.md) — Buổi họp hằng ngày và Daily Report gửi khách
- [Cẩm nang Board — 8 cột, Status](../../05-product-owner/po-board-create/board-create-handbook.md)
- [Quy chuẩn quản lý source code và Git](../dev-source-code-git/dev-source-code-git-policy.md) — tên branch, commit message, quy tắc PR và tag release

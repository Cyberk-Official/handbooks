---
type: process
tags: [process, dev-daily, personal-management, board, google-sheet]
created-date: 2026-09-02
updated-date: 2026-12-08
author: anderson
status: Nháp
---

# Quy trình Daily Routine

**Người chịu trách nhiệm:** Brian
**Cập nhật lần cuối:** 2026-12-08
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

Việc của tuần đã được chia theo Milestone ngay từ đầu tuần, trong buổi [Retro](../../03-all-team/team-retrospective/retrospective-process.md): mỗi người nhận trọn phần Milestone, phần module của mình, và chịu trách nhiệm module đó chạy tốt. Trong tuần, một ngày của developer là một vòng **24 giờ** khép kín: **làm và tự test hôm nay, buổi họp hôm sau demo cho cả team cùng soi.** Board là trung tâm, và được cập nhật **ngay trong lúc làm**: code xong thì cập nhật Progress, test xong thì điền kết quả vào tab `Testcase` và chuyển `Done`. Không có bước "dọn board cuối ngày".

```mermaid
flowchart LR
    A["DEMO"] --> B["CODE"]
    B --> C["TEST"]
    C -.-> A

    style A fill:#4dabf7,stroke:#333,color:#fff
    style B fill:#ffa94d,stroke:#333,color:#fff
    style C fill:#69db7c,stroke:#333,color:#000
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
| 1 | **DEMO — Show kết quả, cùng bắt bug, lên plan sửa luôn:** Trước giờ họp: liếc lại phần task của mình trên board, đảm bảo đúng thực tế *(PO viết Daily Report gửi khách từ board ngay sau buổi họp)*, và mở sẵn trên môi trường dev/staging phần sẽ show. Trong buổi [Internal Daily](../../05-product-owner/po-internal-daily/internal-daily-process.md), mở sản phẩm đang chạy và show phần mình làm xong từ buổi họp hôm qua — bằng sản phẩm thật, không bằng lời kể. Cả team dùng thử, cả luồng đúng lẫn trường hợp lỗi, và nói thẳng **đúng hay chưa đúng** so với yêu cầu:<br>• Chưa đúng yêu cầu → ghi lại phản hồi, chỉnh trong hôm nay<br>• Bug → log GitHub Issue theo [quy trình log bug](../../06-qa/qa-bugs-logs/qa-bugs-logs-process.md), **lên plan sửa ngay trong buổi**: owner của module nhận sửa, có task sửa trong Milestone đó, có ngày xong<br>• Việc phát sinh của mình *(user flow bị sót, Code Refactor, Research)* → thêm task theo [Dev Task Add](../dev-task-add/task-add-process.md)<br>DEMO **không phải buổi chia việc** — việc đã chia theo Milestone từ đầu tuần | Developer *(cả team cùng soi)* | Team thấy tận mắt kết quả 24 giờ qua; mọi bug bắt được đã có issue, người sửa và ngày sửa | Trước và trong giờ họp cố định của team |
| 2 | **CODE — Chọn task, code, cập nhật board ngay khi có thay đổi:** Trước khi mở IDE, mở tab sprint, lọc cột Assignee theo tên mình — đó là phần Milestone bạn đã nhận từ đầu tuần, cộng task sửa bug vừa lên plan ở DEMO. Dùng [ma trận Quan trọng – Khẩn cấp](./routine-handbook.md#ma-tran-uu-tien-—-cach-chon-task-đau-ngay) để chọn task, và tự hỏi: *"Đến buổi họp ngày mai, mình show được gì?"* Task không xong kịp trong 24 giờ → tách nhỏ trước khi làm. Board cập nhật **ngay lúc việc xảy ra**, không dồn cuối ngày:<br>• Bắt đầu làm → chuyển `Doing` *(tối đa 3 task)*<br>• Phát hiện việc mới → thêm task **trước** khi bắt tay làm<br>• Làm lâu hơn Estimate → tăng Estimate theo giờ thực tế, ghi nguyên nhân ở Notes<br>• Gặp blocker → chuyển `Pending`, ghi ở Notes đang chờ gì, chờ ai, nhắn Telegram cho PO ngay. Chọn task khác trong lúc chờ<br>• Code UI xong → chụp ảnh **Actual** *(UI đã code trên môi trường dev)*, đặt cạnh ảnh **Expected** *(design)*, đính kèm vào Pull Request làm evidence UI đã code đúng theo [Quy chuẩn Git](../dev-source-code-git/dev-source-code-git-policy.md). Không có design → vẫn đính kèm Actual, ghi chú rõ trong PR<br>• Code xong → lint, unit test xanh, commit, **cập nhật Progress** *(VD `80%` — code xong, chờ test)* → sang TEST ngay, chưa chuyển `Done` | Developer | Code đã commit; Status, Progress, Estimate trên board đúng thực tế | Ngay sau buổi họp và trong ngày |
| 3 | **TEST — Test ngay, điền kết quả, chuyển `Done`:** Làm theo [Quy trình test cho Developer](../dev-test/dev-test-process.md) *(`CODE → TEST → REPORT`)*: code xong là test **ngay**: tự tay chạy hết test case của task trong tab `Testcase` *(manual test)*, không có case thì tự viết và báo QA Tổng (Hương), bug bắt được log lên GitHub theo [quy trình log bug](../../06-qa/qa-bugs-logs/qa-bugs-logs-process.md), **điền ngay** `Result`, `Executor`, `Execute date`, `Bug ID` vào tab `Testcase`. Làm xong task nào test **ngay** task đó, không gom nhiều task test một lần. Điền xong mới chuyển task `Done`, Progress `100%` trên board, rồi quay lại CODE với task tiếp theo. CODE ↔ TEST lặp liên tục cho đến khi xong Milestone; task cuối xong thì [chạy lại toàn bộ case của Milestone](../dev-test/dev-test-process.md#test-theo-milestone) trước khi báo Milestone xong | Developer | Tab `Testcase` đúng thực tế; task `Done` | Ngay sau khi xong code mỗi task |

> **Tại sao là 24 giờ?**
> Cyberk chạy sprint 1 tuần nhưng [phản hồi mỗi ngày](../../01-cyberk-way/5.1-sprint-mot-ngay.md). Task nhận hôm nay mà ba ngày sau mới show thì ba ngày đó team, PO và khách đều không biết bạn đang đi đúng hay sai hướng. Task xong trong 24 giờ thì sai hướng bị bắt ngay hôm sau — sửa mất vài giờ, không phải vài ngày. Đó cũng là lý do mỗi task không quá 4 tiếng.

> **Tại sao phải ghi việc lên board ngay trong buổi họp?**
> Sau buổi họp, bạn sẽ mở IDE, bắt đầu code — và những gì vừa thảo luận sẽ **chìm vào quên lãng** trong vòng 30 phút. Ghi lên board mất 2 phút. Quên việc rồi phải hỏi lại mất 2 ngày.

---

## Rules

| Quy tắc | Lý do |
|---------|-------|
| **Phản xạ đầu ngày: mở Board, không phải IDE** | Code trước khi check board = có thể đang làm sai việc |
| **Board = thực tế — mọi lúc. Cập nhật ngay lúc việc xảy ra, không dồn cuối ngày** | Board nói dối → team nhìn sai → quyết định sai. Dồn cuối ngày thì hay quên, và PO viết Daily Report từ một board đã cũ |
| **Việc làm hôm nay → buổi họp hôm sau demo được kết quả** | Phản hồi mỗi ngày: sai hướng bị bắt sau 24 giờ, không phải sau 3 ngày. Demo càng nhiều, sản phẩm càng ổn định |
| **DEMO để show và bắt bug, không để chia việc** | Việc đã chia theo Milestone từ đầu tuần. Biến DEMO thành buổi giao việc thì không còn thời gian soi sản phẩm, và mất tính ownership |
| **Bug trong module của mình là việc của mình** | Owner hiểu module nhất, sửa nhanh nhất. Ownership nghĩa là chịu trách nhiệm module chạy tốt, không chỉ là code xong task |
| **Tối đa 3 task `Doing` cùng lúc** | Nhiều hơn = không task nào được tập trung. Context switching giết năng suất |
| **Code xong phải test ngay. Task chỉ `Done` khi dev đã tự tay chạy hết test case của task đó** — không có case thì tự viết case, báo QA Tổng (Hương) ngay | `Done` mà chưa test chỉ là "em nghĩ là xong". **Hậu quả:** QA hoặc khách bắt bug hộ, task phải mở lại, sửa lúc đã quên code tốn gấp nhiều lần; Daily Report gửi khách báo "xong" một thứ chưa chạy được |
| **Task, Milestone chưa xong phần QA tương ứng thì không được đánh dấu là xong** — task chưa chạy hết test case → chưa `Done`; Milestone còn task QA UI hoặc QA chưa `Done` → Milestone chưa xong | **Hậu quả:** board báo xong nhưng sản phẩm chưa ai kiểm; PO chốt ngày bàn giao, khách nhận bản có bug; sau đó phải hotfix gấp, cả team bỏ việc đang làm để chữa cháy, và uy tín với khách mất trước khi kịp sửa. PO sẽ chuyển task, Milestone đánh dấu sai về lại `Doing` |
| **Code UI xong phải nộp evidence: ảnh Expected *(design)* + Actual *(đã code)* trong Pull Request; không có design thì ghi chú rõ. Task QA UI của Milestone do chính dev code UI đó làm** | Hai ảnh đặt cạnh nhau để reviewer so sánh ngay, không cần mở lại design. Không có ảnh thì "đúng design" chỉ là lời nói. **Hậu quả:** giao diện lệch design lọt tới buổi DEMO hoặc tới khách, Designer và QA phải soát lại từng màn, dev sửa lại UI đã đóng |
| **Làm lâu hơn Estimate → tăng Estimate cho đúng thực tế, kể cả khi vượt 4 tiếng, và ghi nguyên nhân ở cột Notes** | Estimate là dữ liệu PO dùng để tính ngày bàn giao và báo giá dự án sau. **Hậu quả khi giữ số cũ:** board nói 4 giờ trong khi thực tế 9 giờ, PO tính sai ngày, tab `Members` sai tải, và lần sau team lại estimate sai đúng chỗ đó vì không ai biết vì sao lố |
| **Blocker → chuyển `Pending`, ghi Notes, báo Telegram ngay — không chờ buổi họp hôm sau** | Chờ 1 ngày = cả team mất 1 ngày |
| **Mọi việc phải có trên board, mang đúng tên việc đó** | Việc "vô hình" = không ai giúp được khi kẹt, và không trả lời được *"hôm nay bạn đã làm gì?"* |

---

## Exceptions

| Tình huống | Hành động |
|-----------|----------|
| Không có task nào trên board | Chủ động review Milestone còn lại, mở tab sprint tuần sau. Vẫn hết task → **báo PO ngay** trong buổi sáng, không chờ hết ngày |
| Task bị block bởi người khác *(Design chưa xong, API chưa có)* | Chuyển `Pending`, ghi ở Notes đang chờ gì, chờ ai; báo Telegram. **Không ngồi chờ** — pick task khác trong lúc đợi |
| **Khách nhắn thẳng** nhờ làm gấp *(hotfix, yêu cầu mới)* | Không tự nhận làm. Chuyển cho PO ngay — PO xử lý theo [Internal Daily](../../05-product-owner/po-internal-daily/internal-daily-process.md) *(bug)* hoặc [Feature Request](../../05-product-owner/po-feature-request/feature-request-process.md) *(yêu cầu mới)* |
| Task **không kịp demo** ở buổi họp hôm sau *(VD tưởng 2 giờ hoá ra mất 2 ngày)* | Show phần đã chạy được và nói rõ còn lại gì. Tăng Estimate theo số giờ thực tế *(kể cả quá 4 tiếng)*, ghi nguyên nhân ở Notes, cập nhật Progress, Expected done date. Phần còn lại tách được thành việc riêng thì tách theo [Dev Task Add](../dev-task-add/task-add-process.md); báo PO |
| Task hôm qua **không có giao diện để show** *(backend, hạ tầng, research)* | Show kết quả chạy được: API trả về đúng, test pass, log chạy thật, hoặc link báo cáo research. Chưa có gì chạy được → nói rõ đang kẹt ở đâu |
| **Vắng buổi họp** *(nghỉ phép, ốm)* | Báo PO trên Telegram trước giờ họp. Board đã đúng vì được cập nhật ngay trong CODE và TEST, nên PO hoặc người nhận bàn giao demo thay được. Ngày quay lại chạy lại đủ 3 bước |

---

## Checklist

**DEMO**
- [ ] Trước giờ họp: phần task của mình trên board đúng thực tế; đã mở sẵn phần sẽ demo
- [ ] Đã show trên sản phẩm phần làm xong từ buổi họp hôm qua
- [ ] Phản hồi đúng / chưa đúng đã ghi lại
- [ ] Mỗi bug bắt được đã có GitHub Issue, người sửa và ngày sửa

**CODE**
- [ ] Đã mở tab sprint trước khi mở IDE, lọc theo tên mình
- [ ] Task đã chọn demo được ở buổi họp hôm sau; task quá to đã tách
- [ ] Đã chuyển sang `Doing` *(không quá 3 task)*
- [ ] Việc phát sinh đã thành task trước khi bắt tay làm
- [ ] Task làm lâu hơn dự kiến đã tăng Estimate theo thực tế, Notes ghi nguyên nhân
- [ ] Task bị block đã ở `Pending`, Notes ghi đang chờ gì, chờ ai, đã báo Telegram
- [ ] Code UI xong đã đính kèm ảnh Expected + Actual vào Pull Request
- [ ] Code xong đã cập nhật Progress, rồi sang TEST ngay

**TEST**
- [ ] Đã tự tay chạy hết test case của task theo [Quy trình test cho Developer](../dev-test/dev-test-process.md); task chưa có case đã tự viết case và báo QA Tổng (Hương)
- [ ] Bug bắt được đã có GitHub Issue
- [ ] `Result`, `Executor`, `Execute date`, `Bug ID` đã điền vào tab `Testcase` ngay sau khi test
- [ ] Điền xong mới chuyển `Done`, Progress `100%`
- [ ] Không task, Milestone nào được đánh dấu xong khi phần QA tương ứng chưa xong

---

## Links

- [Dev Routine Handbook — Cẩm nang cách nghĩ](./routine-handbook.md) — Ma trận ưu tiên, board khỏe hay bệnh, các tình huống hằng ngày
- [Dev Task Add](../dev-task-add/task-add-process.md) — Thêm task phát sinh, tách task quá 4 tiếng
- [Quy trình test cho Developer](../dev-test/dev-test-process.md) — bước TEST chia nhỏ: `CODE → TEST → REPORT`
- [Internal Daily (PO)](../../05-product-owner/po-internal-daily/internal-daily-process.md) — Buổi họp hằng ngày và Daily Report gửi khách
- [Cẩm nang Board — 8 cột, Status](../../05-product-owner/po-board-create/board-create-handbook.md)
- [Quy chuẩn quản lý source code và Git](../dev-source-code-git/dev-source-code-git-policy.md) — tên branch, commit message, quy tắc PR và tag release

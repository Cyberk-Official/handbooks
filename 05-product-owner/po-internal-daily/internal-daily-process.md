---
type: delivery
tags: [process, dev-daily, board, google-sheet, client-management]
created-date: 2026-11-26
updated-date: 2026-12-03
author: anderson
status: Nháp
---

# Họp Internal Daily & Gửi báo cáo cho khách hàng

**Người chịu trách nhiệm:** PO dự án
**Cập nhật lần cuối:** 2026-11-26
**Trạng thái:** Nháp

## Why

Cyberk sống với triết lý *"Trăm nghe không bằng một thấy"*: chúng ta không nói "sắp xong rồi", chúng ta cho người khác thấy sản phẩm chạy được. Sprint của Cyberk dài 1 tuần, nhưng vòng lặp phản hồi diễn ra **mỗi ngày** — sai hướng thì sửa ngay ngày mai, không phải tuần sau.

Nếu buổi họp hằng ngày chỉ là mỗi người đọc lại việc mình làm, dự án sẽ gặp một trong hai chuyện. Một là **board lệch với thực tế**: task xong vẫn để `Doing`, việc mới phát sinh không ai đưa lên, bản PDF gửi khách sai. Hai là **khách mất niềm tin**: khách không thấy gì mới, tối nào cũng nhắn *"Tiến độ sao rồi em?"*.

Quy trình này giữ cho mỗi ngày đi qua cùng một vòng: team xem sản phẩm, sửa board theo những gì vừa thấy, rồi gửi khách **bản PDF export thẳng từ board**.

## Trigger

Mỗi ngày làm việc của dự án, từ ngày đầu Sprint 1 đến ngày [bàn giao](../po-handover/handover-process.md) — sau khi board đã được dựng theo [quy trình Khởi tạo Board](../po-board-create/board-create-process.md).

---

## Flow

```mermaid
flowchart LR
    A["DEMO"] --> B["CHANGE"]
    B --> C["REPORT"]

    style A fill:#4dabf7,stroke:#333,color:#fff
    style B fill:#ffa94d,stroke:#333,color:#fff
    style C fill:#69db7c,stroke:#333,color:#000
```

---

## Roles

| Vai trò | Chịu trách nhiệm gì |
|---------|---------------------|
| **Product Owner (PO)** | Dẫn buổi họp, ghi lại mọi thay đổi và việc mới phát hiện (*Demo*); đưa thay đổi lên board, viết Daily Report ở đầu tab sprint — dự án đã launch thì lấy thêm Production Metrics (*Change*); export PDF và gửi khách kèm tin nhắn summary (*Report*) |
| **Dev / Designer** | Show trên sản phẩm thật phần mình làm xong hôm qua (*Demo*); xác nhận task mới được giao, cập nhật Status và Progress task của mình, kể rõ mình đang kẹt ở đâu để PO viết vào phần vấn đề của Daily Report (*Change*) |
| **Tech Lead** | Đưa ra các giải pháp kỹ thuật kèm cái giá cho từng vấn đề trong Daily Report (*Change*) |
| **QA** | Dùng thử sản phẩm cùng team, chỉ ra lỗi ngay tại chỗ (*Demo*); chụp ảnh và đưa bug thẳng lên GitHub Issue theo [QA Bugs Logs](../../06-qa/qa-bugs-logs/qa-bugs-logs-process.md) (*Change*) |
| **Khách hàng** | Nhận bản PDF và tin nhắn summary mỗi ngày trong group `[Project] - Cyberk devs` (*Report*) |

---

## Steps

| # | Việc làm | Ai làm | Đầu ra | Timeline |
|---|----------|--------|--------|----------|
| 1 | **DEMO — Show sản phẩm của cả team hôm qua đã làm:** Mỗi người lần lượt mở sản phẩm đang chạy *(môi trường dev / staging)* và show phần mình làm xong hôm qua — bằng sản phẩm thật, không bằng code hay lời kể. Cả team đặt mình vào vị trí người dùng, dùng thử cả luồng chạy đúng lẫn các trường hợp lỗi *(nhập sai, để trống rồi submit, mất mạng...)* và nói ra vấn đề ngay tại chỗ:<br>• Designer show màn hình mới<br>• Dev show luồng đã chạy được<br>• QA chỉ ra lỗi thấy được trên sản phẩm<br>PO ghi lại mọi thay đổi, việc mới và bug phát hiện trong buổi | PO dẫn + cả team | **Danh sách thay đổi, task mới, bug** phát hiện trong buổi Demo | Giờ họp cố định mỗi ngày, do team tự quyết định |
| 2 | **CHANGE — Đưa thay đổi lên board & viết Daily Report:** Từ danh sách vừa ghi, PO cập nhật tab sprint hiện tại:<br>• Đưa task mới lên board, đủ 8 cột. Bug thì chụp ảnh, đưa thẳng lên GitHub Issue. Bug nào cần sửa, PO tạo task tương ứng cho đúng bug đó trong tab sprint, link issue ở cột Notes<br>• Xác nhận task phát sinh Dev tự thêm theo [Dev Tasks Logs](../../04-developer/dev-tasks-logs/dev-tasks-logs-process.md): giữ, chỉnh tên, dời sprint, hoặc chuyển thành Milestone mới nếu lớn hơn dự kiến<br>• Điều chỉnh task đang có cho hợp lý: Expected done date, Assignee; task quá 4 tiếng mà Dev chưa tự tách thì tách ngay<br>• Task nằm ở `Doing` quá 2 ngày → **bôi đỏ** dòng task, hỏi người làm đang kẹt ở đâu<br>• Việc không kịp trong tuần → đưa sang sprint tiếp theo, có ngày cụ thể<br>Member cập nhật Status, Progress task của mình. Sau đó PO viết **Daily Report** bằng tiếng Anh ở đầu tab sprint *(xem [cách viết](./internal-daily-handbook.md#viết-daily-report-thế-nào), có thể dùng [AI Instruction](./daily-report-ai-instruction/daily-report-instruction.md) viết nháp)*:<br>• Dòng tiến độ: % của Milestone *(trung bình cột Progress các task trong Milestone)*, đúng hay chậm kế hoạch<br>• 4 câu: team đã làm xong những gì → đang gặp vấn đề gì → có những giải pháp nào → chọn giải pháp nào, tại sao<br>• Dự án đã launch: thêm **Production Metrics** *(Users, Business, Bugs — snapshot cuối ngày hôm trước, có nguồn)* ngay sau câu 1 | PO + Member | **Board đúng thực tế** + **Daily Report** ở đầu tab sprint | Ngay sau DEMO |
| 3 | **REPORT — Gửi báo cáo cho khách hàng:** PO export tab sprint ra PDF trực tiếp từ file Management *(Tệp → Tải xuống → PDF, chọn trang tính hiện tại)*, kiểm bản PDF đọc rõ, đủ cột, rồi gửi vào group `[Project] - Cyberk devs` kèm **tin nhắn summary** ngắn: việc nổi bật đã xong, việc team tập trung hôm nay, rủi ro khách cần biết | PO | **PDF + tin nhắn summary** đã gửi khách | Ngay sau CHANGE |

---

## Rules

| Quy tắc | Lý do |
|---------|-------|
| Demo bằng sản phẩm đang chạy | Trăm nghe không bằng một thấy. Cùng nhìn vào sản phẩm thì không hiểu lầm nhau |
| Việc mới phát hiện trong buổi Demo lên board ngay trong ngày | Việc không lên board thì không tồn tại |
| Task nằm ở `Doing` quá 2 ngày được bôi đỏ | Cả team và khách nhìn board là thấy ngay chỗ đang kẹt |
| Báo cáo gửi khách là bản PDF export từ file Management | Khách thấy đúng board mà team đang làm, một nguồn sự thật duy nhất |
| Mỗi ngày làm việc gửi khách một bản PDF, kèm tin nhắn summary | Khách đọc summary là biết ngay hôm nay có gì quan trọng |
| **Daily Report:** mỗi dòng ở câu 1 là một task đã `Done`, đúng tên trên board, khách thấy được trên sản phẩm | *"Worked on frontend"* không truy vết được, khách đọc xong vẫn phải hỏi lại |
| **Daily Report:** % tiến độ Milestone = trung bình cột Progress các task trong Milestone | Cùng cách COO đọc board — con số báo khách và con số COO thấy luôn khớp |
| **Daily Report:** vấn đề hôm trước đã giải quyết → ghi ở câu 1; chưa giải quyết → nêu lại ở câu 2, ghi ngày thứ mấy | Vấn đề biến mất khỏi report không có nghĩa là biến mất khỏi dự án |
| **Daily Report:** mỗi vấn đề có mức độ (Critical / High / Medium / Low) và ảnh hưởng; vấn đề phụ thuộc khách thì ghi rõ khách cần làm gì | Khách biết vấn đề nặng cỡ nào và biết mình cần làm gì để gỡ |
| **Daily Report:** mỗi vấn đề có ít nhất 2 giải pháp kèm cái giá *(thời gian, chi phí, ảnh hưởng)* — "Chờ" cũng là một giải pháp | Khách thấy team đã cân nhắc gì và tự so được |
| **Daily Report:** giải pháp đã chọn có lý do, người làm và ngày xong | Không có ngày thì không có cam kết |
| **Daily Report:** không có mục Next steps | Kế hoạch đã nằm ở cột Expected done date ngay bên dưới trong cùng bản PDF |
| **Production Metrics:** mỗi số có nguồn; biến động bất thường *(users giảm > 20%, doanh thu tụt, bug critical tăng)* đưa lên câu 2 | *"Users tăng"* vô nghĩa. Con số bất thường là một vấn đề cần giải pháp |

---

## Exceptions

| Tình huống | Hành động |
|-----------|----------|
| Task hôm qua **không có giao diện để show** *(backend, hạ tầng, research)* | Show kết quả chạy được: API trả về đúng, test pass, log chạy thật. Chưa có gì chạy được → nói rõ đang kẹt ở đâu, PO ghi vào phần vấn đề của Daily Report |
| Thành viên **vắng mặt** hôm đó | Người nhận bàn giao hoặc PO demo thay. PO kiểm lại Expected done date các task của người đó |
| Khách **nêu yêu cầu mới** *(qua Telegram hoặc buổi họp với khách)* | Dưới 8 giờ → đưa lên board ở bước Change. Từ 8 giờ trở lên → đi theo [quy trình Feature Request](../po-feature-request/feature-request-process.md) |
| Vấn đề **CRITICAL** ảnh hưởng ngày bàn giao | Báo ngay Tech Lead và **AM (Anderson / Brian)**, không chờ tới lúc viết Daily Report |
| Vấn đề **kéo dài quá 2 ngày** chưa giải quyết | Bôi đỏ task trên board, ghi số ngày ở câu 2. Nếu phụ thuộc khách, PO nhắn trực tiếp khách để gỡ |
| Vấn đề **cần khách chọn giải pháp** | Ở câu 4 ghi giải pháp team đề xuất và hạn khách cần trả lời |
| **Không liên lạc được khách** để gỡ vấn đề | Ghi rõ ở câu 2: *Unable to reach [Tên]*, ảnh hưởng gì |
| Dự án đã launch nhưng **chưa lấy được Production Metrics** | Ghi `Awaiting data` ở dòng tương ứng, không bỏ trống, không đoán số |
| Một Milestone **có nguy cơ trễ** so với ngày đã cam kết | Ghi vào phần vấn đề trong Daily Report, kèm các giải pháp và giải pháp team chọn. Báo **AM (Anderson / Brian)** trước khi gửi PDF cho khách |
| Bản PDF **bị cắt cột hoặc chữ quá nhỏ** | Khi tải xuống, chọn *Vừa với chiều rộng* và hướng giấy ngang, rồi export lại |
| Team **nghỉ lễ** hoặc nghỉ cả ngày | Báo khách trong group `[Project] - Cyberk devs` trước ít nhất 1 ngày làm việc. Ngày làm việc tiếp theo chạy lại đủ 3 bước |

---

## Checklist

- [ ] **Demo:** Cả team đã show sản phẩm chạy thật phần làm xong hôm qua, đã thử các trường hợp lỗi liên quan, PO đã ghi lại mọi thay đổi, task mới và bug
- [ ] **Change:** Task mới và bug đã lên tab sprint đủ 8 cột, task cũ đã điều chỉnh cho hợp lý, member đã cập nhật Status và Progress, Daily Report ở đầu tab đã viết xong
  - [ ] Có dòng tiến độ Milestone (trung bình Progress) và đúng/chậm kế hoạch
  - [ ] Câu 1 chỉ gồm task đã `Done`, đúng tên trên board; vấn đề hôm qua đã giải quyết được ghi ở đây
  - [ ] Câu 2 có mức độ và ảnh hưởng, vấn đề cũ chưa giải quyết được nêu lại kèm ngày thứ mấy
  - [ ] Câu 3 mỗi vấn đề có ít nhất 2 giải pháp kèm cái giá; câu 4 có lý do, người làm, ngày xong
  - [ ] Đã launch: Production Metrics có số và nguồn
  - [ ] Đã đọc lại bản nháp AI, không còn câu hướng dẫn hay chỗ trống của template
- [ ] **Report:** Đã export PDF đọc rõ, đủ cột, và gửi vào group `[Project] - Cyberk devs` kèm tin nhắn summary

---

## Links

- [Cẩm nang Internal Daily](./internal-daily-handbook.md) — Cách dẫn từng bước, đọc board mỗi ngày, dấu hiệu quản lý dự án chưa tốt
- [Internal Daily — Mẫu](./internal-daily-example.md) — Mẫu Daily Report, Production Metrics, tin nhắn summary, template trống
- [AI Instruction Daily Report](./daily-report-ai-instruction/daily-report-instruction.md) — Cho AI viết nháp Daily Report từ board
- [Khởi tạo Board](../po-board-create/board-create-process.md) — Board Rule, 8 cột, các tab
- [Feature Request](../po-feature-request/feature-request-process.md) — Khi khách thêm việc từ 8 giờ trở lên
- [Lập 4 group chat](../../00-account/team-chat-groups/chat-groups-setup-process.md) — Group `[Project] - Cyberk devs` dùng để gửi báo cáo
- [Trăm nghe không bằng một thấy](../../01-cyberk-way/3.3-tram-nghe-khong-bang-mot-thay.md) · [Sprint một tuần — Phản hồi mỗi ngày](../../01-cyberk-way/5.1-sprint-mot-ngay.md) — Gốc triết lý của quy trình này

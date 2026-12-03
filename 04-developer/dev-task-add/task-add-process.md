---
type: delivery
tags: [tasks, google-sheet, dev, process, board]
created-date: 2026-09-01
updated-date: 2026-12-01
author: anderson
status: Nháp
---

# Quy trình thêm task phát sinh lên board

**Người chịu trách nhiệm:** Tech Lead
**Cập nhật lần cuối:** 2026-12-01
**Trạng thái:** Nháp

## Why

Milestone và task của dự án do PO tạo theo [quy trình Tạo Milestone](../../05-product-owner/po-milestone-create/milestone-create-process.md). Nhưng khi bắt tay vào làm, Dev luôn phát hiện thêm việc mà lúc estimate không ai thấy: một nhánh user flow PO bỏ sót, một đoạn code cần viết lại trước khi làm tiếp, một chỗ chưa biết cách làm phải tìm hiểu trước.

Những việc này nếu Dev **làm âm thầm** thì board nói dối: task gốc 4 tiếng thành 2 ngày mà không ai biết vì sao, khách nhận PDF thấy dự án đứng yên, PO không có số để giải thích, và lần báo giá sau lại estimate thiếu đúng chỗ đó. **Việc không lên board thì không tồn tại** — kể cả việc Dev tự phát hiện. Và đến lúc PO hay khách hỏi *"hôm nay bạn đã làm gì?"*, Dev chỉ còn cách kể lại bằng trí nhớ — rất khó giải thích, dù đã làm thật và làm nhiều.

Quy trình này cho Dev quyền **tự thêm task phát sinh** vào board, trong giới hạn rõ ràng: chỉ thêm task vào **Milestone đã có**, không tạo Milestone mới.

## Trigger

Đang làm task của mình, Dev phát hiện một trong các việc sau:
- **User flow PO bỏ sót** — một nhánh nhỏ của tính năng đang làm mà task hiện có chưa bao gồm *(VD: trạng thái rỗng, trường hợp lỗi, một bước xác nhận)*.
- **Code Refactor** — đoạn code cũ phải viết lại thì mới làm tiếp được, hoặc nợ kỹ thuật sẽ gây lỗi nếu để lâu.
- **Research** — chưa biết cách làm *(bên thứ ba chưa rõ tài liệu, công nghệ team chưa dùng)*, cần tìm hiểu trước khi làm hoặc trước khi estimate.
- **Tách task quá 4 tiếng** — task được giao hoá ra lớn hơn 4 tiếng, không xong kịp để demo ở buổi họp hôm sau. Dev tự tách thành các task nhỏ cùng Milestone, rồi báo PO.

*Không áp dụng cho: bug (theo [Internal Daily](../../05-product-owner/po-internal-daily/internal-daily-process.md) — đưa lên GitHub Issue, PO tạo task sửa), tính năng mới khách yêu cầu (theo [Feature Request](../../05-product-owner/po-feature-request/feature-request-process.md)).*

---

## Flow

```mermaid
flowchart LR
    A["CHECK"] --> B["ADD"]
    B --> C["NOTIFY"]

    style A fill:#4dabf7,stroke:#333,color:#fff
    style B fill:#ffa94d,stroke:#333,color:#fff
    style C fill:#69db7c,stroke:#333,color:#000
```

---

## Roles

| Vai trò | Chịu trách nhiệm gì |
|---------|---------------------|
| **Dev** | Kiểm việc phát sinh thuộc Milestone nào (*Check*); thêm task vào tab sprint, đủ 8 cột (*Add*); báo PO trong Internal Daily hoặc ngay khi ảnh hưởng ngày xong Milestone (*Notify*) |
| **PO** | Xác nhận task phát sinh ở bước CHANGE của Internal Daily: giữ, chỉnh, dời sprint hoặc chuyển sang Tạo Milestone / Feature Request nếu việc lớn hơn dự kiến |
| **Tech Lead** | Xem lại task Code Refactor và Research: có thật cần không, Estimate có hợp lý không |

---

## Steps

| # | Việc làm | Ai làm | Đầu ra | Timeline |
|---|----------|--------|--------|----------|
| 1 | **CHECK — Việc này thuộc Milestone nào?** Mở tab sprint hiện tại, tìm Milestone mà việc phát sinh phục vụ.<br>• **Thuộc một Milestone đang có** → sang ADD.<br>• **Không thuộc Milestone nào**, hoặc là một tính năng mới khách chưa yêu cầu, hoặc là việc mới ước chừng **từ 8 giờ trở lên** → **dừng, báo PO**. *(Tách một task đã được giao thì không tính — đó không phải việc mới.)* PO xử lý theo [Tạo Milestone](../../05-product-owner/po-milestone-create/milestone-create-process.md) hoặc [Feature Request](../../05-product-owner/po-feature-request/feature-request-process.md) | Dev | Biết task thuộc Milestone nào, hoặc đã báo PO | Ngay khi phát hiện |
| 2 | **ADD — Thêm task vào tab sprint, đủ 8 cột:** Thêm dòng ngay dưới Milestone đó:<br>• **Tasks:** hành động + đối tượng, khách đọc là hiểu. Task refactor bắt đầu bằng `Code Refactor:`, task research bắt đầu bằng `Research:`. Task tách ra từ task lớn thì mỗi task demo được riêng, và **xoá task gốc hoặc đổi task gốc thành một trong các task con** — không để trùng giờ<br>• **Assignee:** chính bạn *(1 người)*<br>• **Status / Progress:** `Todo` / `0%`<br>• **Estimate (h):** số giờ thật, không quá 4 tiếng — lớn hơn thì tách<br>• **Expected done date:** ngày cụ thể<br>• **Notes:** việc phát sinh vì sao *(VD `Found while building withdraw form`, `Split from User profile page (10h)`)*. Task research khi xong thì gắn link báo cáo | Dev | Task mới trên board, đủ 8 cột | Ngay sau CHECK, trước khi bắt tay làm |
| 3 | **NOTIFY — Báo PO:** Nêu task vừa thêm trong buổi [Internal Daily](../../05-product-owner/po-internal-daily/internal-daily-process.md) gần nhất. Nếu task phát sinh **làm trễ Expected done date** của task khác hoặc của Milestone → nhắn PO ngay trên group Internal, không chờ buổi họp | Dev | PO đã biết; PO xác nhận ở bước CHANGE | Internal Daily gần nhất, hoặc ngay nếu ảnh hưởng tiến độ |

---

## Rules

| Quy tắc | Lý do |
|---------|-------|
| **Dev chỉ được thêm task vào Milestone đã có — không tạo Milestone mới** | Milestone mới = scope mới = effort và chi phí mới. Đó là quyết định của PO và AM, đi qua Tạo Milestone hoặc Feature Request |
| **Không làm việc "không tên"** — mọi việc bạn làm trong ngày đều phải có một task mang đúng tên việc đó; không nhét việc mới vào task cũ, không ghi chung chung `Fix bugs`, `Research`, `Update code` | Khi PO / khách hỏi *"hôm nay bạn đã làm gì?"*, board phải trả lời được thay bạn |
| **Thêm task trước khi bắt tay làm** | Làm xong mới thêm thì board nói dối suốt thời gian làm; PO và khách không biết vì sao task gốc trễ |
| **Mỗi task đủ 8 cột, không quá 4 tiếng, đúng 1 Assignee** | Đúng [Board Rule](../../05-product-owner/po-board-create/board-create-process.md) như mọi task khác |
| **Tên task khách đọc là hiểu** | Khách nhận board dạng PDF mỗi ngày. `refactor useOrderHook` khách không hiểu; `Code Refactor: clean up order state handling` thì hiểu |
| **Notes ghi lý do phát sinh** | PO giải thích được cho khách, và lần estimate sau biết chỗ nào hay bị thiếu |
| **Task research phải nộp báo cáo** *(các cách giải quyết, chọn cách nào, tại sao)*, link ở Notes | Research không có báo cáo thì kết quả nằm trong đầu một người, lần sau lại tìm hiểu từ đầu |
| **Không tự sửa hoặc xoá task của người khác** | Mỗi task một người chịu trách nhiệm. Thấy task người khác sai → nói với người đó hoặc PO |

---

## Exceptions

| Tình huống | Hành động |
|-----------|----------|
| Việc **mới** phát sinh ước chừng **từ 8 giờ trở lên**, hoặc cần thêm nhiều task cho cùng một nhánh mới | Không tự thêm. Báo PO — đây có thể là một Milestone bị thiếu, PO chạy [Tạo Milestone](../../05-product-owner/po-milestone-create/milestone-create-process.md) |
| Khách **nhắn thẳng cho Dev** một yêu cầu mới | Không tự thêm task. Chuyển cho PO, PO xử lý theo [Feature Request](../../05-product-owner/po-feature-request/feature-request-process.md) |
| Phát hiện **bug** | Không đi theo quy trình này. Chụp ảnh, đưa lên GitHub Issue, báo PO — PO tạo task sửa bug theo [Internal Daily](../../05-product-owner/po-internal-daily/internal-daily-process.md) |
| Task refactor / research **chưa chắc có cần không** | Hỏi Tech Lead trước khi thêm |
| Việc phát sinh thuộc **Milestone ở sprint sau** | Thêm task vào đúng Milestone đó ở tab sprint của nó, báo PO để cân nhắc có kéo lên sprint hiện tại không |

---

## Checklist

- [ ] **Check:** Việc phát sinh thuộc một Milestone đã có trên board, dưới 8 giờ, không phải bug, không phải tính năng khách mới yêu cầu
- [ ] **Không có việc "không tên":** Mọi việc làm hôm nay đều có task mang đúng tên việc đó trên board
- [ ] **Add:** Task nằm dưới đúng Milestone, đủ 8 cột, không quá 4 tiếng, tên khách đọc là hiểu, Notes ghi lý do phát sinh
- [ ] **Notify:** Đã báo PO trong Internal Daily *(hoặc nhắn ngay nếu task làm trễ tiến độ)*

---

## Links

- [Cẩm nang thêm task phát sinh](./task-add-handbook.md) — 4 loại task phát sinh, cách đặt tên, khi nào phải dừng báo PO
- [Mẫu task phát sinh](./task-add-example.md) — Mẫu tốt/chưa tốt cho từng loại
- [Tạo Milestone (PO)](../../05-product-owner/po-milestone-create/milestone-create-process.md) — Milestone và task gốc do PO tạo
- [Cẩm nang Board — 8 cột, Status](../../05-product-owner/po-board-create/board-create-handbook.md)
- [Internal Daily](../../05-product-owner/po-internal-daily/internal-daily-process.md) — Nơi PO xác nhận task phát sinh
- [Dev Routine](../dev-routine/routine-process.md) — Quản lý task của mình mỗi ngày

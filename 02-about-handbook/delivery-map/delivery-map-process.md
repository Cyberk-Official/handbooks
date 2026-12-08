---
type: process
tags: [delivery-map, concept, zero-to-product, bootstrap, sharpen, tech-labs, care-plus, source-code-rescue, overview]
created-date: 2026-11-02
updated-date: 2026-12-08
author: anderson
status: Nháp
---

# Quy trình làm một dự án tại Cyberk

**Người chịu trách nhiệm:** Anderson
**Cập nhật lần cuối:** 2026-12-03
**Trạng thái:** Nháp

Đọc trang này ngay sau [The Cyberk Way](../../01-cyberk-way/README.md). Cyberk Way nói vì sao Cyberk làm việc như vậy. Trang này nói một dự án đi qua những bước nào, ai dẫn từng bước, và mỗi bước dùng quy trình chi tiết nào trong handbook.

## Why

Một dự án đi qua tay nhiều người: Sales, Team Asimov, PO, Design, Devs, QA, rồi Maintainer. Mỗi người thường chỉ thấy phần việc của mình, nên dễ giao thiếu cho người sau, hoặc làm lại việc người trước đã làm.

Trang này vẽ cả đường đi lên một sơ đồ. Nhìn vào là biết dự án đang ở bước nào, bước đó xong khi nào, và mở quy trình nào để làm.

## Trigger

Dự án vào Zero to Product qua một trong ba cửa:

- **Concept** *(cửa chính)*: khách đang bidding. Team Asimov dựng một sản phẩm concept để khách chơi thử trước khi trả tiền.
- **6-day Design**: khách chưa chắc, muốn thử phần design trước.
- **Source Code Rescue**: khách đã có source code.

Cyberk làm một sản phẩm nội bộ thì đi thẳng vào `UNDERSTAND`.

---

## Flow

`UNDERSTAND → BUILD → LAUNCH → CARE`

Bốn bước này là bốn bước khách thấy trong gói Zero to Product. Team dùng đúng bốn chữ này khi nói với khách và khi nói với nhau. Giữa `UNDERSTAND` và `BUILD` có một bước nội bộ là `BOOTSTRAP`: Team Asimov dựng môi trường và các thành phần nền, nối tiếp từ concept, để `BUILD` làm tính năng ngay từ ngày 7.

![Bản đồ dự án Cyberk: hành trình dịch vụ và các bước bên trong Zero to Product](./delivery-map.svg)

Sơ đồ có hai tầng:

- **Tầng trên là hành trình dịch vụ.** Ba cửa vào dẫn tới Zero to Product. Sau version 1, tình hình của khách quyết định dịch vụ tiếp theo: Tech Labs nếu sản phẩm đang lớn, Care+ nếu khách tạm dừng.
- **Tầng dưới là các bước bên trong Zero to Product.** Ô nét đứt là việc nội bộ.
- **Vòng Sharpen** nối từ `LAUNCH` quay về Concept: mỗi dự án xong làm cho concept lần sau mạnh hơn.

---

## Roles

| Vai trò | Chịu trách nhiệm gì |
|---------|---------------------|
| **Sales** | Dẫn bidding. Gửi concept cho khách chơi thử trước khi ký |
| **CTO** | Điều phối Team Asimov, duyệt kiến trúc |
| **Team Asimov** | Team phát triển Asimov, nền tảng AI-native của Cyberk, và là nhóm có kinh nghiệm nhất. Dựng Concept lúc bidding, làm `BOOTSTRAP`, audit code trong Source Code Rescue, và Sharpen platform core sau mỗi dự án |
| **PO** (Product Owner) | Đầu mối duy nhất với khách, từ kick-off tới bàn giao. Dẫn `UNDERSTAND`: viết specs, chốt design |
| **Design** | Chạy quy trình thiết kế 6 ngày trong `UNDERSTAND` |
| **Devs** | Làm tính năng riêng trên base, demo với khách mỗi ngày trong `BUILD`. Launch và bàn giao |
| **QA** | Kiểm thử và stress test trong `BUILD`, trước production review |
| **Maintainer** | Theo dõi cảnh báo, sửa bug trong `CARE`. Developer nào cũng có thể là Maintainer |

---

## Steps

### 1. `UNDERSTAND`

**Khi nào:** Ngày 1–6 · **Ai dẫn:** PO, Design · **Xong khi:** Khách duyệt specs và design

- **Việc chính:** Kick-off. Viết specs (PRD). Thiết kế mọi màn hình chính, bám vào concept. Chốt kế hoạch kỹ thuật. Dựng board
- **Quy trình chi tiết:** [Kick-off](../../05-product-owner/po-kick-off/kick-off-process.md) · [Lập group chat](../../13-bootstrap/create-chat-groups/chat-groups-setup-process.md) · [Tạo board](../../05-product-owner/po-board-create/board-create-process.md) · [Tạo Milestone](../../05-product-owner/po-milestone-create/milestone-create-process.md) · [Internal Planning](../../05-product-owner/po-planning/planning-process.md) · [Thiết kế](../../11-design/design-process/design-process-process.md)

### 2. `BOOTSTRAP` *(nội bộ)*

**Khi nào:** Sau kick-off, song song với design, xong trước ngày 7 · **Ai dẫn:** Team Asimov, CTO duyệt · **Xong khi:** Devs clone về chạy được, các môi trường sẵn sàng

- **Việc chính:** Nối tiếp từ concept: môi trường dev, staging, production; CI/CD; database schema; auth; admin; API scaffold; frontend khung
- **Quy trình chi tiết:** [Bootstrap dự án](../../13-bootstrap/dev-bootstrap/dev-bootstrap-process.md) · [Tạo repository](../../13-bootstrap/dev-new-repo/dev-new-repo-process.md)

### 3. `BUILD`

**Khi nào:** Ngày 7–27 · **Ai dẫn:** Devs, QA · **Xong khi:** Qua production review

- **Việc chính:** Đắp design lên base, làm tính năng riêng. Demo với khách mỗi ngày, sửa góp ý trong 24 giờ. QA và stress test
- **Quy trình chi tiết:** [Daily Routine](../../04-developer/dev-routine/routine-process.md) · [Internal Daily](../../05-product-owner/po-internal-daily/internal-daily-process.md) · [Thêm task](../../04-developer/dev-task-add/task-add-process.md) · [Feature Request](../../05-product-owner/po-feature-request/feature-request-process.md) · [Log bug](../../06-qa/qa-bugs-logs/qa-bugs-logs-process.md) · [QA Report](../../06-qa/qa-bugs-report/qa-bugs-report-handbook.md)

### 4. `LAUNCH`

**Khi nào:** Ngày 28 · **Ai dẫn:** Devs, PO · **Xong khi:** Chạy ổn định sau 24 giờ

- **Việc chính:** Lên production theo checklist. Trực hệ thống 24 giờ đầu. Bàn giao code, hạ tầng và file design
- **Quy trình chi tiết:** [Bàn giao sản phẩm](../../05-product-owner/po-handover/handover-process.md)

### 5. `CARE`

**Khi nào:** Sau ngày 30 · **Ai dẫn:** Maintainer · **Xong khi:** Khách nghe về sự cố từ Cyberk trước

- **Việc chính:** Cảnh báo sức khoẻ, tải và bảo mật. Báo cáo tự động. 30 ngày sửa bug miễn phí
- **Quy trình chi tiết:** [Chính sách bảo trì](../../05-product-owner/po-handover/maintenance-policy-reference.md) · [Xử lý bug khách báo](../../06-qa/qa-bugs-handling/bug-handling-process.md)

### Concept và Bootstrap khác nhau thế nào

| | Concept | `BOOTSTRAP` |
|---|---|---|
| Khi nào | Lúc bidding, trước khi khách trả tiền | Sau kick-off, song song với design |
| Để làm gì | Khách chơi thử, hiểu Cyberk sẽ làm gì | Devs có nền để làm tính năng ngay từ ngày 7 |
| Kết quả | Một sản phẩm concept chạy được | Môi trường, CI/CD và các thành phần nền |
| Ai làm | Team Asimov | Team Asimov |

Bootstrap đi tiếp từ concept, không dựng lại từ đầu. Bootstrap cũng không làm business logic: phần riêng của dự án phụ thuộc specs, mà specs chỉ chốt ở cuối `UNDERSTAND`.

### Sau Zero to Product

| Tình huống của khách | Dịch vụ tiếp theo | Quy trình nội bộ |
|---------------------|-------------------|------------------|
| Sản phẩm đang lớn, cần thêm tính năng | Tech Labs: team dev theo tháng | Chưa có |
| Tạm dừng, đang chờ vốn | Care+: giữ sản phẩm chạy với chi phí thấp | Chưa có |

Trước Zero to Product có ba cửa vào:

| Tình huống của khách | Cửa vào | Quy trình nội bộ |
|---------------------|---------|------------------|
| Đang bidding | Concept: sản phẩm concept chơi được trước khi trả tiền | [Quy trình bán hàng](../../09-sales/sales-process/sales-process.md) |
| Chưa chắc, muốn thử trước | 6-day Design | Dùng chung [quy trình thiết kế](../../11-design/design-process/design-process-process.md) |
| Đã có source code | Source Code Rescue: audit code, báo cáo audit thành đầu vào của `UNDERSTAND` | Chưa có |

### Vì sao có Sharpen

Concept lúc bidding được dựng từ platform core của Cyberk. Core càng giàu, concept ra càng nhanh và càng gần sản phẩm khách cần.

Sau `LAUNCH`, Team Asimov mài lại core: thêm những phần mà loại sản phẩm vừa làm hay cần. Ví dụ: làm xong một launchpad, team biết launchpad nào cũng cần những gì, nên lần bidding sau có sẵn concept launchpad để demo.

Code, hạ tầng và file design của dự án thuộc về khách. Cyberk chỉ mang theo kinh nghiệm, và tự viết phần mới trong core.

---

## Rules

| Quy tắc | Lý do |
|---------|-------|
| Concept có trước design | Khách góp ý trên sản phẩm chạy được thì hiểu lệch lộ ra từ ngày đầu, không phải tới ngày demo |
| Bootstrap đi tiếp từ concept, không dựng lại từ đầu | Concept đã có sẵn phần nền. Dựng lại là mất mấy ngày đầu của dự án |
| Bootstrap không làm business logic | Logic riêng phụ thuộc specs. Specs chưa duyệt mà đã code thì phải làm lại |
| Bootstrap xong trước ngày 7 | `BUILD` bắt đầu ngày 7. Devs không có môi trường thì không demo được với khách mỗi ngày |
| Với khách, chỉ nói bốn bước `UNDERSTAND → BUILD → LAUNCH → CARE` | Khách mua kết quả. Một bộ từ duy nhất giúp khách, PO và Devs nói về cùng một chỗ |
| PO là đầu mối duy nhất với khách | Nhiều đầu mối thì thông tin bị lệch giữa các nhóm |
| Không sang `BUILD` khi specs và design chưa được khách duyệt | Tính năng riêng code theo specs. Specs đổi sau đó là làm lại |
| `BUILD` phải có demo với khách mỗi ngày | Một hướng đi sai chỉ tốn một ngày. Xem [Sprint một tuần, phản hồi mỗi ngày](../../01-cyberk-way/5.1-sprint-mot-ngay.md) |
| Không launch khi chưa qua production review | Lỗi khách gặp trên production làm mất niềm tin nhanh hơn một ngày trễ |
| Sharpen tự viết phần mới trong core, không dùng code của khách | Khách sở hữu toàn bộ code, hạ tầng và file design. Cyberk chỉ mang theo kinh nghiệm |

---

## Exceptions

| Tình huống | Hành động |
|-----------|----------|
| Khách đã có source code | Đi qua Source Code Rescue trước. Báo cáo audit là đầu vào của `UNDERSTAND` |
| Khách chưa chắc, chưa muốn ký Zero to Product | Đề xuất 6-day Design trước |
| Bootstrap có nguy cơ chưa xong trước ngày 7 | CTO báo Anderson, kèm phần còn thiếu và đề xuất cắt bớt phạm vi |
| Khách vào qua 6-day Design hoặc Source Code Rescue, chưa có concept | Bootstrap dựng từ platform core như khi làm concept |
| `UNDERSTAND` quá 6 ngày vì specs chưa chốt | PO báo Anderson, kèm danh sách điểm còn chưa chốt |
| Khách đổi yêu cầu giữa `BUILD` | Ghi nhận và đánh giá impact theo [quy trình Feature Request](../../05-product-owner/po-feature-request/feature-request-process.md). Không hứa ngay trong buổi call |

---

## Checklist

- [ ] Trước khi ký: khách đã chơi thử concept
- [ ] `UNDERSTAND` → `BUILD`: khách đã duyệt specs và design; board đã có Milestone
- [ ] `BOOTSTRAP` xong trước ngày 7: Devs clone về chạy được; dev, staging, production sẵn sàng
- [ ] `BUILD` → `LAUNCH`: đủ tính năng theo specs; QA đã xong; qua production review
- [ ] `LAUNCH` → `CARE`: chạy ổn định sau 24 giờ; đã bàn giao code, hạ tầng, file design
- [ ] Sau `LAUNCH`: Team Asimov đã ghi lại phần nào cần Sharpen trong platform core
- [ ] Hết 30 ngày `CARE`: đã chốt với khách Tech Labs, Care+ hay dừng

---

## Links

- [The Cyberk Way](../../01-cyberk-way/README.md): vì sao Cyberk làm việc như vậy
- Tài liệu theo vai trò: [Product Owner](../../05-product-owner/README.md) · [Developer](../../04-developer/README.md) · [QA](../../06-qa/README.md) · [Design](../../11-design/README.md)
- [Bootstrap dự án](../../13-bootstrap/dev-bootstrap/dev-bootstrap-process.md)
- [Bàn giao sản phẩm](../../05-product-owner/po-handover/handover-process.md)

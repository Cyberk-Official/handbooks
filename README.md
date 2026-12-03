# Cyberk Handbook

> **"Làm thế nào để vấn đề này không lặp lại?"**
>
> Mỗi trang trong handbook này tồn tại vì ai đó đã từng vấp, đã rút ra bài học, và đã viết xuống — để người tiếp theo không phải trả cùng một cái giá.

---

## Tại sao bạn nên đọc handbook này?

Đây là nơi lưu lại kinh nghiệm và cách làm tốt của Cyberk. Từ cách tổ chức buổi planning, cách giao tiếp với khách hàng, đến cách viết daily report — tất cả đã được đúc kết thành quy trình và sổ tay hướng dẫn.

Đọc hiểu handbook, bạn có thể từ newbie nhanh chóng tạo ra output của một professional.

Mỗi quy trình trong đây tồn tại vì đã có người làm sai trước bạn. Đọc handbook thì bạn không phải lặp lại sai lầm đó.

---

## Handbook giải quyết vấn đề gì?

- **Quy trình từng bước** (Process) — Các bước rõ ràng, cần làm theo
- **Chỉ dẫn thực hiện** (Handbook) — Giải thích tại sao cần làm từng bước, cách nghĩ đúng ở từng giai đoạn
- **Ví dụ tốt và không tốt** — Sẽ thấy các trường hợp không nên làm theo, và tại sao
- **Các mẫu** (Example) — Mẫu tốt để bắt chước, copy-paste được, tiết kiệm thời gian học

---

## Đọc thế nào?

- Mỗi folder có thể chứa tối đa 7 loại file (xem [Playbook](https://github.com/cyberk-io/gitbook/blob/main/workflow/playbook.md)):
  - `*-process.md` — Các bước, checklist, diagram
  - `*-handbook.md` — Cách nghĩ, ví dụ tốt/tồi
  - `*-example.md` — Mẫu copy-paste
  - `*-reference.md` — Bảng tra cứu nhanh (SLA, phân loại...)
  - `*-policy.md` — Chính sách, quy định
  - `*-role.md` — Vai trò, trách nhiệm
  - `*-ai-instruction/` — Hướng dẫn cho AI sinh nội dung
- **Người mới:** đọc [01-cyberk-way/](./01-cyberk-way/0.1-loi-noi-dau.md) + [Giao tiếp](./03-all-team/team-communicate/communicate-handbook.md) + [Getting Started](./07-hr/newbie-getting-started/getting-started-process.md), rồi đọc theo vai trò
- **Dev:** [Dev Routine](./04-developer/dev-routine/routine-process.md) → [Board](05-product-owner/po-board-create/board-create-handbook.md) → [Bug Handling](./06-qa/qa-bugs-handling/bug-handling-process.md)
- **QA:** [Bug Handling](./06-qa/qa-bugs-handling/bug-handling-process.md) → [Bug Logging](./06-qa/qa-bugs-logs/qa-bugs-logs-process.md)
- **PO:** [Planning](./05-product-owner/po-planning/planning-process.md) → [Kick-off](./05-product-owner/po-kick-off/kick-off-process.md) → [Bàn giao](./05-product-owner/po-handover/handover-process.md)
- **HR:** [Đón newbie](./07-hr/admin-welcoming-newbie/welcoming-newbie-process.md) → [Getting Started](./07-hr/newbie-getting-started/getting-started-process.md)
- **COO:** [Vòng tròn một ngày](./12-coo/) → [CHECK](./12-coo/coo-check/coo-check-process.md) → [WATCH](./12-coo/coo-watch/coo-watch-process.md) → [FIX](./12-coo/coo-fix/coo-fix-process.md) → [REPORT](./12-coo/coo-report/coo-report-process.md)

---

## Cấu trúc handbook

```
handbook/
│
├── 📇 00-account/               # Tài khoản & nhóm chat với khách
│
├── 📖 01-cyberk-way/            # Triết lý, bí quyết, cách vận hành
├── 📋 02-about-handbook/        # Cách đóng góp, owners, quy trình viết
│
├── 🤝 03-all-team/              # Văn hoá & giao tiếp chung (mọi role)
│   ├── team-communicate/        #   Horenso — báo cáo, liên lạc, thảo luận
│   └── team-retrospective/      #   Retrospective cuối sprint
│
├── 💻 04-developer/             # Dành cho Developer
│   ├── dev-source-code-git/     #   Quy chuẩn Git bắt buộc (CYBERK-DEV-001)
│   ├── dev-routine/             #   Daily Routine của Developer
│   ├── dev-task-add/            #   Thêm task phát sinh vào Milestone đã có
│   ├── dev-project-onboarding/  #   Tham gia dự án mới
│   └── dev-project-offboarding/ #   Bàn giao khi Developer rời dự án
│
├── 🎯 05-product-owner/         # Dành cho Product Owner
│   ├── po-board-create/         #   Khởi tạo Board dự án (Google Sheet)
│   ├── po-milestone-create/     #   Tạo Milestone: đặt tên, tách task, estimate
│   ├── po-planning/             #   Internal Planning Meeting (nội bộ)
│   ├── po-kick-off/             #   Kick-off Meeting (với khách hàng)
│   ├── po-internal-daily/       #   Họp Internal Daily & Daily Report gửi khách
│   ├── po-feature-request/      #   Xử lý Feature Request & viết BRD
│   ├── po-member-leave/         #   Thành viên rời dự án
│   └── po-handover/             #   Bàn giao sản phẩm
│
├── 🔍 06-qa/                    # Dành cho QA
│   ├── qa-bugs-handling/        #   Tiếp nhận & phân loại bugs
│   ├── qa-bugs-logs/            #   Log bug trên GitHub
│   ├── qa-bugs-report/          #   Viết QA Report cho khách
│   ├── qa-ai-testing/           #   AI Testing: Scenario → Run → Report
│   └── blameless-postmortem.md  #   Quy trình Postmortem
│
├── 👥 07-hr/                    # Con người & nhân sự
│   ├── newbie-getting-started/  #   Ngày đầu tiên cho newbie
│   ├── admin-welcoming-newbie/  #   Chuẩn bị đón người mới (cho HR, Buddy)
│   ├── hr-member-issue/         #   Xử lý nhân sự gặp vấn đề
│   ├── hr-member-retraining/    #   Đào tạo lại
│   ├── hr-member-warning/       #   Cảnh cáo chính thức
│   ├── hr-member-left/          #   Chấm dứt hợp đồng
│   └── leader-policy-issuance/  #   Ban hành chính sách
│
├── 🎬 08-media/                 # Media & VJ
│   ├── media-hunt/              #   Săn ý tưởng video
│   ├── media-script/            #   Viết kịch bản
│   ├── media-produce/           #   Quay & dựng
│   └── media-publish/           #   Duyệt, đăng & chạy ads
│
├── 💼 09-sales/                 # Bán hàng
│   └── sales-first-call/        #   Buổi call đầu tiên với đối tác
│
├── 🧩 10-services/              # Các gói dịch vụ
│   └── service-overview/        #   Vận hành một dự án từ ý tưởng tới Retainer
│
├── 🎨 11-design/                # Thiết kế
│   ├── design-process/          #   Quy trình thiết kế cho Designer
│   └── design/                  #   Chuẩn thiết kế & checklist theo gói
│
├── 🧭 12-coo/                   # Dành cho COO — vòng tròn một ngày
│   ├── coo-check/               #   CHECK: tin nhắn khách, tiến độ board, delta source code
│   ├── coo-watch/               #   WATCH: họp Retrospective cùng các team
│   ├── coo-fix/                 #   FIX: sửa quy trình, duyệt, triển khai (Poka-yoke)
│   └── coo-report/              #   REPORT: báo cáo vận hành 1 trang lúc 16:30
│
├── 🚀 13-bootstrap/             # Khởi tạo dự án kỹ thuật
│   ├── create-chat-groups/      #   4 group chat cho mỗi khách hàng
│   ├── dev-bootstrap/           #   Bootstrap: ERD, auth, admin, API
│   ├── dev-new-repo/            #   Tạo repository mới
│   └── dev-ci-cd/               #   CI/CD
│
├── ⛓ 14-contract-dev/          # Smart contract
│   └── dev-solana-contract/     #   Quy trình làm Solana contract
│
└── 🛠 workflow/                 # Playbook & Template
    ├── playbook.md              #   "Hiến pháp" hướng dẫn viết handbook
    ├── process-template.md      #   Template trang quy trình
    └── handbook-template.md     #   Template trang cẩm nang
```


---

## Muốn đóng góp?

Handbook là tài liệu sống — không bao giờ "xong". Nếu bạn thấy điều gì chưa đúng, thiếu, hoặc có thể tốt hơn: đó là lúc bạn đóng góp.

- [Cách nghĩ khi viết handbook](./02-about-handbook/contributing-handbook.md)
- [Quy trình đề xuất & duyệt](./02-about-handbook/contributing-process.md)
- [Playbook — hướng dẫn viết chi tiết](https://github.com/cyberk-io/gitbook/blob/main/workflow/playbook.md)

> *Thấy sai? Sửa ngay. Đó là tinh thần Cyberk.*

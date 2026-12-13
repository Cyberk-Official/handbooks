---
type: handbook
tags: [tasks, playbook, process]
created-date: 2026-12-13
updated-date: 2026-12-13
author: anderson
status: Nháp
---

# Tasks: áp dụng Playbook v2.4 cho toàn bộ handbook

Việc còn lại sau đợt sửa Media handbook ngày 2026-12-13. Làm ở phiên khác. Chuẩn mới nằm trong [playbook.md](./playbook.md) (mục "Steps viết theo vai trò" và "Checklist chỉ ghi lỗi đã lọt") và [process-template.md](./process-template.md). Trang mẫu đã làm xong: `08-media/media-publish/publish-process.md`.

## Kinh nghiệm rút ra

1. **Role-based process:** bảng Roles là nơi duy nhất ghi ai làm gì. Steps không có dòng "Ai làm · Đầu ra". Tên vai trò chỉ xuất hiện trong bullet khi có người khác tham gia.
2. **Không chia bước theo người:** hai người cùng làm một bước thì chạy cùng một bộ bullet, độc lập nhau. Không tách "vòng 1 / vòng 2".
3. **Mỗi bullet một việc, không trùng nhau:** viết cụ thể dạng `Đảm bảo X: tiêu chí`. Không khẩu hiệu, không in đậm từ dẫn đầu dòng, không viết thành đoạn văn.
4. **Cột của sheet ghi ngay trong bước dùng đến nó:** không gom thành khung "Output" ở đầu trang.
5. **Tên tab, tên cột khớp đúng sheet thật:** mở sheet ra đối chiếu trước khi viết.
6. **Checklist chỉ ghi lỗi đã lọt** (kèm ngày và chuyện gì đã xảy ra) hoặc lỗi sai rồi không sửa lại được. Không có thì bỏ hẳn mục Checklist.
7. **Bảng giải thích nằm ở Handbook/Reference:** trang Process chỉ một câu và link sang.
8. **Rules tối đa 5, bỏ quy tắc chỉ nhắc lại Steps.**
9. **Roles: một quy trình, một vai:** một câu nhận gì trả gì + 3–5 điều "nhất định không". Gọn, rõ, không giải thích triết lý. Không lập bảng nhiều vai. Mẫu: mục Roles của `08-media/media-produce/produce-process.md`.
10. **"Đảm bảo X" chỉ dùng cho bước kiểm tra (REVIEW).** Bước làm việc viết thành danh sách hành động đánh số, dòng cuối là "Cập nhật sheet: …" gom mọi cột.

## Task 1 — Bỏ dòng "Ai làm · Đầu ra" (38 trang)

Với mỗi trang: xoá dòng `**Ai làm:** … · **Đầu ra:** …` dưới từng bước. Kiểm tra bảng Roles đã đủ vai trò chưa. Bước nào có người khác tham gia thì đưa tên vai trò vào đầu bullet tương ứng. Nếu "Đầu ra" là một cột trên sheet thì chuyển thành bullet cuối của bước.

- [ ] `02-about-handbook/contributing-process.md`
- [ ] `03-all-team/team-retrospective/retrospective-process.md`
- [ ] `04-developer/dev-project-offboarding/dev-project-offboarding-process.md`
- [ ] `04-developer/dev-project-onboarding/dev-project-onboarding-process.md`
- [ ] `04-developer/dev-routine/routine-process.md`
- [ ] `04-developer/dev-task-add/task-add-process.md`
- [ ] `04-developer/dev-test/dev-test-process.md`
- [ ] `05-product-owner/po-board-create/board-create-process.md`
- [ ] `05-product-owner/po-feature-request/feature-request-process.md`
- [ ] `05-product-owner/po-handover/handover-process.md`
- [ ] `05-product-owner/po-internal-daily/internal-daily-process.md`
- [ ] `05-product-owner/po-kick-off/kick-off-process.md`
- [ ] `05-product-owner/po-member-leave/member-leave-process.md`
- [ ] `05-product-owner/po-milestone-create/milestone-create-process.md`
- [ ] `05-product-owner/po-planning/planning-process.md`
- [ ] `06-qa/qa-ai-testing/qa-ai-testing-process.md`
- [ ] `06-qa/qa-bugs-handling/bug-handling-process.md`
- [ ] `06-qa/qa-bugs-logs/qa-bugs-logs-process.md`
- [ ] `06-qa/qa-bugs-report/qa-bugs-report-handbook.md`
- [ ] `07-hr/admin-welcoming-newbie/welcoming-newbie-process.md`
- [ ] `07-hr/hr-member-issue/hr-member-issue-process.md`
- [ ] `07-hr/hr-member-left/hr-member-left-process.md`
- [ ] `07-hr/hr-member-retraining/hr-member-retraining-process.md`
- [ ] `07-hr/hr-member-warning/hr-member-warning-process.md`
- [ ] `07-hr/newbie-getting-started/getting-started-process.md`
- [ ] `09-sales/sales-audit/audit-process.md`
- [ ] `09-sales/sales-concept/concept-process.md`
- [ ] `09-sales/sales-meet/meet-process.md`
- [ ] `09-sales/sales-process/sales-process.md`
- [ ] `09-sales/sales-propose/propose-process.md`
- [ ] `11-design/design-process/design-process-process.md`
- [ ] `12-coo/coo-check/coo-check-process.md`
- [ ] `12-coo/coo-fix/coo-fix-process.md`
- [ ] `12-coo/coo-report/coo-report-process.md`
- [ ] `12-coo/coo-watch/coo-watch-process.md`
- [ ] `13-bootstrap/dev-bootstrap/dev-bootstrap-process.md`
- [ ] `13-bootstrap/dev-new-repo/dev-new-repo-process.md`
- [ ] `14-contract-dev/dev-solana-contract/dev-solana-contract-process.md`

## Task 2 — Dọn Checklist (39 trang)

Với mỗi trang: đọc từng dòng checklist. Giữ dòng nào là lỗi đã từng lọt thật hoặc lỗi không sửa lại được, thêm nguồn gốc trong ngoặc. Còn lại xoá. Không còn dòng nào thì xoá cả mục `## Checklist`. Sửa luôn các câu trong trang còn nhắc "soát checklist". Cần hỏi người chịu trách nhiệm từng trang xem lỗi nào đã lọt thật.

- [ ] `02-about-handbook/contributing-process.md`
- [ ] `02-about-handbook/delivery-map/delivery-map-process.md`
- [ ] `03-all-team/team-retrospective/retrospective-process.md`
- [ ] `04-developer/dev-project-offboarding/dev-project-offboarding-process.md`
- [ ] `04-developer/dev-project-onboarding/dev-project-onboarding-process.md`
- [ ] `04-developer/dev-task-add/dev-tasks-logs-ai-instruction/dev-tasks-instruction.md`
- [ ] `04-developer/dev-task-add/dev-tasks-logs-ai-instruction/dev-tasks-template.md`
- [ ] `04-developer/dev-task-add/task-add-process.md`
- [ ] `04-developer/dev-test/dev-test-process.md`
- [ ] `05-product-owner/po-board-create/board-create-process.md`
- [ ] `05-product-owner/po-feature-request/feature-request-process.md`
- [ ] `05-product-owner/po-handover/handover-process.md`
- [ ] `05-product-owner/po-internal-daily/internal-daily-process.md`
- [ ] `05-product-owner/po-kick-off/kick-off-process.md`
- [ ] `05-product-owner/po-member-leave/member-leave-process.md`
- [ ] `05-product-owner/po-milestone-create/milestone-create-process.md`
- [ ] `05-product-owner/po-planning/planning-process.md`
- [ ] `06-qa/qa-ai-testing/qa-ai-testing-process.md`
- [ ] `06-qa/qa-bugs-handling/bug-handling-process.md`
- [ ] `06-qa/qa-bugs-logs/qa-bugs-logs-process.md`
- [ ] `07-hr/admin-welcoming-newbie/welcoming-newbie-process.md`
- [ ] `07-hr/hr-member-issue/hr-member-issue-process.md`
- [ ] `07-hr/hr-member-left/hr-member-left-process.md`
- [ ] `07-hr/hr-member-retraining/hr-member-retraining-process.md`
- [ ] `07-hr/hr-member-warning/hr-member-warning-process.md`
- [ ] `07-hr/leader-policy-issuance/policy-issuance-process.md`
- [ ] `07-hr/newbie-getting-started/device-setup-handbook.md`
- [ ] `07-hr/newbie-getting-started/getting-started-process.md`
- [ ] `09-sales/sales-audit/audit-process.md`
- [ ] `09-sales/sales-concept/concept-process.md`
- [ ] `09-sales/sales-meet/meet-process.md`
- [ ] `09-sales/sales-process/sales-process.md`
- [ ] `09-sales/sales-propose/propose-process.md`
- [ ] `12-coo/coo-check/coo-check-process.md`
- [ ] `12-coo/coo-fix/coo-fix-process.md`
- [ ] `12-coo/coo-report/coo-report-process.md`
- [ ] `12-coo/coo-watch/coo-watch-process.md`
- [ ] `13-bootstrap/dev-bootstrap/dev-bootstrap-process.md`
- [ ] `13-bootstrap/dev-new-repo/dev-new-repo-process.md`

## Task 2B — Viết lại mục Roles theo một vai

Mọi trang Process: thay bảng nhiều vai bằng một vai giữ quy trình + danh sách "nhất định không". Cần hỏi người chịu trách nhiệm từng trang để lấy các điều "nhất định không" từ lỗi thật.

- [ ] `08-media`: HUNT, SCRIPT, PUBLISH (PRODUCE đã xong; còn chốt Producer là ai, sửa dòng "Người chịu trách nhiệm", Rules, Exceptions, `media-overview.md`)
- [ ] Các team khác: làm cùng Task 1

## Task 3 — Đưa khung "📋 Output" vào từng bước

- [ ] `08-media/media-hunt/hunt-process.md`
- [ ] `08-media/media-script/script-process.md`
- [x] `08-media/media-produce/produce-process.md` (xong 2026-12-13)
- [ ] `08-media/media-hunt/hunt-example.md` (xem có cần giữ không: đây là trang mẫu điền)
- [ ] `05-product-owner/po-feature-request/feature-request-handbook.md` (kiểm tra)
- [ ] `06-qa/qa-bugs-handling/bug-handling-handbook.md` (kiểm tra)

## Task 4 — Viết lại Steps còn là đoạn văn

- [ ] `08-media/media-hunt/hunt-process.md`: SCROLL, DECODE, TEXT
- [ ] `08-media/media-script/script-process.md`: IDEAS, CONTENT
- [ ] Các team khác: rà khi làm Task 1

## Task 5 — Việc lẻ còn treo

- [ ] Tab PUBLISH trên sheet `Media-Team`: thêm cột **Review** (dropdown `Passed` / `Failed`)
- [x] Export bản final: Editor làm ở bước EDIT (xong 2026-12-13)
- [ ] Chốt cách VJ bàn giao gói source cho Editor (Rules cấm gửi file qua Telegram, Steps hiện chỉ ghi "bàn giao")
- [ ] Sheet `Media-Team`: cột **Thumpnail** sai chính tả, sửa thành Thumbnail trên sheet rồi sửa tài liệu theo
- [x] `publish-handbook.md` và `produce-handbook.md`: đã khớp với quy trình mới (2026-12-13)
- [ ] `08-media/media-publish/publish-handbook.md`: lấp các mục 📝 TODO (caption, giờ đăng, 3 mục BOOST)
- [ ] `produce-handbook.md`: Anderson chốt 5 dấu hiệu "kịch bản tồi" (đang là đề xuất)
- [ ] `04-developer/engineering-mindset/asimove-pipeline.md`: thiếu ảnh `.gitbook/assets/image-1.png`, đang làm `npm run docs:build` lỗi
- [ ] 8 trang chưa có trong `.vitepress/menu.json` (engineering-mindset, design standards)
- [ ] `workflow/titles-proposal.md` còn nhắc 2 file Media đã xoá
- [ ] Commit git đợt sửa Media + playbook v2.4

## Cách làm gợi ý

Làm từng team một, theo thứ tự team đang dùng handbook nhiều nhất. Mỗi team: Task 1 → Task 2 → rà Steps, rồi build thử trước khi sang team sau.

# Đề xuất sửa tiêu đề handbook

**Trạng thái:** Đã áp dụng 2026-12-03 với concept "Quy trình …" / "Sổ tay …". Quy tắc đã đưa vào Playbook, mục "Đặt tiêu đề".

Đối chiếu với [`marketing/skills/docs/writing-rules.md`](../../marketing/skills/docs/writing-rules.md). Luật gốc: *"Nói như đang pair programming, không phải đang lên sân khấu."* Áp vào tiêu đề nghĩa là: tiêu đề nói đúng việc người đọc sắp làm, bằng chữ thường, không quảng cáo cho chính trang đó.

Quét 978 tiêu đề (`#` và `##`). File này không lên web (nằm trong `workflow/`).

---

## 1. Tám lỗi hay gặp

| # | Lỗi | Ví dụ đang có | Luật bị vi phạm |
|---|---|---|---|
| 1 | **Đuôi "— Cẩm nang cho X / Quy trình cho X / Sổ tay cho X"** — ~45 trang | *Nhịp làm việc 24 giờ — Cẩm nang cho Developer* | Thừa: menu và tên file đã nói đây là Handbook/Process; người đọc tự biết mình là ai |
| 2 | **Title Case kiểu tiếng Anh** cho câu tiếng Việt | *Cẩm Nang Toàn Tập Dành Cho Product Owner* · *Xử Lý Nhân Sự Gặp Vấn Đề* · *Giá Trị Cốt Lõi* | Tiếng Việt viết hoa chữ đầu câu và tên riêng thôi |
| 3 | **Từ thổi phồng** | *Toàn Tập* · *Tư duy gốc* · *Mổ Xẻ* · *Giải phóng sức mạnh con người* · *Khóa sổ bằng Email* | §4.4, §7 — tính từ không đổi được thành sự việc |
| 4 | **Slogan sau dấu gạch** | *Demo — sản phẩm phải tự nói* · *Open Talk — kết thúc đẹp mở ra cơ hội tiếp theo* | §4.8 — châm ngôn ở mọi đoạn |
| 5 | **"Không chỉ… mà…" / bộ ba** | *giao kiến thức, không chỉ giao file* · *nói sớm, nói khéo, bảo vệ cả hai bên* | §4.2, §4.3 |
| 6 | **IN HOA để nhấn** | *tín hiệu TỐT* · *Mẫu KHÔNG TỐT* · *(INTERNAL)* | §4.1 — kịch tính hoá |
| 7 | **Quá dài, kể lể** (>70 ký tự) — 37 tiêu đề | *Tình huống 3 — Bạn là Product Owner, làm sao để hướng dẫn thành viên mới hiệu quả mà không bị ngốn hết thời gian?* | Tiêu đề là để quét mắt; chi tiết để trong đoạn |
| 8 | **Emoji, số chương, trộn Anh–Việt lủng củng** | *🤝 03 — Team (Chung)* · *Member Issue — Cảnh báo Email* · *CHECK — Handbook* | Web đã lọc emoji, nhưng số chương và cụm trộn vẫn còn |

**Giữ nguyên, không tính là lỗi:** khung trang tiếng Anh theo Playbook (*Why · Trigger · Flow · Roles · Steps · Rules · Exceptions · Checklist · Links*, *Tóm lại*); tên bước trong backtick (`DEMO`, `ESTIMATE`); "Bí quyết 1–3" ở Cyberk Way vì đó là tên riêng — chỉ sửa cách viết hoa.

---

## 2. Quy tắc đặt tiêu đề (đề xuất thêm vào Playbook, Phần 2)

1. **Process:** động từ + đối tượng. *Tạo Milestone từ yêu cầu*, *Họp Internal Daily và gửi báo cáo*.
2. **Handbook:** câu hỏi người đọc thật sự hỏi, hoặc việc cụ thể. *Khi nào được tự thêm task?*, *Một ngày làm việc quanh board*.
3. **Example:** "Mẫu + cái gì". *Mẫu tin nhắn cho Feature Request*. Không ghi "Tốt vs Không Tốt" — trang mẫu nào cũng vậy.
4. **Không đuôi** "— Cẩm nang cho…", "— Quy trình cho…", "— Sổ tay cho…".
5. **Viết hoa như câu thường.** Chỉ hoa chữ đầu và tên riêng (Cyberk, Milestone, Daily Report, Google Sheet).
6. **Không emoji, không số chương, không IN HOA để nhấn.**
7. **Tiêu đề mục `##` dưới 60 ký tự.** Bỏ tiền tố "Tình huống N —"; câu hỏi tự nó đã là tình huống.
8. **Một ý một tiêu đề.** Không slogan sau dấu gạch, không "không chỉ… mà…", không bộ ba.

---

## 3. Tiêu đề trang (`#`) — đề xuất từng trang

> Cột "Đề xuất" để trống = giữ nguyên. Anderson sửa thẳng vào bảng này nếu muốn khác.

| File | Hiện tại | Đề xuất |
|---|---|---|
| `00-account/team-chat-groups/chat-groups-setup-process.md` | Lập 4 group chat khi có khách hàng mới | Lập 4 group chat cho khách mới |
| `…/chat-groups-handbook.md` | Lập 4 group chat — Cẩm nang cho Account và Product Owner | Mỗi group chat dùng để làm gì? |
| `…/chat-groups-example.md` | Mẫu tin nhắn cho 4 group — Tốt vs Không Tốt | Mẫu tin nhắn cho 4 group chat |
| `01-cyberk-way/0.0.handbook-structure.md` | The Cyberk Way *(trùng với README)* | Cấu trúc cuốn sách |
| `01-cyberk-way/*` *(19 trang chưa có `#`, đang dùng `##`)* | Lời Nói Đầu: The Cyberk Way · Bí Quyết 1: Chăm Hay Không Bằng Tay Quen · Giá Trị Cốt Lõi · Đặt vấn đề - Giải phóng sức mạnh con người … | Nâng `##` đầu trang thành `#`, sửa viết hoa: *Lời nói đầu* · *Bí quyết 1: Chăm hay không bằng tay quen* · *Giá trị cốt lõi* · *Đặt vấn đề* … |
| `02-about-handbook/README.md` | Về Handbook Này | Về handbook |
| `…/contributing-handbook.md` | Đóng góp Handbook — Cẩm nang cho mọi thành viên | Thấy handbook sai thì sửa thế nào? |
| `…/owners-reference.md` | Người chịu trách nhiệm từng mục — Sổ tay cho tất cả | Ai phụ trách mục nào |
| `03-all-team/README.md` | 🤝 03 — Team (Chung) | Cả team |
| `…/communicate-handbook.md` | Giao tiếp trong team — Cẩm nang cho mọi thành viên Cyberk | Báo cáo, liên lạc, thảo luận (Horenso) |
| `…/retrospective-handbook.md` | Retrospective — Cẩm nang cho cả team | Viết cell retro thế nào? |
| `04-developer/README.md` | 💻 04 — Developer | Developer |
| `…/dev-project-onboarding-process.md` | Onboarding Dự Án | Vào dự án mới |
| `…/dev-project-onboarding-handbook.md` | Onboarding Dự Án — Cẩm nang cho Team | Tuần đầu ở dự án mới |
| `…/dev-project-offboarding-process.md` | Bàn giao công việc khi rời dự án — Quy trình cho Developer | Bàn giao khi rời dự án |
| `…/dev-project-offboarding-handbook.md` | Bàn giao khi rời dự án — Cẩm nang cho Developer | Rời dự án thì để lại những gì? |
| `…/routine-process.md` | Nhịp làm việc 24 giờ — Quy trình cho Developer | Nhịp làm việc 24 giờ |
| `…/routine-handbook.md` | Nhịp làm việc 24 giờ — Cẩm nang cho Developer | Một ngày làm việc quanh board |
| `…/dev-source-code-git-policy.md` | Quy chuẩn Quản lý Source Code và Git | Quy chuẩn quản lý source code và Git |
| `…/task-add-handbook.md` | Thêm task phát sinh lên Board — Cẩm nang cho Dev | Khi nào được tự thêm task? |
| `…/task-add-example.md` | Mẫu task phát sinh — Chưa tốt vs Tốt | Mẫu task phát sinh |
| `05-product-owner/README.md` | 🎯 Cẩm Nang Toàn Tập Dành Cho Product Owner (PO Handbook) | Product Owner |
| `…/board-create-process.md` | Khởi tạo Board dự án trên Google Sheet | Dựng board dự án trên Google Sheet |
| `…/board-create-handbook.md` | Khởi tạo Board dự án — Cẩm nang cho PO / Tech Lead | Board dự án: 8 cột và các tab |
| `…/milestone-create-process.md` | Tạo Milestone mới từ yêu cầu | Tạo Milestone từ yêu cầu |
| `…/milestone-create-handbook.md` | Tạo Milestone — Cẩm nang cho PO | Đặt tên, tách task và estimate Milestone |
| `…/milestone-create-example.md` | Tạo Milestone — Mẫu Milestone & Task | Mẫu Milestone và task |
| `…/planning-process.md` | Lập kế hoạch dự án (Internal Planning) | Họp Internal Planning |
| `…/planning-handbook.md` | Planning — Cẩm nang cho Product Owner | Dẫn buổi Internal Planning |
| `…/planning-example.md` | Planning — Mẫu tin nhắn gửi board cho khách | Mẫu tin nhắn gửi board sau Planning |
| `…/kick-off-process.md` | Kick-off Meeting với Khách hàng | Họp kick-off với khách |
| `…/kick-off-handbook.md` | Kick-off với Khách hàng — Cẩm nang cho Product Owner | Buổi kick-off cần chốt những gì? |
| `…/kick-off-example.md` | Kick-off với Khách hàng — Mẫu Agenda, Tin nhắn & Email | Mẫu agenda, tin nhắn và email kick-off |
| `…/internal-daily-process.md` | Họp Internal Daily & Gửi báo cáo cho khách hàng | Họp Internal Daily và gửi báo cáo |
| `…/internal-daily-handbook.md` | Internal Daily Meeting — Cẩm nang cho PO | Dẫn buổi Internal Daily |
| `…/internal-daily-example.md` | Internal Daily — Mẫu Daily Report & Tin nhắn Summary | Mẫu Daily Report và tin nhắn summary |
| `…/feature-request-process.md` | Tiếp nhận và Xử lý Yêu cầu Tính năng Mới (Feature Request) | Xử lý Feature Request |
| `…/feature-request-handbook.md` | Xử lý Feature Request — Cẩm nang cho Product Owner | Khách muốn thêm tính năng thì nói gì? |
| `…/feature-request-example.md` | 💬 Mẫu Tin Nhắn Xử lý Feature Request — Không Tốt vs Tốt | Mẫu tin nhắn cho Feature Request |
| `…/member-leave-process.md` | Rời Dự Án — Quy trình cho Thành viên | Rời dự án |
| `…/member-leave-lead-handbook.md` | Rời Dự Án — Cẩm nang cho Product Owner | Khi một thành viên rời dự án |
| `…/member-leave-member-handbook.md` | Rời Dự Án — Cẩm nang cho Thành viên (Member) | Khi bạn rời dự án |
| `…/template/maintenance-notes-template.md` | Kinh nghiệm bảo trì — Template | Mẫu file kinh nghiệm bảo trì |
| `…/handover-process.md` | Bàn giao sản phẩm cho khách hàng | Bàn giao sản phẩm cho khách |
| `…/handover-handbook.md` | Bàn giao sản phẩm — Cẩm nang cho Product Owner | Buổi bàn giao nói gì, theo thứ tự nào? |
| `…/handover-example.md` | Mẫu bàn giao — Template & Ví dụ cho từng bước | Mẫu tin nhắn và email bàn giao |
| `…/maintenance-policy-reference.md` | Chính sách bảo trì sau bàn giao — Sổ tay cho Product Owner | Bảo trì sau bàn giao: phạm vi và SLA |
| `06-qa/README.md` | 🔍 06 — QA | QA |
| `…/blameless-postmortem.md` | Template: Biên Bản Mổ Xẻ Vấn Đề (Blameless Postmortem) | Blameless Postmortem |
| `…/qa-ai-testing-process.md` | Quy trình AI Testing: Scenario → Run → Report | Kiểm thử bằng AI |
| `…/bug-handling-process.md` | Quy trình Xử lý Bugs | Xử lý bug khách báo |
| `…/bug-handling-handbook.md` | Xử lý Bugs — Cẩm nang cho QA | Nhận bug từ khách thì trả lời thế nào? |
| `…/bug-severity-sla-handbook.md` | Phân loại Bug — Sổ tay cho QA | Mức độ bug và SLA |
| `…/acknowledgment-messages-example.md` | 💬 Mẫu Tin Nhắn — Tốt vs Không Tốt | Mẫu tin nhắn phản hồi bug |
| `…/qa-bugs-logs-process.md` | Quy trình Log Bug trên GitHub | Log bug lên GitHub |
| `…/qa-bugs-logs-handbook.md` | Tạo Bug trên GitHub — Cẩm nang cho QA | Viết một bug trên GitHub thế nào? |
| `…/qa-bugs-report-handbook.md` | Viết QA Report cho khách: Cẩm nang cho QA | Viết QA Report cho khách |
| `…/template/theme.md` | QA Report Theme: chuẩn trình bày báo cáo QA cho khách | Cách trình bày QA Report |
| `…/example/helios-qa-report-2026-12-01.md` | Helios QA Report · 1–2 Dec 2026 (INTERNAL) | Helios QA Report · 1–2 Dec 2026 (bản nội bộ) |
| `07-hr/README.md` | 👥 HR — Con người | HR |
| `…/getting-started-process.md` | Bắt đầu tại Cyberk | Ngày đầu ở Cyberk |
| `…/getting-started-handbook.md` | Bắt đầu tại Cyberk — Cẩm nang cho Newbie | Tuần đầu ở Cyberk |
| `…/device-setup-handbook.md` | Nhận & Cài Đặt Máy — Cẩm nang cho Newbie | Nhận và cài máy |
| `…/lunch-handbook.md` | Cơm Trưa — Cẩm nang cho Newbie | Cơm trưa |
| `…/outfit-handbook.md` | Trang Phục — Cẩm nang cho Newbie | Trang phục |
| `…/welcoming-newbie-process.md` | Đón Người Mới | Đón người mới |
| `…/welcoming-newbie-handbook.md` | Đón Người Mới — Cẩm nang cho Manager & Buddy | Chuẩn bị gì trước khi người mới đến? |
| `…/hr-member-issue-process.md` | Member Issue — Cảnh báo Email | Gửi email cảnh báo |
| `…/hr-member-issue-handbook.md` | Xử Lý Nhân Sự Gặp Vấn Đề — Cẩm nang cho Manager & Anderson | Khi một thành viên gặp vấn đề |
| `…/hr-member-retraining-process.md` | Member Retraining — Đào tạo lại | Đào tạo lại |
| `…/hr-member-warning-process.md` | Member Warning — Cảnh cáo Chính thức | Cảnh cáo chính thức |
| `…/hr-member-left-process.md` | Member Left — Chấm dứt Hợp đồng | Chấm dứt hợp đồng |
| `…/policy-issuance-process.md` | Ban hành Quyết định / Policy | Ban hành quyết định hoặc policy |
| `…/policy-issuance-handbook.md` | Ban hành Policy — Cẩm nang cho C-level & Leaders | Viết một policy thế nào? |
| `08-media/README.md` | 🎬 Cẩm Nang Team Media (Media Handbook) | Media |
| `…/media-team-role.md` | Vai trò Team Media | Vai trò trong team Media |
| `…/content-writer-daily-process.md` | Làm việc một ngày của Content Writer | Một ngày của Content Writer |
| `…/hunt-process.md` | Săn video viral trên TikTok | Tìm video viral trên TikTok |
| `…/hunt-handbook.md` | Săn video viral — Cẩm nang cho Content Writer | Video nào đáng làm lại? |
| `…/hunt-example.md` | Điền bảng HUNT — Tốt vs Không Tốt | Mẫu điền bảng HUNT |
| `…/script-process.md` | Viết kịch bản viral từ công việc sản phẩm hằng ngày | Viết kịch bản từ việc làm hằng ngày |
| `…/script-handbook.md` | Viết kịch bản — Cẩm nang cho Content Writer | Viết kịch bản video |
| `…/script-example.md` | Kịch bản video — Tốt vs Không Tốt | Mẫu kịch bản video |
| `…/script-frames-reference.md` | Khung nội dung A1–A4 — Sổ tay cho Content Writer | Bốn khung nội dung A1–A4 |
| `…/produce-process.md` | Quay và dựng video từ kịch bản | |
| `…/produce-handbook.md` | Quay & Dựng video — Cẩm nang cho VJ & Editor | Quay và dựng: những lỗi hay gặp |
| `…/source-management-policy.md` | CyberK Media Team: Quy trình Quản lý Nguồn Media & Chính sách Lưu trữ NAS | Lưu file media trên NAS |
| `…/publish-process.md` | Duyệt, đăng video, chạy ads và rút bài học | Đăng video và chạy ads |
| `…/publish-handbook.md` | Duyệt, Đăng & Chạy ads — Cẩm nang cho Content Writer | Duyệt video trước khi đăng |
| `09-sales/README.md` | Sales Handbook | Sales |
| `…/client-first-call-handbook.md` | Buổi call đầu tiên với đối tác — Cẩm nang cho người bán hàng | Buổi call đầu tiên với đối tác |
| `10-services/README.md` | 10 — Services (nội bộ) | Dịch vụ |
| `11-design/README.md` | 11 — Design | Design |
| `…/design-process-process.md` | Quy trình thiết kế — Hướng dẫn cho Designer | Quy trình thiết kế |
| `12-coo/README.md` | COO Handbook | COO |
| `…/coo-check-process.md` | CHECK — Process | Kiểm tra dự án mỗi sáng |
| `…/coo-check-handbook.md` | CHECK — Handbook | Nhìn gì khi kiểm tra dự án? |
| `…/coo-watch-process.md` | WATCH — Process | Dự Retrospective cùng team |
| `…/coo-watch-handbook.md` | WATCH — Handbook | Nghe gì trong buổi Retrospective? |
| `…/coo-fix-process.md` | FIX — Process | Sửa quy trình |
| `…/coo-fix-handbook.md` | FIX — Handbook | Khi nào nhắc người, khi nào sửa quy trình? |
| `…/coo-report-process.md` | REPORT — Process | Báo cáo vận hành cuối ngày |
| `…/coo-report-handbook.md` | REPORT — Handbook | Viết báo cáo vận hành 1 trang |
| `…/template/daily-report.md` | Báo cáo Vận hành & Tuân thủ Quy trình — [Thứ], [DD/MM/YYYY] | Báo cáo vận hành — [Thứ], [DD/MM/YYYY] |
| `13-bootstrap/dev-bootstrap/dev-bootstrap-process.md` | Bootstrap Dự Án — Quy trình | Bootstrap dự án |
| `…/dev-bootstrap-handbook.md` | Bootstrap Dự Án — Cẩm nang cho CTO & Tech Lead | Bootstrap làm gì trong 3–5 ngày đầu? |
| `…/dev-new-repo-process.md` | Tạo Repository Mới — Quy trình | Tạo repository mới |
| `…/dev-new-repo-handbook.md` | Tạo Repository Mới — Cẩm nang cho Developer | Đặt tên và cấu hình repository |
| `…/dev-new-repo-example.md` | Tạo Repository Mới — Mẫu tốt & không tốt | Mẫu repository |
| `14-contract-dev/README.md` | Smart Contract Dev | Smart Contract |
| `…/dev-solana-contract-process.md` | Làm dự án Solana contract — Quy trình cho Lead, Dev, Reviewer | Làm dự án Solana contract |
| `…/dev-solana-contract-handbook.md` | Solana contract — Cẩm nang cho Lead, Dev, Reviewer | Lỗi hay gặp khi làm Solana program |
| `…/solana-runtime-limits-reference.md` | Giới hạn runtime Solana — Sổ tay cho Lead và Dev | Giới hạn runtime Solana |

---

## 4. Tiêu đề mục (`##`) — các ca nặng nhất

| File | Hiện tại | Đề xuất | Lỗi |
|---|---|---|---|
| feature-request-handbook | Tư duy gốc: Khách xin thêm tính năng là tín hiệu TỐT | Khách xin thêm tính năng là chuyện tốt | 3, 6 |
| feature-request-handbook | Bước 2: `ESTIMATE` — Làm sao lấy được con số chuẩn từ Tech Lead trong 24 giờ? | Bước 2: `ESTIMATE` — Lấy số giờ từ Tech Lead trong 24 giờ | 7 |
| feature-request-handbook | Bước 3: `APPROVAL` — Mang đến cho AM bức tranh đủ để quyết trong 2 phút | Bước 3: `APPROVAL` — Gửi AM đủ thông tin để duyệt | 3 |
| feature-request-handbook | Bước 4: `PROPOSAL` — Minh bạch 4 hạng mục trước khi nói đến tiền & Khóa sổ bằng Email | Bước 4: `PROPOSAL` — Nói 4 hạng mục trước, nói giá sau | 3, 7 |
| feature-request-handbook | Ngoại lệ nhạy cảm: Khi yêu cầu bị sai do khách mô tả nhầm hoặc hiểu lệch lúc giao tiếp | Khi hai bên hiểu lệch yêu cầu | 7 |
| handover-handbook | Thông báo client — kiểm soát narrative từ đầu | Báo khách trước buổi bàn giao | 3, 8 |
| handover-handbook | Project Overview — tại sao phải nhắc lại cái client "đã biết"? | Vì sao nhắc lại tổng quan dự án? | 8 |
| handover-handbook | Demo — sản phẩm phải tự nói | Demo trên sản phẩm thật | 4 |
| handover-handbook | Bàn giao tài liệu — giao kiến thức, không chỉ giao file | Bàn giao tài liệu gồm những gì? | 5 |
| handover-handbook | Maintenance policy — nói sớm, nói khéo, bảo vệ cả hai bên | Nói về chính sách bảo trì lúc nào? | 5 |
| handover-handbook | Open Talk — kết thúc đẹp mở ra cơ hội tiếp theo | Hỏi khách về giai đoạn tiếp theo | 3, 4 |
| handover-handbook | Sau buổi bàn giao — đừng để rơi rớt | Sau buổi bàn giao cần gửi gì? | 4 |
| getting-started-handbook | Ăn trưa — Đừng ăn một mình ngày đầu! | Ăn trưa ngày đầu | 4 |
| getting-started-handbook | Tuần 1–2 — Thấm nhuần The Cyberk Way | Tuần 1–2: đọc The Cyberk Way | 3 |
| getting-started-handbook | Không hiểu gì — Hỏi ai? | Không hiểu thì hỏi ai? | 8 |
| dev-project-onboarding-handbook | Tình huống 3 — Bạn là Product Owner, làm sao để hướng dẫn thành viên mới hiệu quả mà không bị ngốn hết thời gian? | PO hướng dẫn người mới mà không mất cả ngày | 7 |
| dev-project-onboarding-handbook | Tình huống 5 — Thực hiện và hoàn thành First PR trong Ngày thứ 2 như thế nào để đạt chuẩn? | First PR trong ngày thứ hai | 7 |
| milestone-create-handbook | Tách Milestone thành task: vì sao phải có UX/UI, QA, Code Refactor và xử lý lỗi? | Bốn task Milestone nào cũng phải có | 7 |
| 05-product-owner/README | 📖 Mục Lục Thứ Tự Đọc (Từ Đầu Tới Cuối) | Thứ tự đọc | 2, 8 |
| 05-product-owner/README | 🧰 Tài liệu công cụ & Biểu mẫu đi kèm *(Dùng trên máy tính, không in vào sách)* | Mẫu và AI instruction đi kèm | 7, 8 |
| 01-cyberk-way/4.1-dat-van-de | Đặt vấn đề - Giải phóng sức mạnh con người | Đặt vấn đề | 3 |
| acknowledgment-messages-example · các file example | ✅ Mẫu TỐT / ❌ Mẫu KHÔNG TỐT | Mẫu chưa tốt / Mẫu tốt *(tồi đặt trước)* | 6 |

Ngoài các ca trên còn ~30 tiêu đề `##` "Tình huống N — …" dài hơn 70 ký tự (onboarding, offboarding, routine…). Đề xuất xử lý chung: bỏ tiền tố "Tình huống N —", rút còn câu hỏi ngắn.

---

## 5. Cách làm sau khi duyệt

1. Anderson sửa / gạch các dòng không đồng ý ngay trong bảng mục 3 và 4.
2. Claude áp theo bảng. **Đổi tiêu đề `##` làm đổi anchor** (`#ma-trận-ưu-tiên…`), nên Claude sửa luôn mọi link đang trỏ tới anchor cũ, rồi build để VitePress bắt link chết.
3. Thêm mục 2 (quy tắc đặt tiêu đề) vào Playbook và checklist Phần 4.

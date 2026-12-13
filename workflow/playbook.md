---
type: handbook
tags: [playbook, handbook, process]
created-date: 2026-08-25
updated-date: 2026-12-13
author: anderson
status: Nháp
---

# CyberK Handbook Playbook v2.4
### Bộ hướng dẫn để viết Handbook cho CyberK

> **Playbook này là gì:** hướng dẫn *CÁCH* viết một handbook tốt cho CyberK — nguyên tắc, template, và cách duy trì.
> **Playbook này KHÔNG phải:** handbook của CyberK. Handbook thật sẽ được viết SAU, dựa trên playbook này.

---

## Phần 0 — Cách dùng playbook này

Đọc Phần 1 (triết lý) trước để hiểu *tại sao*. Sau đó dùng Phần 3–4 (template + checklist) làm công cụ hằng ngày khi viết từng trang. Phần 6 (duy trì) đọc một lần rồi thiết lập. Phần 7 là lộ trình bắt đầu.

Nguyên tắc bao trùm, nhớ trước mọi thứ khác:

> **Bắt đầu nhỏ, lớn dần.**
> CyberK là công ty phần mềm sáng tạo quy mô nhỏ. Handbook không cần đồ sộ.
> Cái đáng có là *cơ chế tư duy đúng*, không phải *số lượng trang*.
> Một handbook 10 trang được dùng thật tốt hơn 200 trang nằm chết.

---

## Phần 1 — Bốn nguyên tắc nền tảng

Đây là "linh hồn" khiến handbook sống được. Thiếu chúng, handbook chỉ là một đống file Word chết.

### 1.1. Viết xuống TRƯỚC, thông báo SAU
Đảo ngược thói quen thông thường. Cách làm phổ biến: quyết định → thông báo qua họp/chat → (thỉnh thoảng) mới viết tài liệu — và bước cuối hay bị bỏ quên. CyberK làm ngược: **viết giải pháp vào handbook trước, rồi mới thông báo bằng cách dẫn link**. Nhờ vậy không tồn tại bước "làm tài liệu sau" để mà quên.
- *Thực hành:* Khi có quyết định/quy trình mới, người phụ trách viết vào handbook trước, rồi mới gửi Telegram kèm link. Câu cửa miệng: "Đã cập nhật handbook, xem ở đây."

### 1.2. Một nguồn thông tin duy nhất
Mỗi thông tin chỉ sống ở đúng một nơi. Mục tiêu: **không bao giờ tồn tại hai "phiên bản" của cùng một thứ** để phải phân vân bản nào mới. Mọi trùng lặp là kẻ thù. Khi phát hiện hai nơi cùng nói về một chuyện, gộp về một, và chỗ khác chỉ **link tới**, không copy lại.
- *Thực hành:* Không có "bản Google Doc riêng của team A" song song với handbook. Cần nhắc lại thông tin ở trang khác thì đặt link.

### 1.3. Không bao giờ hoàn thành (cải tiến liên tục)
Handbook là tài liệu sống, lớn dần. Sai lầm chết người là cố viết cho "đủ" rồi mới ra mắt — sẽ không bao giờ ra mắt. Thay vào đó: ra mắt sớm với vài trang, rồi bồi đắp từng quy trình một. Đa số mục sẽ trống lúc đầu, và **thế là bình thường**. Đừng chê một mục vì nó sơ sài; hãy ghi nhận người làm nó tốt hơn hôm qua một chút. Ghi chú riêng: tài liệu giá trị nhất thường sinh ra từ thất bại — sau mỗi sự cố, viết lại thành trang để lần sau không vấp.
- *Thực hành:* Ra mắt handbook trong tuần này với 3–5 trang, không đợi "xong". Mỗi tuần thêm/sửa vài trang.

### 1.4. Nói cả lý do, không chỉ nói làm gì
Mỗi trang không chỉ ghi "làm X" mà giải thích "vì sao làm X". Lý do giúp người đọc quyết định đúng trong tình huống mới mà trang chưa lường tới, và giúp người sau hiểu bối cảnh khi muốn sửa.
- *Thực hành:* Mọi quy trình/chính sách đều có mục **Why** — nói rõ tại sao có trang này.

### Kèm theo: Ai cũng được đề xuất sửa
Đây là điểm phân biệt handbook sống và tài liệu chết. Nếu chỉ vài người được sửa, nội dung sẽ lỗi thời và tạo tâm lý "phải hỏi mới chắc". Giải pháp: **tách vai trò người ĐỀ XUẤT và người DUYỆT**. Ai cũng đề xuất được (kể cả người mới); người chịu trách nhiệm trang mới là người duyệt. Mở cho đề xuất không nguy hiểm, vì luôn có người gác cổng. Người mới đề xuất còn mang lại góc nhìn tươi mới.
- *Thực hành:* Bất kỳ ai cũng đề xuất sửa được (qua Pull Request nếu dùng Git). Người phụ trách trang duyệt.

### 1.5. Handbook phải có hồn
Template là skeleton — nhưng nội dung gốc thường chứa **triết lý, câu chuyện, lý do**. Đó mới là giá trị. Khi migrate tài liệu cũ sang format mới, **giữ linh hồn, đổi hình thức** — không tóm tắt. Một trang handbook khô khan, chỉ có bảng mà mất hết cảm xúc thì không ai muốn đọc.
- *Thực hành:* Khi viết lại tài liệu cũ, đọc bản gốc kỹ. Giữ lại những câu có "tại sao", có triết lý, có câu chuyện. Chỉ đổi cấu trúc, không giết nội dung.

### 1.6. Audience split — cùng chủ đề, khác đối tượng thì tách folder
Một chủ đề mà có ≥ 2 đối tượng đọc khác nhau (VD: onboarding cho newbie vs onboarding cho HR/manager), **tách thành 2 folder riêng** và cross-link. Trộn lẫn = không ai đọc đúng phần mình cần.
- *Thực hành:* Trước khi viết, hỏi: "Ai sẽ đọc trang này?" Nếu câu trả lời là "cả A và B" → tách.
- *VD thực tế:* `getting-started/` (newbie đọc) ↔ `welcoming-newbie/` (HR/manager đọc)

### 1.7. Template trống trước, nội dung sau
Khi tạo folder mới, **luôn tạo template trống trước** — chỉ có cấu trúc, chưa có nội dung. Duyệt cấu trúc xong mới điền. Lý do: template trống buộc bạn nhìn tổng thể (bao nhiêu file, loại gì, link nhau ra sao) trước khi đi vào chi tiết.
- *Thực hành:* Copy template từ `workflow/process-template.md` và `workflow/handbook-template.md`, đặt vào folder mới, duyệt cấu trúc, rồi mới viết nội dung.

---

## Phần 2 — Nguyên tắc viết (giọng văn & hình thức)

- **Ngôn ngữ:** Tiếng Việt cho vận hành nội bộ/HR/quy trình; giữ nguyên thuật ngữ kỹ thuật tiếng Anh (code review, deploy, sprint, handoff...) thay vì dịch gượng.
- **Ngắn, trực tiếp, hành động được:** Câu ngắn. Động từ hành động. Tránh văn hoa.
- **Một trang = một chủ đề:** Đừng nhồi. Nếu một trang phình to, tách ra và đặt link.
- **Nhất quán định dạng:** Mọi trang cùng thể loại dùng chung template (Phần 3). Người đọc quen một trang là đọc được tất cả.
- **Mặc định mọi người đọc được:** Trong công ty, mặc định mọi người xem được mọi trang, trừ số ít thật sự nhạy cảm (lương, dữ liệu cá nhân). Minh bạch tạo tin tưởng và giảm việc hỏi đi hỏi lại.
- **Đúng tone kênh giao tiếp:** Mẫu tin nhắn cho Telegram viết kiểu chat — ngắn, thân thiện, có emoji. Mẫu cho email viết formal hơn. Không dùng lẫn.
- **Đặt tên file theo quy ước:** `[chủ-đề]-[loại].md` — VD `bug-handling-process.md`, `bug-handling-handbook.md`, `bug-severity-sla-handbook.md`. Nhìn tên file là biết nội dung gì và thuộc loại nào.

### Công cụ chuẩn của CyberK

Khi viết handbook, **luôn dùng đúng tên công cụ** mà CyberK thực tế sử dụng. Viết sai công cụ = người đọc bị lạc.

| Mục đích | Công cụ CyberK dùng | KHÔNG dùng |
|----------|---------------------|------------|
| Giao tiếp nội bộ & với client | **Telegram** | ~~Slack~~, ~~Zalo~~, ~~Teams~~ |
| Quản lý task & board dự án | **Google Sheet** (copy từ `TEMPLATE` trong folder Project Management) | ~~Jira~~, ~~Trello~~, ~~Notion board~~, ~~GitHub Projects~~ |
| Lưu trữ tài liệu / handbook | **Git + Markdown** | ~~Confluence~~, ~~Google Docs~~ (trừ khi share cho client) |
| Email | **Email** (khi cần formal với client) | |

> **Quy tắc:** Khi viết mẫu tin nhắn, mẫu quy trình, hoặc ví dụ — phải dùng đúng tên công cụ trên. VD: viết "gửi qua Telegram" chứ không viết "gửi qua Slack". Viết "đưa task lên board" chứ không viết "tạo ticket trên Jira".

### Quy trình tối giản: tối đa 4 bước, mỗi bước một từ

Mọi trang Process có một **Flow** — và Flow phải đọc được trong 3 giây.

- **Tối đa 4 bước.** Quy trình cần hơn 4 bước là đang ôm quá nhiều: gộp các bước cùng một mục đích, hoặc tách thành 2 quy trình và link sang nhau.
- **Mỗi bước là MỘT từ tiếng Anh, viết IN HOA:** `DEMO → CHANGE → REPORT`, `DEFINE → BREAKDOWN → ESTIMATE`, `UNDERSTAND → ESTIMATE → APPROVAL → PROPOSAL`. Không icon, không xuống dòng, không chú thích trong ô sơ đồ.
- **Flow chỉ có tên bước, giải thích nằm ở Steps.** Mỗi bước trong Flow là đúng một mục `###` ở phần Steps (mở đầu bằng chính tên bước: `### 1. DEMO — Show sản phẩm hôm qua`), rồi liệt kê việc làm bằng bullet hoặc danh sách đánh số — không nhét bước vào bảng vì tốn bề ngang và khó đọc.

Lý do: một từ in hoa thì cả team gọi tên bước giống nhau trong buổi họp (*"mình đang ở bước CHANGE"*). 4 bước thì ai cũng nhớ được mà không cần mở tài liệu.

❌ Tồi:

```
📊 Daily Meeting\n(Báo cáo + Capture task) → 📋 Update Board\n(Cập nhật trạng thái)
→ 💻 Coding → 📋 Update Board → ✅ Review → 🚀 Deploy
```

Tại sao tồi: 6 bước, có icon và chú thích trong ô, hai bước trùng tên "Update Board" — không ai nhớ nổi, cũng không gọi tên được.

✅ Tốt:

```
DEMO → CODE → TEST
```

Tại sao tốt: 3 từ, đọc một lần là nhớ. Chi tiết từng bước nằm ở phần Steps ngay bên dưới.

### Roles: một quy trình, một vai, kèm danh sách "nhất định không"

Mỗi quy trình thuộc về **đúng một vai** (VD: chặng PRODUCE thuộc về Producer). Mục Roles chỉ viết về vai đó, không lập bảng liệt kê mọi người có mặt trong quy trình.

- **Một câu trách nhiệm:** vai này nhận gì vào, trả gì ra.
- **Danh sách "nhất định không":** 3–5 điều vai này từ chối làm, kể cả khi bị dí lịch.
- **Viết gọn, rõ, dễ nhớ.** Không giải thích triết lý, không dùng từ trừu tượng.
- Mỗi dòng "nhất định không" phải cụ thể, lấy từ lỗi thật hoặc rủi ro thật của quy trình đó. Không viết chung chung kiểu "không làm ẩu".
- Người khác chỉ tham gia một việc thì ghi tên vai trò ngay trong bullet của bước đó, không thêm vào Roles.

❌ Tồi:

```
| Vai trò | Chịu trách nhiệm gì |
| Media Manager | Giữ nhịp chặng PRODUCE |
| VJ | Quay theo kịch bản, dựng thô, đóng gói |
| Editor | Lưu source lên NAS, dựng hoàn chỉnh |
```

Tại sao tồi: ba vai chia nhau một quy trình nên không ai là người chặn cuối. Bảng chỉ nhắc lại Steps, không nói ai được quyền dừng dây chuyền khi chất lượng không đạt.

✅ Tốt:

```
**Producer** nhận kịch bản `Đã xong`, trả ra file final đáng để đăng.

Producer nhất định không:
- Quay khi kịch bản tồi. Trả lại Content Writer, không cố quay cho kịp lịch
- Quay khi trang phục, ngoại hình của VJ không ổn
- Gửi duyệt một bản dựng mà chính mình thấy chưa đáng đăng
```

Tại sao tốt: một vai, một câu, và ai đọc cũng biết vai này phải nói không ở đâu.

### Steps viết theo vai trò, không lặp lại "ai làm"

Quy trình ở CyberK là **role-based**: mục **Roles** đã nói quy trình thuộc về vai nào. Phần Steps chỉ ghi việc.

- **Không ghi dòng "Ai làm · Đầu ra" dưới từng bước.** Mục Roles đã nói rồi; lặp lại ở mỗi bước là lãng phí. Tên vai trò chỉ xuất hiện trong một bullet khi bước đó có **người khác** tham gia (VD: `Editor lưu lên NAS`, `Anderson duyệt ngân sách`).
- **Không chia bước theo người.** Hai người cùng làm một bước (VD: hai người cùng duyệt) thì chạy **cùng một bộ bullet**, độc lập nhau. Không tách "vòng 1 / vòng 2".
- **Mỗi bullet một việc, không trùng nhau.** Viết cụ thể, dạng `Đảm bảo X: tiêu chí đo được`. Không khẩu hiệu, không in đậm từ dẫn đầu dòng, không viết thành đoạn văn.
- **Cột của Google Sheet ghi ngay trong bước dùng đến nó** (VD: `Điền cột **Review** ở tab PUBLISH: Passed / Failed`). Không gom thành khung "Output" ở đầu trang. Tên tab và tên cột phải **khớp đúng từng chữ** với sheet thật.
- **Bảng giải thích (trạng thái, phân loại) nằm ở trang Handbook hoặc Reference.** Trang Process chỉ ghi một câu và link sang.

❌ Tồi:

```
### 1. REVIEW — Duyệt video trước khi đăng
**Ai làm:** Huy (vòng 1), Anna (vòng 2), Editor (sửa) · **Đầu ra:** File final
Vòng 1: Huy xem hết video, đối chiếu kịch bản, gộp góp ý... (một đoạn văn dài)
Vòng 2: Anna xem bản final, kiểm tra ranh giới... (một đoạn văn dài)
```

Tại sao tồi: lặp lại bảng Roles, chia bước theo người nên một bước thành hai quy trình con, đoạn văn dài không ai nhớ, không nói kết quả ghi vào đâu.

✅ Tốt:

```
### 1. REVIEW
- Đảm bảo Hook: 3 giây đầu hứa một điều rõ ràng, và video giữ đúng lời hứa đó tới cuối
- Đảm bảo Visual: hình ảnh chuyên nghiệp, sáng sủa, không tối
- Điền cột **Review** ở tab PUBLISH: `Passed` / `Failed`
```

Tại sao tốt: ai chạy bước này cũng chạy đúng bằng đó việc, mỗi dòng một tiêu chí kiểm được, dòng cuối nói rõ kết quả ghi vào cột nào.

### Checklist chỉ ghi lỗi đã lọt

Checklist không phải bản tóm tắt của Steps. Một dòng chỉ được vào Checklist khi đạt một trong hai điều:

1. **Lỗi đã từng lọt qua thật**, ghi kèm nguồn gốc trong ngoặc: `*(2026-12-13: video có tên dự án lên TikTok khi khách chưa đồng ý)*`
2. **Sai thì không sửa lại được** (đăng nhầm, lộ thông tin khách, gửi nhầm cho client).

Quy trình mới, chưa chạy kỹ thì **bỏ hẳn mục Checklist**. Mỗi lần có lỗi lọt qua, thêm một dòng tại buổi họp của team. Lý do: checklist chỉ nhắc lại Steps thì ai cũng lướt qua, và khi đã quen lướt thì dòng thật sự quan trọng cũng bị lướt luôn.

### Ví dụ tồi đặt trước, ví dụ tốt đặt sau

Mọi cặp ví dụ — trong Handbook, Example hay ngay trong Playbook này — luôn theo thứ tự **❌ Tồi → Tại sao tồi → ✅ Tốt → Tại sao tốt**.

Lý do: người đọc thường nhận ra mình trong ví dụ tồi trước — *"à, mình đang làm thế này"*. Thấy cái sai trước rồi mới thấy cách sửa thì ví dụ tốt mới có tác dụng. Đặt ví dụ tốt trước thì người đọc gật gù rồi lướt qua, không kịp nhận ra mình đang mắc lỗi.

### Tiêu đề khung trang dùng tiếng Anh

Các tiêu đề cố định lặp lại ở mọi trang dùng nhãn tiếng Anh ngắn, đọc lướt nhanh và không bị dịch gượng: **Why · Trigger · Flow · Roles · Steps · Rules · Exceptions · Checklist · Links · Contents**. Tiêu đề tình huống trong trang Handbook vẫn viết bằng tiếng Việt, dạng câu hỏi tự nhiên.

### Đặt tiêu đề

Tiêu đề nói thẳng trang này là gì. Người đọc nhìn là biết đây là quy trình hay sổ tay, và về việc gì.

| Loại | Mẫu tiêu đề | Ví dụ |
|---|---|---|
| Process | `Quy trình [tên việc]` | Quy trình onboarding dự án mới |
| Handbook | `Sổ tay [chủ đề]` | Sổ tay onboarding dự án |
| Example | `Mẫu [cái gì]` | Mẫu tin nhắn Feature Request |
| Policy | `Quy chuẩn / Chính sách [chủ đề]` | Quy chuẩn quản lý source code và Git |
| Reference | `[Tên bảng tra]` | Giới hạn runtime Solana |

❌ *Onboarding Dự Án — Cẩm nang cho Team* · *Cẩm Nang Toàn Tập Dành Cho Product Owner* · *Demo — sản phẩm phải tự nói*

Tại sao tồi: đuôi "— Cẩm nang cho X" thừa; viết hoa từng chữ kiểu tiếng Anh; slogan sau dấu gạch là giọng quảng cáo.

✅ *Sổ tay onboarding dự án* · *Product Owner* · *Demo trên sản phẩm thật*

Quy tắc:
1. Viết hoa như câu thường: chỉ chữ đầu và tên riêng (Cyberk, Milestone, Feature Request, Google Sheet).
2. Không emoji, không số chương, không IN HOA để nhấn.
3. Không slogan sau dấu gạch, không "không chỉ… mà…", không bộ ba tính từ.
4. Tiêu đề mục `##` dưới 60 ký tự. Không dùng tiền tố "Tình huống N —"; câu hỏi tự nó đã là tình huống.

### Hệ thống 7 loại tài liệu

Mỗi trang trong handbook thuộc một trong 7 loại. Mỗi loại có mục đích và lúc đọc khác nhau:

| Loại | Ý nghĩa | Khi nào đọc | Hậu tố file |
|------|---------|-------------|-------------|
| **Process** | Quy trình chính thức — chart, các bước, vai trò, quy tắc cứng | Cần biết **luồng tổng thể** và ai làm gì | `-process.md` |
| **Handbook** | Cẩm nang — giải thích cách nghĩ, cách làm, mẫu tốt/tồi | Cần hiểu **cách thực hiện cụ thể** | `-handbook.md` |
| **Policy** | Chính sách — quy định, điều khoản, phạm vi áp dụng | Cần biết **quy định chính thức** | `-policy.md` |
| **Example** | Mẫu sẵn — tin nhắn, template, ví dụ tốt vs tồi | Cần **copy-paste** hoặc học cách làm đúng | `-example.md` |
| **Reference** | Bảng tra cứu — phân loại, SLA, deadline, labels | Cần **tra nhanh** một con số hoặc tiêu chuẩn | `-reference.md` |
| **Role** | Vai trò / team — trách nhiệm, handoff, cách cộng tác | Cần biết **ai làm gì** và phối hợp ra sao | `-role.md` |
| **AI Instruction** | Hướng dẫn cho AI — prompt, quy tắc sinh nội dung, format đầu ra | Cần **cho AI prompt** để sinh tài liệu đúng chuẩn | `-instruction.md` (trong subfolder `*-ai-instruction/`) |

> Không phải chủ đề nào cũng cần đủ 7 loại. Combo tối thiểu cho mỗi folder: **Process + Handbook**. Thêm Example khi cần mẫu copy-paste, thêm AI Instruction khi muốn AI sinh nội dung chuẩn.

**AI Instruction là gì?**

Một số tài liệu không dành cho người đọc, mà dành cho **AI đọc rồi sinh nội dung**. VD: file `daily-report-instruction.md` chứa quy tắc để AI viết daily report đúng chuẩn — dev chỉ cần prompt file này là AI biết cách viết. Tương tự, `daily-report-template.md` là mẫu đầu ra cho AI copy theo.

Cách tổ chức: đặt trong subfolder riêng (VD `daily-report-ai-instruction/`) để tách biệt với tài liệu dành cho người đọc.

### Cấu trúc folder cho mỗi chủ đề

Một chủ đề phức tạp (nhiều file) nên gom thành folder. **Folder chủ đề không có `README.md`**: chỉ mỗi mảng lớn (`04-developer/`, `05-product-owner/`…) có một README tổng làm mục lục, link thẳng tới file Process của từng chủ đề. README nhỏ ở từng folder chỉ lặp lại danh sách file, dễ lệch với thực tế mà không thêm thông tin.

```
handbook/[mục-lớn]/[chủ-đề]/
├── [chủ-đề]-process.md                    ← Flowchart, các bước, quy tắc cứng
├── [chủ-đề]-handbook.md                   ← Cẩm nang cách nghĩ, mẫu tốt/tồi
├── [chủ-đề]-example.md                    ← Mẫu sẵn để copy-paste
├── [tên-cụ-thể]-reference.md              ← Bảng tra cứu
└── [chủ-đề]-ai-instruction/               ← (Nếu cần) Hướng dẫn cho AI
    ├── [chủ-đề]-instruction.md            ← Quy tắc để AI sinh nội dung
    └── [chủ-đề]-template.md               ← Mẫu đầu ra cho AI
```

VD thực tế đã triển khai:

```
handbook/05-product-owner/po-internal-daily/
├── internal-daily-process.md              ← DEMO → CHANGE (viết Daily Report) → REPORT (export PDF, gửi)
├── internal-daily-handbook.md             ← Cách nghĩ khi dẫn từng bước, cách viết từng câu Daily Report
├── internal-daily-example.md              ← Mẫu tốt/tồi + template trống
└── daily-report-ai-instruction/           ← Cho AI viết report
    ├── daily-report-instruction.md        ← Quy tắc AI phải tuân theo
    └── daily-report-template.md           ← Mẫu đầu ra
```

```
handbook/hr/getting-started/               ← Audience: Newbie
├── getting-started-process.md
├── getting-started-handbook.md
├── lunch-handbook.md
└── outfit-handbook.md

handbook/hr/welcoming-newbie/              ← Audience: HR/Manager (cùng chủ đề, khác đối tượng)
├── welcoming-newbie-process.md
└── welcoming-newbie-handbook.md
```

---

## Phần 3 — Bộ Page Template (dùng lại cho từng trang)

Bảy template tương ứng 7 loại tài liệu. Copy nguyên khối khi tạo trang mới.

> **Template sẵn:** Các template Process và Handbook đã được lưu tại `workflow/process-template.md` và `workflow/handbook-template.md` — copy file khi tạo folder mới.

### 3.1. Template — Trang QUY TRÌNH (Process / Workflow)
```
# Quy trình [tên việc]

**Người chịu trách nhiệm:** [tên/vai trò — đúng MỘT người]
**Cập nhật lần cuối:** [ngày]
**Trạng thái:** [Nháp / Đang dùng / Ngừng dùng]

## Why
[1–2 câu: quy trình này giải quyết vấn đề gì]

## Trigger
[Điều gì kích hoạt quy trình này]

## Flow
[Sơ đồ mermaid tối đa 4 bước, mỗi bước MỘT từ in hoa: STEP1 → STEP2 → STEP3 → STEP4]

## Roles
**[Tên vai]** nhận [đầu vào], trả ra [đầu ra].

[Tên vai] nhất định không:
- [Điều từ chối 1 — cụ thể, lấy từ lỗi thật]
- [Điều từ chối 2]
[Đúng MỘT vai cho một quy trình. 3–5 dòng "nhất định không". Không lập bảng nhiều vai]

## Steps
### 1. STEP1 — [Mô tả ngắn]
- [Việc 1 — mỗi bullet một việc, cụ thể, kiểm được]
- [Vai trò khác] [việc của họ] — chỉ ghi tên vai trò khi có người khác tham gia
- Điền cột **[Tên cột]** ở tab [TÊN TAB]: [giá trị]
[Mỗi bước trong Flow là đúng một mục ###, mở đầu bằng tên bước. KHÔNG ghi dòng "Ai làm · Đầu ra": mục Roles đã nói quy trình thuộc về vai nào. Cột của sheet ghi ngay trong bước dùng đến nó, đúng tên trên sheet. Dùng bullet (-) hoặc đánh số (1.) nếu thao tác con có thứ tự bắt buộc. Không tách mục Timeline]

## Rules
| Quy tắc | Lý do |
|---------|-------|
| ...     | ...   |
[Tối đa 5 quy tắc bất di bất dịch để anh em nhớ được, mỗi cái KÈM lý do. Nhiều hơn 5 thì gộp lại hoặc chuyển hướng dẫn mềm sang Steps / Handbook]

## Exceptions
[Lệch khỏi luồng chính thì làm gì, hỏi ai]

## Checklist
- [ ] [Lỗi đã lọt hoặc lỗi không sửa lại được] *(ngày: chuyện gì đã xảy ra)*
[Chỉ ghi lỗi đã từng lọt qua thật, hoặc sai thì không sửa lại được. Chưa có thì BỎ HẲN mục này]

## Links
[Link tới template, trang liên quan — KHÔNG copy lại nội dung]
```

### 3.2. Template — Trang CHÍNH SÁCH (Policy)
```
# [Tên chính sách]

**Người chịu trách nhiệm:** [...]
**Cập nhật lần cuối:** [ngày]

## Tinh thần / Tại sao có chính sách này
[Mở bằng TINH THẦN trước điều khoản. Gắn với giá trị công ty nếu có]

## Phạm vi áp dụng (áp dụng cho ai)

## Nội dung chính sách
[Mọi con số phải CỤ THỂ, đo được: thời hạn báo trước, hạn mức... Tránh "sớm", "hợp lý"]

## Câu hỏi thường gặp (FAQ)

## Links
[Trỏ sang chính sách liên quan thay vì nhồi nội dung]
```

### 3.3. Template — Trang VAI TRÒ / TEAM (Role / Team page)
```
# [Tên vai trò hoặc team]

**Người chịu trách nhiệm:** [...]
**Cập nhật lần cuối:** [ngày]

## Mục đích của vai trò/team
## Trách nhiệm chính
## Ai chịu trách nhiệm cho việc gì (bảng)
## Cách cộng tác / điểm giao tiếp với team khác (handoff)
## Links
```

### 3.4. Template — Trang CẨM NANG (Handbook)

Dùng khi cần giải thích *cách nghĩ* và *cách làm* — không phải liệt kê bước khô khan mà nói chuyện trực tiếp với người đọc.

```
# Sổ tay [tên chủ đề]

**Người chịu trách nhiệm:** [...]
**Cập nhật lần cuối:** [ngày]
**Trạng thái:** [Nháp / Đang dùng / Ngừng dùng]

[1–2 câu mở đầu: người đọc đang ở đâu, tại sao cần đọc trang này]

## [Tình huống 1 — viết dạng câu hỏi]
[Giải thích cách nghĩ + hành động cụ thể]

❌ Cách tồi:
[Mẫu / ví dụ tồi]
Tại sao tồi: [...]

✅ Cách tốt:
[Mẫu / ví dụ tốt]
Tại sao tốt: [...]

## [Tình huống 2...]

## Tóm lại
[Bảng tóm tắt nhanh hoặc vài dòng gói gọn]

## Links
[Link tới process, example, reference liên quan]
```

### 3.5. Template — Trang MẪU (Example)

Tập hợp mẫu sẵn để copy-paste. Mỗi mẫu có cặp tốt/tồi kèm giải thích.

```
# Mẫu [cái gì]

**Người chịu trách nhiệm:** [...]
**Cập nhật lần cuối:** [ngày]

> Quy tắc: [nguyên tắc chung khi dùng mẫu — VD "viết kiểu chat, không kiểu email"]

## 1. [Tình huống]

### Mẫu chưa tốt
[Mẫu tồi]
Tại sao chưa tốt: [...]

### Mẫu tốt
[Mẫu]
Tốt vì: [...]

## 2. [Tình huống...]

## Nguyên tắc chung
[Bảng tóm tắt: Không nên → Nên]
```

### 3.6. Template — Trang TRA CỨU (Reference)

Bảng tra nhanh — con số, phân loại, tiêu chuẩn. Tối thiểu text, tối đa bảng và chart.

```
# [Tên bảng tra cứu]

**Người chịu trách nhiệm:** [...]
**Cập nhật lần cuối:** [ngày]

[1–2 câu: bảng này dùng để tra gì]

## Bảng phân loại
[Bảng chính — gom TẤT CẢ thông tin vào 1 bảng, tiết kiệm không gian]

## Chart phân loại (nếu cần)
[Mermaid flowchart giúp ra quyết định nhanh]

## Quy tắc đặc biệt
[Nâng/hạ/tạm dừng...]

## Links
```

### 3.7. Template — Trang HƯỚNG DẪN AI (AI Instruction)

Dùng khi muốn AI sinh nội dung chuẩn — dev prompt file này để AI biết cách viết. Thường đi kèm 1 file template (mẫu đầu ra).

```
# [Tên công việc] — AI Instruction

> File này dành cho AI đọc, không phải cho người đọc trực tiếp.
> Người đọc: xem [handbook](link) hoặc [example](link).

Các quy tắc cần tuân thủ:
- [Quy tắc 1: VD "Liệt kê cụ thể, không dùng mô tả chung chung"]
- [Quy tắc 2: VD "Next-step phải có ETA"]
- [Quy tắc 3: VD "Blocker phải có severity + action plan"]

### [Mục 1]
**Explain:** [Mục này là gì]
**Instruction:** [AI phải làm gì]
- Ví dụ tốt: [...]
- Ví dụ tệ: [...]

### [Mục 2...]

📌 Note:
- [Lưu ý quan trọng cho AI]
```

---

## Phần 4 — Checklist "một trang tốt" (tự kiểm trước khi publish)

- [ ] Tiêu đề rõ, (nếu là quy trình) bắt đầu bằng động từ
- [ ] Có **người chịu trách nhiệm** — đúng một người
- [ ] Có ngày cập nhật lần cuối
- [ ] Có mục **Why** hoặc context mở đầu
- [ ] Không trùng lặp nội dung với trang khác — nếu trùng thì link, đừng copy
- [ ] Người mới đọc là làm được, không cần hỏi thêm
- [ ] Đủ chi tiết để dùng, nhưng không rườm rà
- [ ] Đã đặt link tới các trang liên quan
- [ ] Mẫu tin nhắn/template viết đúng tone kênh giao tiếp (chat ≠ email)
- [ ] Công cụ đúng tên: **Telegram** (không Slack), **Google Sheet** cho board dự án (không Jira)
- [ ] Mỗi hướng dẫn quan trọng có cặp **tồi + tốt** kèm giải thích — **ví dụ tồi đặt trước**
- [ ] (Process) Flow **tối đa 4 bước**, mỗi bước **một từ in hoa**, không icon, không chú thích trong ô
- [ ] (Process) Mỗi bước trong Flow là đúng một mục `###` ở Steps, mở đầu bằng tên bước; **không có dòng "Ai làm · Đầu ra"**
- [ ] (Process) Roles chỉ có **một vai**: một câu trách nhiệm + 3–5 dòng **"nhất định không"** cụ thể
- [ ] (Process) Mỗi bullet một việc, không trùng nhau; không chia bước theo người
- [ ] (Process) Cột của sheet ghi ngay trong bước dùng đến nó; tên tab, tên cột khớp đúng sheet thật
- [ ] (Process) Checklist chỉ có lỗi đã lọt (kèm nguồn gốc) hoặc lỗi không sửa lại được; không có thì bỏ mục
- [ ] (Process) Rules **tối đa 5 quy tắc**, mỗi quy tắc kèm lý do
- [ ] Tên file đúng quy ước `[chủ-đề]-[loại].md`
- [ ] **Giữ hồn** — migrate tài liệu cũ không mất triết lý, câu chuyện, lý do
- [ ] **Audience rõ** — trang này ai đọc? Nếu ≥ 2 đối tượng → đã tách chưa?
- [ ] Nếu có AI instruction → đặt trong subfolder riêng, không trộn với tài liệu người đọc

---

## Phần 4B — Công thức viết từng thể loại trang

Ba thể loại trang, mỗi loại có công thức riêng đã được kiểm chứng.

### 4B.1. Trang QUY TRÌNH
1. **Mở bằng mục đích, nêu tiêu chí chất lượng:** ngay đầu trang cho biết quy trình này hướng tới cái gì (VD: "để code hiệu quả, dễ hiểu, dễ bảo trì, an toàn"). Người đọc biết ngay *đích đến*.
2. **Một vai giữ cả quy trình:** nêu vai đó nhận gì, trả gì, và 3–5 điều "nhất định không" làm. VD Producer: không quay khi kịch bản tồi, không gửi duyệt bản dựng mà chính mình thấy chưa đáng đăng. Người khác chỉ tham gia một việc thì ghi ngay trong bullet của bước đó.
3. **Luồng tuần tự rõ, tối giản:** tối đa 4 bước, mỗi bước một từ in hoa. Chi tiết từng bước viết dạng heading + bullet ở phần Steps, mỗi bullet một việc (giữ bảng cho Rules, Exceptions).
4. **Quy tắc cứng tách khỏi hướng dẫn mềm, tối đa 5 quy tắc, luôn kèm lý do:** VD "người viết code không được tự duyệt việc của mình" — và ghi rõ vì sao (đảm bảo khách quan). Quá 5 quy tắc thì không ai nhớ nổi — gộp lại hoặc chuyển hướng dẫn mềm sang Steps / Handbook.
5. **Checklist chỉ ghi lỗi đã lọt:** mỗi dòng là một lỗi từng lọt qua thật (kèm nguồn gốc) hoặc lỗi sai rồi không sửa lại được. Quy trình chưa có lỗi nào như vậy thì bỏ mục Checklist.
6. **Nhất quán tinh thần "nói lý do":** VD hướng dẫn viết comment code nên "giải thích *vì sao*, không giải thích *cái gì*".

### 4B.2. Trang CHÍNH SÁCH
1. **Mở bằng tinh thần/lý do, không mở bằng luật lệ:** VD chính sách nghỉ phép nên bắt đầu bằng *vì sao* nghỉ ngơi quan trọng, rồi mới tới quy tắc. Chính sách nêu *tinh thần* trước *điều khoản*.
2. **Overview ngắn trước, chi tiết sau.**
3. **Quy tắc cụ thể, đo được:** VD thời hạn báo trước rõ ràng ("báo trước số tuần tương ứng số ngày nghỉ"), tránh mơ hồ kiểu "báo sớm".
4. **Link tới chính sách liên quan thay vì nhồi:** một chính sách trỏ sang chính sách khác, không copy nội dung.
5. **Chính sách cũng được cải tiến như code:** ghi ngày cập nhật, sửa khi thấy chưa hợp lý, kèm lý do sửa.

### 4B.3. Trang VAI TRÒ / KHÁI NIỆM
1. **Định nghĩa một câu, sắc gọn:** VD "người chịu trách nhiệm chính là người ra quyết định cuối cùng cho một việc — *không phải* người làm hết mọi việc". Định nghĩa loại bỏ hiểu lầm ngay.
2. **Nêu rõ nó khác cách cũ thế nào:** khi giới thiệu khái niệm mới, giải thích vì sao nó tốt hơn cách làm cũ.
3. **Cân bằng quyền và nghĩa vụ:** VD người chịu trách nhiệm được toàn quyền quyết, nhưng có nghĩa vụ tham vấn, cộng tác, và báo lên khi bị chặn. Tránh hiểu lầm "toàn quyền = độc đoán".
4. **Minh họa bằng ví dụ thật:** một ví dụ cụ thể làm khái niệm trừu tượng trở nên nắm được.
5. **Kết bằng hành động làm được ngay:** VD "khi được giao việc, hãy xác nhận rõ mình có phải người chịu trách nhiệm không, và được quyết những gì".

### Công thức chung cho MỌI trang tốt
- **Mở bằng lý do** (mục đích/tinh thần), không mở bằng luật.
- **Vai trò rõ ràng** trước khi liệt kê bước.
- **Cụ thể, đo được** ở mọi con số và quy tắc.
- **Link, đừng copy** khi chạm nội dung ở trang khác.
- **Kèm ví dụ thật** cho những gì trừu tượng.
- **Kết bằng hành động** người đọc làm được ngay.
- **Quy tắc cứng tách riêng + luôn kèm lý do.**

---

## Phần 5 — Từ vựng chung của CyberK

Bộ khái niệm cốt lõi để cả công ty nói cùng một ngôn ngữ.

| Khái niệm | Nghĩa | Vì sao quan trọng |
|---|---|---|
| **Người chịu trách nhiệm chính** | Một cá nhân chịu trách nhiệm trực tiếp cho một việc/trang | Mỗi việc có đúng 1 người → không đùn đẩy, không mơ hồ ai quyết |
| **Nguồn thông tin duy nhất** | Mỗi thông tin chỉ sống ở một nơi | Xóa nhầm lẫn "bản nào mới nhất" |
| **Viết-trước** | Viết xuống trước, thông báo sau | Tài liệu không bao giờ bị bỏ quên |
| **Cải tiến liên tục** | Sửa từng bước nhỏ, thường xuyên | Handbook ra mắt sớm và lớn dần, không chết yểu |
| **Đề xuất sửa** | Ai cũng đề xuất được, người phụ trách duyệt | Đóng góp mở nhưng vẫn có kiểm soát |

---

## Phần 6 — Cách giữ handbook SỐNG (phần dễ bị bỏ quên nhất)

Handbook chết là vì không ai duy trì. Thiết lập những thứ sau ngay từ đầu:

**6.1. Chọn công cụ.**
- *Nếu team quen Git và muốn handbook có lịch sử thay đổi như code:* dùng Git + Markdown (review qua Pull Request, giống review code).
- *Nếu muốn nhẹ nhàng, ai cũng sửa được ngay:* Notion hoặc Confluence. Đánh đổi: kiểm soát phiên bản yếu hơn Git.
- **Khuyến nghị:** công ty phần mềm như CyberK nên nghiêng về Git/Markdown để tận dụng văn hóa review sẵn có; nhưng nếu ưu tiên tốc độ áp dụng cho cả người không code, Notion là khởi đầu hợp lý.

**6.2. Chỉ định một người biên tập handbook.** Một người giữ vai trò biên tập tổng, đảm bảo nhất quán style và cấu trúc. Với công ty nhỏ, đây có thể là kiêm nhiệm, không cần cả một team.

**6.3. Gán người chịu trách nhiệm cho từng phần.** Mỗi mục lớn có một người chịu trách nhiệm cập nhật và duyệt đề xuất.

**6.4. Biến "viết-trước" thành thói quen công ty.** Quy ước: bất kỳ câu trả lời/giải pháp nào chưa được ghi lại thì cần được ghi lại. "Nó có trong handbook chưa?" trở thành câu hỏi phản xạ.

**6.5. Chốt quyết định từ chat vào handbook.** Thảo luận nhanh trong Telegram là bình thường, nhưng quyết định quan trọng phải được chốt lại vào handbook trong vòng 48h — nếu không, kiến thức sẽ tan biến trong luồng chat và mọi người lại hỏi đi hỏi lại.

**6.6. Nhịp review.** Mỗi trang có ngày cập nhật; định kỳ (VD mỗi quý) người phụ trách rà lại phần của mình. Trang lỗi thời đánh dấu rõ.

---

## Phần 7 — Lộ trình triển khai (Bắt đầu nhỏ, lớn dần)

**Cấu trúc mục lục khởi đầu:**

```
CyberK Handbook
├── 1. Công ty (Nền tảng)
│   ├── Câu chuyện & sứ mệnh, tầm nhìn, giá trị cốt lõi
│   ├── Chúng ta phục vụ ai (khách hàng)
│   ├── Điều gì làm CyberK khác biệt
│   └── Cách chúng ta giao tiếp & công cụ dùng
├── 2. Con người
│   ├── Onboarding / Offboarding
│   ├── Chính sách nghỉ phép, làm việc
│   └── Cách tuyển dụng
├── 3. Delivery (Design → Code → Ship)   ← lõi của CyberK
│   ├── Quy tắc handoff Design → Dev → QA → Ship
│   ├── Definition of Ready / Definition of Done
│   ├── Code Review Guidelines
│   └── Design Doc template
├── 4. Khách hàng
│   ├── Quy trình báo giá / hợp đồng
│   ├── Kickoff dự án
│   └── Bàn giao & nghiệm thu
└── 5. Về Handbook
    ├── Cách đóng góp / sửa handbook
    ├── Style guide
    └── Danh sách người chịu trách nhiệm theo từng phần
```

**Thứ tự viết đề xuất (5 trang đầu tiên, làm ngay tuần này):**
1. Trang "Cách đóng góp handbook" (mục 5) — vì nó khiến mọi trang sau nhân rộng được
2. Giá trị cốt lõi + cách giao tiếp (mục 1) — la bàn văn hóa
3. Onboarding (mục 2) — dùng ngay cho người mới, giá trị cao nhất
4. Quy tắc handoff Design→Code→Ship (mục 3) — đau nhất với công ty outsourcing
5. Quy trình kickoff dự án (mục 4) — điểm chạm khách hàng đầu tiên

**Sau đó:** mỗi tuần thêm 2–3 trang, ưu tiên theo "cái gì đang hay bị hỏi lại nhiều nhất".

---
*Playbook v2.4 — dành riêng cho CyberK. Đây là tài liệu sống: chính playbook này cũng nên được cải tiến khi CyberK bắt đầu viết handbook thật và rút ra bài học.*

*Changelog:*
*- v2.4 (2026-12-13): Process chuyển sang role-based: bỏ dòng Ai làm · Đầu ra trong từng bước, ai làm gì chỉ ở bảng Roles; không chia bước theo người; mỗi bullet một việc. Cột của sheet ghi ngay trong bước, đúng tên sheet thật. Checklist chỉ ghi lỗi đã lọt hoặc lỗi không sửa lại được, không có thì bỏ. Roles chỉ một vai cho một quy trình: một câu nhận gì trả gì, kèm danh sách "nhất định không". Rút từ đợt sửa Media handbook.*
*- v2.3 (2026-12-08): Chuyển phần Steps trong Process từ bảng sang heading + bullet/numbered list (giữ Ai làm · Đầu ra trong từng bước, giữ bảng cho Roles/Rules/Exceptions). Thêm quy tắc tối đa 5 Rules để team nhớ được.*
*- v2.2 (2026-12-03): Thêm 2 nguyên tắc: quy trình tối đa 4 bước, Flow mỗi bước một từ in hoa; ví dụ tồi đặt trước, ví dụ tốt đặt sau. Cập nhật template Process, Handbook, Example và checklist Phần 4.*
*- v2.1 (2026-08-25): Thêm 3 nguyên tắc mới (1.5 Có hồn, 1.6 Audience split, 1.7 Template trống trước). Thêm loại tài liệu thứ 7: AI Instruction. Cập nhật folder structure, checklist, và ví dụ thực tế.*
*- v2.0 (2026-08-25): Thêm hệ thống 6 loại tài liệu, quy ước đặt tên, 3 template mới (Handbook, Example, Reference).*

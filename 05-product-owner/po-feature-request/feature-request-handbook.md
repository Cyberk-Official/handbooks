---
type: delivery
tags: [handbook, project-management, client-management, communication]
created-date: 2026-11-19
updated-date: 2026-12-03
author: anderson
status: Nháp
---

# Sổ tay xử lý Feature Request

**Người chịu trách nhiệm:** PO dự án
**Cập nhật lần cuối:** 2026-11-19
**Trạng thái:** Nháp

Khi khách hàng nảy ra ý tưởng mới và muốn thêm tính năng, **PO là người đầu tiên tiếp nhận.** Cách bạn phản hồi trong 5 phút đầu tiên quyết định dự án giữ được cam kết đúng hạn hay sa lầy vào *scope creep* — và khách hào hứng mở rộng hợp đồng hay tụt hứng vì cảm thấy bị dội nước lạnh.

Cuốn cẩm nang này giúp bạn hiểu **cách nghĩ đúng** và **cách dẫn dắt khách hàng** đi qua 4 bước `UNDERSTAND → ESTIMATE → APPROVAL → PROPOSAL` một cách tự nhiên, chuyên nghiệp.

---

## Thế nào là một Feature Request?

Không phải mọi lời đề xuất của khách đều xử lý giống nhau. Một yêu cầu được xác định là **Yêu cầu tính năng mới (Feature Request)** khi hội tụ đủ **3 dấu hiệu**:

1. **Là một tính năng mới:** Hoàn toàn mới, **không nằm trong user flow đã có** của sản phẩm.
2. **Ngoài phạm vi cam kết:** **Chưa được mô tả** trong tài liệu **Scope of Work (SoW)** của Proposal, hoặc trong **Hợp đồng** đã ký.
3. **Tốn công sức đáng kể của team (`> 20h`):** Việc thực hiện đòi hỏi nguồn lực lớn — **lớn hơn 20 giờ làm việc** của team.

> ⚡ **Phân tầng nhanh theo giờ công:**
> - **Dưới 8 giờ (`< 8h`):** Các yêu cầu đơn giản *(như màn hình Terms & Policy)* hoặc tính năng nền tảng hầu như ứng dụng nào cũng có *(Forgot Password, 2FA cơ bản...)* → **Bỏ qua quy trình 4 bước**, đưa thẳng lên board làm luôn cho khách.
> - **Từ 8 đến 20 giờ (`8h – 20h`):** Vẫn chạy **đủ quy trình 4 bước** và lên báo giá cụ thể (`số giờ × $25/giờ`). Ở lần phát sinh đầu tiên, có thể cân nhắc **offer miễn phí**, nhưng **nhắc trước khách hàng rằng các lần phát sinh sau có thể phải tính phí**.
> - **Trên 20 giờ (`> 20h`):** Bắt buộc đi trọn quy trình 4 bước dưới đây.

---

## Khách xin thêm tính năng là chuyện tốt

**Kết luận thẳng: Khách hàng muốn thêm yêu cầu mới luôn là một tín hiệu tốt.** Đây là chuyện hoàn toàn bình thường ở mọi dự án phần mềm, và nó **sẽ xảy ra thường xuyên** khi khách hàng nhìn thấy sản phẩm của họ dần thành hình mỗi ngày.

Nó tốt vì ba lý do rất thực tế:
- Khách hàng còn muốn mở rộng tính năng nghĩa là họ **đang tin tưởng năng lực của team** và tâm huyết với sản phẩm.
- Tạo cơ hội trực tiếp để **công ty có thêm doanh thu** từ việc mở rộng hợp đồng.
- Mang lại cho **anh em thành viên trong team thêm việc làm, thêm nguồn thu nhập** gắn bó lâu dài với dự án.

Vì vậy, ở vị trí PO, hãy luôn đối xử với mọi yêu cầu mới như **một cơ hội**, thay vì nhìn nó như một *"việc phiền hà"* làm xáo trộn kế hoạch của bạn.

---

## Tại sao bạn lại thấy phiền khi khách mở rộng yêu cầu?

Nếu đó là cơ hội tốt, tại sao phản xạ tự nhiên của nhiều PO và Dev vẫn là thở dài ngao ngán mỗi khi nghe khách nói *"Anh muốn làm thêm cái này..."*?

Cảm giác "phiền" đó thực ra không đến từ khách hàng, mà đến từ **3 nỗi sợ ngầm khi làm việc không có quy trình**:

1. **Sợ vỡ kế hoạch cũ vì tưởng phải "nhét chung vào rổ hiện tại":** Bạn nhìn bảng Sprint đã kín mít và hoảng hốt nghĩ rằng nhận thêm yêu cầu mới đồng nghĩa với việc bắt team thức đêm để kịp ngày Launch cũ. *Sự thật:* Yêu cầu mới `> 20h` có thời gian và nguồn lực tính riêng — khách hàng sẽ là người chọn hoặc làm ở milestone kế tiếp, hoặc dời ngày Launch tương ứng.
2. **Sợ kẹt giữa hai làn đạn tiền bạc (Khách hàng vs Anh em Dev):** Bạn ngại mở lời chuyện thu phí vì sợ khách phật lòng, nhưng nếu nhận làm không công thì áy náy vì anh em trong team phải gánh thêm việc. *Sự thật:* Bạn không phải tự đi mặc cả hay gồng một mình — đơn giá mở rộng **`$25/giờ`** là chuẩn minh bạch của công ty, và người quyết định tính phí hay tài trợ miễn phí là **AM (Anderson / Brian)** ở bước Approval.
3. **Sợ cảnh làm mò, sửa đi sửa lại không hồi kết:** Trước đây thấy mệt là vì khách mới nói vài câu trên cuộc họp đã vội giao dev code ngay, dẫn đến hiểu sai ý, đụng *side effects* dây chuyền. *Sự thật:* Khi bắt buộc đi qua **BRD** và **Estimate kèm buffer 30%–50%**, mọi rủi ro đã được soi sáng trước khi viết dòng code đầu tiên.

Hiểu rõ 3 điều này, bạn sẽ thấy quy trình 4 bước dưới đây chính là bộ giáp giải phóng bạn khỏi mọi sự "phiền hà" đó.

---

## Bước 1: `UNDERSTAND` — Khách nêu ý tưởng ngay trong buổi họp

Tại Cyberk, phần lớn tính năng mới không đến từ email trang trọng, mà bật ra ngay **giữa buổi họp Daily Demo** khi khách nhìn thấy sản phẩm đang chạy thật trên màn hình.

Sai lầm lớn nhất của PO nằm ở **lời phản hồi ngay trên cuộc họp** và **sự im lặng sau khi tắt máy**.

**❌ Cách tồi (Ngay trong buổi họp với David):**

```
David: "Hey, watching the trading screen gave me an idea — can we add a Referral & 20% Fee Rebate dashboard so early users invite their friends?"

PO (Sai lầm 1 — Coi như việc phiền hà, chặn bằng hợp đồng):
"Hmm, Referral isn't in our v1 contract SoW David. If you want that, it'll be an extra paid request."

PO (Sai lầm 2 — Hứa ẩu không qua quy trình):
"Oh nice idea! Referral links are pretty simple, let me tell the devs to add it!"
```

Tại sao tồi: Sai lầm 1 biến cơ hội mở rộng doanh thu thành cuộc cãi vã hợp đồng. Sai lầm 2 tự trói tay cả team khi chưa biết logic chia phí 20% phức tạp cỡ nào. Và nguy hiểm không kém: trong họp chỉ ậm ừ *"Let me check"* rồi tắt máy im lặng — khiến David mặc định team đã nhận làm miễn phí!

👉 **Cách làm đúng của PO Cyberk:**
1. **Ngay trên buổi call:** Đón nhận cơ hội bằng sự hào hứng, rồi dành 10–15 phút hỏi rõ luồng mong muốn (*Ai được mời? Tính 20% trên phí nào? Trả thưởng lúc nào?*) để lấy đủ nguyên liệu viết **BRD** (xem [cách viết BRD](#viết-brd-sau-buổi-họp--3-phần-bắt-buộc) ngay bên dưới).
2. **Ngay sau buổi họp:** Gửi tin nhắn trên Telegram đính kèm **BRD** vừa viết, báo rõ **quy trình tiếp theo của Cyberk** (Tech Lead estimate trong 24h → Trình bày Proposal ngày mai) và **báo trước mức phí mở rộng tiêu chuẩn `$25/giờ`** để khách biết chừng.

**✅ Cách tốt (Lời đáp trực tiếp ngay trên buổi họp):**

```
PO: "Love that idea David — a 20% fee rebate loop right after launch will be huge for organic trader growth! Since this is a brand-new flow outside our v1 scope, let's take 10 minutes right now to map out how you want the rebate rules to work. Right after this call, I'll write up a clean BRD and have our Tech Lead estimate the hours within 24 hours so we keep your Nov 28 launch safe!"
```

### Viết BRD sau buổi họp — 3 phần bắt buộc

BRD là thứ khách đọc để thấy *"team hiểu đúng ý mình"*, và là đầu vào duy nhất để Tech Lead estimate. Viết sơ sài thì Tech Lead nhẩm mò, khách hiểu một đằng, team làm một nẻo.

**Nguyên tắc gốc: BRD là góc nhìn business — trả lời *"cái gì"* và *"tại sao"*, không trả lời *"làm thế nào"*.** Database, API, cronjob… là việc của Tech Lead ở bước ESTIMATE (Mục 4 của [mẫu BRD](./template/feature-request-brd-template.md)). PO viết tech spec vừa tốn thời gian, vừa dễ trói tay team bằng một giải pháp chưa ai kiểm chứng.

Ngay sau buổi họp, PO điền **Mục 1–3** của [mẫu BRD](./template/feature-request-brd-template.md):

**1. Executive Summary — Vấn đề gì, giải pháp gì, thành công trông thế nào.** Bối cảnh phải có con số hoặc mục tiêu kinh doanh cụ thể, và có ít nhất 1 chỉ số đo được thành công.

```
❌ Tồi:
Client wants a referral feature.

✅ Tốt:
Business Context: Helios launches v1 on Nov 28 and needs organic trader growth
without paid ads. David wants early traders to invite their network in exchange
for a share of their invitees' trading fees.
Proposed Solution: Each verified user gets an invite link, tracks invited
friends, and earns a daily 20% USDC rebate on their invitees' trading fees.
Success Metric: ≥ 25% of new signups come through referral links within
60 days after release.
```

**2. Scope Boundary — Làm gì, và KHÔNG làm gì (kèm lý do).** Out of Scope quan trọng ngang In Scope: nó là hàng rào chống *scope creep* và là căn cứ để Tech Lead không estimate thừa. Mỗi mục Out of Scope phải có lý do — để Phase 2, thuộc Milestone khác, hay chưa cần.

```
❌ Tồi:
In Scope: Referral system
Out of Scope: (để trống)

✅ Tốt:
In Scope:
- Invite link per verified user
- Referral dashboard: invited users, volume, daily rebates
- Daily 00:00 UTC rebate calculation (20% of net trading fee)
Out of Scope:
- Multi-tier commissions (Tier 2, Tier 3) — deferred to Phase 2
- Custom influencer promo codes — needs a separate pricing discussion
```

Out of Scope trống = ai cũng có quyền thêm: *"Làm luôn Tier 2 đi em"*, *"Thêm mã cho KOL nữa nhé"* — và con số estimate đã chốt với khách vỡ ngay.

**3. Business Requirements (`BR-XXX`) — Mỗi BR là một nhu cầu cụ thể, có tiêu chí "xong".** Mỗi BR gồm: **Requirement Statement** (hệ thống **MUST / SHOULD** làm gì, để đạt mục tiêu gì), **Business Rationale** (tại sao cần — không có thì sao) và **Acceptance Criteria** kiểm chứng được.

```
❌ Tồi:
BR-001: Referral
Requirement: Users can refer friends.
Criteria: Works well, fast.

✅ Tốt:
BR-001: Referral Attribution on Signup
Requirement: The system MUST permanently link a new user to the referrer
whose invite link they signed up with, so that rebates are paid to the right person.
Rationale: Without reliable attribution, rebates can't be calculated and
referrers lose trust in the program.
Acceptance Criteria:
- [ ] A user who signs up via a valid invite link is linked to that referrer
- [ ] A user can only ever be linked to one referrer
- [ ] Self-referral (same wallet or device) is flagged and earns no rebate
```

*"Works well"*, *"nhanh"*, *"đẹp"* không phải tiêu chí — QA không test được, Tech Lead không estimate được, và khách có thể nói *"chưa đúng ý"* mãi không dừng. Mỗi tiêu chí phải trả lời được câu hỏi: **"Làm sao kiểm tra cái này đã đúng?"** Với luồng có logic tiền bạc hoặc trường hợp đặc biệt, thêm **Key Scenarios** dạng `Given / When / Then` như trong mẫu.

> **Viết thêm khi tính năng phức tạp:** **Business Rules** (quy tắc cứng, VD: *"chỉ trả rebate cho giao dịch > $1"*), **Non-Functional Requirements** (yêu cầu hiệu năng, bảo mật cụ thể), **Risks** (rủi ro business rõ ràng). Tính năng thường thì 3 phần trên là đủ.

### Dùng AI viết nháp BRD — PO review, không copy-paste

Bạn không cần viết từ trang trắng. Đưa cho AI ghi chú buổi họp kèm [AI Instruction viết BRD](./template/feature-request-brd-ai-instruction.md):

```
Đọc AI instruction đính kèm. Dự án Helios (sàn giao dịch, sắp launch v1 ngày 28/11).
Trong buổi Daily Demo hôm nay, David muốn thêm Referral & 20% Fee Rebate:
- User đã xác minh có link mời riêng
- Người mời nhận 20% phí giao dịch của người được mời, trả USDC mỗi ngày lúc 00:00 UTC
- Một người chỉ được gắn với 1 người mời; chặn tự mời chính mình
- David chưa cần hoa hồng nhiều tầng, để sau
Mục tiêu: tăng user tự nhiên sau launch, không chạy quảng cáo.
Viết giúp tôi Mục 1–3 của BRD.
```

AI ra bản nháp → **bạn review và sửa cho đúng những gì khách đã nói**. Bạn là người ngồi trong buổi họp, không phải AI. Đặc biệt soát kỹ 3 chỗ: AI có tự thêm scope mà khách chưa nhắc không, Acceptance Criteria có kiểm chứng được không, Out of Scope có đúng điều đã thống nhất với khách không. Nếu ghi chú quá sơ sài, AI sẽ hỏi lại — đó là dấu hiệu bạn cần hỏi thêm khách trước khi gửi BRD.

> **BRD là file, không phải tin nhắn.** Gửi khách link hoặc file BRD đính kèm tin nhắn, đừng gõ yêu cầu vào khung chat. Tin nhắn trôi mất; file BRD có lịch sử sửa đổi, Tech Lead estimate trên đó, AI đọc được để tách task, và chính file đó sẽ đính kèm Email chốt confirm ở bước Proposal.

**Checklist trước khi gửi BRD cho khách:**
- [ ] Executive Summary có bối cảnh kinh doanh cụ thể và ít nhất 1 chỉ số thành công đo được
- [ ] Mỗi mục Out of Scope đều có lý do
- [ ] Mỗi `BR-XXX` có Statement (MUST/SHOULD), Rationale và Acceptance Criteria kiểm chứng được
- [ ] Không có tech spec (bảng database, API, kiến trúc) — để dành cho Tech Lead ở Mục 4
- [ ] Không có scope nào khách chưa nói tới

> 📋 Xem mẫu tin nhắn gửi ngay sau buổi họp kèm mức `$25/hour`: [Bước 1 — Mẫu tin nhắn Understand](./feature-request-example.md#bước-1-understand--tiếp-nhận--làm-rõ-yêu-cầu)

---

## Bước 2: `ESTIMATE` — Lấy số giờ từ Tech Lead trong 24 giờ

Sau khi có BRD, bạn chuyển sang cho Tech Lead ước lượng với **deadline tiêu chuẩn là 24 giờ**.

### Tại sao bắt buộc là 24 giờ?
Nhịp vận hành giữa khách hàng và team tại Cyberk xoay theo chu kỳ **24 giờ mỗi ngày** (họp chiều nay → chiều mai gặp lại). Phản hồi ngay trong phiên làm việc ngày kế tiếp giúp giữ nóng cảm hứng của khách, giữ tinh thần *responsive* của team và cho khách cảm nhận trực tiếp chất lượng dịch vụ cao cấp.

### Tại sao báo cáo của Tech Lead phải có đủ 4 hạng mục + Buffer 30%–50%?
Trong mắt khách hàng, tính năng mới đôi khi chỉ là *"thêm 1 màn hình lấy link mời bạn bè — chắc mất 4 tiếng"*. Họ không nhìn thấy phần chìm dưới mặt nước: thiết kế bảng dữ liệu mới, viết cronjob đối soát phí mỗi đêm, chặn gian lận tự tạo 2 ví mời nhau, kiểm thử lại toàn bộ luồng khớp lệnh cũ.

Vì vậy, đừng bao giờ nhận từ Tech Lead một con số trơ trọi kiểu *"Khoảng 30 tiếng em nhé"*. Con số đó đến từ danh sách task chi tiết của Milestone mới, làm theo [Tạo Milestone](../po-milestone-create/milestone-create-process.md). Danh sách task giữ nội bộ; khi trình khách, Tech Lead gom task lại thành **4 hạng mục**:
1. **Thiết kế UX/UI cần mở rộng**
2. **Thiết kế hệ thống cần thay đổi** *(nếu có)*
3. **Source code và side effects cần chỉnh sửa**
4. **Team effort** — Tổng số giờ của cả team, **đã cộng buffer 30%–50%** cho các phát sinh liên quan.

- **Chưa có BRD → Không bắt Tech Lead nhẩm mò:** Bắt ước lượng qua vài câu kể miệng chắc chắn sẽ bỏ sót *side effects* và hụt giờ thực tế.
- **Quá 24 giờ chưa xong → Báo ngay cho Anderson:** Đừng ép Tech Lead chốt đại một con số cho kịp giờ. Việc ước lượng vượt quá 24h là dấu hiệu cảnh báo một feature rất lớn chạm sâu vào kiến trúc lõi — hãy báo cáo Anderson để cùng đánh giá kỹ *side effects*, đồng thời chủ động nhắn hẹn lại khách trước khi hết 24h.

> 📋 Xem mẫu bàn giao cho Tech Lead và mẫu báo khách khi quá 24h: [Bước 2 — Mẫu tin nhắn Estimate](./feature-request-example.md#bước-2-estimate--phối-hợp-tech-lead--giữ-nhịp-24h)

---

## Bước 3: `APPROVAL` — Gửi AM đủ thông tin để duyệt

Trước khi trình bày với khách, bạn gửi BRD + Báo cáo Estimate cho **AM (Anderson / Brian)** duyệt ngân sách mở rộng và chốt mức chi phí. Tuỳ hoàn cảnh từng dự án, công ty có thể áp dụng mức phí mở rộng chuẩn **`$25/giờ`**, hoặc quyết định **tài trợ miễn phí** như một khoản đầu tư thiện chí cho khách hàng.

AM không ngồi họp hằng ngày với khách như bạn. Đừng đẩy lên một câu hỏi trống không kiểu *"24 tiếng này tính tiền hay free anh?"*. Hãy dọn sẵn đủ **4 dữ kiện** trong một lần trình duyệt:
1. **Link BRD** của tính năng mới.
2. **Tóm tắt 4 hạng mục Estimate** từ Tech Lead và tổng số giờ (đã gộp buffer).
3. **Chi phí quy đổi chuẩn** theo mức `$25/giờ`.
4. **Bối cảnh thực tế tại mặt trận:** Khách đang cần tính năng này vì mục tiêu kinh doanh gì (VD: sắp demo gọi vốn với quỹ đầu tư, hay chỉ là ý tưởng thêm thắt)? Nếu làm ngay có ảnh hưởng mốc Launch hiện tại không?

Đủ 4 mảnh này, AM có thể duyệt ngay lập tức để bạn kịp quay lại với khách trong nhịp 24h.

> 📋 Xem mẫu tin nhắn xin Approval chuẩn gửi AM: [Bước 3 — Mẫu tin nhắn Approval](./feature-request-example.md#bước-3-approval--xin-am-anderson--brian-duyệt-ngân-sách--mức-phí)

---

## Bước 4: `PROPOSAL` — Một buổi họp: nói 4 hạng mục trước, nói giá sau

### Tại sao Proposal phải là một buổi họp?

Proposal **luôn là một buổi họp** *(call hoặc gặp trực tiếp)*. **Không gửi báo giá qua tin nhắn.**

Một con số gửi qua Telegram, khách đọc một mình, thường là trên điện thoại, giữa lúc đang làm việc khác. Không ai ngồi đó giải thích con số đến từ đâu. Khách thấy `$950` trước khi thấy 4 màn hình mới, 2 bảng dữ liệu mới, một worker đối soát mỗi đêm — và câu đầu tiên trong đầu họ là *"Sao đắt thế?"*. Từ lúc đó, mọi giải thích phía sau đều thành biện hộ.

Trong buổi họp thì ngược lại. Bạn dẫn khách đi qua khối lượng việc trước, khách thấy được phần chìm dưới mặt nước, hỏi được ngay chỗ nào chưa rõ, rồi mới nghe tới con số. Lúc đó, khách tự thấy mức giá là **reasonable**, vì họ vừa nhìn thấy những gì nằm sau nó.

Nên sau khi AM duyệt, tin nhắn gửi khách chỉ để hẹn lịch họp, không kèm con số:

**Cách tồi:**

```
Hi David, the estimate is done: 38 hours × $25/hour = $950. Let me know if you approve.
```

Tại sao tồi: Khách nhận một cục tiền không có ngữ cảnh. Khách sốc trước, hỏi sau, và có thể đã kịp nghĩ team đang *"bào tiền"*.

**Cách tốt:**

```
Hi David — the technical review for the Referral & Fee Rebate system is done! I'd love to walk you through the scope, the work behind it, and the timeline options. Do you have 20 minutes today at 4 PM or tomorrow at 10 AM?
```

Tại sao tốt: Khách biết team đã làm xong phần việc của mình và sắp được xem toàn cảnh. Con số được để dành cho buổi họp, nơi nó đi cùng lời giải thích.

Nếu khách nhắn hỏi thẳng *"How much?"* trước buổi họp, vẫn không gửi số. Đề xuất một call ngắn 15 phút ngay trong ngày: *"It's easier to explain in 15 minutes — the cost makes much more sense once you see what's behind it."*

### Trong buổi họp: 4 nguyên tắc

Khi bước vào buổi trình bày Proposal cho khách hàng, sự tự tin của bạn đến từ tính minh bạch. Dù hôm đó bạn báo thu phí hay báo tin vui được công ty miễn phí, hãy giữ vững **4 nguyên tắc**:

1. **Mở BRD và giải thích 4 hạng mục tác động TRƯỚC — Nói chi phí SAU:** Hãy dẫn khách đi qua từng màn hình UX/UI cần vẽ thêm, thay đổi kiến trúc hệ thống, những đoạn source code & *side effects* phải sửa để không làm hỏng luồng cũ, rồi mới chốt tổng giờ công của team. Khi khách thấy rõ khối lượng kỹ thuật đồ sộ bên dưới, phép nhân `số giờ × $25/giờ` trở nên hoàn toàn hợp lý.
2. **Chỉ công bố 1 con số tổng giờ duy nhất (đã gộp kín buffer 30%–50%):** Buffer là công cụ quản trị rủi ro nội bộ. Tách riêng dòng chữ *"buffer dự phòng"* trên màn hình trình bày chẳng khác nào mời khách gạch bỏ nó.
3. **Dù công ty duyệt Miễn phí, vẫn phải trình bày đủ 4 hạng mục và giá trị tương đương:** Đừng bao giờ nói *"Việc này nhỏ, bọn em làm giúp anh luôn"*. Hãy để khách thấy rõ đây là gói công việc 24 giờ trị giá `$600`, và Cyberk quyết định tài trợ trọn gói để tiếp sức cho cột mốc kinh doanh của họ. Khách sẽ trân trọng món quà đó gấp bội và không bao giờ xem nhẹ công sức của team ở các lần sau.
4. **Sau cái gật đầu của khách về chi phí → Bắt buộc gửi 1 Email chốt confirm:** Trên cuộc họp hay trong nhóm Telegram, khách nói *"Ok duyệt nhé, làm luôn đi em"* nghe rất nhanh gọn — nhưng 1 tháng sau đến kỳ thanh toán, tin nhắn trôi mất và bộ phận tài chính của khách có thể thắc mắc khoản phí phát sinh này ở đâu ra. Vì vậy, ngay khi khách vừa gật đầu đồng ý, bạn phải gửi **1 Email xác nhận chính thức** (đính kèm BRD, 4 hạng mục, mức phí đã thống nhất, lịch bàn giao và CC AM) để khách bấm reply *"Confirmed"*. Có email đó trong tay, tuyệt đối không bao giờ xảy ra tranh cãi về sau.

Cuối buổi trình bày, luôn trao cho khách **quyền tự quyết về lịch trình**: giữ nguyên ngày Launch hiện tại và làm tính năng mới ngay ở bản kế tiếp, hoặc gộp vào bản hiện tại và dời ngày Launch tương ứng với số giờ mở rộng.

> 📋 Xem mẫu trình bày Proposal (Tính phí / Miễn phí) và mẫu Email chốt confirm: [Bước 4 — Mẫu Proposal & Email Confirm](./feature-request-example.md#bước-4-proposal--trình-bày-brd-4-hạng-mục--chi-phí-cho-khách-hàng)

---

## Khi hai bên hiểu lệch yêu cầu

Trong thực tế làm dự án, chắc chắn sẽ có lúc team code đúng như những gì đã bàn ban đầu, nhưng khi lên buổi Demo khách hàng mới thốt lên: *"Chết rồi, lúc đầu anh diễn đạt nhầm ý..."* — hoặc giữa khách và team hiểu lệch nhau một khái niệm nghiệp vụ dẫn tới luồng làm ra không dùng được.

Xét thuần về giấy tờ, lỗi không nằm ở code của team. Nhưng nếu ở tình huống này bạn áp nguyên đơn giá thay đổi 100% như một tính năng mới bình thường, khách hàng sẽ cực kỳ dễ rơi vào cảm giác **"ấm ức"**: trong thâm tâm họ nghĩ đây là sự cố giao tiếp của cả hai phía (*"Mình không rành kỹ thuật nên nói chưa rõ, lẽ ra PO phải hỏi kỹ hơn chứ sao giờ bắt mình chịu phạt hết tiền sửa?"*) — từ đó mất sạch thiện cảm với cả đội ngũ.

**❌ Cách tồi (Tranh thắng thua trên câu chữ cũ):**

```
"Hi David, the team built this exact flow based on what you described in week 1. Rebuilding it will take 24 hours, so it will cost $600."
```

Tại sao tồi: Bạn thắng về lý nhưng thua đứt mối quan hệ. Khách trả `$600` trong sự ấm ức và cảm thấy team vô cảm, chỉ chăm chăm đổ lỗi để thu tiền.

👉 **Cách làm đúng của PO Cyberk:**
1. **Tuyệt đối không đôi co tìm người có lỗi** (*"tại anh nói thế"* hay *"tại em nghe nhầm"*). Tập trung ngay vào việc làm rõ lại luồng đúng trong **BRD** và nhờ Tech Lead tính số giờ cần chỉnh sửa (**Estimate**).
2. Khi trình **AM (Anderson / Brian)** ở bước **Approval**, hãy báo rõ nguồn gốc đến từ độ vênh giao tiếp và đề xuất **miễn phí lần đầu**: Cyberk hỗ trợ trọn gói ở lần lệch ý đầu tiên, kèm thống nhất với khách cách xác nhận kỹ BRD cho các chặng sau. AM là người quyết định cuối cùng.

**✅ Cách tốt (Lời dẫn thấu tình đạt lý với khách):**

```
"Hi David — glad we caught this gap early during today's demo! Misalignments like this can happen when translating a complex flow into screens. Reworking the settlement logic and UI takes 24 hours of team effort ($600 at our standard rate), but since we're in this together as partners, we'd like to cover this rework on our side this time. Going forward, let's walk through each BRD together before we build, so nothing gets lost in translation."
```

Tại sao tốt: Khách vẫn thấy rõ khối lượng 24 giờ công team phải bỏ ra làm lại, nhưng hành động chủ động hỗ trợ lần đầu xóa tan sự ấm ức — biến một pha hiểu nhầm thành khoảnh khắc khách nể phục sự tử tế của Cyberk.

---

## Tóm lại

Toàn bộ cẩm nang xử lý Feature Request (`> 20h`) gói gọn trong bảng sau:

| Chặng | Cách nghĩ & hành động đúng của PO | Sai lầm cần tránh |
|-------|-----------------------------------|-------------------|
| **Tâm thế gốc** | Xem yêu cầu mới là **cơ hội tốt** (thêm doanh thu cho công ty, thêm việc cho anh em) | Coi yêu cầu mới của khách là *"việc phiền hà"* |
| **Ngoại lệ `< 8h`** | Các mục rất nhanh (*Terms & Policy, Forgot Password, 2FA cơ bản...*) → Đưa lên board làm luôn | Máy móc bắt khách họp viết BRD và thu phí lặt vặt |
| **1. UNDERSTAND** | Hào hứng làm rõ trong họp → Viết **BRD** đủ 3 phần (Summary có chỉ số, Scope có Out of Scope kèm lý do, `BR-XXX` có tiêu chí kiểm chứng được) → Nhắn sau họp báo quy trình tiếp theo & mức **`$25/giờ`** | Phủ đầu *"Ngoài hợp đồng"*, họp xong im lặng không nhắn gì, hoặc gửi BRD sơ sài / viết tech spec thay Tech Lead |
| **2. ESTIMATE** | Giao BRD để Tech Lead tính đủ **4 hạng mục + buffer 30%–50%** trong **≤ 24h** *(quá 24h báo Anderson)* | Bắt Tech Lead nhẩm mò khi chưa có BRD; quá 24h để khách tự hỏi |
| **3. APPROVAL** | Trình **AM (Anderson / Brian)** đủ BRD + 4 mục Estimate + mức phí `$25/h` + bối cảnh khách hàng | Hỏi trống không *"Ca này thu tiền hay free anh?"* |
| **4. PROPOSAL** | **Hẹn một buổi họp**, trình bày **BRD + 4 hạng mục + tổng giờ** trước rồi mới nói chi phí, để khách thấy giá reasonable → Khi khách gật đầu, **gửi Email chốt confirm** chờ khách reply xác nhận | Gửi báo giá qua tin nhắn, báo cục giá trơ trọi, lộ chữ *"buffer"*, hoặc chỉ chốt miệng trên call/chat mà không có Email lưu bằng chứng |
| **Lệch ý do giao tiếp** | Không đổ lỗi → Đề xuất với AM **miễn phí lần đầu** để khách không thấy ấm ức, kèm cách xác nhận BRD kỹ hơn cho các lần sau | Đôi co *"anh đã duyệt spec cũ"* và bắt khách chịu 100% phí sửa đổi |

---

## Links

- [Quy trình Tiếp nhận & Xử lý Feature Request](./feature-request-process.md) — Flowchart, vai trò, quy tắc cứng & checklist
- [Mẫu BRD & Báo giá mở rộng](./template/feature-request-brd-template.md) — File mẫu BRD kèm báo giá mở rộng cho PO copy sử dụng ngay
- [AI Instruction viết BRD](./template/feature-request-brd-ai-instruction.md) — Đưa cho AI cùng ghi chú buổi họp để có bản nháp Mục 1–3
- [Mẫu tin nhắn Feature Request](./feature-request-example.md) — Toàn bộ mẫu tin nhắn copy-paste với David qua 4 bước

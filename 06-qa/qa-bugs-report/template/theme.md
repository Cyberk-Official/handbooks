---
type: qa
tags: [qa-report, theme, design, pdf, ai-spec]
created-date: 2026-12-02
updated-date: 2026-12-02
author: anderson
---

# QA Report Theme: chuẩn trình bày báo cáo QA cho khách

File này là **bộ quy tắc trình bày**: cách biến **báo cáo nội bộ dạng Markdown** thành **báo cáo HTML cho khách** đúng chuẩn Cyberk. Quy trình làm báo cáo từ đầu đến cuối nằm ở [sổ tay viết QA report](../qa-bugs-report-handbook.md).

```
① <Client> QA Report <date> (internal).md     nguồn sự thật, có thông tin nhạy cảm
        │  AI đọc theme.md, copy template.html, điền nội dung, nhúng ảnh
        ▼
② <Client> QA Report <date>.html              1 file duy nhất: theme + logo + ảnh nằm sẵn trong file
        │  Chrome → Print → Save as PDF
        ▼
③ <Client> QA Report <date>.pdf               gửi khách (hoặc gửi luôn file .html)
```

**Đọc theo thứ tự:** file này → [`template.html`](https://github.com/cyberk-io/gitbook/blob/main/06-qa/qa-bugs-report/template/template.html) (14 mẫu trang) → báo cáo mẫu hoàn chỉnh [`../example/`](../example/helios-qa-report-2026-12-01.md).

---

## 1. Năm quy tắc vàng

1. **Một file, không sửa theme.** Copy `template.html`. Khối `<style>` và khối `<svg>` symbol ở đầu file là theme cố định: **không đọc, không sửa**. Chỉ làm việc từ dòng `CONTENT START` trở xuống, và chỉ dùng các class có trong template. Không thêm `<style>`, không thêm `style="…"`, trừ hai ngoại lệ: độ rộng thanh (`width:NN%`) và tổng số trang trên `<body>`.
2. **Một scenario = một trang.** Toàn bộ báo cáo dùng **A4 ngang**. Không trộn khổ dọc.
3. **Bản khách không bao giờ chứa** mục 🔒, dòng 🔧, token, chi phí, tên model, runner/orchestrator, "tester clicked…", ghi chú quy trình (xem mục 4).
4. **Màu có nghĩa.** Xanh = Pass, đỏ = Fail/lỗi, cam = Observation, xanh dương = Pending. Đen/xám là màu brand cho mọi thứ khác.
5. **Tràn trang là lỗi.** Nội dung vượt chân trang sẽ bị cắt trong PDF. Giữ đúng giới hạn độ dài ở mục 4.3. Không thu nhỏ font.

---

## 2. Cấu trúc thư mục

```
06-qa/qa-bugs-report/
├── qa-bugs-report-handbook.md     ← quy trình làm báo cáo (đọc trước)
├── template/
│   ├── theme.md                   ← file này: chuẩn trình bày
│   └── template.html              ← 14 mẫu trang, theme nằm sẵn trong file
├── example/                       ← báo cáo mẫu đã hoàn chỉnh (Helios, 1–2 Dec 2026)
│   ├── helios-qa-report-2026-12-01.md
│   └── helios-qa-report-2026-12-01.html
└── <client>-<yyyy-mm-dd>/         ← MỘT thư mục cho mỗi lần chạy
    ├── <Client> QA Report <YYYY-MM-DD> (internal).md
    ├── <Client> QA Report <YYYY-MM-DD>.html
    └── <Client> QA Report <YYYY-MM-DD>.pdf
```

Ảnh chụp màn hình được **nhúng thẳng vào file HTML** dưới dạng `data:image/…;base64,…`. Vì vậy file `.html` tự chứa mọi thứ và gửi khách được ngay. Riêng font Satoshi tải từ fontshare.com: không có mạng thì chữ hiện bằng font hệ thống (file PDF đã có sẵn font).

---

## 3. Input: báo cáo nội bộ Markdown

AI viết file này trước, sau khi chạy test. Đây là **nguồn sự thật** cho cả hai bản. Ký hiệu:
- `🔒` sau tiêu đề mục hoặc tên trường: **chỉ nội bộ**.
- `🔧` ở đầu một check: ghi chú cho người test, **chỉ nội bộ**.

### 3.1 Các mục bắt buộc (đúng thứ tự)

| # | Mục MD | Dùng cho trang HTML |
|---|---|---|
| — | Front matter `type, audience: internal, client, report_id, run, date, result` | |
| 0 | `## 0. Report meta (client cover)`: bảng Field/Value gồm **Report title**, Client, Product, **App (cover)**, **QA engineer**, Areas, Report ID, Version, Date, Run, Prepared by, Contact, Environment, Test account | Bìa, Test approach, trang cuối |
| 1 | `## 1. Summary`: bảng số liệu, **Key findings** (đúng 3 ý), **Client verdict** | Executive summary, Key findings |
| 2 | `## 2. Issues register`: bảng ID · Severity · Area · Issue · Found in · Status. Sau đó `### Defect detail: GLD-xx` cho **mỗi** Fail (Title, Scenario, Expected, Actual, Steps to reproduce, Impact), và dòng **Verified this run** | Issues register, Defect detail |
| 3 | `## 3. Next steps (client-facing)`: danh sách đánh số, **What we need from you**, **Next run** | Next steps |
| 4 | `## 4. Run cost & tokens 🔒` | — |
| 5 | `## 5. Run notes 🔒` | — |
| 6 | `## 6. Results by area`: bảng Area · Run · Pass · Fail · Pass rate | Pass rate by area (trang Executive summary) |
| 7 | `## 7. Scenarios`: một `### SC-xxx` cho mỗi scenario (xem 3.2) | Scenario index, trang scenario |
| 8 | `## 8. Test approach (client-facing)`: Method, Evidence, Privacy, Data changed, Not covered | Test approach, Data & coverage |
| 9 | `## 9. Raw orchestrator notes 🔒` | — |

### 3.2 Một scenario trong MD

```markdown
### SC-060

**Different amount received** · Wallet · User app + Admin portal · ✅ Pass · ≈ 378k tokens

- **Goal:** Ensure user receives an alert if deposited amount differs from actual amount received.
- **Roles 🔒:** ADMIN (tester approved), USER
- **Expected:** The user is alerted and the wallet is credited with the actual amount.
- **Actual:** TX-85-56FLAS requested SGD 10; admin set the received amount to 160 and approved: …
- **Raw log 🔒:** …
- **Checks:**
  - ✅ Record +160.00
  - ⚠️ Requested 10 not visible to the user; no in-app alert
  - ⏳ Confirmation email: verification pending
  - 🔧 *(test note, hidden from client)* …
- **Issue:** GLD-03 · The user cannot see the requested amount and gets no in-app alert.
- **Run notes 🔒:** …
- **Evidence:** 01 Actual: Admin detail with Amount 160 (`SC-060-01.png`) · 02 Actual: User details +160.00 (`SC-060-02.jpg`)
```

- Dòng đầu: **Tên ngắn** · Area · Portal · kết quả (`✅ Pass` / `❌ Fail` / `⏸ Blocked`) · token 🔒.
- Icon check: ✅ → `pass`, ❌ → `fail`, ⚠️ → `obs`, ⏳ → `pend`, 🔧 → **bỏ**.
- Evidence: `NN Actual|Error: caption (<file>)`. `<file>` là tên file ảnh runner đã lưu. Dùng `Error` cho ảnh chứng minh lỗi.
- **Actual** đã phải là lời văn cho khách. Lời văn thô để ở **Raw log 🔒**.

---

## 4. Quy tắc chuyển MD → HTML cho khách

### 4.1 Bỏ hoàn toàn

| Bỏ | Ví dụ |
|---|---|
| Mục / trường có 🔒, check có 🔧 | Run cost, Run notes, Roles, Raw log, Run notes |
| Token, chi phí, tên model, runner, orchestrator, "block" | "≈ 103k tokens", "Haiku", "about USD 1 to 4" |
| Ai bấm gì | "tester clicked Submit", "runner ticked…" |
| Việc bảo trì test | "flow to be updated", "first attempt went wrong", "redone" |
| Lỗi nội bộ | "no ticket yet", "screenshots not saved to disk" |

### 4.2 Viết lại

| Trong MD | Trong HTML |
|---|---|
| "False", "Needs explanation" | "Fail", "Observation" |
| Ngày `26-11` | `26 Nov 2026` |
| "about 4.36M", "about USD…" | bỏ, hoặc số chính xác nếu dành cho khách |
| "Open since 26-11, no ticket yet" | "First seen on 26 Nov and still open." |
| Method có tên model | "AI-assisted execution in a real browser, supervised by a Cyberk QA engineer…" (câu cố định, xem template) |

**Giọng văn:** tiếng Anh, câu ngắn, chủ động, nói kết quả trước. Mỗi phát hiện trả lời: *chuyện gì, ở đâu, ảnh hưởng gì, ai làm gì tiếp*. Tiêu đề kết thúc bằng dấu chấm (key findings, next steps).

### 4.3 Giới hạn độ dài (để không tràn trang)

| Trường | Tối đa |
|---|---|
| Lead (Executive summary) | 35 từ |
| Verdict (khối đen) | 25 từ, sau câu "N of M scenarios passed." |
| Key findings | **đúng 3**; tiêu đề 8 từ, chi tiết 30 từ |
| Issue title / detail | 10 từ / 18 từ; **tối đa 12 issue mỗi trang** (nhiều hơn thì thêm trang "Issues register (cont.)") |
| Next steps | 3–6 dòng; tiêu đề 8 từ, mô tả 28 từ |
| Scenario: Goal / Expected / Actual | 30 / 35 / 60 từ |
| Scenario: Checks | tối đa 6, mỗi dòng 10 từ |
| Observation note | 1 câu, 25 từ |
| Caption ảnh | 6 từ, mô tả ảnh cho thấy gì |
| Defect: title / steps / impact | 4 từ / 3–5 bước / 2–3 ý |
| Scenario index | tối đa 30 scenario mỗi trang (2 cột × 15) |

---

## 5. Thứ tự trang

| # | Trang | Nguồn MD | Mẫu trong template |
|---|---|---|---|
| 1 | Bìa | §0 | 01 |
| 2 | Executive summary: verdict, KPI, pass rate by area | §1, §6 | 02 |
| 3 | Key findings + Recommended next step | §1 | 03 |
| 4 | Issues register | §2 | 04 |
| 5… | Defect detail, **mỗi Fail một trang**, đánh số 01, 02… | §2 Defect detail | 05 |
| → | Next steps | §3 | 06 |
| → | Scenario index | §7 | 07 |
| → | Appendix A: trang mở đầu | §7 | 08 |
| → | **Mỗi scenario một trang**, xếp theo Area (Authentication → Trading → Wallet → Referral → khác) rồi theo ID | §7 | 09 / 10 / 11 |
| → | Appendix B: Test approach (bảng môi trường, phương pháp) | §0, §8 | 12 |
| → | Appendix B: Data & coverage (dữ liệu đã thay đổi, phần chưa test) | §8 | 13 |
| cuối | Trang liên hệ (nền đen) | §0 | 14 |

**Nguyên tắc mật độ:** mỗi trang chỉ nói **một ý**. Nếu một trang vừa có số liệu, vừa có phát hiện, vừa có đề xuất, hãy tách thành hai trang (như Executive summary + Key findings). Trang thoáng đọc dễ hơn trang chật.

Header của mỗi trang ghi tên trang (`Executive summary`, `Scenario details`…). Footer luôn là `<Client> · QA Report` + `<span class="pno"></span>`.

---

### 5.1 Trang bìa

| Phần | Nội dung | Ví dụ |
|---|---|---|
| Eyebrow | `Prepared for <Client>` | PREPARED FOR GAULD |
| **Tiêu đề** (Satoshi Black, 68px) | **Tên của báo cáo**, không phải tên khách. Hai dòng, tách bằng `<br>`, mỗi dòng ≤ 14 ký tự | Regression / Test Report |
| Tuyên bố | Câu cố định: báo cáo do Cyberk thực hiện (copy từ template, không sửa) | Independent quality assurance by Cyberk. Every scenario… |
| Bảng tham khảo nhỏ (`.cover-ref`) | App · Environment · Test run · QA engineer | Helios app v3 · app.dev3… · 1–2 Dec 2026 · tên QA |
| Hàng cuối (`.cover-meta`) | Report ID · Version · Issued · Classification | QA-GLD-20261201 · v1.0 · 2 Dec 2026 · Confidential |

Tên khách chỉ xuất hiện ở eyebrow và ở footer (`Helios · QA Report`).

## 6. Màu sắc

### 6.1 Màu brand

| Token | Hex | Dùng cho |
|---|---|---|
| `--ink` | `#0A071B` | Chữ chính, đường kẻ đen, khối verdict, trang cuối |
| `--paper` | `#FFFFFF` | Nền trang |
| `--grey` | `#717070` | Chữ phụ, eyebrow, caption |
| `--red` | `#D9212E` | **Chỉ** để nhận diện brand (eyebrow trang cuối). Không dùng để báo lỗi |
| `--line` / `--tint` | `#E4E4E7` / `#F4F4F5` | Đường kẻ, nền callout |

### 6.2 Màu trạng thái (Material)

| Ý nghĩa | Màu | Nền | Class |
|---|---|---|---|
| Pass | `#2E7D32` | `#EDF7ED` | `st-pass`, `kpi ok`, `li.pass` |
| Fail / Error | `#D32F2F` | `#FDEDED` | `st-fail`, `kpi err`, `li.fail`, `.ls.fail`, `figure.err` |
| Observation | `#ED6C02` | `#FFF4E5` | `st-obs`, `kpi warn`, `li.obs`, `.obs-note` |
| Pending | `#0288D1` | `#E5F6FD` | `st-pend`, `kpi info`, `li.pend` |
| Blocked | `#616161` | `#F5F5F5` | `st-block` |

---

## 7. Trạng thái và severity

**Kết quả scenario** chỉ gồm 3 giá trị: Pass · Fail · Blocked. Tổng phải khớp: `Pass + Fail + Blocked = Run`.
- *Observation* là cờ đi kèm Pass, không phải kết quả.
- *Pending* chỉ dành cho từng check.
- KPI Observations = số issue trong register mà scenario chứa nó vẫn Pass. Nói cách khác: tổng số issue trừ đi các issue nằm ở scenario Fail.

**Severity** theo [sổ tay phân loại bug](../../qa-bugs-handling/bug-severity-sla-handbook.md):

| Mức | Class | Khi nào |
|---|---|---|
| P0 · Critical | `sev sev-crit` | Hệ thống chết, mất tiền/dữ liệu, lỗ hổng bảo mật |
| P1 · High | `sev sev-high` | Chức năng cốt lõi hỏng, data sai, **mọi lỗi privacy** |
| P2 · Medium | `sev sev-med` | Lỗi có workaround |
| P3 · Low | `sev sev-low` | UI, text, thẩm mỹ |

P3 dùng xanh dương chứ không dùng xanh lá như trong sổ tay, vì xanh lá trong báo cáo đã có nghĩa là Pass.

---

## 8. Font

Toàn bộ báo cáo chỉ dùng **Satoshi** (đã có sẵn trong CSS). Không dùng font trang trí.

| Dùng cho | Kiểu chữ |
|---|---|
| Tiêu đề bìa (`.display`) | Satoshi Black 900, chữ thường, 68px |
| Tiêu đề trang (`.h2`) | Satoshi Black 900, viết hoa |
| Tên scenario (`.ls h3`) | Satoshi Bold 700, 26px |
| Số liệu KPI, verdict | Satoshi Bold 700, chữ số đều nhau |
| Nhãn nhỏ (eyebrow, `.k`, `.label`) | Satoshi Medium 500, viết hoa, giãn chữ |
| Nội dung | Satoshi Regular 400, 12–15px |

---

## 9. Bố cục: A4 ngang

- Trang 1123 × 794 px. Vùng nội dung rộng khoảng 1011 px, cao khoảng 620 px. Mọi khoảng cách đã nằm trong CSS.
- `.cols2`: 2 cột bằng nhau. `.cols2.wide-l`: cột trái rộng hơn. `.cols2.defect`: trái 520 px.
- Trang scenario (`.ls`): **header** (`.ls-h`: mã · area · portal, tên scenario, nhãn kết quả cỡ lớn) **trải hết chiều ngang**. Bên dưới: chữ ở cột trái 380 px, ảnh ở cột phải. Ảnh luôn bắt đầu **dưới** tiêu đề, ngang hàng với mô tả.

### 9.1 Ảnh bằng chứng

- Mỗi khung có tỷ lệ cố định **4:5**. Không chỉnh kích thước từng ảnh.
- Nhãn `Actual` / `Error` nằm **dưới khung**, không đè lên ảnh.
- Cột ảnh phải có class theo số ảnh:

  | Số ảnh | Class | Kết quả |
  |---|---|---|
  | 1–2 | `ev-col n1` / `n2` | 2 cột, khoảng 290 × 360 px |
  | 3–4 | `ev-col n3` / `n4` | lưới 2×2, 196 × 245 px |
  | 0 | `ev-col none` | ô xám "No screenshot…" |

- **Tối đa 4 ảnh mỗi scenario.** Nếu có nhiều hơn, chọn 4 ảnh rõ nhất.
- **Privacy:** không đưa ảnh có số tài khoản đầy đủ, mật khẩu, OTP, token. Nếu đã bỏ ảnh thì ghi ở Test approach → Privacy.

---

## 10. Checklist trước khi gửi khách

- [ ] Cmd+F trong file HTML các từ: `token`, `Haiku`, `Sonnet`, `Opus`, `runner`, `orchestrator`, `tester`, `flow`, `no ticket`, `🔒`, `🔧`, `{{`. Phải ra **0 kết quả**.
- [ ] Không có `<style>` thứ hai, và không có `style=` nào ngoài `width:NN%` và `--pages` trên `<body>`.
- [ ] `--pages` trên `<body>` bằng đúng số `<section class="page">`. Footer đánh số đủ từ `01 / NN` đến `NN / NN`.
- [ ] Pass + Fail + Blocked = Run. Các số KPI khớp với scenario index.
- [ ] Mọi issue có P0–P3, có mã, có link `#SC-xxx` tới trang scenario. Mỗi Fail có một trang Defect detail.
- [ ] P0/P1 đã có ticket GitHub (xem [qa-bugs-logs](../../qa-bugs-logs/)).
- [ ] Mọi ảnh hiển thị được, không ảnh nào lộ dữ liệu nhạy cảm.
- [ ] Xem PDF từng trang: không có chữ hay ảnh nào bị cắt ở chân trang.
- [ ] Trang Next steps đã được PO duyệt.

---

## 11. Xuất PDF

Mở file `.html` bằng **Chrome**, bấm `Cmd + P`, rồi chọn:
- Destination: **Save as PDF**
- Margins: **None**
- Options: bật **Background graphics**

Khổ A4 ngang đã đặt sẵn trong theme.

Hoặc chạy bằng dòng lệnh:
```bash
google-chrome --headless=new --virtual-time-budget=10000 --no-pdf-header-footer \
  --print-to-pdf="<Client> QA Report <YYYY-MM-DD>.pdf" "file://$PWD/<Client> QA Report <YYYY-MM-DD>.html"
```

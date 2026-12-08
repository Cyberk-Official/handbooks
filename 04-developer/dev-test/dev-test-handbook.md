---
type: handbook
tags: [handbook, dev-routine, testing, google-sheet]
created-date: 2026-12-04
updated-date: 2026-12-08
author: anderson
status: Nháp
---

# Sổ tay test cho Developer

**Người chịu trách nhiệm:** Anderson
**Cập nhật lần cuối:** 2026-12-08
**Trạng thái:** Nháp

Bạn vừa code xong một task và muốn chuyển nó sang `Done` — hoặc vừa xong cả một Milestone. Bạn test bằng các test case trong tab `Testcase`, không test theo cảm tính. Trang này giúp bạn làm đúng hai việc còn lại: **TEST** — chạy test thế nào cho thật, và **REPORT** — báo cáo kết quả vào tab `Testcase` thế nào để người khác tin được. Luồng tổng xem ở [Quy trình test cho Developer](./dev-test-process.md) — đó là bước TEST của [Daily Routine](../dev-routine/routine-process.md) được chia nhỏ.

Tinh thần chỉ có một câu: **đừng để QA hay khách là người đầu tiên chạy code của bạn.**

---

## Tab Testcase gồm những gì?

Tab `Testcase` nằm trong board dự án *(Google Sheet copy từ [`TEMPLATE`](https://docs.google.com/spreadsheets/d/1PA2c5UgSfVdYbqnafB0_hLelpRm8gluAt0MIA2W8vlg/edit?gid=827810292#gid=827810292))*. Phía trên là bảng thống kê tự tính, phía dưới là bảng case.

| Cột | Ai điền | Nghĩa |
|-----|---------|-------|
| `ID` | QA, hoặc dev khi chưa có case | `TC_001`, `TC_002`... nối tiếp, không dùng lại |
| `Feature/ Func` | QA, hoặc dev khi chưa có case | Nhóm lớn: Authentication, CRUD Operations, Connect wallet... |
| `Sub-Func 1` | QA, hoặc dev khi chưa có case | Màn hình / luồng cụ thể: Email - Login, Verification / OTP... |
| `Sub-Func 2` | QA, hoặc dev khi chưa có case | Loại case: `UI / State`, `Invalid`, `Valid`, `Edge Case` |
| `Description` | QA, hoặc dev khi chưa có case | Làm gì → mong đợi gì, đo được |
| `Note` | QA, hoặc dev khi chưa có case *(+ dev thêm lý do khi Pending/Blocked)* | Gợi ý test đủ các giá trị, các điểm "Dev check" |
| `Result` | **Dev khi REPORT** | `Pass` · `Fail` · `Pending` · `Blocked` |
| `Executor` | **Dev khi REPORT** | Người thật sự chạy test |
| `Execute date` | **Dev khi REPORT** | Ngày chạy lần cuối |
| `Bug ID` | **Dev khi REPORT** | Số GitHub Issue của bug bắt được ở case này |

Bảng thống kê đầu tab (Pass, Fail, Pending, Blocked, Total) đếm bằng công thức từ cột `Result`. **Không sửa tay** — điền đúng `Result` là số tự đúng.

---

## Test ngay sau mỗi task hay gom lại test một lần?

**Làm xong task nào, test task đó ngay** — trước khi chuyển `Done`, trước khi mở task tiếp theo.

**❌ Cách tồi:**

```
Sáng: code xong Đăng ký → chuyển Done. Code Đăng nhập → Done. Code Quên mật khẩu → Done.
Chiều: "giờ test một lượt cả 3 phần".
→ Đăng ký tạo trùng tài khoản. Không rõ do code Đăng ký hay do sửa chung hàm validate lúc làm Quên mật khẩu.
```

Tại sao tồi: Ba task đã `Done` mà chưa ai test. Bug của ba task trộn vào nhau, mất nửa buổi chỉ để tìm xem task nào gây ra. Nếu hết giờ chưa kịp test, ba task `Done` "ảo" đi thẳng vào buổi DEMO.

**✅ Cách tốt:**

```
Code xong Đăng ký → TEST TC_001 – TC_009 → log #142, sửa, chạy lại → REPORT → Done.
Rồi mới mở task Đăng nhập.
```

Tại sao tốt: Bug lộ ra khi đầu bạn còn nóng với đúng đoạn code đó, sửa mất vài phút. Mỗi `Done` trên board là một `Done` đã được kiểm.

---

## Chạy những case nào?

Chạy mọi case thuộc phần bạn vừa đụng vào — không chỉ case "chính".

**❌ Cách tồi:**

```
Task: Làm màn Đăng nhập bằng email.
Dev mở app, đăng nhập bằng tài khoản đúng → vào được trang chủ.
REPORT: TC_016 Pass. Chuyển Done.
```

Tại sao tồi: Chỉ chạy đúng một case `Valid`. Bảy case còn lại của Email - Login — Enter để submit, nút Loading, để trống, sai mật khẩu, tài khoản bị khoá, sai 5 lần, Remember me — không ai chạy. Lỗi thường nằm ở chính những case đó.

**✅ Cách tốt:**

```
Task: Làm màn Đăng nhập bằng email.
Lọc Sub-Func 1 = "Email - Login" → TC_010 đến TC_017 (8 case).
Thêm nhóm Session & Logout (TC_036 – TC_040) vì task có lưu token.
Chạy đủ 13 case, report đủ 13 dòng.
```

Tại sao tốt: Lọc theo màn hình chứ không theo trí nhớ. Thêm nhóm liên quan vì code đã chạm tới token — case của phần đó có thể vỡ theo.

> **Cách lọc nhanh:** bật Filter trên hàng tiêu đề, lọc `Feature/ Func` rồi `Sub-Func 1`. Gặp case `UI / State` và `Invalid` thì đừng bỏ qua — đó là nơi lỗi hay trốn nhất.

---

## Test là làm những gì?

**Chạy đúng các test case trong tab `Testcase`.** Mở sản phẩm trên môi trường sẽ dùng để demo, tự thao tác theo **từng** test case trong tab `Testcase`, làm đúng theo `Description`, và **thử đủ mọi giá trị gợi ý ở `Note`**.

Đây là manual test. Lint, unit test chạy ở bước CODE — xanh hết mới sang TEST. Unit test xanh chỉ nói từng hàm đúng; nó không nói nút Đăng ký có bị bấm hai lần, thông báo lỗi có hiện đúng chỗ, hay luồng có bị kẹt ở màn OTP. Những thứ đó chỉ thấy khi bạn tự thao tác theo test case.

**❌ Cách tồi:**

```
TC_004 — Nhập email sai định dạng → hiển thị lỗi.
Dev nhập "abc" → thấy báo lỗi → Pass.
```

Tại sao tồi: Cột `Note` của TC_004 liệt kê 8 kiểu email sai — thiếu @, thiếu domain, thiếu tên, không có TLD, khoảng trắng ở giữa, hai dấu chấm liền, dấu chấm đầu/cuối, quá 256 ký tự. Thử một kiểu rồi ghi Pass là ghi Pass cho cả 7 kiểu chưa thử.

**✅ Cách tốt:**

```
TC_004 — thử lần lượt 8 giá trị trong Note:
abc.com · abc@ · @gmail.com · abc@domain · a b@gmail.com
a..b@gmail.com · .a@gmail.com · chuỗi 257 ký tự
→ cả 8 đều báo lỗi ngay dưới ô nhập → Pass.
```

Tại sao tốt: `Pass` nghĩa là **mọi** giá trị gợi ý đều đúng. Người đọc kết quả không cần hỏi lại *"em thử những gì?"*.

---

## Bắt được bug thì làm gì?

**Log lên GitHub ngay, rồi mới tính chuyện sửa.** Mọi bug bắt được ở bước TEST đều thành một GitHub Issue theo [quy trình log bug](../../06-qa/qa-bugs-logs/qa-bugs-logs-process.md) — lúc này bạn đóng vai QA trong quy trình đó: tiêu đề `[Module][Môi trường] Tóm tắt lỗi`, Steps to Reproduce đánh số, Expected vs Actual, ít nhất một evidence, gắn severity, label, assignee. Số issue điền về cột `Bug ID` của đúng case đó.

Kể cả bug nằm trong chính task bạn đang làm và sửa được ngay trong 10 phút — vẫn log. Sửa xong thì PR ghi `Fixes #<issue>` *(đúng [Quy chuẩn Git](../dev-source-code-git/dev-source-code-git-policy.md))*, issue tự đóng khi merge.

**❌ Cách tồi:**

```
Test TC_002 — bấm Đăng ký 2 lần liên tiếp → tạo 2 tài khoản.
Dev thêm disable nút, chạy lại → OK.
REPORT: TC_002 | Pass | Brian | 4-Dec-2026 | (Bug ID trống)
Commit: "fix register"
```

Tại sao tồi: Bug từng tồn tại nhưng không để lại dấu vết. QA không biết chỗ này từng vỡ nên không soi kỹ khi regression. Tháng sau ai đó refactor form, bug quay lại, không ai biết nó từng được sửa thế nào, ở PR nào.

**✅ Cách tốt:**

```
Test TC_002 — bấm Đăng ký 2 lần liên tiếp → tạo 2 tài khoản.
1. Log issue #142: [Auth][Dev] Double-click nút Đăng ký tạo 2 tài khoản trùng email
   (Steps, Expected vs Actual, video; label bug · severity:p1 · module:auth; assign Brian)
   P1 → ping link vào nhóm Telegram dự án.
2. Sửa: disable nút + chặn trùng ở API.
   PR "fix(auth): prevent duplicate register (#142)", mô tả "Fixes #142".
3. Chạy lại TC_002 → OK.
REPORT: TC_002 | Pass | Brian | 4-Dec-2026 | #142
```

Tại sao tốt: Case ↔ issue ↔ PR nối với nhau. Nhìn `Pass` + `#142` là biết case này từng fail, đã sửa ở đâu, ai sửa. QA test lại đúng chỗ đó.

---

## Điền Result thế nào cho đúng?

`Result` ghi kết quả **lần chạy cuối cùng** của bạn, chọn từ dropdown:

| Result | Khi nào | Điền thêm |
|--------|---------|-----------|
| `Pass` | Chạy đủ, mọi giá trị đều đúng như `Description` | `Executor`, `Execute date`; `Bug ID` nếu case từng bắt được bug và đã sửa |
| `Fail` | Còn sai ở lần chạy cuối *(bug ngoài phạm vi task, hoặc chưa sửa kịp)* | `Executor`, `Execute date`, `Bug ID` |
| `Pending` | Chưa chạy được vì case cần chờ quyết định *(spec chưa rõ, case mâu thuẫn spec)* | `Executor`, `Execute date`, lý do ở `Note` |
| `Blocked` | Chưa chạy được vì môi trường hoặc phụ thuộc *(SMTP chưa có, API bên thứ ba down)* | `Executor`, `Execute date`, lý do ở `Note` |

Một case bắt được nhiều bug → ghi đủ các số, cách nhau dấu phẩy *(VD `#142, #145`)*.

**❌ Cách tồi:**

```
TC_015 | Result: Pass | Executor: (trống) | Execute date: (trống)
TC_021 | Result: Fail | Bug ID: (trống)
TC_026 | Result: Blocked | Note: (giữ nguyên gợi ý cũ)
```

Tại sao tồi: Không biết ai chạy, chạy hôm nào. Fail mà không có issue thì không ai được giao sửa. Blocked mà không ghi lý do thì không ai biết phải gỡ cái gì.

**✅ Cách tốt:**

```
TC_015 | Pass    | Brian | 4-Dec-2026 |
TC_021 | Fail    | Brian | 4-Dec-2026 | #143
TC_026 | Blocked | Brian | 4-Dec-2026 |
        Note (thêm dòng cuối): [4-Dec · Brian] Blocked: môi trường dev chưa cấu hình SMTP, chờ Tech Lead.
```

Tại sao tốt: Mỗi dòng tự trả lời được *ai, khi nào, kết quả gì, bước tiếp theo là gì*. Gợi ý test cũ ở `Note` vẫn còn nguyên, lý do mới nằm ở dòng cuối có ngày và tên.

---

## Phần mình làm chưa có test case thì sao?

Template có sẵn các nhóm `Feature/ Func` *(Common, CRUD Operations, Connect wallet, Transaction Lifecycle...)* nhưng nhiều nhóm mới chỉ có tên, chưa có case. Gặp phần chưa có case → **tự viết case trước, báo QA Tổng (Hương) ngay, rồi chạy đúng các case đó.** Người hiểu rõ nhất chỗ dễ vỡ của đoạn code là người vừa viết nó. Viết case không phải là được test theo cảm tính: case phải đúng format, ai cầm vào cũng chạy lại được.

**❌ Cách tồi:**

```
Task: Tạo sản phẩm. Tab Testcase chưa có case cho Product - Create.
Dev tự thử: nhập tên + giá → lưu được → "ok rồi".
Thêm 1 dòng: TC_065 | CRUD Operations | | | Test tạo sản phẩm | | Pass → chuyển Done. Không báo ai.
```

Tại sao tồi: Không có màn hình, không có loại case, `Description` không nói làm gì và mong đợi gì. Dev chỉ thử đúng luồng mình đã code cho chạy — không ai thử để trống, giá âm, bấm Lưu hai lần. QA Tổng không biết có case mới, nên không ai soát.

**✅ Cách tốt:**

```
TC_065 | CRUD Operations | Product - Create | Invalid
  Description: Để trống Tên sản phẩm hoặc Giá → nút Lưu bị disable hoặc báo lỗi từng trường.
  Note: Test cả toàn dấu cách ('   '), Giá âm, Giá = 0, Giá có chữ.
TC_066 | CRUD Operations | Product - Create | Valid
  Description: Nhập đủ trường hợp lệ → tạo thành công, sản phẩm hiện đầu danh sách, có thông báo thành công.
TC_067 | CRUD Operations | Product - Create | UI / State
  Description: Nút Lưu hiển thị Loading và bị disable khi đang gọi API.
  Note: Dev check: double-click không tạo 2 sản phẩm.

Nhắn chị Hương trên Telegram: "Chị ơi, em vừa thêm TC_065 – TC_067 cho Product - Create, chị xem giúp em."
Chạy 3 case → TC_067 Fail → log #160, sửa, chạy lại → Pass → report → Done.
```

Tại sao tốt: Case đúng format của các case Authentication có sẵn — mỗi case một hành vi, đủ `Invalid`, `Valid`, `UI / State`. QA Tổng biết ngay có case mới để soát và bổ sung. Kết quả `Pass` đứng trên một case ai cũng chạy lại được.

---

## Khi nào một Milestone được coi là xong?

Không phải khi task cuối chuyển `Done`, mà khi **cả Milestone đã được chạy lại một lượt và sạch, và các task QA UI, QA của Milestone đã `Done`**. Trong suốt Milestone, code và test là một vòng lặp: code → test → report → task tiếp → test... Lượt cuối là để chắc các task không làm vỡ lẫn nhau. Các bước xem ở [Test theo Milestone](./dev-test-process.md#test-theo-milestone).

**❌ Cách tồi:**

```
Milestone "Authentication" có 10 task. Task cuối (Social Login) Done chiều thứ 5.
Dev nhắn PO: "Xong Milestone Auth rồi anh."
→ Thứ 2, QA test: Đăng ký bằng email không gửi OTP nữa.
  Task Social Login đã sửa chung service gửi mail. TC_018 – TC_023 Pass từ tuần trước, không ai chạy lại.
```

Tại sao tồi: "Xong" dựa trên số task `Done`, không dựa trên sản phẩm chạy. Lỗi lọt sang tuần sau, rơi vào tay QA, và owner phải quay lại một Milestone tưởng đã đóng.

**✅ Cách tốt:**

```
Task cuối Done chiều thứ 5 → owner lọc toàn bộ case của Authentication: TC_001 – TC_040.
Chạy lại, case từng có Bug ID trước. TC_018 Fail → log #201, sửa service gửi mail, test lại TC_018 – TC_023 → Pass.
Chạy nốt → không còn Fail. Report vào tab Testcase.
Nhắn PO: "Milestone Authentication: 38 Pass · 0 Fail · 2 Blocked (Apple Sign-in chờ tài khoản dev). Bug #201 đã sửa."
DEMO sáng thứ 6: show cả luồng Đăng ký → OTP → Đăng nhập → Quên mật khẩu → Logout.
```

Tại sao tốt: Lỗi do task sau làm vỡ task trước bị bắt khi Milestone còn trong tay owner. PO nhận "xong" kèm con số, và cả team thấy cả luồng chạy thật trong buổi DEMO.

---

## Trước release day, launch day chạy lại những gì?

Mỗi task pass khi vừa làm xong không có nghĩa là hai tuần sau nó vẫn pass. Task sau sửa chung một hàm, đổi một thư viện, thêm một migration — và một case từng `Pass` lặng lẽ vỡ. Lần chạy lại trước release là để bắt đúng những lỗi đó. Các bước xem ở [Quy trình test](./dev-test-process.md#test-lai-truoc-release-day-launch-day).

**❌ Cách tồi:**

```
Sáng release day, PO hỏi: "Test hết chưa em?"
Dev: "Task nào em cũng test lúc làm rồi ạ, tab Testcase toàn Pass."
→ Release. Chiều khách báo không đăng nhập được bằng Google.
  TC_032 Pass từ 3 tuần trước — trước khi có PR đổi cấu hình OAuth.
```

Tại sao tồi: `Pass` của 3 tuần trước không nói gì về code hôm nay. Không chạy lại thì release dựa vào trí nhớ, không dựa vào bằng chứng.

**✅ Cách tốt:**

```
D-2: Tech Lead đóng băng code, tạo tab release_v1.2, xoá trắng Result, giữ Bug ID.
D-1: Dev chạy lại toàn bộ — case từng có Bug ID trước. TC_032 Fail → log #188 (P1), sửa, chạy lại → Pass.
D-1 cuối ngày: Tech Lead nhắn PO trên Telegram:
  "release_v1.2: 61 Pass · 0 Fail · 2 Blocked (SMTP staging) · 0 bug P0/P1 mở. Link tab: ..."
PO chốt Go.
```

Tại sao tốt: Lỗi OAuth bị bắt trước khi khách thấy. PO quyết Go / No-go bằng con số, và tab `release_v1.2` là bằng chứng bản đó đã được kiểm thế nào.

---

## Tóm lại

| Bước | Ghi nhớ |
|------|---------|
| **CODE** | Lọc tab `Testcase` theo màn hình mình đụng vào; chưa có case thì tự viết case, báo QA Tổng (Hương) ngay |
| **TEST** | Chạy đúng từng test case trên môi trường demo, thử đủ giá trị ở `Note`; bắt được bug → log GitHub Issue theo quy trình QA |
| **REPORT** | `Result` + `Executor` + `Execute date` cho mọi case đã chạy; số issue về `Bug ID`; `Pending`/`Blocked` có lý do |
| **Sau đó** | Mới chuyển task sang `Done`, rồi mới mở task tiếp theo |
| **Xong Milestone** | Chạy lại toàn bộ case của Milestone, lặp sửa → test đến khi sạch, rồi mới báo xong |
| **Trước release, launch** | Đóng băng code, tab release riêng, chạy lại toàn bộ, PO chốt Go / No-go |

---

## Links

- [Quy trình test cho Developer](./dev-test-process.md) — luồng `CODE → TEST → REPORT`, Rules, Exceptions, Checklist
- [Sổ tay Daily Routine](../dev-routine/routine-handbook.md) — chọn task, giữ board khỏe
- [Quy trình log bug lên GitHub](../../06-qa/qa-bugs-logs/qa-bugs-logs-process.md) — tiêu đề, evidence, label khi log bug
- [Sổ tay severity và SLA](../../06-qa/qa-bugs-handling/bug-severity-sla-handbook.md) — gắn mức độ cho bug

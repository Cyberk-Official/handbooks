---
type: process
tags: [process, dev-routine, testing, google-sheet]
created-date: 2026-12-04
updated-date: 2026-12-08
author: anderson
status: Nháp
---

# Quy trình test cho Developer

**Người chịu trách nhiệm:** Anderson
**Cập nhật lần cuối:** 2026-12-08
**Trạng thái:** Nháp

## Why

Code chạy được trên máy mình chưa phải là code xong. Một nút Đăng ký bấm hai lần tạo ra hai tài khoản, một ô email không trim khoảng trắng, một token hết hạn làm văng người dùng: những lỗi này không ai thấy khi chỉ chạy "happy path" — và nếu dev không bắt, QA hoặc khách sẽ bắt hộ, với cái giá đắt hơn nhiều.

Vì vậy tại Cyberk, **dev chạy đúng các test case trong tab `Testcase` trước khi gọi một task là xong** — manual test, tự thao tác trên sản phẩm theo từng case, không test theo cảm tính — và **ghi kết quả vào tab `Testcase`** trên board. Lint, unit test là việc của bước CODE, không nằm trong quy trình này.

1. **Cả team thấy được chất lượng, không chỉ tiến độ.** Board nói task `Done`; tab `Testcase` nói `Done` đó đã được kiểm bằng bao nhiêu case, pass bao nhiêu.
2. **QA không test lại từ đầu.** QA nhìn Result, Executor, Execute date là biết case nào dev đã chạy, case nào cần soi kỹ.
3. **Bằng chứng thay cho lời hứa.** *"Em test rồi"* không kiểm chứng được. Một dòng `Pass · Brian · 4-Dec-2026` thì kiểm chứng được.

Ba nhịp test, ba mục đích khác nhau:

- **Làm task nào, test task đó — ngay.** Lúc vừa code xong là lúc bạn nhớ rõ nhất mình đã đụng vào đâu, và sửa rẻ nhất. Để đến cuối ngày hay cuối sprint mới test thì bug của năm task trộn vào nhau, không biết task nào gây ra.
- **Xong Milestone — chạy lại toàn bộ case của Milestone.** Code và test là một vòng lặp liên tục trong suốt Milestone: code một task, test, report, sang task tiếp, lại test. Khi task cuối xong, chạy lại toàn bộ case của Milestone một lượt — task sau có thể làm vỡ task trước. Milestone chỉ xong khi cả lượt đó sạch.
- **Trước release day, launch day — chạy lại toàn bộ.** Mỗi task pass riêng lẻ chưa có nghĩa là cả sản phẩm còn chạy: task sau có thể làm vỡ task trước. Lần chạy lại này là lưới cuối cùng trước khi khách và người dùng thật chạm vào sản phẩm.

## Trigger

- Code xong một task trên board — test **ngay task đó**, **trước khi** chuyển sang `Done` và trước khi bắt đầu task tiếp theo.
- Sửa xong một bug *(task `[P0]`, `[P1]`...)* — chạy lại case đã fail và các case liền kề.
- Sửa code ở phần đã có case `Pass` *(refactor, đổi thư viện)* — chạy lại các case của phần đó.
- **Xong task cuối của một Milestone** — chạy lại toàn bộ case của Milestone trước khi báo Milestone xong *(xem [Test theo Milestone](#test-theo-milestone))*.
- **Mốc quan trọng của Milestone: release day, launch day** — chạy lại toàn bộ case trong phạm vi bản phát hành *(xem [Test lại trước release day, launch day](#test-lai-truoc-release-day-launch-day))*.

---

## Flow

```mermaid
flowchart LR
    A["CODE"] --> B["TEST"]
    B --> C["REPORT"]
    B -.-> A
    C -.-> A

    style A fill:#4dabf7,stroke:#333,color:#fff
    style B fill:#ffa94d,stroke:#333,color:#fff
    style C fill:#69db7c,stroke:#333,color:#000
```

Đây là bước **TEST** của [Daily Routine](../dev-routine/routine-process.md) *(`DEMO → CODE → TEST`)* được chia nhỏ: task chỉ được chuyển `Done` sau khi đã đi hết `CODE → TEST → REPORT`.

**Đây là một vòng lặp, không phải một đường thẳng.** Test bắt được bug thì quay lại CODE, sửa xong lại TEST. Report xong một task thì quay lại CODE với task tiếp theo của Milestone. Vòng `CODE → TEST → REPORT` lặp liên tục cho đến khi Milestone xong — rồi chốt bằng một lượt [test cả Milestone](#test-theo-milestone).

---

## Roles

| Vai trò | Chịu trách nhiệm gì |
|---------|---------------------|
| **Developer** | Code, chạy đúng các test case có trong tab `Testcase` cho phần mình làm, điền kết quả; phần chưa có case thì tự viết case đúng format và báo QA Tổng (Hương) ngay, không test theo cảm tính; làm task QA UI cho phần UI mình code, nộp ảnh Expected + Actual trong Pull Request |
| **QA** | Duy trì tab `Testcase` theo [file mẫu](https://docs.google.com/spreadsheets/d/1PA2c5UgSfVdYbqnafB0_hLelpRm8gluAt0MIA2W8vlg/edit?gid=827810292#gid=827810292), QA Tổng (Hương) review case dev viết thêm, test lại các case dev đã `Pass` theo [quy trình kiểm thử](../../06-qa/qa-ai-testing/qa-ai-testing-process.md) |
| **Tech Lead** | Đảm bảo môi trường dev/staging chạy được để dev test; gỡ block khi dev không test được; điều phối lần chạy lại trước release day, launch day và gửi kết quả cho PO |
| **PO** | Đọc tỉ lệ Pass / Fail ở đầu tab `Testcase` khi viết Daily Report; xác nhận lại hành vi đúng khi case mâu thuẫn với spec; quyết định **Go / No-go** cho release day, launch day dựa trên kết quả chạy lại |

---

## Steps

### 1. CODE — Code task và tìm case của mình

**Ai làm:** Developer · **Đầu ra:** Code đã commit; danh sách TC sẽ chạy · **Timeline:** Trong lúc làm task

- Làm task đang `Doing` theo [Daily Routine](../dev-routine/routine-process.md). Mở tab `Testcase` trên board dự án, lọc cột `Feature/ Func` và `Sub-Func 1` theo phần mình vừa code, ghi lại danh sách ID cần chạy *(VD `TC_010 → TC_017` cho Email - Login)*. Phần mình làm chưa có case → tự viết case đúng format, báo QA Tổng (Hương) ngay, **trước khi** TEST *(xem [Sổ tay](./dev-test-handbook.md#phan-minh-lam-chua-co-test-case-thi-sao))*

### 2. TEST — Chạy đúng từng test case

**Ai làm:** Developer · **Đầu ra:** Kết quả cuối của từng TC: Pass / Fail / Pending / Blocked; mỗi bug một GitHub Issue · **Timeline:** Ngay sau CODE, trước khi chuyển `Done`

- Mở sản phẩm đang chạy, tự thao tác theo **đúng từng** TC trong danh sách trên môi trường sẽ dùng để demo, làm theo cột `Description` và các gợi ý ở cột `Note` *(VD "Test đủ: thiếu @, thiếu domain..." là phải thử đủ từng giá trị)*. Bắt được bug → log GitHub Issue ngay theo [quy trình log bug](../../06-qa/qa-bugs-logs/qa-bugs-logs-process.md) *(dev đóng vai QA trong quy trình đó)*. Bug nằm trong task của mình → sửa luôn, PR ghi `Fixes #<issue>`, rồi chạy lại case

### 3. REPORT — Báo cáo kết quả vào tab `Testcase`

**Ai làm:** Developer · **Đầu ra:** Tab `Testcase` đúng thực tế; task `Done` · **Timeline:** Ngay sau TEST, không để cuối ngày

- Với mỗi TC đã chạy: chọn `Result` từ dropdown, điền `Executor` *(tên mình, viết giống cột Assignee trên board)*, `Execute date` *(VD `4-Dec-2026`)*. Case nào đã log bug ở bước TEST → điền số issue vào `Bug ID` *(VD `#142`)*, kể cả khi bug đã sửa và case giờ `Pass`. `Pending` / `Blocked` → thêm lý do ở cuối ô `Note`. Xong mới chuyển task sang `Done`, Progress `100%` trên board

> **Tại sao test trên môi trường demo, không chỉ trên local?**
> Bước DEMO hôm sau show sản phẩm thật. Case pass trên local nhưng fail trên môi trường dev — thiếu biến môi trường, thiếu migration, CORS — vẫn là fail trước mặt team. Test đúng chỗ sẽ demo thì kết quả REPORT mới có nghĩa.

### Test theo Milestone

Khi task cuối của Milestone đã `Done`, owner Milestone chạy lại **toàn bộ** case của Milestone một lượt. Vẫn đi `CODE → TEST → REPORT`, phạm vi là cả Milestone thay vì một task.

#### 1. CODE — Chốt danh sách case của Milestone

**Ai làm:** Owner Milestone · **Đầu ra:** Danh sách case của Milestone · **Timeline:** Ngay khi task cuối `Done`

- Mọi task của Milestone đã `Done`. Lọc tab `Testcase` lấy mọi case của các `Feature/ Func`, `Sub-Func 1` thuộc Milestone, cộng case của module khác mà Milestone có đụng vào *(VD sửa chung hàm validate, đổi schema)*

#### 2. TEST — Chạy lại toàn bộ, lặp tới khi sạch

**Ai làm:** Owner Milestone *(dev cùng Milestone hỗ trợ)* · **Đầu ra:** Mọi case của Milestone có kết quả mới · **Timeline:** Trước Expected done date của Milestone

- Chạy lại cả danh sách trên môi trường dev/staging, case từng có `Bug ID` chạy trước. Bug → log GitHub Issue, quay lại CODE sửa, rồi TEST lại case đó và các case cùng `Sub-Func 1`. Lặp cho đến khi không còn case `Fail`

#### 3. REPORT — Report vào tab `Testcase`, báo Milestone xong

**Ai làm:** Owner Milestone → PO · **Đầu ra:** Tab `Testcase` cập nhật; PO xác nhận Milestone xong khi các task QA UI, QA của Milestone cũng đã `Done` · **Timeline:** Cùng ngày với TEST

- Cập nhật `Result`, `Executor`, `Execute date`, `Bug ID` cho mọi case đã chạy lại. Nhắn PO trên Telegram: tên Milestone, số case Pass / Fail / Pending / Blocked, bug còn mở. Buổi DEMO hôm sau show **cả luồng của Milestone**, không chỉ task cuối

> **Tại sao phải chạy lại cả Milestone, khi từng task đã test rồi?**
> Mỗi task được test lúc nó vừa xong, trên code của hôm đó. Task thứ 8 sửa chung hàm validate với task thứ 2 — task thứ 2 lặng lẽ vỡ mà không ai chạy lại. Lượt test cả Milestone bắt đúng loại lỗi này, khi Milestone còn đang trong tay bạn và sửa còn rẻ. Milestone nào cũng sạch thì lượt chạy trước release cũng nhẹ đi rất nhiều.

### Test lại trước release day, launch day

Vẫn đi đủ `CODE → TEST → REPORT`, nhưng phạm vi là **cả bản phát hành**, không phải một task. Tính ngày theo ngày release *(D)*: phải xong trước D ít nhất 1 ngày làm việc, để còn thời gian sửa.

#### 1. CODE — Đóng băng code, chốt phạm vi test

**Ai làm:** Tech Lead · **Đầu ra:** Tab release với danh sách case cần chạy; code đã đóng băng · **Timeline:** D-2

- Dừng merge tính năng mới vào nhánh release, chỉ nhận PR sửa bug. Duplicate tab `Testcase` thành tab mới đặt tên theo mốc *(VD `release_v1.2` hoặc `launch_2026-12-20`)*, xoá trắng `Result`, `Executor`, `Execute date`, **giữ nguyên `Bug ID` cũ**. Phạm vi: mọi case của các `Feature/ Func` có trong bản phát hành, cộng nhóm `Common` và `Security Self-Check`

#### 2. TEST — Chạy lại toàn bộ trên môi trường giống production

**Ai làm:** Developer *(QA song song)* · **Đầu ra:** Mọi case trong phạm vi có kết quả · **Timeline:** D-1

- Mỗi dev chạy lại case của phần mình đã làm, **case từng có `Bug ID` chạy trước** — đó là chỗ từng vỡ. Bug mới → log GitHub Issue theo [quy trình log bug](../../06-qa/qa-bugs-logs/qa-bugs-logs-process.md); P0/P1 ping Telegram ngay. Sửa bug xong → chạy lại case đó và các case cùng `Sub-Func 1`. QA chạy song song theo [quy trình kiểm thử](../../06-qa/qa-ai-testing/qa-ai-testing-process.md)

#### 3. REPORT — Báo cáo vào tab release, chốt Go / No-go

**Ai làm:** Tech Lead → PO · **Đầu ra:** Tin nhắn kết quả; quyết định Go / No-go · **Timeline:** Cuối ngày D-1

- Mỗi dev report vào tab release như bước REPORT thường. Tech Lead gửi PO trên Telegram: số Pass / Fail / Pending / Blocked từ bảng thống kê đầu tab, danh sách bug còn mở kèm severity, link tab. PO quyết **Go** khi 100% case có `Result` và không còn bug P0/P1 mở; ngược lại **No-go**, dời ngày và báo khách

> **Tại sao tạo tab riêng cho mỗi mốc?**
> Tab `Testcase` luôn là kết quả mới nhất từng case. Tab `release_v1.2` là bằng chứng bản v1.2 đã được kiểm thế nào trước khi ra mắt. Ba tháng sau khách hỏi *"bản đó có test phần thanh toán không?"*, mở tab là trả lời được.

---

## Rules

| Quy tắc | Lý do |
|---------|-------|
| **Làm task nào, test task đó ngay — không gom nhiều task để test một lần** | Vừa code xong là lúc nhớ rõ nhất mình đụng vào đâu, sửa rẻ nhất. Gom lại thì bug của nhiều task trộn vào nhau, không biết task nào gây ra |
| **Code xong phải test ngay. Chưa tự tay chạy hết test case của task và REPORT thì chưa được chuyển `Done`** | `Done` mà không có kết quả test chỉ là "em nghĩ là xong". QA và PO cần thấy bằng chứng |
| **Chỉ test theo test case có trong tab `Testcase`, không test theo cảm tính** | Test theo cảm tính thì mỗi người test một kiểu, không lặp lại được, và `Pass` không chứng minh được điều gì |
| **Chỉ điền `Pass` cho case chính mình đã chạy, lần chạy cuối** | Một dòng `Pass` sai làm QA bỏ qua đúng chỗ có lỗi. Điền thiếu còn hơn điền dối |
| **`Executor` là người thật sự chạy test** | Có lỗi thì biết hỏi ai về cách đã test |
| **Mọi bug bắt được khi TEST đều thành GitHub Issue theo [quy trình log bug](../../06-qa/qa-bugs-logs/qa-bugs-logs-process.md), số issue điền về `Bug ID`** | Bug chỉ nằm trong đầu dev hoặc trong chat sẽ bị quên. Issue + `Bug ID` nối được case ↔ bug ↔ PR sửa, QA biết chỗ nào từng vỡ để test lại kỹ |
| **`Fail` luôn có `Bug ID`** | Fail không có issue thì không ai được giao sửa |
| **Không sửa `ID`, `Description` của case có sẵn để case "pass"** | Case sai so với spec thì báo QA/PO sửa. Tự sửa đề để qua bài là xoá mất lưới an toàn của cả team |
| **Không xoá gợi ý có sẵn ở cột `Note`** | Đó là hướng dẫn test của người viết case; người chạy sau còn cần |
| **Milestone chỉ xong khi đã chạy lại toàn bộ case của nó, không còn case `Fail`, không còn bug P0/P1 mở, và các task QA UI, QA của Milestone đã `Done`** | Task `Done` hết chưa có nghĩa là tính năng chạy được. Owner Milestone chịu trách nhiệm cả Milestone chạy tốt, không chỉ từng task |
| **Không release, không launch khi lần chạy lại còn case chưa có `Result` hoặc còn bug P0/P1 mở** | Case chưa chạy là vùng mù; bug P0/P1 lọt ra ngoài thì người dùng thật gánh, và uy tín của khách lẫn Cyberk gánh theo |

---

## Exceptions

| Tình huống | Hành động |
|-----------|----------|
| Phần mình code **chưa có case nào** trong tab `Testcase` | Tự viết case ngay dưới nhóm `Feature/ Func` tương ứng, đúng format các case có sẵn, ID nối tiếp ID lớn nhất. Nhắn QA Tổng (Hương) trên Telegram ngay kèm dải ID. Rồi chạy đúng các case vừa viết — không thử vài thao tác rồi ghi Pass |
| Case **mâu thuẫn với spec hiện tại** *(VD case nói khoá sau 5 lần sai, spec mới là 3 lần)* | Không tự sửa case. Điền `Pending`, ghi lý do ở `Note`, nhắn PO/QA trên Telegram. PO chốt hành vi đúng, QA sửa case, dev chạy lại |
| **Môi trường hỏng** hoặc thiếu phụ thuộc *(SMTP chưa có, API bên thứ ba down, chưa có ví test)* | Điền `Blocked`, ghi đang chờ gì, chờ ai ở `Note`. Task trên board chuyển `Pending` theo [Daily Routine](../dev-routine/routine-process.md), báo Telegram |
| Case fail **ngoài phạm vi task** của mình *(lỗi ở module người khác)* | Log GitHub Issue, assign người phụ trách module, điền `Fail` + `Bug ID`. Không tự sửa code của người khác — PO tạo task sửa theo [quy trình xử lý bug](../../06-qa/qa-bugs-handling/bug-handling-process.md) |
| Bug **P0 / P1** *(mất dữ liệu, sai tiền, chặn luồng chính)* | Log issue và ping link vào nhóm Telegram dự án, tag PO + Tech Lead ngay — không đợi REPORT xong |
| Task **không có giao diện** *(backend, hạ tầng)* | Tự gọi API *(Postman, curl)* hoặc dùng màn admin để chạy case, kiểm tra dữ liệu trả về và dữ liệu lưu lại. Case thuần giao diện của task khác thì không đánh dấu |
| **Không kịp chạy hết** case trước release day | Ưu tiên theo thứ tự: case từng có `Bug ID` → case `Valid` của luồng chính → `Common`, `Security Self-Check` → phần còn lại. Case chưa chạy để trống `Result`; Tech Lead ghi rõ phần chưa test trong tin nhắn gửi PO để PO quyết Go / No-go |
| **Hotfix gấp** trên production | Test ít nhất case đã fail và các case cùng `Sub-Func 1`. REPORT ngay sau khi deploy, không để sang hôm sau |

---

## Checklist

**CODE**
- [ ] Đã lọc tab `Testcase` và có danh sách TC cho phần mình làm
- [ ] Phần chưa có case đã tự viết case đúng format, đã báo QA Tổng (Hương)

**TEST**
- [ ] Đã chạy từng TC trong danh sách trên môi trường sẽ demo, thử đủ các giá trị gợi ý ở `Note`
- [ ] Mỗi bug bắt được đã có một GitHub Issue đúng [quy trình log bug](../../06-qa/qa-bugs-logs/qa-bugs-logs-process.md); P0/P1 đã ping Telegram
- [ ] Bug trong task của mình đã sửa, PR có `Fixes #<issue>`, case đã chạy lại

**REPORT**
- [ ] Mỗi TC đã chạy có đủ `Result`, `Executor`, `Execute date`
- [ ] Mọi case từng log bug đều có `Bug ID`; mọi `Pending` / `Blocked` có lý do ở `Note`
- [ ] Đã chuyển task sang `Done` **sau** khi REPORT xong

**Xong Milestone**
- [ ] Mọi task của Milestone đã `Done`; đã chốt danh sách case của Milestone, gồm cả module bị đụng vào
- [ ] Đã chạy lại toàn bộ, lặp sửa → test cho đến khi không còn case `Fail`
- [ ] Đã report vào tab `Testcase` và nhắn PO; DEMO hôm sau show cả luồng Milestone

**Trước release day, launch day**
- [ ] Code đã đóng băng; đã có tab release riêng, giữ `Bug ID` cũ
- [ ] Mọi case trong phạm vi đã chạy lại, case từng có `Bug ID` chạy trước
- [ ] Tech Lead đã gửi kết quả cho PO; PO đã chốt Go / No-go

---

## Links

- [Sổ tay test cho Developer](./dev-test-handbook.md) — chọn case nào, log bug và điền Result thế nào, chưa có case thì làm gì
- [File mẫu tab Testcase](https://docs.google.com/spreadsheets/d/1PA2c5UgSfVdYbqnafB0_hLelpRm8gluAt0MIA2W8vlg/edit?gid=827810292#gid=827810292) — nằm trong `TEMPLATE` của board
- [Quy trình Daily Routine](../dev-routine/routine-process.md) — quy trình này là bước TEST của Daily Routine
- [Quy chuẩn quản lý source code và Git](../dev-source-code-git/dev-source-code-git-policy.md) — commit, PR `Fixes #<issue>` khi sửa bug
- [Quy trình log bug lên GitHub](../../06-qa/qa-bugs-logs/qa-bugs-logs-process.md) — dev làm đúng quy trình này khi bắt được bug
- [Quy trình kiểm thử bằng AI (QA)](../../06-qa/qa-ai-testing/qa-ai-testing-process.md) — QA test lại sau dev

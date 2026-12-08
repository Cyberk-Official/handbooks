---
type: qa
tags: [ai-testing, scenario, run, report, process, workflow]
created-date: 2026-12-02
updated-date: 2026-12-08
author: anderson
status: Nháp
---

# Quy trình kiểm thử bằng AI

**Owner (DRI):** QA Lead
**Trạng thái:** Nháp

## Why

Tại Cyberk, phần lớn việc chạy test do **AI thực hiện trong trình duyệt thật**, còn QA giữ vai trò thiết kế, giám sát và chịu trách nhiệm cuối cùng. Điều này chỉ hiệu quả khi ba thứ được chuẩn hoá:

1. **Tài liệu test đủ rõ để AI chạy đúng mà không phải đoán.** Một bước mơ hồ sẽ khiến AI dừng lại, chạy sai, hoặc đốt token để chạy lại.
2. **Lần chạy an toàn và có bằng chứng.** AI không bao giờ tự chuyển tiền hay duyệt giao dịch, và mọi kết quả đều có ảnh chụp đi kèm.
3. **Kết quả được biến thành Bug và báo cáo.** Bug có ticket, khách nhận được báo cáo nhất quán, đúng brand.

Quy trình này chia công việc thành **ba giai đoạn nối tiếp**. Mỗi giai đoạn có đầu vào, đầu ra và người chịu trách nhiệm rõ ràng:

| Giai đoạn | Mục tiêu | Đầu ra chính |
|---|---|---|
| **1. SCENARIO** | Phát triển tài liệu test (test case) sẵn sàng cho AI chạy | Test catalogue: các scenario ở trạng thái **Confirmed** |
| **2. RUN** | AI chạy test, phát hiện lỗ hổng, thu thập vấn đề và bằng chứng | Run log: kết quả từng scenario, ảnh, ghi chú |
| **3. REPORT** | Tổng hợp kết quả thành Bug và gửi báo cáo cho khách theo template | Bug trên GitHub, báo cáo nội bộ `.md`, báo cáo khách `.html`/`.pdf` |

## Trigger

- **SCENARIO:** có tính năng mới hoặc thay đổi spec; bắt đầu dự án mới; sau mỗi lần RUN có ghi chú "flow cần cập nhật".
- **RUN:** trước mỗi release; theo lịch regression đã hẹn với khách; sau khi dev báo đã fix lỗi P0/P1 (re-test).
- **REPORT:** ngay sau khi kết thúc một lần RUN.

---

## Flow

```mermaid
flowchart LR
    subgraph S["1 · SCENARIO"]
        S1["📖 Đọc spec\nPRD · Figma · API"] --> S2["✍️ Viết scenario\n(test case)"]
        S2 --> S3["🔍 Review\nPO / Dev"]
        S3 --> S4["🤖 AI dry-run"]
        S4 --> S5["✅ Confirmed"]
    end
    subgraph R["2 · RUN"]
        R1["🧰 Chuẩn bị\nmôi trường · data"] --> R2["🤖 AI chạy\n+ QA làm bước nhạy cảm"]
        R2 --> R3["📸 Thu thập\nkết quả · evidence"]
    end
    subgraph P["3 · REPORT"]
        P1["🐞 Phân loại\nthành Bug"] --> P2["📝 Báo cáo nội bộ"]
        P2 --> P3["📤 Báo cáo khách\n(template)"]
    end
    S5 --> R1
    R3 --> P1
    P3 -.->|"flow cần cập nhật"| S2

    style S5 fill:#69db7c,stroke:#333,color:#000
    style R2 fill:#4dabf7,stroke:#333,color:#fff
    style P1 fill:#ff8787,stroke:#333,color:#fff
    style P3 fill:#9775fa,stroke:#333,color:#fff
```

---

## Roles

| Vai trò | Chịu trách nhiệm |
|---|---|
| **QA Lead** (DRI) | Chốt scope mỗi lần RUN; duyệt scenario lên Confirmed; chịu trách nhiệm chất lượng báo cáo gửi khách |
| **QA engineer** | Viết và bảo trì scenario; chuẩn bị môi trường; **tự làm mọi bước nhạy cảm** trong lần RUN; review kết quả; gán severity; tạo ticket; gửi báo cáo |
| **AI orchestrator** | Lập kế hoạch lần RUN, điều phối runner, đánh giá Pass/Fail theo Expected, viết run log và báo cáo nội bộ, dựng báo cáo khách |
| **AI runner** | Thao tác trên trình duyệt theo từng bước của scenario, mỗi runner một vai trò (ví dụ USER, ADMIN); chụp ảnh bằng chứng |
| **PO** | Xác nhận Expected của scenario khi spec chưa rõ; duyệt verdict và Next steps khi báo cáo có P0/P1 |
| **Developer / Tech Lead** | Trả lời câu hỏi về hành vi hệ thống khi viết scenario; fix bug; xác nhận nguyên nhân lỗi P0/P1 |

---

## Steps

### Giai đoạn 1: SCENARIO (phát triển tài liệu test)

#### 1.1. Đọc nguồn

**Ai làm:** QA · **Đầu ra:** Danh sách hành vi cần kiểm tra · **Timeline:** Khi có spec

- PRD, user story, Figma, API spec của tính năng

#### 1.2. Viết scenario

**Ai làm:** QA · **Đầu ra:** Scenario trạng thái **Draft** · **Timeline:** ≤ 1 ngày / tính năng

- Viết scenario vào test catalogue theo [chuẩn scenario](#chuẩn-một-scenario) (ID, mục tiêu, điều kiện, bước, Expected, check, vai trò, bước nhạy cảm, evidence)

#### 1.3. Review Expected

**Ai làm:** QA + PO/Dev · **Đầu ra:** Expected đã chốt · **Timeline:** ≤ 1 ngày

- Review Expected với PO/Dev cho những điểm spec chưa rõ

#### 1.4. AI dry-run

**Ai làm:** QA + AI · **Đầu ra:** Scenario chạy được từ đầu đến cuối · **Timeline:** Trước lần RUN đầu tiên

- cho AI chạy thử từng scenario mới một lần. Sửa mọi bước AI phải hỏi lại, đoán, hoặc làm sai

#### 1.5. Confirm

**Ai làm:** QA Lead · **Đầu ra:** Scenario **Confirmed** · **Timeline:** ≤ 1 ngày

- QA Lead duyệt, chuyển trạng thái sang **Confirmed**. Chỉ scenario Confirmed mới được đưa vào RUN

### Giai đoạn 2: RUN (chạy test, phát hiện lỗi, thu thập vấn đề)

#### 2.1. Chốt scope

**Ai làm:** QA Lead · **Đầu ra:** Danh sách scenario của lần RUN · **Timeline:** Trước khi chạy

- chọn các scenario Confirmed sẽ chạy (toàn bộ, theo khu vực, hoặc chỉ re-test)

#### 2.2. Chuẩn bị

**Ai làm:** QA · **Đầu ra:** Môi trường sẵn sàng · **Timeline:** ≤ 30 phút

- môi trường (URL user app, admin portal), tài khoản test, dữ liệu ban đầu (ghi lại số dư đầu kỳ), mỗi vai trò một tab trình duyệt; tạo thư mục lần chạy `<client>-<yyyy-mm-dd>/`

#### 2.3. Chạy

**Ai làm:** AI + QA · **Đầu ra:** Kết quả từng scenario · **Timeline:** Theo lần RUN

- orchestrator chia scenario thành các block, runner thao tác. Khi tới **bước nhạy cảm**, runner dừng và QA tự làm

#### 2.4. Thu thập

**Ai làm:** AI · **Đầu ra:** Run log + ảnh · **Timeline:** Trong lúc chạy

- với mỗi scenario ghi Actual, kết quả từng check, 1–4 ảnh (khoanh vùng phần tử được kiểm tra), ghi chú; ghi token và thời gian chạy

#### 2.5. Xử lý bất thường

**Ai làm:** AI + QA · **Đầu ra:** Kết quả cuối của từng scenario · **Timeline:** Ngay khi xảy ra

- Xử lý bất thường theo [Exceptions](#exceptions): chạy lại khi flow lệch, đánh dấu Blocked khi môi trường lỗi, **dừng và báo ngay** khi gặp P0

#### 2.6. Khoá kết quả

**Ai làm:** QA · **Đầu ra:** Run log đã khoá · **Timeline:** ≤ 30 phút sau khi chạy xong

- QA soát nhanh run log: đủ scenario, đủ ảnh, không ảnh nào lộ dữ liệu nhạy cảm

### Giai đoạn 3: REPORT (tổng hợp thành Bug, báo cáo khách)

#### 3.1. Phân loại thành Bug

**Ai làm:** AI đề xuất, QA chốt · **Đầu ra:** Issues register · **Timeline:** ≤ 1 giờ

- mỗi Fail → một issue; mỗi Observation đáng báo → một issue. Gán mã `<CODE>-NN` và severity theo [sổ tay severity](../qa-bugs-handling/bug-severity-sla-handbook.md)

#### 3.2. Log bug

**Ai làm:** QA · **Đầu ra:** Ticket GitHub · **Timeline:** Ngay sau 3.1

- tạo GitHub issue cho mọi P0/P1 (và P2/P3 nếu dự án yêu cầu) theo [quy trình log bug](../qa-bugs-logs/qa-bugs-logs-process.md); alert P0/P1 theo [quy trình xử lý bug](../qa-bugs-handling/bug-handling-process.md)

#### 3.3. Báo cáo nội bộ

**Ai làm:** AI · **Đầu ra:** File `.md` · **Timeline:** ≤ 1 giờ sau khi chạy xong

- `<Client> QA Report <date> (internal).md`, gồm kết quả, issues, token, chi phí, sự cố, bài học, flow cần cập nhật

#### 3.4. Báo cáo khách

**Ai làm:** AI + QA · **Đầu ra:** `.html` + `.pdf` · **Timeline:** ≤ 1 giờ

- dựng `.html` từ [template](https://github.com/cyberk-io/gitbook/blob/main/06-qa/qa-bugs-report/template/template.html) theo [theme.md](../qa-bugs-report/template/theme.md); xuất `.pdf`

#### 3.5. Kiểm tra & duyệt

**Ai làm:** QA + PO · **Đầu ra:** Báo cáo được duyệt · **Timeline:** Trong ngày

- chạy checklist của theme; PO duyệt verdict và Next steps nếu có P0/P1

#### 3.6. Gửi khách

**Ai làm:** QA · **Đầu ra:** Khách nhận báo cáo · **Timeline:** ≤ 1 ngày làm việc sau lần RUN

- Gửi khách qua team chat chung, kèm tin nhắn tóm tắt

#### 3.7. Đóng vòng

**Ai làm:** QA · **Đầu ra:** Scenario được cập nhật; lịch re-test · **Timeline:** Trong tuần

- đưa "flow cần cập nhật" về giai đoạn SCENARIO; lên lịch re-test các fix

Chi tiết cách viết và trình bày báo cáo: [qa-bugs-report/](../qa-bugs-report/qa-bugs-report-handbook.md).

---

## Chuẩn một scenario

Một scenario tốt là scenario **AI chạy được mà không phải hỏi lại**. Mỗi scenario trong test catalogue có đủ các trường sau:

| Trường | Nội dung | Ví dụ |
|---|---|---|
| **ID** | `SC-NNN`, không tái sử dụng | SC-061 |
| **Area / Feature** | Khu vực sản phẩm | Wallet / Withdraw |
| **Goal** | Một câu "Verify that …" | Verify successful withdrawal to a Verified bank account; balance is deducted immediately. |
| **Preconditions / Setup** | Trạng thái cần có trước khi chạy, kèm điều kiện được phép bỏ qua | Có ít nhất USD 10; có 1 tài khoản ngân hàng VERIFIED |
| **Test data** | Giá trị cụ thể, không viết "một số tiền bất kỳ" | Amount: USD 10.00 |
| **Roles** | Vai trò nào chạy bước nào | USER; ADMIN |
| **Steps** | Đánh số, mỗi bước một thao tác, dùng **đúng nhãn trên giao diện** | 1. Wallet › Withdraw 2. Chọn USD … |
| **Sensitive steps** 🔒 | Các bước **chỉ QA làm** | Tick Terms + Confirm withdrawal |
| **Expected** | Kết quả mong đợi, đo được | Row PENDING APPROVAL; USD giảm đúng 10.00 ngay |
| **Checks** | 3–6 điều kiện Pass/Fail cụ thể | After = Before − 10 |
| **Evidence** | Ảnh cần chụp, và vùng cần khoanh | Review step; transaction row |
| **Status** | Draft → Confirmed → Deprecated | Confirmed |

**Viết cho AI:**
- Dùng **đúng chữ trên giao diện** ("By Quantity", không viết "By Weight" nếu app đã đổi). Lệch chữ là nguyên nhân số một khiến AI dừng lại.
- Không viết điều kiện phụ thuộc thời gian mà không giải thích (ví dụ lời chào "Good Evening" thay đổi theo giờ).
- Expected phải **so được**: số, trạng thái, thông báo nguyên văn. Tránh "hiển thị đúng", "hoạt động bình thường".
- Ghi rõ màn hình khác nhau trên cửa sổ hẹp (ví dụ Log Out nằm trong menu More).

---

## Rules

| Quy tắc | Lý do |
|---|---|
| **Chỉ chạy scenario Confirmed** | Scenario chưa dry-run sẽ làm hỏng lần RUN và tốn token chạy lại |
| **AI không bao giờ tự làm bước nhạy cảm:** chuyển tiền, nạp/rút, admin approve/reject/create, nhập số tài khoản ngân hàng, mật khẩu, mã đăng nhập | Bảo vệ tiền và dữ liệu thật; QA chịu trách nhiệm mọi thao tác có hậu quả |
| **Mọi kết quả phải có bằng chứng.** Không có ảnh thì ghi rõ lý do | Khách và dev cần thấy, không chỉ đọc |
| **Kết quả chỉ có Pass / Fail / Blocked.** Điểm lạ ở scenario Pass là *Observation*, không phải Fail | Tổng số luôn khớp, khách không bị nhầm |
| **Flow lệch giao diện ≠ bug.** Cập nhật scenario, chạy lại, ghi 🔧 vào báo cáo nội bộ | Tránh báo nhầm lỗi cho khách |
| **Gặp P0 thì dừng RUN và báo ngay**, không đợi báo cáo | P0 có SLA 30 phút, báo cáo thì chậm hơn nhiều |
| **P0/P1 phải có ticket trước khi gửi báo cáo** | Khách sẽ hỏi "khi nào fix"; câu trả lời phải truy vết được |
| **Báo cáo khách luôn làm từ báo cáo nội bộ, theo template** | Một nguồn sự thật; mọi báo cáo nhất quán và đúng brand |
| **Không đưa thông tin nội bộ ra báo cáo khách:** token, chi phí, tên model, runner, sự cố khi chạy | Khách mua kết quả chất lượng, không mua chi tiết vận hành |

---

## Exceptions

| Tình huống | Hành động |
|---|---|
| AI dừng vì chữ trên giao diện khác scenario | Kiểm tra app: nếu app đổi có chủ đích → sửa scenario, chạy lại, ghi 🔧 "flow to update". Nếu app sai → Fail |
| Runner thao tác nhầm (ví dụ đưa tab lên trước khi QA đang bấm) | Dừng, ghi lại, đưa dữ liệu về trạng thái đúng, chạy lại scenario. Ghi vào Run notes 🔒 |
| Phiên đăng nhập hết hạn giữa chừng | Đăng nhập lại (QA nhập mã), chạy lại scenario từ đầu |
| Môi trường lỗi / không truy cập được | Đánh dấu **Blocked**, ghi lý do; không tính là Fail |
| Phát hiện lỗi **P0** (mất tiền, mất dữ liệu, hệ thống chết) | Dừng RUN, báo ngay theo [quy trình xử lý bug](../qa-bugs-handling/bug-handling-process.md) (gọi Dev + PO + Tech Lead) |
| Ảnh chụp lộ số tài khoản đầy đủ, OTP, mật khẩu | Không đưa vào báo cáo khách; nếu việc lộ là lỗi của app → issue P1 |
| Một bước cần kiểm tra email/SMS mà AI không xem được | Đánh dấu check đó **Pending**, QA kiểm tra tay và cập nhật trước khi gửi báo cáo |
| Runner chạy chậm dần, tốn token (bộ nhớ dài) | Khởi động lại runner sau mỗi block nặng |

---

## Checklist

**SCENARIO**
- [ ] Mỗi scenario có đủ trường theo [chuẩn](#chuẩn-một-scenario)
- [ ] Expected đã được PO/Dev xác nhận khi spec chưa rõ
- [ ] Đã AI dry-run thành công
- [ ] Trạng thái **Confirmed**

**RUN**
- [ ] Scope chỉ gồm scenario Confirmed
- [ ] Đã ghi môi trường, tài khoản, số dư đầu kỳ
- [ ] Mọi bước nhạy cảm do QA làm
- [ ] Mỗi scenario có kết quả Pass / Fail / Blocked và ảnh (hoặc lý do không có ảnh)
- [ ] Ghi đủ token, thời gian, sự cố

**REPORT**
- [ ] Mỗi Fail và Observation đáng báo đều có issue `<CODE>-NN` với severity P0–P3
- [ ] P0/P1 đã có ticket GitHub
- [ ] Báo cáo nội bộ `.md` đã xong
- [ ] Báo cáo khách đạt checklist của [theme.md](../qa-bugs-report/template/theme.md)
- [ ] PO đã duyệt (nếu có P0/P1)
- [ ] Đã gửi khách; "flow cần cập nhật" đã đưa về SCENARIO

---

## Links

- [Báo cáo QA cho khách](../qa-bugs-report/qa-bugs-report-handbook.md): handbook, template, ví dụ
- [Phân loại Severity & SLA](../qa-bugs-handling/bug-severity-sla-handbook.md): P0 → P3
- [Quy trình xử lý bug](../qa-bugs-handling/bug-handling-process.md): alert, assign, verify
- [Quy trình log bug trên GitHub](../qa-bugs-logs/qa-bugs-logs-process.md): format ticket

---
type: qa
tags: [qa-report, client-report, workflow, handbook]
created-date: 2026-12-02
updated-date: 2026-12-08
author: anderson
status: Nháp
---

# Sổ tay viết QA Report cho khách

Một QA report tốt giúp khách trả lời được ba câu trong 2 phút: **bản build này có release được không? Lỗi nào phải sửa? Cyberk sẽ làm gì tiếp?** Một report sơ sài, lộ chi phí nội bộ, dùng thuật ngữ test hoặc trình bày lộn xộn sẽ làm khách mất niềm tin vào chính chất lượng mà mình đang báo cáo.

Cẩm nang này hướng dẫn bạn đi hết một vòng: chạy test xong → viết báo cáo nội bộ → biến nó thành báo cáo cho khách → kiểm tra → gửi đi.

**Owner (DRI):** QA Lead

**Tài liệu đi kèm:**
- [template/theme.md](./template/theme.md): chuẩn trình bày (màu, bố cục, giới hạn chữ, quy tắc ẩn thông tin)
- [template/template.html](https://github.com/cyberk-io/gitbook/blob/main/06-qa/qa-bugs-report/template/template.html): file mẫu, copy ra để làm
- [example/](./example/helios-qa-report-2026-12-01.md): báo cáo Helios 1–2 Dec 2026 đã hoàn chỉnh. Khi không chắc, làm giống file này.

---

## Why

Mỗi lần chạy regression, Cyberk tạo ra rất nhiều dữ liệu: kết quả từng scenario, ảnh chụp, log của AI runner, chi phí token, những lần chạy lại. Phần lớn chỉ có ích cho **chúng ta**. Khách chỉ cần biết **kết quả, rủi ro và bước tiếp theo**.

Vì vậy mỗi lần chạy luôn có **hai bản từ một nguồn**:

| Bản | Định dạng | Dành cho | Chứa |
|---|---|---|---|
| **Nội bộ** | Markdown `(internal).md` | Cyberk, AI | Mọi thứ: kết quả, token, chi phí, ai làm gì, sự cố, bài học |
| **Khách** | HTML → PDF | Khách hàng | Kết quả, lỗi, bằng chứng, đề xuất, theo đúng brand Cyberk |

Bản nội bộ là **nguồn sự thật**. Bản cho khách luôn được làm **từ** bản nội bộ, không bao giờ viết riêng.

## Trigger

- Ngay sau khi kết thúc một lần chạy test (regression, smoke, release check) có kết quả cần báo cho khách.
- Khi khách yêu cầu báo cáo tình trạng chất lượng của một bản build.

---

## Flow

```mermaid
flowchart LR
    A["🧪 Chạy test\n+ chụp evidence"] --> B["📝 AI viết\nbáo cáo nội bộ (MD)"]
    B --> C["🔍 QA review\nseverity · ticket"]
    C --> D["🎨 AI dựng\nbáo cáo khách (HTML)"]
    D --> E["✅ QA kiểm tra\nchecklist + PDF"]
    E --> F{"Có P0/P1?"}
    F -->|"Có"| G["👤 PO duyệt\nverdict + Next steps"]
    F -->|"Không"| H["📤 Xuất PDF\n& gửi khách"]
    G --> H
    H --> I["🔁 Theo dõi fix\n& lên lịch re-test"]

    style A fill:#4dabf7,stroke:#333,color:#fff
    style B fill:#adb5bd,stroke:#333,color:#000
    style C fill:#ffd43b,stroke:#333,color:#000
    style D fill:#b197fc,stroke:#333,color:#fff
    style E fill:#69db7c,stroke:#333,color:#000
    style F fill:#ffa94d,stroke:#333,color:#000
    style G fill:#ff8787,stroke:#333,color:#fff
    style H fill:#9775fa,stroke:#333,color:#fff
    style I fill:#74c0fc,stroke:#333,color:#000
```

---

## Roles

| Vai trò | Chịu trách nhiệm |
|---|---|
| **QA engineer** | Chuẩn bị lần chạy; tự làm các bước nhạy cảm (chuyển tiền, admin approve/reject, nhập số tài khoản, mã đăng nhập); review báo cáo nội bộ; gán severity cuối cùng; tạo ticket P0/P1; chạy checklist; gửi khách |
| **AI (orchestrator)** | Chạy scenario, chụp evidence; viết báo cáo nội bộ; dựng báo cáo khách từ template |
| **PO** | Duyệt verdict và trang Next steps khi có P0/P1; trả lời các câu hỏi "khách cần quyết định gì" |
| **Tech Lead** | Xác nhận nguyên nhân / mức ảnh hưởng của lỗi P0/P1 khi cần |

---

## Steps

### 1. Chuẩn bị

**Ai làm:** QA · **Đầu ra:** Thư mục lần chạy, danh sách scenario · **Timeline:** Trước khi chạy

- chốt scope (scenario nào), môi trường, tài khoản test; tạo thư mục `qa-bugs-report/<client>-<yyyy-mm-dd>/`

### 2. Chạy test

**Ai làm:** AI + QA · **Đầu ra:** Kết quả thô + ảnh chụp · **Timeline:** Theo lần chạy

- AI chạy, QA tự làm các bước nhạy cảm. Mỗi scenario: Expected, Actual, các check, 1–4 ảnh

### 3. Viết báo cáo nội bộ

**Ai làm:** AI · **Đầu ra:** `<Client> QA Report <date> (internal).md` · **Timeline:** ≤ 1 giờ sau khi chạy xong

- Viết báo cáo nội bộ theo cấu trúc ở [theme.md §3](./template/theme.md)

### 4. Review nội bộ

**Ai làm:** QA · **Đầu ra:** MD đã chốt · **Timeline:** ≤ 30 phút

- soát severity theo [sổ tay severity](../qa-bugs-handling/bug-severity-sla-handbook.md); tạo ticket GitHub cho P0/P1 theo [quy trình log bug](../qa-bugs-logs/qa-bugs-logs-process.md); sửa câu Actual cho dễ hiểu

### 5. Dựng báo cáo khách

**Ai làm:** AI · **Đầu ra:** `<Client> QA Report <date>.html` · **Timeline:** ≤ 30 phút

- copy `template.html`, điền nội dung từ MD, nhúng ảnh, đặt tổng số trang

### 6. Kiểm tra

**Ai làm:** QA · **Đầu ra:** Báo cáo sạch, PDF · **Timeline:** ≤ 20 phút

- chạy [checklist theme.md §10](./template/theme.md); xuất PDF và xem từng trang

### 7. Duyệt

**Ai làm:** PO · **Đầu ra:** Đồng ý gửi · **Timeline:** Trong ngày

- (chỉ khi có P0/P1): verdict ở Executive summary và trang Next steps

### 8. Gửi khách

**Ai làm:** QA · **Đầu ra:** Tin nhắn đã gửi · **Timeline:** Trong vòng 1 ngày làm việc sau lần chạy

- gửi PDF (hoặc file HTML) vào team chat của khách, kèm tin nhắn tóm tắt

### 9. Theo dõi

**Ai làm:** QA · **Đầu ra:** Lần chạy tiếp theo · **Timeline:** Theo SLA từng severity

- re-test các fix; ghi bài học vào Run notes 🔒 của lần sau

---

## Bước 3: Viết báo cáo nội bộ (Markdown)

Viết **đầy đủ, thật thà**, vì người đọc là chính chúng ta. Đánh dấu rõ phần nào không được ra ngoài:

- Mục hoặc trường có `🔒` (Run cost, Run notes, Roles, Raw log…) → **chỉ nội bộ**.
- Check bắt đầu bằng `🔧` (ghi chú cho người test, ví dụ "flow cần cập nhật") → **chỉ nội bộ**.

Ngay trong bước này, viết luôn những phần **khách sẽ đọc**: câu verdict, 3 key findings, Next steps, câu Actual bằng lời cho khách. Như vậy bước 5 chỉ còn là chép sang.

> **Mẹo:** câu **Actual** viết cho khách, còn lời văn thô của runner để ở **Raw log 🔒**.
> ❌ "Tester typed username, password and code. Code screen: …"
> ✅ "Valid credentials entered. Code screen “Verify Your Sign-in” appears, code sent to d***g@gmail.com…"

## Bước 4: Review: ba câu QA phải tự hỏi

1. **Severity có đúng sổ tay không?** Lỗi privacy và bảo mật **luôn ít nhất P1**. Sai số tiền hoặc sai dữ liệu hiển thị là P1.
2. **P0/P1 đã có ticket chưa?** Khách sẽ hỏi "đã fix chưa". Chưa có ticket thì tạo ngay, đừng để báo cáo đi trước ticket.
3. **Một người không làm test có hiểu không?** Đọc lại 3 key findings và Next steps như thể bạn là PO của khách.

## Bước 5: Dựng báo cáo cho khách

1. Copy `template/template.html` vào thư mục lần chạy, đổi tên thành `<Client> QA Report <YYYY-MM-DD>.html`.
2. **Không đụng** khối `<style>` và khối `<svg>` ở đầu file. Làm việc từ dòng `CONTENT START`.
3. Đi theo thứ tự trang ở [theme.md §5](./template/theme.md): bìa → executive summary → key findings → issues → defect detail → next steps → index → từng scenario → test approach → trang cuối. Template có sẵn mẫu cho từng loại trang.
4. **Nhúng ảnh:** khi soạn, ghi đường dẫn file ảnh thật vào `src`, ví dụ `src="shots/SC-124-01.jpg"`. Khi xong, chạy lệnh dưới đây một lần trong thư mục lần chạy để đổi mọi ảnh thành dữ liệu nằm trong file:

   ```bash
   python3 - "<Client> QA Report <YYYY-MM-DD>.html" <<'EOF'
   import base64, re, sys, pathlib
   p = pathlib.Path(sys.argv[1]); s = p.read_text()
   def emb(m):
       f = p.parent / m.group(1)
       mime = 'image/png' if f.suffix.lower() == '.png' else 'image/jpeg'
       return f'src="data:{mime};base64,{base64.b64encode(f.read_bytes()).decode()}"'
   p.write_text(re.sub(r'src="(?!data:|https?:)([^"]+)"', emb, s))
   EOF
   ```

   Sau bước này file `.html` không còn cần thư mục ảnh nữa. Có thể gửi riêng file đó.
5. **Đặt tổng số trang:** đếm số `<section class="page">` rồi sửa `<body style="--pages:'NN'">`.

## Bước 6: Kiểm tra

Chạy hết [checklist ở theme.md §10](./template/theme.md). Ba lỗi hay gặp nhất:

| Lỗi | Cách phát hiện | Cách sửa |
|---|---|---|
| Lộ thông tin nội bộ | Cmd+F `token`, `runner`, `tester`, `flow`, `🔒`, `🔧` | Xoá hoặc viết lại theo theme.md §4 |
| Chữ bị cắt ở chân trang | Xem PDF từng trang | Rút gọn theo giới hạn ở theme.md §4.3. Không thu nhỏ font |
| Số liệu không khớp | Pass + Fail + Blocked ≠ Run; KPI khác scenario index | Đếm lại từ MD |

**Xuất PDF:** mở file bằng Chrome → `Cmd + P` → Save as PDF → Margins **None** → bật **Background graphics**. Khổ A4 ngang đã đặt sẵn. Mở file khi **có mạng**, để font Satoshi tải về được.

## Bước 8: Gửi khách

Gửi trong team chat chung với khách. Tin nhắn ngắn, nói kết quả trước, đính kèm PDF:

```text
Hi <tên>, here is the QA report for <app> (<run dates>).

Result: 26 of 27 scenarios passed.
Needs fixing before release:
• GLD-01 (P1) EUR balance differs between Dashboard and Wallet
• GLD-02 (P1) full bank account number shown in transaction history

Decisions we need from you: GLD-03 and GLD-07 (see page 06).
We will re-test as soon as the fixes are deployed.
```

- Nêu tối đa 3 lỗi trong tin nhắn. Phần còn lại để trong báo cáo.
- Không dán bảng hoặc ảnh vào tin nhắn. Mọi chi tiết đã có trong PDF.
- **Không bao giờ** gửi file `(internal).md`.

---

## Câu hỏi thường gặp

**Lỗi đã biết từ lần trước, chưa sửa, có đưa vào không?**
Có. Ghi "First seen on <ngày> and still open". Nếu đã hết lỗi thì ghi vào dòng *Verified this run*.

**Scenario Pass nhưng có điểm lạ thì sao?**
Giữ kết quả Pass, thêm một check `⚠️` và một issue P2/P3 trong register. Đó là *Observation*, không phải Fail.

**Ảnh có số tài khoản đầy đủ, mã OTP, mật khẩu?**
Không đưa vào báo cáo. Ghi một dòng ở Test approach → Privacy. Nếu chính việc lộ thông tin đó là lỗi, tạo issue P1.

**Không có ảnh cho một scenario?**
Dùng mẫu trang "no screenshot" trong template. Ghi lý do ở Run notes 🔒 để lần sau rút kinh nghiệm.

**Khách muốn file chỉnh được?**
Gửi file `.html`. File này tự chứa mọi thứ, mở bằng trình duyệt nào cũng được.

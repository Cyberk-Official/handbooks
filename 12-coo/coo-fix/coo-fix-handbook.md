---
type: delivery
tags: [handbook, project-management, workflow]
created-date: 2026-11-30
updated-date: 2026-11-30
author: neo
status: Nháp
---

# FIX — Handbook

**Người chịu trách nhiệm:** COO
**Cập nhật lần cuối:** 2026-11-30
**Trạng thái:** Nháp

Handbook của Cyberk phần lớn mới được viết, chưa được dùng đủ lâu để biết chỗ nào chưa ổn. Bạn là người đứng gần team nhất mỗi ngày, nên bạn là người thấy rõ nhất chỗ quy trình vướng. Trang này giúp bạn đi qua ba bước của [quy trình FIX](./coo-fix-process.md): **FIX** sửa handbook, **DISCUSS** thống nhất với Anderson, **DEPLOY** đưa quy trình mới xuống các team.

---

## FIX — Khi nào nên sửa handbook, khi nào chỉ nhắc team?

Hỏi **vì sao** team làm khác quy trình, rồi xếp vào một trong ba trường hợp ở [cẩm nang báo cáo](../coo-report/coo-report-handbook.md#thấy-team-làm-khác-quy-trình-thì-viết-gì). Chỉ hai trường hợp cần sửa handbook: **quy trình còn hở** và **team làm tốt hơn**. Trường hợp **team chưa làm đúng** thì nhắc và kèm cặp ở WATCH.

**❌ Cách tồi:**

```
PO Koto quên bôi đỏ task Doing quá 2 ngày
→ Viết lại quy trình bôi đỏ cho rõ hơn.
```

Tại sao tồi: quy trình đã rõ, PO chỉ quên. Viết lại quy trình không giúp PO nhớ hơn — chỉ làm handbook dài thêm.

**✅ Cách tốt:**

```
PO Koto quên bôi đỏ task → nhắc PO ngay trong buổi họp, không sửa handbook.
3/3 PO đều thêm phần tiến độ tổng vào Daily Report dù quy trình không yêu cầu
→ Sửa handbook: Daily Report thêm dòng tiến độ tổng ở đầu.
```

Tại sao tốt: một người quên là chuyện của người đó. Cả ba người cùng làm khác là quy trình đang thiếu.

---

## FIX — Sửa thế nào để lỗi không lặp lại? *(Poka-yoke)*

> Kinh nghiệm này dành cho cả **COO và CEO** — áp dụng mỗi khi thiết kế quy trình mới hoặc sửa quy trình.

**Poka-yoke** (ポカヨケ) là ý tưởng **chống sai lỗi** của Toyota. Thay vì dặn công nhân *"cẩn thận đừng lắp ngược"*, Toyota thiết kế linh kiện sao cho **không thể lắp ngược được**. Gốc của nó là một sự thật đơn giản: **con người luôn quên**, nhất là khi bận — và người mới vào sẽ sai đúng chỗ người cũ đã sai.

Vì vậy, trước khi viết một quy tắc bắt đầu bằng *"nhớ…"*, *"đừng quên…"*, hỏi: **làm sao để không thể sai?** Đi từ mức mạnh nhất xuống, chỉ dùng mức yếu hơn khi mức mạnh hơn không làm được:

| Mức | Cách làm | Ví dụ ở Cyberk |
|:---:|----------|----------------|
| **1. Bỏ bước** | Bỏ hẳn bước dễ sai, nếu không thật sự cần | Bỏ tab `Backlog` — task không còn chỗ để "nằm chết" |
| **2. Tự động** | Để công cụ làm thay người | Tiêu đề Daily Report dùng công thức ngày tự động |
| **3. Chặn** | Không cho làm sai, hoặc không cho đi tiếp khi sai | Cột Status là dropdown 4 giá trị — không gõ được `Delayed`. GitHub chặn push thẳng vào `main` |
| **4. Báo hiệu** | Sai thì lộ ra ngay, ai nhìn cũng thấy | Task `Doing` quá 2 ngày tự bôi đỏ; ô Estimate trống tự tô vàng. Bảng báo cáo họp BOM: mỗi người có sẵn một dòng của mình cho mỗi buổi |
| **5. Nhắc nhở** | Checklist, thông báo, đào tạo | Checklist cuối trang process, nhắc trong buổi họp |

**❌ Cách tồi:**

```
Hiện tượng: 2/3 board mở sprint mới vẫn giữ tiêu đề tuần cũ.
Sửa: thêm vào checklist "Nhớ đổi tiêu đề Daily Report khi mở sprint mới".

Hiện tượng: board Koto có trạng thái Delayed.
Sửa: thêm quy tắc cứng "Không tự thêm trạng thái".
```

Tại sao tồi: cả hai vẫn dựa vào trí nhớ. Luật nằm trong handbook, còn người làm việc trên Google Sheet — lúc gõ Status, không ai mở handbook ra đọc. Tuần sau lại có người sai.

**✅ Cách tốt:**

```
Hiện tượng: 2/3 board mở sprint mới vẫn giữ tiêu đề tuần cũ.
Sửa: tiêu đề Daily Report trong TEMPLATE dùng công thức ngày tự động (mức 2).

Hiện tượng: board Koto có trạng thái Delayed.
Sửa: cột Status trong TEMPLATE là dropdown 4 giá trị (mức 3). Handbook giữ quy tắc, kèm lý do.
```

Tại sao tốt: không còn gì để quên. Công cụ đảm bảo *làm đúng*, handbook giải thích *vì sao*. Người mới dùng TEMPLATE cũng không thể sai.

**Ví dụ thật — bảng báo cáo họp BOM.** Mỗi buổi họp BOM, bảng báo cáo có sẵn **một dòng cho mỗi người**. Ai cũng có chỗ ghi chú riêng của mình trước buổi họp. Người nào chưa ghi thì ô của họ trống — cả phòng họp đều thấy, mọi người tự nhắc nhau. Vì vậy gần như không ai quên chuẩn bị. Không cần ai đi nhắc từng người: chính cách thiết kế bảng đã làm việc nhắc.

**Khi nào nhắc nhở là đủ?** Khi lỗi mới xảy ra lần đầu, khi bước đó cần con người suy nghĩ *(VD viết phần giải pháp trong Daily Report)*, hoặc khi cách chống sai tốn công hơn cái giá của lỗi. Lỗi đã lặp **từ 2 lần** hoặc ở **từ 2 team** trở lên thì đi lên mức cao hơn.

**Câu hỏi tự kiểm trước khi sửa:**

- [ ] Bước này có thật sự cần không? *(mức 1)*
- [ ] Công cụ *(Google Sheet, GitHub, AI)* có làm thay người được không? *(mức 2)*
- [ ] Có cách nào để không thể làm sai không? *(mức 3)*
- [ ] Nếu vẫn sai, lỗi có tự lộ ra ngay không? *(mức 4)*
- [ ] Người mới vào, ngày đầu tiên, trong lúc bận, có làm đúng được không?

---

## FIX — Ý tưởng sửa lấy từ đâu?

Người làm quy trình mỗi ngày biết chỗ vướng rõ nhất. Thay đổi tốt thường đến từ **những gì team nói và làm**, không phải từ bàn làm việc của COO.

Nơi nên nhìn:

- Buổi họp WATCH: team than phiền gì, bỏ qua bước nào, hỏi đi hỏi lại điều gì
- Tab `Retrospective` trong file Management: team tự ghi điều gì chưa ổn
- File Management: các team tự thêm cột, thêm tab, đổi cách viết — dấu hiệu quy trình đang thiếu

**❌ Cách tồi:**

```
Đọc thấy một công ty khác làm vậy, sửa handbook để áp dụng cho tất cả team.
```

Tại sao tồi: chưa có hiện tượng nào ở Cyberk cho thấy cần thay đổi này. Team phải học thêm một thứ mà không biết để giải quyết vấn đề gì.

**✅ Cách tốt:**

```
Retro Blockwrap 28/11: "Dev phải tự nghĩ design, tài liệu chưa tốt."
→ Kiểm tra: Milestone tuần này có task UX/UI không? Không có
→ Sửa handbook: khi tạo Milestone, PO xác nhận đã có task UX/UI trước buổi Planning.
```

Tại sao tốt: đi từ phản hồi thật của team, kiểm tra lại bằng board, rồi mới sửa.

---

## FIX — Mỗi ngày nên sửa bao nhiêu?

Handbook còn mới, team cũng đang làm quen. Đổi quá nhiều cùng lúc thì team không kịp theo, và không ai biết thay đổi nào có tác dụng.

**❌ Cách tồi:**

```
Hôm nay sửa 9 chỗ trong handbook, từ đổi tên cột đến đổi cách họp Planning.
```

Tại sao tồi: Anderson khó duyệt hết, team khó nhớ hết. Tuần sau không biết cái nào đã giúp được.

**✅ Cách tốt:**

```
Hôm nay sửa 2 chỗ — cả hai đang ảnh hưởng trực tiếp tới khách.
Các ý khác ghi lại, để dành cho những ngày sau.
```

Tại sao tốt: ưu tiên chỗ ảnh hưởng tới khách trước — vì mục tiêu cuối cùng là giao hàng và khách hài lòng.

> **Gợi ý:** tối đa 1–3 thay đổi mỗi ngày.

---

## DISCUSS — Mang thay đổi đi thảo luận thế nào?

Anderson cần hiểu **vì sao** phải đổi trước khi duyệt. Nói theo thứ tự: hiện tượng → thay đổi → kết quả mong đợi. Một hai câu là đủ.

**❌ Cách tồi:**

```
Anh duyệt giúp em mấy chỗ sửa trong handbook board-create nhé.
```

Tại sao tồi: Anderson phải tự mở file, tự đoán vì sao sửa. Mất thời gian, dễ bị gác lại.

**✅ Cách tốt:**

```
2/3 board mở sprint mới vẫn giữ tiêu đề tuần cũ nên PDF gửi khách sai ngày.
Em thêm bước "đổi tên tab và tiêu đề" khi mở sprint. Mong là từ tuần sau PDF đúng ngày.
Anh duyệt nhé?
```

Tại sao tốt: đọc xong là hiểu chuyện gì, sửa gì, để làm gì. Anderson trả lời "Duyệt" được ngay.

---

## DISCUSS — Khi nào nên thử trước?

**Thay đổi nhỏ** — thêm một bước vào checklist, sửa một câu cho rõ — duyệt xong triển khai luôn.

**Thay đổi lớn** — đổi cách làm hằng ngày của nhiều team, thêm cột mới vào board, đổi format báo cáo gửi khách — đề nghị **thử trên 1 team trong 1 tuần**. Thử xong mới biết có thật sự tốt hơn không.

**❌ Cách tồi:**

```
Từ mai mọi board thêm cột Risk.
```

Tại sao tồi: mới chỉ một team thấy cần. Áp cho tất cả ngay thì các team khác phải điền thêm một cột có thể không dùng tới.

**✅ Cách tốt:**

```
Cho Koto dùng thử cột Risk thêm 1 tuần, có ích thì đưa vào chuẩn board.
```

Tại sao tốt: rủi ro nhỏ, có kết quả thật để quyết định.

---

## DEPLOY — Thông báo cho team viết thế nào?

Team không đọc lại cả trang handbook. Họ cần biết **từ bây giờ mình phải làm khác điều gì**.

**❌ Cách tồi:**

```
Handbook đã update, mọi người đọc nhé.
```

Tại sao tồi: không ai biết cái gì đổi, có liên quan tới mình không. Phần lớn sẽ không mở link.

**✅ Cách tốt:**

```
📌 Đã cập nhật handbook: từ sprint sau, khi mở tab sprint mới, PO đổi tên tab và tiêu đề
Daily Report theo đúng tuần. Chi tiết: [link]
```

Tại sao tốt: đọc một dòng là biết ai phải làm gì, từ khi nào.

---

## DEPLOY — Đã triển khai mà team vẫn làm như cũ?

Đừng vội trách team. Có ba khả năng:

1. **Team chưa biết** → thông báo lại, nhắc trong buổi họp WATCH
2. **Team biết nhưng quên** → nhắc và kèm cặp vài ngày đầu
3. **Quy trình mới khó làm** → ghi vào mục Hiện tượng của báo cáo, quay lại FIX với cách đơn giản hơn

**❌ Cách tồi:**

```
Đã thông báo rồi mà Blockwrap vẫn không đổi tiêu đề. Nhắc nhở PO Blockwrap.
```

Tại sao tồi: chưa hỏi vì sao. Có thể bước mới nằm ở chỗ PO không bao giờ đọc tới.

**✅ Cách tốt:**

```
Blockwrap vẫn giữ tiêu đề cũ sau 2 tuần. Hỏi PO: copy tab là thói quen, không nhớ bước đổi tiêu đề.
→ Quay lại FIX: tiêu đề Daily Report trong TEMPLATE dùng ngày tự động, không cần PO nhớ.
```

Tại sao tốt: thay vì bắt người nhớ thêm, sửa quy trình để không cần nhớ.

---

## DEPLOY — Báo kết quả triển khai ra sao?

Kết quả triển khai được báo trong mục **Hiện tượng** của báo cáo cuối ngày. Nói rõ: quy trình nào vừa triển khai, bao nhiêu team đã làm theo, hiện tượng cũ còn không.

**❌ Cách tồi:**

```
- Đã triển khai quy trình mới.
```

Tại sao tồi: không biết quy trình nào, có tác dụng không.

**✅ Cách tốt:**

```
- Bước đổi tiêu đề khi mở sprint (triển khai 01/12): 3/4 board đã đúng tiêu đề tuần này.
  Blockwrap vẫn giữ tiêu đề cũ — đang hỏi lý do.
```

Tại sao tốt: thấy ngay thay đổi có tác dụng tới đâu, chỗ nào còn phải theo dõi.

---

## Links

- [Quy trình FIX](./coo-fix-process.md) — FIX → DISCUSS → DEPLOY
- [Cẩm nang báo cáo](../coo-report/coo-report-handbook.md) — nơi báo kết quả triển khai và thay đổi chờ duyệt
- [Vòng tròn một ngày của COO](../README.md)

# Đưa Handbook lên web — Giải pháp VitePress + Cloudflare

**Người chịu trách nhiệm:** Anderson
**Trạng thái:** Nháp — đang thực hiện

## Why

Handbook hiện là ~180 file Markdown trong repo `cyberk-io/gitbook`. Đọc trên GitHub thì khó: không có menu, sơ đồ Mermaid lúc hiện lúc không, không tìm kiếm được. GitBook thì phải trả phí.

Mục tiêu: **một trang web công khai, giống [GitLab Handbook](https://handbook.gitlab.com/)** — ai cũng đọc được, ai cũng đề xuất sửa được qua Pull Request, và web tự cập nhật mỗi khi merge.

## Quyết định đã chốt

| Chủ đề | Quyết định | Lý do |
|---|---|---|
| Công cụ | **VitePress** (mã nguồn mở, MIT) | Đọc thẳng Markdown, không phải di chuyển file nào. Nhanh, có search sẵn |
| Hosting | **Cloudflare Workers Static Assets** (miễn phí) | Cloudflare khuyến nghị cho dự án mới; Pages vẫn dùng được nhưng tính năng mới dồn về Workers |
| Quyền xem | **Công khai toàn bộ** | Như GitLab. Phần nhạy cảm đã dọn ở bước CLEAN |
| Lịch sử Git | **Giữ nguyên** repo hiện tại | Không tạo repo mới |
| Domain | Trước mắt dùng link miễn phí `*.workers.dev`, **gắn domain sau** | Domain chưa quản lý trên Cloudflare |
| PDF, HTML | **Không đưa lên web** | Chỉ tập trung vào Markdown |
| Ngôn ngữ | Tiếng Việt | |

Không chọn:
- **Material for MkDocs** — đã hết hạn bảo trì (5/11/2026).
- **Docusaurus** — mạnh nhưng nặng hơn nhu cầu (React, versioning).
- **GitBook** — trả phí.

---

## Flow

```mermaid
flowchart LR
    A["CLEAN"] --> B["BUILD"]
    B --> C["DEPLOY"]
    C --> D["DOMAIN"]

    style A fill:#69db7c,stroke:#333,color:#000
    style B fill:#ffa94d,stroke:#333,color:#fff
    style C fill:#4dabf7,stroke:#333,color:#fff
    style D fill:#9775fa,stroke:#333,color:#fff
```

| Bước | Trạng thái |
|---|---|
| CLEAN | ✅ Xong |
| BUILD | ⏳ Đang làm — đã có cấu hình, build thử **thành công** (17 giây, 0 link chết) |
| DEPLOY | Chờ BUILD |
| DOMAIN | Làm sau |

---

## Bước 1: CLEAN — Dọn nội dung trước khi công khai ✅

| Việc | Kết quả |
|---|---|
| Bỏ mẹo làm tròn 10–15% và giảm giá 50% ở Feature Request | Mọi số giờ tính đúng đơn giá chuẩn `$25/giờ` |
| Đổi tên khách & dự án thật | Jon → **David**, Koto/Gauld → **Helios**, RIZ → Orion, Precept → Vega, Blockwrap → Lyra, … URL staging thật → `*.helios.example` |
| Sửa link hỏng | 70 → **0**, kiểm theo đúng luật của VitePress: không link ra ngoài repo, không link tới folder thiếu README, không link tới `.html`/`.pdf` (chuyển sang bản trên GitHub) |
| Đổi link wiki `[[ ]]` | 6 → **0** |
| Chuẩn hoá metadata | `created:`/`updated:` → `created-date:`/`updated-date:` (32 file) |
| Bỏ thông tin cụ thể dễ lệch | Bảng "Đặt tên Board" có tên dự án mẫu |
| Bỏ README con ít thông tin | 40 README ở folder chủ đề → bỏ. Chỉ giữ README tổng của mỗi mảng; link cũ chuyển sang trang Process của chủ đề. Playbook đã ghi lại quy tắc này |
| Cây thư mục trong README gốc | Viết lại cho khớp thực tế (thêm 00, 09, 10, 11, 13, 14 và các folder con còn thiếu) |
| Rác | `.DS_Store` gỡ khỏi Git, thêm vào `.gitignore` |

**Còn chờ quyết:**
- [ ] Bảng portfolio ở `09-sales` (Kenanga, Aethir, Alchemy…) — case study thật đã công bố, có link báo chí. Giữ hay đổi?
- [ ] Case study **KOTO** ở `08-media` — đang dùng trong video marketing. Giữ hay đổi?

---

## Bước 2: BUILD — Dựng VitePress ngay trong repo

### 2.1. Cấu trúc thêm vào repo

Không di chuyển file Markdown nào. Chỉ thêm:

```
handbook/
├── .vitepress/
│   ├── config.mts          ← cấu hình site
│   ├── sidebar.mts         ← tự sinh menu từ folder
│   └── theme/
│       ├── index.ts        ← giữ theme mặc định, thêm màu Cyberk
│       └── custom.css
├── package.json            ← vitepress, vitepress-plugin-mermaid, mermaid
├── wrangler.jsonc          ← cấu hình deploy Cloudflare
└── (toàn bộ folder 00-account … 14-contract-dev giữ nguyên)
```

### 2.2. Các tính năng

| Tính năng | Cách làm |
|---|---|
| **Trang chủ** | `README.md` gốc. README tổng của mỗi mảng thành trang đầu của mảng đó (rewrite `README.md` → `index.md` khi build, không đổi tên file thật). Folder chủ đề không có README |
| **Menu trái** | Tự sinh: mỗi folder số (`00-account` → `14-contract-dev`) là một nhóm, xếp theo số. Tên mục lấy từ tiêu đề `#` của từng trang; tên folder chủ đề lấy từ tiêu đề trang Process (bỏ phần sau "—"). Thêm trang mới không phải sửa cấu hình |
| **Menu trên** | Vài lối tắt theo vai trò: Cyberk Way · Developer · PO · QA · HR |
| **Mục lục bên phải** | Tự sinh từ các tiêu đề `##`, `###` trong trang |
| **Sơ đồ** | `vitepress-plugin-mermaid` → 38 Flow hiển thị đúng, có cả dark mode |
| **Tìm kiếm** | Search cục bộ có sẵn của VitePress — không cần dịch vụ ngoài, tìm được tiếng Việt |
| **Đề xuất sửa** | Nút *"Đề xuất sửa trang này"* → mở file trên GitHub → Pull Request. Đúng [quy trình đóng góp](./02-about-handbook/contributing-process.md) |
| **Cập nhật lần cuối** | Lấy tự động từ Git, không phải ghi tay |
| **Giao diện tiếng Việt** | "Trên trang này", "Trang trước / Trang sau", "Tìm kiếm"… |
| **Loại khỏi web** | `node_modules/`, `solution.md`, `metadata.md`, `workflow/`. File PDF/HTML không lên web, link tới chúng mở bản trên GitHub. Các folder `*-ai-instruction/` **vẫn lên web** (vì có trang link tới) nhưng không hiện trên menu |

### 2.3. Phác thảo cấu hình

> Bản phác thảo để hình dung. Mình sẽ chỉnh khi chạy thử thật ở bước BUILD.

```ts
// .vitepress/config.mts
import { defineConfig } from 'vitepress'
import { withMermaid } from 'vitepress-plugin-mermaid'
import { sidebar } from './sidebar'

export default withMermaid(defineConfig({
  lang: 'vi-VN',
  title: 'Cyberk Handbook',
  description: 'Cách Cyberk làm việc',
  cleanUrls: true,
  lastUpdated: true,
  srcExclude: ['**/node_modules/**', 'solution.md', 'metadata.md', 'workflow/**'],
  rewrites: { /* README.md → index.md cho mọi folder */ },
  themeConfig: {
    sidebar,
    search: { provider: 'local' },
    outline: { level: [2, 3], label: 'Trên trang này' },
    editLink: {
      pattern: 'https://github.com/cyberk-io/gitbook/edit/main/:path',
      text: 'Đề xuất sửa trang này',
    },
    lastUpdated: { text: 'Cập nhật lần cuối' },
    docFooter: { prev: 'Trang trước', next: 'Trang sau' },
  },
}))
```

```jsonc
// wrangler.jsonc — chỉ phục vụ file tĩnh, không có code server
{
  "name": "cyberk-handbook",
  "compatibility_date": "2026-12-01",
  "assets": { "directory": ".vitepress/dist" }
}
```

### 2.4. Việc làm ở bước BUILD

| # | Việc | Ai |
|---|---|---|
| 1 | Thêm `package.json`, cài VitePress + plugin Mermaid | Claude |
| 2 | Viết `config.mts`, `sidebar.mts`, theme | Claude |
| 3 | Build thử, sửa trang nào lỗi hiển thị (Mermaid, bảng, link) | Claude |
| 4 | Chụp màn hình trang chủ, một trang Process, một trang Handbook, ô tìm kiếm | Claude |
| 5 | **Duyệt giao diện** | Anderson |

Kiểm tra trước khi sang DEPLOY:
- [x] `npm run docs:build` chạy không lỗi — VitePress dừng build nếu có link chết, nên build qua = 0 link chết
- [ ] Các trang `01-cyberk-way` có tiêu đề `#` (hiện menu đang hiện tên file không dấu, VD "0.1 Loi Noi Dau")
- [ ] Xoá folder lỗi thời `04-developer/dev-task-add/dev-tasks-logs-ai-instruction/`
- [ ] Menu đủ 15 nhóm, đúng thứ tự
- [ ] Mermaid hiện đúng ở mọi trang Process
- [ ] Tìm "Daily Report" ra đúng trang Internal Daily
- [ ] Nút "Đề xuất sửa" mở đúng file trên GitHub

---

## Bước 3: DEPLOY — Lên Cloudflare, có link golive

Phần này cần tài khoản của Cyberk, nên **Anderson làm**, Claude hướng dẫn từng màn hình.

| # | Việc | Ai |
|---|---|---|
| 1 | Tạo tài khoản Cloudflare (miễn phí) nếu chưa có | Anderson |
| 2 | *Workers & Pages → Create → Import a repository* → chọn `cyberk-io/gitbook`, nhánh `main` | Anderson |
| 3 | Build command: `npm run docs:build` · Deploy command: `npx wrangler deploy` | Anderson |
| 4 | Lần build đầu xong → có link dạng `cyberk-handbook.<tài-khoản>.workers.dev` | Cloudflare |
| 5 | Mở link, đọc thử vài trang, gửi link cho team | Anderson |

Từ đây, luồng cập nhật:

```
Mở PR → review → merge vào main → Cloudflare tự build → web cập nhật trong ~1–2 phút
```

---

## Bước 4: DOMAIN — Gắn tên miền (làm sau)

| # | Việc |
|---|---|
| 1 | Chọn domain, VD `handbook.cyberk.io` |
| 2 | Đưa DNS của `cyberk.io` về Cloudflare, hoặc thêm bản ghi CNAME trỏ về Workers |
| 3 | Trong Worker → *Settings → Domains & Routes* → thêm custom domain |
| 4 | Cập nhật link trong README, [quy trình đóng góp](./02-about-handbook/contributing-process.md) |

---

## Chi phí

| Hạng mục | Chi phí |
|---|---|
| VitePress, plugin Mermaid | $0 — mã nguồn mở |
| Cloudflare Workers Static Assets | $0 — request tới file tĩnh không tính phí |
| Link `*.workers.dev` | $0 |
| Domain riêng | Theo giá domain hiện có |

---

## Rủi ro & cách xử lý

| Rủi ro | Xử lý |
|---|---|
| Ai đó viết thông tin nhạy cảm vào handbook sau này | Thêm 1 dòng vào checklist Phần 4 của Playbook: *"Không có tên khách thật, giá đàm phán, URL nội bộ"*. Reviewer PR kiểm |
| Link hỏng lại khi chuyển folder | VitePress báo link chết lúc build → build fail → biết ngay trước khi lên web |
| Sơ đồ Mermaid viết sai cú pháp | Hiện lỗi ngay trên trang khi chạy thử; sửa trong PR |
| File PDF/HTML bị link tới nhưng không lên web | Link sang bản trên GitHub, hoặc bỏ link |

---

## Links

- [Playbook — cách viết handbook](./workflow/playbook.md)
- [Quy trình đề xuất & duyệt thay đổi](./02-about-handbook/contributing-process.md)
- [VitePress](https://vitepress.dev/) · [Cloudflare Workers Static Assets](https://developers.cloudflare.com/workers/static-assets/)

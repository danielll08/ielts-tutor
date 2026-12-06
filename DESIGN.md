# IELTS Tutor design

Use the existing study workspace as the visual reference. The interface uses DM Serif Display for page and section headings and DM Sans for controls, labels and body text. Keep passage text spacious and set counts and time in tabular numerals.

| Role | Token | Colour |
| --- | --- | --- |
| Workspace background | `--background` | `#f5f7f7` |
| Main text | `--foreground` | `#1c1917` |
| Heading text | `--ui-heading` | `#203e38` |
| Primary action | `--ui-accent` | `#285c43` with white text |
| Primary action hover | `--ui-accent-hover` | `#204b36` |
| Deep brand surface (exam bar, tiles) | `--ui-accent-deep` | `#1f4634` |
| Selected pane | `--ui-selected` | `#deebe2` with `#1f4634` text |
| Shared tint and Overview practice panel | `--ui-tint` | `#e7f0ea` |
| Card and dialog surface | `--ui-surface` | `#ffffff` |
| Secondary surface | `--ui-subtle` | `#f0f4f2` |
| Secondary text | `--ui-muted` | `#55665e` |
| Divider / interactive field border | `--ui-line` / `--ui-field-line` | `#dce5df` / `#afc1b5` |
| Success (done states, streaks) | `--ui-success` | `#47875f` on `--ui-success-tint` `#e1efe6` |
| Danger | `--ui-danger` | `#a23245` |
| Caution | `--ui-caution` | `#78510b` |

Use the shared CSS roles for workspace surfaces, catalog cards, navigation and dialogs. Spacing follows 4, 8, 12, 16, 24, 32 and 48 px (`--ui-space-1` … `--ui-space-7`). Use 10 px control corners, 14 px image corners, 22 px card and dialog corners and full rounding for compact labels. Cards float on a soft green-tinted shadow (`--ui-shadow`), never a border plus a shadow together. Add a stronger shadow (`--ui-shadow-lift`) plus a 2 px lift on card hover; dialogs use `--ui-shadow-dialog` with no border. Primary controls use a 44 px minimum and a visible green focus outline. Motion uses `--ease-out` at 160 ms (`--ui-fast`) and 260 ms (`--ui-med`).

One accent, one family: the green palette above is the only accent system on non-reading screens. Views still carrying legacy blue (`brand-*`, `#2563eb`, `#1e40af`), Duolingo hues (`#247a68`, `#ff9600`, `#ffc800`) or cool greys are rendered inside a `.harmonize` scope that remaps those utilities to the shared tokens, serif display headings and floating cards — no markup changes needed. New markup should use the tokens directly instead of relying on `.harmonize`.

Dark parity follows the same roles with `#18221d` background, `#222f28` surface, `#eef2ef` text, `#e6f0e9` headings and the `#b5dabf` accent over `#182d21` text for primary buttons. Deep brand is `#1c3a2b`, selected `#33523f` with `#e4f2e8` text, and success `#8cc29b` on `#2b4133`. Shared surfaces and dialogs inherit these tokens when the test room activates dark mode.

Catalog heroes use a real cover photo paired with a readable caption on a flat tinted surface. On mobile, the caption and cover follow the catalog summary.

Use the green accent for actions and selection. Use subdued green, red and neutral states for correct, incorrect and unanswered questions. Give each state a text label or accessible name.

Overview has a single primary practice action and direct shortcuts to the Mistake notebook, Writing and Vocabulary. Keep the photograph on wide screens and reserve the mobile layout for study actions. The Reading room uses two panes from 1024 px. Below that width, the pane switch keeps each pane’s scroll position and leaves space for one activity at a time. Results open in the question pane, while finding evidence opens the passage at the relevant paragraph.

Guided Review opens a dedicated reading view with a compact header and persistent question navigation. Lead with one Vietnamese conclusion and use a pale green surface to emphasise the decisive English phrase. Keep submitted answers visually secondary and put extra strategy in an expandable section. Use forest green for the next action. Open the passage only on request. Mark the same decisive phrase and offer a persistent return to the current question.

Vocabulary opens with a short recall session or the next review time. Keep the word and its original sentence central. Word library controls are secondary. Study guides show one question type and one worked example, with the explanation behind a disclosure and a direct route to matched practice.

## Dark theme tokens (2026-12-05)

Warm dark, cùng hệ xanh/ivory — không dùng đen thuần. Nền trang `#121915` (green-charcoal), surface `#1a231d`, subtle `#212b24`, line `#2d3a31`, chữ ivory `#e9e4d8` / heading `#f1ecdf`, muted `#a4b3a7`. Accent brand nâng sáng cho đủ contrast: `#4e8a66` (hover `#5fa078`), accent-deep `#8fbc9e`, selected `#25402f`/`#b9dcc3`. Danger `#d67e8e`, caution `#d3a04e`, success `#5da87c`. Định nghĩa trong `scripts/generate-dark-theme.js` (khối base) → emit ra `dark-theme.css`; sửa palette thì sửa generator rồi chạy lại, không sửa tay CSS.

## Đã bị chê

Lời chê của người dùng về sản phẩm này, mới nhất ở trên; phần trong ngoặc kép là nguyên văn. Chuyển từ `~/orca/agent-policy/DESIGN-goc.md` ngày 22/11/2026. Lời chê mới ghi tiếp vào đây (luật chung, mục "UI work"). Khi một lời chê trái với lời cũ hơn, lời mới hơn thắng.

- 2026-12-04: "cho nó 3 cái 1 hàng đi với lại nâng cấp thêm đi" — thẻ thư viện 2 cột quá to trên màn rộng. Bài học: người dùng này muốn grid dày (3 cột là chuẩn desktop), không thích thẻ oversize thưa thớt.
- 2026-12-04: "sao không kéo hết full ra màn hình để 2 bên trống vậ" — layout bị cap cột giữa để hai bên trống lớn ở màn rộng. Người dùng đã từng chê điều tương tự ở control-desk ("lỗi UI khi zoom xa ra"): ghét layout capped centered. Hướng xử lý: shell fluid dùng hết bề rộng với padding hợp lý; chỉ prose dài (bài đọc, guide) giữ measure đọc được.
- 2026-12-04: "cái thanh này quá nhiều ấy" — navbar trên cùng có quá nhiều mục (Overview, Reading, Listening, Speaking, Writing, Vocabulary, Study guides + Sign in/Get started), nhìn chật và rối. Hướng xử lý: gom 4 kỹ năng vào một mục dropdown, giữ tối thiểu mục top-level.

- 20/11/2026, IELTS Tutor (sau khi đổi phân cấp nội dung trong phòng Reading): “Cảm giác vẫn quá tệ”. Dùng luồng thao tác thực tế để tìm nguyên nhân. Màn chữa có thanh điều hướng riêng, bỏ cụm công cụ làm bài ở phía trên và giữ nút chuyển câu trong tầm tay.
- 20/11/2026, IELTS Tutor (chữa Reading): “giao diện nhìn hơi xấu. Nó không nổi bật được cái ý mình cần biết chả biết tập trung vô đâu”. Đặt một kết luận ngắn đầu màn hình, nhấn đúng cụm quyết định trong dẫn chứng và thu gọn phần phân tích thêm.

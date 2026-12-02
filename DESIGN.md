# IELTS Tutor design

Use the existing study workspace as the visual reference. The interface uses DM Serif Display for page and section headings and DM Sans for controls, labels and body text. Keep passage text spacious and set counts and time in tabular numerals.

| Role | Colour |
| --- | --- |
| Workspace background | `#f5f7f7` |
| Main text | `#1c1917` |
| Heading text | `#203e38` |
| Primary action | `#285c43` with white text |
| Selected pane | `#deebe2` with `#1f4634` text |
| Shared tint and Overview practice panel | `#e7f0ea` |
| Card and dialog surface | `#ffffff` |
| Secondary surface | `#f0f4f2` |
| Secondary text | `#55665e` |
| Divider / interactive field border | `#dce5df` / `#afc1b5` |

Use the shared CSS roles for workspace surfaces, catalog cards, navigation and dialogs. Spacing follows 4, 8, 12, 16, 24, 32 and 48 px. Use 10 px control corners, 14 px image corners, 22 px card and dialog corners and full rounding for compact labels. Cards use a soft shadow. Add a stronger shadow on card hover and dialogs. Primary controls use a 44 px minimum and a visible green focus outline.

Dark parity follows the same roles with `#18221d` background, `#222f28` surface, `#eef2ef` text, `#e6f0e9` headings and the `#b5dabf` accent over `#182d21` text for primary buttons. Shared surfaces and dialogs inherit these tokens when the test room activates dark mode.

Catalog heroes use a real cover photo paired with a readable caption on a flat tinted surface. On mobile, the caption and cover follow the catalog summary.

Use the green accent for actions and selection. Use subdued green, red and neutral states for correct, incorrect and unanswered questions. Give each state a text label or accessible name.

Overview has a single primary practice action and direct shortcuts to the Mistake notebook, Writing and Vocabulary. Keep the photograph on wide screens and reserve the mobile layout for study actions. The Reading room uses two panes from 1024 px. Below that width, the pane switch keeps each pane’s scroll position and leaves space for one activity at a time. Results open in the question pane, while finding evidence opens the passage at the relevant paragraph.

Guided Review opens a dedicated reading view with a compact header and persistent question navigation. Lead with one Vietnamese conclusion and use a pale green surface to emphasise the decisive English phrase. Keep submitted answers visually secondary and put extra strategy in an expandable section. Use forest green for the next action. Open the passage only on request. Mark the same decisive phrase and offer a persistent return to the current question.

Vocabulary opens with a short recall session or the next review time. Keep the word and its original sentence central. Word library controls are secondary. Study guides show one question type and one worked example, with the explanation behind a disclosure and a direct route to matched practice.

## Đã bị chê

Lời chê của người dùng về sản phẩm này, mới nhất ở trên; phần trong ngoặc kép là nguyên văn. Chuyển từ `~/orca/agent-policy/DESIGN-goc.md` ngày 22/11/2026. Lời chê mới ghi tiếp vào đây (luật chung, mục "UI work"). Khi một lời chê trái với lời cũ hơn, lời mới hơn thắng.

- 20/11/2026, IELTS Tutor (sau khi đổi phân cấp nội dung trong phòng Reading): “Cảm giác vẫn quá tệ”. Dùng luồng thao tác thực tế để tìm nguyên nhân. Màn chữa có thanh điều hướng riêng, bỏ cụm công cụ làm bài ở phía trên và giữ nút chuyển câu trong tầm tay.
- 20/11/2026, IELTS Tutor (chữa Reading): “giao diện nhìn hơi xấu. Nó không nổi bật được cái ý mình cần biết chả biết tập trung vô đâu”. Đặt một kết luận ngắn đầu màn hình, nhấn đúng cụm quyết định trong dẫn chứng và thu gọn phần phân tích thêm.

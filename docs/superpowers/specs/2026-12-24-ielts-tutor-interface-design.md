# Làm mới giao diện IELTS Tutor

## Mục đích

Làm mới toàn bộ giao diện IELTS Tutor để người học có trải nghiệm nhất quán,
chỉn chu xuyên suốt từ trang tổng quan đến luyện tập, xem lại kết quả và các
luồng tài khoản. Ứng dụng hiện đã có Reading, Writing, Listening, Speaking,
công cụ học tập và theo dõi tiến độ, nhưng khu vực làm việc chính cùng các trang
Speaking và Listening riêng đang sử dụng cấu trúc và phong cách khác nhau. Bản
làm mới hướng đến trải nghiệm tập trung, thân thiện, rõ ràng mà không thay đổi
cách luyện thi IELTS đang hoạt động.

## Mục tiêu

- Xây dựng hệ thống thiết kế nhất quán cho mọi trang và trạng thái người học sử
  dụng.
- Việt hóa nhất quán điều hướng, nhãn, hướng dẫn thao tác, trạng thái, hộp
  thoại và thông báo. Giữ nguyên tiếng Anh cho đề thi, đoạn đọc, câu hỏi, bản
  ghi âm, bài mẫu và tên chủ đề vốn là nội dung học IELTS.
- Cải thiện thứ bậc thông tin, khả năng đọc, bố cục thích ứng và tính nhất quán
  của các nút điều khiển, thẻ nội dung, tiêu đề, điều hướng và hộp thoại.
- Giữ trọng tâm học tập của ứng dụng và giúp người học dễ tìm thấy bước tiếp
  theo hữu ích.
- Duy trì giao diện sáng và tối, bao gồm các tùy chọn tương phản trong phòng
  thi.
- Cải thiện phản hồi tương tác và chuyển động, đồng thời tôn trọng tùy chọn
  giảm chuyển động, thao tác bàn phím và khả năng truy cập hiện có.

## Ngoài phạm vi

- Thay đổi cách chấm điểm, nội dung học, thời lượng thi, xử lý câu trả lời, lưu
  trữ dữ liệu, xác thực, API hoặc các tính năng hiện có.
- Đưa vào framework giao diện hoặc thư viện component mới.
- Thay thế mô hình điều hướng hoặc xóa bất kỳ trang, công cụ hay thiết lập
  hiện có nào.

## Những điều cần tránh

- Chỉ trang điểm trang tổng quan trong khi các trang khác vẫn rời rạc về giao
  diện.
- Thiết kế riêng từng trang theo những quy tắc khác nhau, dẫn đến thiếu nhất
  quán và trùng lặp.
- Dùng hiệu ứng trang trí gây mất tập trung khi đọc bài, viết luận, nghe câu
  hỏi hoặc thao tác trong bài thi có giới hạn thời gian.
- Làm giảm chất lượng giao diện tối, chế độ tương phản hoặc trải nghiệm trên
  điện thoại để đổi lấy vẻ ngoài bắt mắt.

## Hiện trạng và ràng buộc

- Ứng dụng chính là workspace phía client trong `src/app/page.tsx`, gồm các
  màn hình theo tab và hộp thoại được ghép từ `src/components/`.
- Workspace chính sử dụng `src/components/Navbar.tsx` và stylesheet
  `src/app/workspace.css`; trang tổng quan nằm trong
  `src/components/Dashboard.tsx`.
- Listening và Speaking có các trang riêng cùng layout và stylesheet riêng
  (`src/app/listening/*`, `src/app/speaking/*`). Hai khu vực này cần đồng bộ với
  sản phẩm nhưng vẫn giữ bố cục phòng luyện phù hợp với quy trình của từng môn.
- Token giao diện sáng dùng chung nằm trong `src/app/globals.css`. Quy tắc giao
  diện tối được tạo tự động trong `src/app/dark-theme.css`; không chỉnh sửa
  trực tiếp tệp được tạo tự động này.
- Màn hình thi và Reading có bộ đếm thời gian, xem lại câu trả lời, tô sáng văn
  bản và tùy chọn tương phản. Cần giữ nguyên hành vi, khả năng đọc và các bước
  chuyển trạng thái.
- Giao diện gốc hiện khai báo `lang="en"` dù phần lớn workspace đã được Việt
  hóa; thư viện Listening vẫn còn nhiều nhãn tiếng Anh. Nội dung tiếng Anh
  phục vụ việc học cần giữ nguyên và khai báo đúng ngôn ngữ riêng.
- Quan sát trực tiếp cho thấy banner tiếp tục học ở Overview có tiêu đề dài,
  dễ chật trên điện thoại; Listening và Speaking có header độc lập nhưng chưa
  tạo cảm giác liền mạch với workspace.
- Ứng dụng sử dụng Next.js, React, Tailwind CSS và biểu tượng Lucide. Tiếp tục
  dùng stack và quy ước hiện tại.

## Các hướng đã cân nhắc

1. **Đồng bộ hệ thống thiết kế trên toàn bộ giao diện (được chọn).** Hoàn thiện
   token dùng chung và quy tắc tương tác, sau đó áp dụng cho mọi khu vực học
   tập nhưng vẫn giữ cấu trúc phù hợp của từng trang. Hướng này đáp ứng phạm vi
   làm mới toàn bộ và giải quyết sự khác biệt hiện nay giữa workspace chính,
   Speaking và Listening.
2. **Chỉ làm mới workspace chính.** Cách này cải thiện nhanh màn hình đầu tiên,
   nhưng các trang luyện tập riêng, trạng thái bài thi và hộp thoại vẫn thiếu
   nhất quán; không đáp ứng yêu cầu làm mới toàn bộ giao diện.
3. **Thiết kế lại riêng biệt từng môn học.** Cách này cho phép tùy biến từng
   khu vực, nhưng có nguy cơ khiến điều hướng và nút điều khiển thiếu đồng bộ,
   đồng thời làm tăng công sức bảo trì. Không phù hợp với mục tiêu tạo trải
   nghiệm học tập gắn kết.

## Định hướng thiết kế

Theo phong cách không gian học tập điềm tĩnh, giàu tính biên tập: thứ bậc chữ
rõ ràng, khoảng cách thoáng nhưng thiết thực, bề mặt màu trung tính ấm và điểm
nhấn xanh lá đậm được sử dụng tiết chế. Giữ cá tính thương hiệu hiện tại, đồng
thời giúp giao diện trông có chủ đích và thống nhất hơn. Ưu tiên độ tương phản
tốt và khả năng quét nhanh nội dung thay vì gradient hoặc chuyển động trang
trí. Giao diện tối cũng cần dùng cùng ngôn ngữ thiết kế, không bị xem như một
thiết kế riêng.

Dùng các token xanh lá, bề mặt trung tính và dark mode hiện có trong
`DESIGN.md`, không tạo một bảng màu mới. Bố cục workspace và thư viện cần tận
dụng chiều ngang khả dụng với lề thích ứng, tránh cột nội dung hẹp gây khoảng
trống lớn ở hai bên; chỉ giới hạn độ dài các vùng văn bản cần đọc liên tục.
Điều hướng cấp cao giữ gọn, các lối vào kỹ năng tiếp tục được nhóm lại. Danh
mục thẻ dùng ba cột trên desktop rộng, rồi giảm còn hai và một cột theo bề
rộng.

## Phạm vi

Áp dụng hệ thống giao diện dùng chung một cách nhất quán cho:

- Trang tổng quan, danh mục Reading/Writing, phòng luyện và màn hình kết quả.
- Từ vựng, hướng dẫn học, lịch sử, sổ lỗi sai, thành tích, hồ sơ, hướng dẫn bắt
  đầu, xác thực, cài đặt và hộp thoại chọn đề/chế độ thi.
- Thư viện Listening, phòng thi, các trạng thái nộp bài/xem lại và trạng thái
  trống/không tìm thấy.
- Thư viện Speaking, phiên luyện nói, xem lại câu trả lời và trang gói dịch vụ.
- Điều hướng dùng chung và riêng theo từng trang, bố cục thích ứng cùng các
  thành phần tương tác trên máy tính và điện thoại.

Giữ trọng tâm riêng của từng môn: phòng thi cần hạn chế xao nhãng; phiên
Speaking cần ưu tiên ghi âm và thời gian trả lời; phiên Listening cần ưu tiên
âm thanh và thao tác với câu hỏi.
- Khai báo ngôn ngữ tài liệu và tên truy cập theo tiếng Việt cho giao diện,
  đồng thời giữ `lang="en"` cho nội dung học tiếng Anh.

## Các quyết định dành cho người triển khai

- Kiểm tra từng màn hình và trạng thái hiện có trước khi thay đổi stylesheet
  dùng chung; lưu ý các tiện ích Tailwind đang được dùng song song với CSS
  riêng.
- Tái sử dụng component và token hiện có nếu phù hợp; chỉ tách thành quy tắc
  dùng chung khi giúp giảm khác biệt mà không làm đổi hành vi.
- Giữ nguyên mọi thay đổi đã có trong worktree; đọc và tích hợp chúng trước khi
  sửa các tệp liên quan.
- Giữ nguyên ngữ nghĩa điều hướng và đích đến của các trang. Đồng bộ phong cách
  hiển thị, không ép mọi trang dùng một thanh điều hướng giống hệt nhau.
- Kiểm tra các bố cục đại diện trên máy tính và điện thoại, giao diện sáng và
  tối, hộp thoại, trạng thái thi và tùy chọn tương phản.
- Ưu tiên tinh chỉnh CSS và component thay vì bổ sung dependency.

## Điều chỉnh riêng cho Overview

Theo phản hồi rằng bố cục Overview hiện tại khó nhìn, ưu tiên mới là giúp học
viên nhanh chóng tiếp tục bài đang làm hoặc chọn kỹ năng cần luyện. Dùng một
banner tiếp tục học gọn làm điểm nhấn, chuyển band mục tiêu thành điều khiển
nhỏ cạnh tiêu đề, gom số liệu thành một dải hoạt động và nhóm bốn kỹ năng thành
một cụm điều hướng rõ ràng. Công cụ học phụ và lịch sử vẫn hiện diện nhưng có
thứ bậc thấp hơn. Giữ nguyên nội dung, hành vi, chủ đề màu và giao diện sáng/tối.

Đã cân nhắc giữ bố cục hiện tại và chỉ chỉnh khoảng cách, nhưng cách đó không
giải quyết được quá nhiều khối tranh trọng tâm. Chọn sắp xếp lại thứ bậc và
nhóm nội dung; không đổi mô hình điều hướng hoặc luồng luyện tập.

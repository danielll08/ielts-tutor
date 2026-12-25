# Thiết kế lại IELTS Tutor theo phong cách biên tập học thuật

## Ý định

Người học đã cho biết giao diện hiện tại không khiến họ muốn mở website để học
vào buổi tối. Họ muốn IELTS Tutor được nâng cấp toàn diện và cung cấp trang
[DOL IELTS Writing Task 2 Academic Sample](https://tuhoc.dolenglish.vn/category/tong-hop-bai-mau-ielts-writing-task-2-sample)
làm nguồn cảm hứng thị giác.

Đề xuất là chuyển IELTS Tutor thành một không gian học có ngôn ngữ biên tập
ấm áp, rõ ràng và giàu nội dung: học từ cấu trúc giới thiệu chủ đề, phân loại
và tìm bài của DOL, nhưng nâng nó thành công cụ luyện tập có tiến trình và
phản hồi. Không sao chép thương hiệu hay giao diện nguyên xi. Người học vào
để làm bài, tiếp tục bài đang dở, tìm hướng dẫn và ôn lại; sản phẩm phải giúp
họ bắt đầu nhanh thay vì cảm giác đang đọc một trang quảng bá.

## Mục tiêu

- Thay thế có chủ đích diện mạo xanh xám và cách tổ chức thành các khối
  dashboard lặp lại bằng một hệ giao diện biên tập học thuật thống nhất.
- Áp dụng ngôn ngữ mới xuyên suốt Tổng quan, thư viện Reading/Writing/
  Listening/Speaking, phòng luyện và kết quả, từ vựng, hướng dẫn, lịch sử,
  thành tích, hồ sơ, tài khoản và hộp thoại.
- Học từ DOL cách giới thiệu chủ đề bằng headline rõ, đoạn dẫn ngắn, kho nội
  dung có tìm kiếm/lọc, nhãn phân loại và hình ảnh hỗ trợ quét nhanh; nâng cấp
  bằng hành động luyện tập trực tiếp, trạng thái học thật và kết nối từ kết
  quả sang bước ôn phù hợp.
- Tạo bản sáng ấm áp, dễ đọc và bản tối dịu mắt thuộc cùng một hệ; người dùng
  không phải chịu màn hình trắng chói khi học ban đêm.
- Giữ ưu tiên tác vụ: đề bài, câu trả lời, thời gian và trạng thái phải nổi
  bật hơn chất liệu trang trí trong phòng luyện.
- Duy trì giao diện tiếng Việt và giữ nguyên tiếng Anh cho đề, đoạn văn, câu
  hỏi, transcript, bài mẫu và tiêu chí IELTS gốc.

## Ngoài phạm vi

- Không đổi chức năng, thuật toán chấm điểm, đáp án, thời lượng, nội dung đề,
  quy trình nộp bài, lưu trữ, xác thực, API hoặc mô hình dữ liệu.
- Không sao chép logo, hình ảnh, câu chữ, màu nhận diện độc quyền hoặc bố cục
  thương hiệu DOL. Chỉ rút ra các nguyên tắc UX/thị giác tổng quát như hero
  giới thiệu, bộ lọc và danh mục nội dung có hình.
- Không thêm quảng cáo/khuyến mãi, CTA đăng ký marketing, hộp cookie, nút chat
  nổi hay bất kỳ thành phần đặc thù nào của trang tham khảo.
- Không biến trải nghiệm thành trò chơi, bảng xếp hạng hoặc luồng thông báo
  gây áp lực.
- Không thêm framework giao diện hoặc dependency chỉ để thay giao diện.
- Không xóa đường dẫn, công cụ, tùy chọn tương phản, khả năng truy cập hay
  hành vi hiện có.

## Quan sát trang tham khảo

Trang DOL đang dùng thanh đầu trang trắng với menu/search/đăng ký; một banner
thông báo khuyến mãi; hero nền kem với headline lớn căn giữa, đoạn mô tả và
CTA đỏ; phía dưới là khu vực kho bài có tìm kiếm, lọc/sắp xếp, nhãn dạng đề,
ảnh thu nhỏ, tiêu đề và mô tả bài. Một menu danh mục hỗ trợ đi giữa các loại
bài.

Điểm đáng học là thứ bậc biên tập và cách biến một kho nội dung lớn thành thứ
có thể tìm, lọc và quét. Banner khuyến mãi, CTA đăng ký và hộp cookie thuộc
trang marketing, không giúp người học đang làm bài nên không được chuyển sang
IELTS Tutor. DOL là nguồn tham khảo, không phải mẫu cần tái tạo.

## Các hướng đã cân nhắc

1. **Không gian học biên tập trên toàn website — đề xuất mặc định của người
   triển khai.** Dùng ngôn ngữ ấm, headline rõ, cách phân loại nội dung kiểu
   DOL xuyên suốt; trang tổng quan và thư viện giúp tìm việc cần học, phòng
   luyện dùng cùng hệ chữ/màu nhưng vẫn tối giản theo tác vụ. Phù hợp yêu cầu
   nâng toàn website và giữ các kỹ năng liền mạch.
2. **Chỉ áp dụng kiểu DOL cho thư viện và hướng dẫn.** Giữ phòng thi gần như
   hiện tại. Ít rủi ro đổi trải nghiệm làm bài nhưng không giải quyết lời chê
   giao diện xấu trên toàn sản phẩm.
3. **Tái tạo gần nguyên trang DOL.** Cho cảm giác tham khảo rõ nhất, nhưng
   mang sang quảng cáo, đăng ký, CTA và luồng đọc bài marketing sẽ không đúng
   với một ứng dụng luyện thi; sao chép nguyên mẫu cũng không tạo bản nâng
   cấp.

Người dùng đã chọn chiến lược rộng là “không gian học buổi tối”, đưa trang
DOL làm nguồn học giao diện, rồi duyệt đề xuất này bằng “ok làm đi”. Sự chấp
thuận đó khóa phạm vi toàn website, hướng biên tập học thuật ấm áp, màu giấy
kem/than ấm/đỏ gạch và kiểu tiêu đề serif hiện có. Đây là định hướng đã duyệt,
không phải câu trả lời giả định. Các hướng khác không phù hợp vì không giải
quyết yêu cầu làm mới toàn sản phẩm hoặc sẽ sao chép trải nghiệm marketing.

## Bản thiết kế đề xuất

### Thế giới thị giác

Một hệ **biên tập học thuật ấm áp**, lấy cảm hứng từ trang danh mục bài mẫu
DOL nhưng được thiết kế lại cho ứng dụng học tập. Bản sáng dùng nền giấy kem
nhạt, bề mặt nội dung sáng, chữ than ấm và một màu nhấn đỏ gạch/coral có vai
trò rõ cho hành động chính. Các tông cát và xám ấm dùng cho phân cấp phụ; trạng
thái đúng/sai/cảnh báo phải đủ tương phản và vẫn được ghi bằng nhãn hoặc icon.
Bản tối dùng nền than nâu/xanh đen ấm, surface sáng hơn nền, chữ ngà và cùng
màu nhấn đã cân bằng tương phản; không dùng đen thuần, không chỉ phủ màu tối
lên bản sáng.

Typography phối một kiểu chữ tiêu đề có cá tính biên tập với sans dễ đọc cho
điều khiển, nội dung dài và câu hỏi. Headline trang được phép lớn, nhưng phải
nhường diện tích cho học liệu và gọn trên điện thoại. Gạch nhấn hoặc dấu biên
tập được dùng có chọn lọc, không biến từng tiêu đề thành trang trí.

### Tổng quan — lời mở đầu cho buổi học

- Giữ shell và điều hướng ứng dụng thực dụng, gom các kỹ năng để navbar không
  trở nên chật.
- Mở màn bằng tiêu đề mang ngữ cảnh học tập và một phần giới thiệu ngắn; tiếp
  đó là một hành động chính theo dữ liệu thật: tiếp tục bài, xem kết quả bài
  đã hết giờ, hoặc bắt đầu một bài phù hợp khi chưa có bài đang làm.
- Đưa đường vào Reading, Writing, Listening và Speaking thành danh mục rõ với
  tên, thời lượng/thông tin thật và hành động trực tiếp; không lặp lại khối
  số liệu giống nhau cho mỗi tính năng.
- Đặt lịch sử, mục tiêu, từ vựng, lỗi sai, thành tích và hướng dẫn sau hành
  động học chính; chỉ làm nổi nội dung giúp quyết định bước tiếp.
- Trên điện thoại, hero rút gọn, thao tác chính luôn dễ chạm và các mục không
  bị biến thành một bức tường thẻ cao.

### Thư viện bài luyện — điểm học trực tiếp từ trang DOL

- Có phần giới thiệu súc tích cho đúng kỹ năng/dạng bài, không dùng banner
  khuyến mãi.
- Tìm kiếm và bộ lọc hiện cạnh danh sách mà chúng điều khiển; bộ lọc cho biết
  rõ phạm vi và trạng thái đang chọn.
- Danh mục dùng thumbnail thật khi có, nhãn dạng đề, tiêu đề tiếng Anh gốc và
  mô tả/chi tiết đủ để quyết định mở bài; giữ ba cột desktop, hai tablet, một
  mobile nếu chiều rộng yêu cầu.
- Các bài giữ nguyên điều hướng đến luồng hiện có; không thêm chức năng xếp
  hạng, gắn sao hoặc cá nhân hóa nếu ứng dụng chưa hỗ trợ.

### Phòng luyện và kết quả — ngôn ngữ biên tập, không phải bố cục blog

Reading/Writing/Listening/Speaking vẫn sử dụng vùng làm việc tương ứng của
chúng: văn bản và câu hỏi, editor, audio và đáp án, ghi âm và bộ đếm giờ.
Heading, bề mặt, font, focus và trạng thái chia sẻ hệ thống ấm mới; các panel
không bị tạo hình như bài đăng blog. Trên màn hình rộng tận dụng chiều ngang;
với văn bản dài giới hạn measure dễ đọc. Trên điện thoại, giữ đúng thứ tự thao
tác và tránh cuộn ngang ngoài thành phần vốn cần cuộn.

Kết quả mở bằng nội dung người học cần biết: câu nào đúng/sai/chưa trả lời,
band/điểm nếu có, giải thích và đường dẫn xem bằng chứng hoặc transcript. CTA
tiếp theo đi đến đúng công cụ hiện tại như sổ lỗi sai hoặc hướng dẫn khi quan
hệ đó có thật. Feedback chấm Writing và nội dung IELTS nguyên bản giữ tiếng
Anh như hiện nay.

### Đường đi xuyên sản phẩm

1. Mở Tổng quan để tiếp tục học hoặc chọn một kỹ năng.
2. Dùng thư viện để tìm bài bằng bộ lọc, từ khóa và chủ đề.
3. Làm bài trong phòng luyện tập trung vào nội dung, không bị quảng cáo hoặc
   motif chen ngang.
4. Xem lại kết quả và quay lại đúng dạng câu hỏi cần ôn.
5. Mở Vocabulary, Guides, Mistakes, History, Profile và Settings trong cùng
   hệ chữ, màu, spacing, control và dialog.

Signature interaction là **khám phá nội dung theo ngữ cảnh như một ấn phẩm
được biên tập**: hero xác lập chủ đề; bộ lọc/tìm kiếm cập nhật đúng danh sách
bài; tiêu đề/thumbnail/nhãn trên kết quả giúp nhận ra nội dung trước khi mở.
Điều này nâng UX DOL bằng việc kết nối kho nội dung với hành động học thật và
kết quả luyện tập của ứng dụng, không thêm một ẩn dụ không có trong dữ liệu.

## Tiêu chí thành công và điều cần tránh

- Trong vài giây, người học nhận ra bước học kế tiếp và có thể thao tác trực
  tiếp từ Tổng quan.
- Khi vào thư viện, tìm được bài bằng bộ lọc/tìm kiếm hiện có và hiểu được
  dạng bài trước khi bắt đầu.
- Trong phòng luyện, đề, câu hỏi, thời gian và hành động quan trọng dễ nhận
  hơn branding hoặc trang trí.
- Tất cả surface kể cả phiên thi, kết quả, modal, rỗng, tải và lỗi chia sẻ
  một hệ thống; bản tối dễ chịu khi học buổi tối.
- Không lấy trang DOL về nguyên xi; không giữ banner quảng cáo, CTA marketing,
  cookie/chat nổi; không tạo cảm giác blog hoặc ecommerce.
- Không ép thẻ ảnh vào nội dung không có asset phù hợp; không dựng dữ liệu
  thành tích, đề xuất, trạng thái tiến độ hay con số giả.
- Tôn trọng khả năng đọc, contrast, keyboard/focus, screen reader,
  `prefers-reduced-motion`, chế độ tương phản phòng thi và nội dung `lang`.

## Hiện trạng và ràng buộc kỹ thuật

- App Next.js/React có workspace ghép tab trong `src/app/page.tsx`; Dashboard
  ở `src/components/Dashboard.tsx`, Navbar ở `src/components/Navbar.tsx`,
  shared workspace CSS ở `src/app/workspace.css`.
- Light tokens ở `src/app/globals.css`; dark CSS được tạo bởi
  `scripts/generate-dark-theme.js`, không chỉnh trực tiếp output.
- Listening và Speaking là các route/layout/CSS riêng; trang pricing độc lập.
  Cần thống nhất ngôn ngữ thị giác nhưng không đồng nhất cấu trúc tác vụ.
- Có nhiều trạng thái dữ liệu thật (bản nháp, đang làm, hết giờ, nộp, review,
  lỗi, rỗng, đăng xuất); thiết kế không được chỉ đúng với một snapshot.
- Người dùng từng yêu cầu tận dụng chiều rộng, grid ba cột desktop và điều
  hướng cấp cao gọn. Duy trì các quyết định đó trong hệ giao diện mới.
- Worktree đang có thay đổi chưa commit từ đợt nâng cấp trước; phải tích hợp,
  không hoàn tác hoặc ghi đè ngoài phạm vi.
- Giữ nguyên behavior, backend, lưu trữ và dữ liệu; không thêm dependency mới.
- Không tải, dùng lại hoặc biến đổi tài sản thương hiệu DOL. Dùng asset sẵn có
  của IELTS Tutor và asset có quyền sử dụng; nội dung luyện tiếng Anh vẫn là
  nội dung gốc.

## Quyết định đã duyệt

- Áp dụng ngôn ngữ biên tập trên toàn website; phòng thi giữ cấu trúc theo tác
  vụ thay vì biến thành trang bài viết.
- Dùng màu kem/than ấm/đỏ gạch cho light/dark mode.
- Giữ DM Serif Display làm giọng tiêu đề và DM Sans cho nội dung/điều khiển.

## Việc còn lại cho người triển khai

- Tài liệu và hướng thị giác đã được duyệt; triển khai theo lát cắt hệ thống
  dùng chung → Tổng quan/thư viện/công cụ → phòng luyện/kết quả.
- Kiểm kê từng route, tab, dialog, responsive/theme, trạng
  thái rỗng/lỗi/tải và hành vi trước khi sửa.
- Làm theo lát cắt từ hệ thống token/component dùng chung → shell/navbar →
  Overview và thư viện → phòng luyện/kết quả mỗi kỹ năng → công cụ học và tài
  khoản.
- Kiểm tra build/typecheck và đối chiếu browser desktop/mobile, light/dark,
  tương phản, bàn phím/focus và reduced motion; kiểm tra luồng học thật chứ
  không chỉ ảnh chụp.
- Exact CSS tokens, ảnh cần cấp phép, font cuối, breakpoint và cách tổ chức
  component là quyết định của builder, miễn tuân thủ thiết kế đã duyệt và
  không đổi hành vi.

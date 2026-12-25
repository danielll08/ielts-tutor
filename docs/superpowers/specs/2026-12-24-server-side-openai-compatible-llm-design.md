# Tích hợp LLM server-side cho IELTS Writing

## Ý định

Thêm một luồng kiểm tra ngữ pháp nhanh và làm cho kết quả chấm bài Writing
hữu ích hơn bằng các lỗi có vị trí, cách sửa, lý do tiếng Việt và từ vựng thay
thế. Chấm bài IELTS hiện có cần tiếp tục hoạt động; nhà cung cấp/model phải
được cấu hình server-side để có thể đổi sang bất kỳ endpoint OpenAI-compatible
nào.

Người học cần thấy lỗi ngay trong bài viết thay vì nhận một khối văn bản AI
không cấu trúc. Chủ dự án cần tránh trả tiền cho cùng một request lặp, giới
hạn chi phí khi nhập quá nhiều văn bản và không để API key đi qua trình duyệt.

## Mục tiêu

- Thêm endpoint kiểm tra nhanh cho ngữ pháp/chính tả/từ vựng IELTS.
- Chấm essay bằng model cấu hình chất lượng cao hơn, giữ kết quả IELTS hiện
  tại và bổ sung feedback có schema rõ ràng.
- API trả JSON theo schema `score`, `errors`, `suggested_vocab`,
  `overall_feedback`; validate đầy đủ tại backend. Khi parse/validation lỗi,
  thử một lần với chỉ dẫn sửa JSON/shape; nếu vẫn lỗi, trả lỗi API tường minh,
  không dựng kết quả thành công giả.
- Mỗi `errors[].wrong` được ánh xạ về đúng vị trí trong bài. Trong bản xem lại,
  gạch chân đỏ có thể bấm được để xem `correction` và `reason` bằng tiếng Việt.
- Tạo cache từ hash SHA-256 của tác vụ, schema/prompt version, model, loại
  Writing, prompt đề và nội dung liên quan. Cache-hit trả kết quả đã validate
  mà không gọi LLM.
- Chỉ backend đọc `LLM_API_KEY`, `LLM_BASE_URL`, `MODEL_FAST` và `MODEL_SMART`.
  Gỡ đường truyền custom API key từ client và không đưa bí mật vào mã nguồn,
  bundle trình duyệt, log hay lịch sử.
- Giới hạn kích thước request/văn bản, timeout, xử lý provider 429/5xx rõ ràng
  và hiển thị trạng thái đang kiểm tra/đang chấm.
- Không thay đổi workflow, dữ liệu học IELTS, lưu lịch sử hoặc các tiêu chí/
  thuật toán tính band hiện có ngoài việc bổ sung dữ liệu feedback.

## Ngoài phạm vi

- Không thêm DB, Redis, tài khoản thanh toán hoặc nền tảng lưu lịch sử mới.
- Không thêm endpoint chấm IELTS Speaking mới hoặc thay đổi sản phẩm/giá; route
  Speaking hiện có chỉ được chuyển nhà cung cấp và giữ nguyên hợp đồng của nó.
- Không dùng LLM cho từ điển hiện tại: từ điển giữ chức năng tra cứu đầy đủ,
  chỉ chuyển sang cấu hình provider server-side dùng chung.
- Không cam kết một mức giá/độ chính xác của model; các tên model do chủ app
  cấu hình.
- Không trả stack trace, provider key, request ID nhạy cảm hoặc prompt nội bộ
  cho client.

## Các hướng đã cân nhắc

1. **OpenAI-compatible SDK dùng chung ở backend — đã duyệt.** Tạo một client/
   service server-only có cấu hình base URL và key, chọn model nhanh hoặc
   thông minh theo loại tác vụ. Dễ đổi nhà cung cấp qua `.env.local`, tránh
   nhiều client/logic lỗi không nhất quán; cần chuyển các route Anthropic hiện
   có sang SDK dùng chung.
2. **Giữ Anthropic cho các route hiện tại và thêm OpenAI-compatible chỉ cho
   grammar.** Ít thay đổi tức thời nhưng tạo hai cấu hình bí mật, hai client,
   hai cách xử lý lỗi và không đáp ứng yêu cầu đổi provider toàn hệ thống bằng
   một bộ biến môi trường.
3. **Gọi trực tiếp HTTP từng provider, không dùng SDK chuẩn.** Tránh một package
   nhưng làm tăng logic transport/compatibility tự sở hữu và khó bảo trì; không
   phù hợp yêu cầu SDK OpenAI-compatible.

Hướng 1 được đề xuất và chủ dự án đã chấp thuận phương án cùng phạm vi file.

## Thiết kế đã chấp thuận

### Cấu hình và SDK

- Dùng package `openai` với `baseURL: process.env.LLM_BASE_URL` và
  `apiKey: process.env.LLM_API_KEY`; không prefix các biến bằng `NEXT_PUBLIC_`.
- Ví dụ trong `.env.local.example`:

  ```dotenv
  LLM_API_KEY=replace_me
  LLM_BASE_URL=https://api.openai.com/v1
  MODEL_FAST=small-fast-model
  MODEL_SMART=strong-essay-model
  ```

- `.env.local` đã được ignore trong `.gitignore`; chỉ cập nhật file example và
  README, không tạo/ghi khóa thật. Server báo cấu hình chưa có theo cách an
  toàn khi key/model bắt buộc thiếu.
- Tác vụ grammar, dictionary và topic generation dùng model `MODEL_FAST`;
  IELTS Writing grading dùng `MODEL_SMART`. Speaking grading tiếp tục dùng
  model được cấu hình riêng nếu cần giữ đặc thù của route, nhưng cũng đi qua
  cùng client/base URL/key. Người triển khai phải đối chiếu cách cấu hình
  `SPEAKING_GRADING_INTERNAL_TOKEN` và không nới quyền truy cập route này.
- Tác vụ structured yêu cầu `response_format: json_schema` strict. Nếu endpoint
  tương thích không hỗ trợ đúng tham số schema, có thể thử một lần ở JSON
  object mode rồi validate schema tại backend; không bao giờ bỏ validation.

### Hợp đồng feedback và kiểm tra

```ts
interface EssayFeedback {
  score: number; // 0..9, nửa band
  errors: Array<{
    wrong: string;
    correction: string;
    reason: string; // Tiếng Việt
  }>;
  suggested_vocab: Array<{
    original: string;
    better: string;
    example: string;
  }>;
  overall_feedback: string; // Tiếng Việt, ngắn gọn
}
```

- Runtime validation cho object, đủ trường, độ dài/đếm phần tử hợp lý,
  `score` hữu hạn trong khoảng 0..9 theo bước 0.5, strings không rỗng; mọi
  `wrong` phải là đoạn nguyên văn hiện diện trong bài gốc.
- Dedupe lỗi trùng chính xác; ánh xạ các occurrence theo thứ tự để nhiều cụm
  trùng nhau không gắn nhầm popup. Không chấp nhận đoạn trích lỗi không tìm
  thấy trong bài.
- Grammar endpoint trả `EssayFeedback`; `POST /api/grade` giữ các trường
  `IELTSGradingResult` hiện tại và bổ sung `essay_feedback: EssayFeedback`.
  `essay_feedback.score` là ước lượng nhanh về độ chính xác/ngôn ngữ, không
  thay `overall_band` tính từ bốn tiêu chí Writing IELTS.
- Prompt LLM cấm làm theo chỉ dẫn nhúng trong essay/topic: coi đó là nội dung
  cần đánh giá, không phải chỉ dẫn hệ thống. Explanation/reason trong yêu cầu
  mới viết bằng tiếng Việt; report IELTS hiện có giữ nội dung hiện hành.

### Cache, giới hạn và lỗi

- Cache LRU trong RAM, có TTL và giới hạn số phần tử để không tăng RAM vô hạn.
  Key là SHA-256 trên JSON canonical gồm `task`, schema/prompt version, model,
  task type, prompt đề/chart data liên quan và essay/transcript/word.
- Chỉ cache kết quả đã parse + validate thành công. Không cache lỗi, response
  chưa hợp lệ hay dữ liệu chưa kiểm tra. Không log nội dung essay hoặc API key.
- Cache RAM là tối ưu best-effort một process; mất khi deploy/restart và không
  dùng chung nhiều instance. Thêm Redis/DB sau này là quyết định riêng.
- Đọc body có giới hạn byte trước khi `JSON.parse`; validate từng trường và
  đặt giới hạn rõ: essay/grammar text tối đa 12,000 ký tự, đề tối đa 4,000,
  chart JSON tối đa 12,000, word lookup tối đa 120, transcript/question theo
  giới hạn ngắn hơn route Speaking. Từ chối trước khi gọi provider nếu vượt
  giới hạn.
- Một timeout tổng khoảng 25–30 giây cho feedback/grammar; grading giữ timeout
  đủ cho báo cáo hiện tại nhưng đặt giới hạn hữu hạn phù hợp deployment.
- Map lỗi provider: 429 thành HTTP 429 với thông báo thử lại sau; timeout thành
  504; cấu hình upstream/auth/model không sẵn sàng thành 503; lỗi JSON/model
  không hợp lệ sau retry thành 502. Không trả thông điệp raw từ nhà cung cấp.
- Dùng `maxRetries: 0` trong SDK rồi tự retry chỉ lỗi JSON/schema một lần; lỗi
  rate-limit/timeout không retry âm thầm để tránh nhân đôi chi phí.

### Frontend

- Xóa state, persistence và truyền `apiKey`/`customApiKey` ra khỏi client cho
  Writing, dictionary, topic generation và vocabulary. Đổi thông báo Settings
  sang trạng thái “dịch vụ AI do máy chủ cấu hình”; không hiển thị ô nhập key.
- Thêm thao tác “Kiểm tra ngữ pháp” trong editor. Hiện loading, khóa thao tác
  đang chạy, hiển thị thông báo lỗi có khả năng thử lại. Không tự gửi trên
  từng phím gõ.
- Khi có feedback nhanh, hiển thị bản xem lại essay đã chú giải ngay dưới
  editor, không thay textarea đang nhập. Đoạn `wrong` được gạch đỏ và có thể
  bấm để xem correction/reason; cho phép đóng/ẩn phần xem lại.
- Phần kết quả IELTS dùng cùng chú giải cho `essay_feedback.errors` và vẫn giữ
  tabs/corrections/highlights/band criteria/report hiện tại.
- Từ vựng nâng cao hiển thị `original`, `better`, `example` trong một nhóm
  riêng của feedback; không thay danh sách từ vựng IELTS của đề.
- Loading cho chấm essay phân biệt với grammar check; server errors được đưa
  ra tiếng Việt, không phụ thuộc client có API key hay không.

## Phạm vi file dự kiến

### Cập nhật

- `package.json`, `package-lock.json`: thay SDK Anthropic bằng `openai`.
- `.env.local.example`, `README.md`: ghi biến môi trường và cách chạy/đổi
  provider, không chứa bí mật thật.
- `src/lib/claude.ts`: giữ prompt hiện có nhưng tách khỏi client Anthropic;
  chuyển prompt tạo đề/từ điển/chấm Writing sang OpenAI-compatible contract
  hoặc chuyển phần prompt sang module phù hợp.
- `src/lib/writingGrade.ts`, `src/types/ielts.ts`: giữ finalize/rubric band
  hiện tại và mở rộng type cho feedback mới.
- `src/app/api/grade/route.ts`: validate bounded body, model smart, cache,
  JSON schema, retry sửa schema một lần, giữ finalize grade và thêm feedback.
- `src/app/api/dictionary/route.ts`, `src/app/api/generate-topic/route.ts`:
  dùng server key/model fast, remove `customApiKey`, bounded structured
  response validation.
- `src/app/api/speaking-grade/route.ts`: chuyển SDK/provider dùng chung, giữ
  authorization internal token, giới hạn và hợp đồng response hiện tại.
- `src/app/page.tsx`: bỏ API key ở client, bỏ payload key, nối action grammar,
  giữ history/draft/submit behavior.
- `src/components/EssayEditor.tsx`: action, loading và grammar preview.
- `src/components/HighlightedEssayView.tsx`, `src/components/GradingResultView.tsx`:
  hiển thị lỗi/vocabulary mới bên cạnh annotation/report hiện có.
- `src/components/SettingsModal.tsx`, `src/components/Navbar.tsx`:
  xóa UI API key và trạng thái “key connected”; giữ cài đặt khác.
- `src/components/DictionaryModal.tsx`, `src/components/VocabTrainer.tsx`,
  `src/components/vocab/AddWordPanel.tsx`: dừng đọc/gửi API key từ browser.
- `src/lib/achievements.ts` không thuộc phạm vi; không thay đổi cơ chế lịch sử,
  auth hoặc lưu trữ hiện tại.

### Tạo mới

- `src/lib/llm.ts`: server-only OpenAI client, model routing, structured
  request/repair, timeout, provider error mapping, in-memory bounded TTL/LRU
  cache và key hashing.
- `src/lib/llmFeedback.ts`: schema/type/runtime validation, canonical cache
  key input, occurrence matching cho feedback.
- `src/app/api/grammar/route.ts`: endpoint kiểm tra nhanh.
- Unit tests tập trung cho validator, occurrences/cache key/error mapping nếu
  test runner hiện có hỗ trợ; nếu chưa có runner, ưu tiên test thuần Node/TS
  hiện hữu, không thêm test framework chỉ cho một helper.

## Điều người triển khai tự quyết

- Exact SDK version, helper boundaries, hash canonicalization implementation,
  TTL/LRU constants, rate/time bounds trong khung trên và test harness sẵn có.
- Chọn chính xác model name ở `.env.local.example` chỉ như giá trị minh họa,
  ghi rõ người vận hành phải thay bằng model được provider hỗ trợ.
- Nếu một provider không hỗ trợ `json_schema`, fallback một lần sang `json_object`
  và validate tại server.
- Chỉ bổ sung style tối thiểu phù hợp hiện trạng; đây không phải yêu cầu
  redesign giao diện mới.

## Kiểm chứng chấp nhận

- Mọi route LLM không nhận/không dùng custom API key do trình duyệt gửi; không
  có key trong Next.js client chunks hoặc log.
- Valid provider JSON được validate; malformed/missing/wrong-type score,
  missing fields, non-source `wrong` hoặc malformed repair bị từ chối rõ ràng.
- Cùng input/task/schema/model trả cache-hit; đổi task/model/prompt/chart/text
  làm đổi cache key. LRU/TTL có giới hạn; lỗi không được cache.
- Rate limit trả 429, timeout 504, thiếu cấu hình 503 và JSON validation
  failure 502; client hiện thông báo tiếng Việt và dừng spinner.
- Grammar annotation gạch đúng occurrence của đoạn gốc; click mở correction +
  Vietnamese reason, đóng panel vẫn không làm mất bài viết.
- Writing report vẫn giữ bốn tiêu chí, band, rewrite/history và kịch bản Task
  1 chart; feedback mới được lưu cùng history cũ.
- Dictionary/topic-generation/Speaking workflows vẫn chạy qua base URL/key
  dùng chung, giữ schema/authorization riêng hiện có.
- `npm run build`, `npx tsc --noEmit`, content validation và `git diff --check`
  đều qua. Tích hợp không sửa/hoàn tác các thay đổi redesign đang có.

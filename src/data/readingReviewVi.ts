export interface ReadingReviewExplanation {
  approach: string;
  connection: string;
  trap: string;
  sentence?: string;
  takeaway: string;
  evidenceFocus: string;
  wrongOptions?: Record<string, string>;
}

// Original walkthroughs keyed by the question IDs in the two pilot passages.
export const READING_REVIEW_VI: Readonly<Record<string, ReadingReviewExplanation>> = {
  'bm-q1': {
    takeaway: 'Chim bói cá là mẫu thiết kế để giảm tiếng ồn.',
    evidenceFocus: 'on the model of a kingfisher',
    approach: 'Tóm đoạn B theo mạch vấn đề → giải pháp → kết quả. “Tunnel boom” là vấn đề ở đầu đoạn.',
    connection: 'Mũi tàu được thiết kế theo hình chim bói cá, rồi tiếng ồn giảm. Heading ii bao quát cả việc mượn hình dáng lẫn mục đích giảm tiếng ồn.',
    trap: 'Việc thiết kế mất nhiều năm là lời giải thích thêm ở cuối đoạn. Ý đó không biến đoạn B thành một đoạn chủ yếu nói về lợi ích bị thổi phồng.',
  },
  'bm-q2': {
    takeaway: 'Tổ mối là mẫu cho cách thông gió của tòa nhà.',
    evidenceFocus: 'drew on the mounds built by termites',
    approach: 'Tìm hai đối tượng được nối với nhau trong đoạn C: công trình Eastgate và tổ mối.',
    connection: 'Tổ mối giữ nhiệt độ ổn định nhờ luồng khí. Tòa nhà dùng một nguyên lý tương tự, nên heading v nêu đúng ý thiết kế lấy cảm hứng từ côn trùng.',
    trap: 'Đoạn cuối nghi ngờ mức tiết kiệm 90%. Đó là giới hạn của một con số, còn các câu trước giải thích toàn bộ cơ chế thiết kế.',
  },
  'bm-q3': {
    takeaway: 'Màng mô phỏng da cá mập có thể dùng trong bệnh viện.',
    evidenceFocus: 'turned this observation into a textured adhesive film',
    approach: 'Nối ba mắt xích ở đoạn D: da cá mập → màng do công ty phát triển → thử trên bề mặt bệnh viện.',
    connection: 'Câu mở đầu nói về ứng dụng thương mại trong y tế. Phần thử nghiệm trên tay nắm cửa và thanh giường giải thích vì sao heading iii bao quát đoạn.',
    trap: 'Các chi tiết về vảy cá mập và vi khuẩn giải thích cơ chế của màng. Đoạn còn nói màng hỗ trợ kiểm soát nhiễm khuẩn và vẫn cần vệ sinh.',
  },
  'bm-q4': {
    takeaway: 'Mô phỏng thiên nhiên vẫn có thể gây hại môi trường.',
    evidenceFocus: 'still be manufactured from toxic solvents',
    approach: 'Tìm chỗ chuyển ý ở đoạn E. “Yet” chuyển từ các ví dụ mô phỏng sang câu hỏi về tính bền vững.',
    connection: 'Lớp phủ lấy ý tưởng từ lá sen vẫn có thể cần dung môi độc. Ví dụ đó và lượng bê tông của công trình cho thấy chi phí môi trường của việc mô phỏng, đúng với heading iv.',
    trap: 'Ví dụ bọ sa mạc thu nước đứng đầu đoạn và khớp với heading vi ở mức chi tiết. Hãy ưu tiên ý mà tác giả phát triển sau “Yet”.',
  },
  'bm-q5': {
    takeaway: 'Phần lớn mẫu thử chưa ra khỏi phòng thí nghiệm.',
    evidenceFocus: 'most had never progressed beyond the laboratory',
    approach: 'Tìm sự đối lập ở đoạn F giữa “promising prototypes” và số sản phẩm có tác động thực tế.',
    connection: 'Phần lớn công nghệ trong khảo sát dừng ở phòng thí nghiệm. Câu cuối giải thích trở ngại là chi phí khi mở rộng quy mô. Heading vii bao quát khoảng cách đó.',
    trap: 'Hạn chế về vật liệu là một nguyên nhân. Heading iv nói về chi phí môi trường ở đoạn E, còn đoạn F tập trung vào khả năng đưa mẫu thử ra thực tế.',
  },
  'bm-q6-patent': {
    takeaway: 'Mốc 1955 là năm cấp bằng sáng chế.',
    evidenceFocus: 'patented in 1955',
    approach: 'So cùng một sự kiện: “was patented” là mốc được cấp bằng sáng chế. Sau đó đối chiếu mốc thời gian.',
    connection: 'Đoạn A ghi “patented in 1955”. Năm 1955 nằm vào giữa thế kỷ 20, nên câu đúng.',
    trap: 'Năm cấp bằng sáng chế và năm phát minh có thể khác nhau. Khi câu hỏi đổi sự kiện, một mốc năm trùng nhau chưa đủ để chọn True.',
  },
  'bm-q7': {
    takeaway: 'Bài không cho biết tàu chạy nhanh hơn hay không.',
    evidenceFocus: 'reduced air resistance and cut energy use',
    approach: 'Tách câu hỏi thành thay đổi ở mũi tàu và kết quả cụ thể “travel faster than before”.',
    connection: 'Đoạn B xác nhận giảm lực cản, năng lượng và tiếng ồn. Tác giả không so sánh tốc độ trước và sau, nên chọn Not Given.',
    trap: 'Giảm lực cản có thể gợi ý tàu chạy nhanh hơn. Bài cần nói điều đó mới có căn cứ chọn True. Bài cũng không nói tàu chạy chậm hơn.',
  },
  'bm-q8': {
    takeaway: 'Con số tiết kiệm năng lượng khó kiểm chứng.',
    evidenceFocus: 'yet it is difficult to verify',
    approach: 'Tìm cụm đánh giá mức độ kiểm chứng của con số tiết kiệm năng lượng ở đoạn C.',
    connection: '“Difficult to verify” đối lập trực tiếp với “easy to confirm”. Hai cụm cùng nói về con số của Eastgate, nên chọn False.',
    trap: 'Một con số được nhắc nhiều có thể nghe đáng tin. Cụm “yet” báo rằng tác giả đang chất vấn khả năng kiểm chứng của nó.',
  },
  'bm-q9': {
    takeaway: 'Màng không ngăn được mọi nguồn nhiễm bẩn.',
    evidenceFocus: 'cannot prevent contamination from hands or equipment',
    approach: 'Gạch chân “independent tests” và “all”. Đối chiếu đúng loại thử nghiệm và mức độ phòng ngừa.',
    connection: 'Thử nghiệm độc lập chỉ thấy mức giảm khiêm tốn hơn, và màng không ngăn được nhiễm bẩn từ tay hoặc thiết bị. Có ngoại lệ rõ ràng nên chọn False.',
    trap: 'Số trên 90% thuộc thử nghiệm phòng thí nghiệm và nói về mức giảm. Nó không chứng minh rằng mọi nguồn nhiễm bẩn đều bị chặn.',
  },
  'bm-q10': {
    takeaway: 'Đa số công nghệ chưa vượt khỏi phòng thí nghiệm.',
    evidenceFocus: 'most had never progressed beyond the laboratory',
    approach: 'So phạm vi “most” và kết quả “had not moved beyond the laboratory” với câu về khảo sát ở đoạn F.',
    connection: '“Had never progressed beyond the laboratory” diễn đạt cùng ý với “had not moved beyond the laboratory”. Cả hai đều nói đa số công nghệ, nên chọn True.',
    trap: 'Đoạn G liệt kê vài ứng dụng có thật. Một số thành công vẫn phù hợp với kết luận rằng đa số chưa vượt khỏi phòng thí nghiệm.',
  },
  'bm-q11': {
    takeaway: 'Chim bói cá là mẫu cho mũi tàu.',
    evidenceFocus: 'on the model of a kingfisher',
    approach: 'Sau “a” cần danh từ số ít chỉ một loài chim. Mệnh đề phía sau mô tả cách nó lao vào nước.',
    connection: 'Đoạn B nối “on the model of a kingfisher” với hành động lao vào nước gần như không bắn tóe. “Very little disturbance” diễn đạt lại “almost without a splash”.',
    trap: 'Sau “modelled on a”, mệnh đề phía sau cho biết cần tên loài chim. Chép từ “kingfisher” trong bài, trong giới hạn hai từ.',
    sentence: 'The nose of the Shinkansen was modelled on a □, a bird that enters water with very little disturbance.',
  },
  'bm-q12': {
    takeaway: 'Khí nóng thoát ra qua ống khói.',
    evidenceFocus: 'releasing warm air through a chimney',
    approach: 'Cụm “warm air escapes through a” cần danh từ số ít chỉ lối thoát của khí nóng.',
    connection: 'Ở đoạn C, khí mát đi vào gần đáy và khí nóng thoát qua “a chimney”. “Escapes” trong đề tương ứng với “releasing” trong bài.',
    trap: '“Openings near the base” là nơi khí mát đi vào. Chọn “chimney” vì đề đang hỏi chiều thoát của khí nóng.',
    sentence: 'In termite mounds, warm air escapes through a □.',
  },
  'bm-q13': {
    takeaway: 'Bề mặt khiến vi khuẩn khó bám lại.',
    evidenceFocus: 'make it difficult for bacteria to settle',
    approach: 'Sau “hard for bacteria to” cần động từ nguyên mẫu chỉ hành động của vi khuẩn trên bề mặt.',
    connection: 'Đoạn D dùng “make it difficult for bacteria to settle”. “Making it hard” và “make it difficult” diễn đạt cùng ý, nên chép “settle”.',
    trap: '“Settlement” cũng xuất hiện trong đoạn nhưng là danh từ. Sau “to” trong cấu trúc này cần động từ.',
    sentence: '…making it hard for bacteria to □ on the surface.',
  },
  'tk-q14': {
    takeaway: 'Đồng hồ bóng phụ thuộc vào ánh sáng mặt trời.',
    evidenceFocus: 'useless after dark and on overcast days',
    approach: 'Đoạn B đi từ cách đồng hồ bóng hoạt động đến điều kiện khiến nó vô dụng.',
    connection: 'Thiết bị dùng bóng do mặt trời tạo ra, nên “after dark” và “on overcast days” giải thích giới hạn của nó. Heading iii gom được cách hoạt động và giới hạn.',
    trap: 'Giờ mùa hè và mùa đông khác nhau là chi tiết về cách chia thời gian ở Ai Cập. Chi tiết đó không nêu hạn chế chung của dụng cụ.',
  },
  'tk-q15': {
    takeaway: 'Đồng hồ nước đo thời gian bằng dòng chảy.',
    evidenceFocus: 'by the flow of liquid from one vessel into another',
    approach: 'Đọc hai câu đầu đoạn C để xác định nguyên lý rồi xem các ví dụ đang minh họa điều gì.',
    connection: 'Dòng nước chảy giữa hai bình giúp đo giờ cả trong nhà và ban đêm. Heading vi gọi đúng cơ chế này.',
    trap: 'Tòa tháp của Su Song chỉ là một ví dụ, bên cạnh tòa án Athens. Đoạn không nói các tháp được xây vì uy tín quốc gia.',
  },
  'tk-q16': {
    takeaway: 'Đồng hồ cơ ban đầu báo giờ cầu nguyện.',
    evidenceFocus: 'a reliable signal for prayers held at fixed hours',
    approach: 'Nối thiết bị mới ở đầu đoạn D với nhu cầu của những người sử dụng nó đầu tiên.',
    connection: 'Đồng hồ cơ đầu tiên được đặt ở tu viện và tháp nhà thờ để báo các giờ cầu nguyện cố định. Heading i bao quát cả thiết bị và nếp sinh hoạt.',
    trap: 'Tiếng chuông ảnh hưởng đến cả thị trấn ở cuối đoạn. Nó mô tả tác động về sau, còn xuất phát điểm của đoạn là đồng hồ cơ và nhu cầu báo giờ của tu viện.',
  },
  'tk-q17': {
    takeaway: 'Con lắc chuyển động đều giúp đồng hồ chính xác hơn.',
    evidenceFocus: 'reduce the daily error of the best clocks to less than a minute',
    approach: 'Tìm quan hệ nguyên nhân → kết quả giữa quan sát của Galileo và cải tiến của Huygens ở đoạn E.',
    connection: 'Con lắc có độ dài cố định mất cùng một khoảng thời gian cho mỗi nhịp. Huygens ứng dụng nguyên lý đó để giảm sai số xuống dưới một phút mỗi ngày.',
    trap: 'Hàng hải được chuẩn bị ở câu cuối nhưng là chủ đề được triển khai ở đoạn F. Heading ii bám vào ứng dụng vật lý để tăng độ chính xác ở đoạn E.',
  },
  'tk-q18': {
    takeaway: 'Tính kinh độ cần biết giờ chính xác ở một điểm tham chiếu.',
    evidenceFocus: 'the exact time at a fixed reference point while at sea',
    approach: 'Tìm vấn đề ở đầu đoạn F rồi đọc câu về Harrison như lời giải cho vấn đề ấy.',
    connection: 'Tính kinh độ cần biết thời gian chính xác ở một mốc cố định. Thiết bị của Harrison duy trì độ chính xác khi đi biển, nên heading v gom đúng hai ý.',
    trap: 'Giải thưởng và chuyến đi Jamaica mô tả lịch sử của lời giải. Chúng không bao quát nhu cầu xác định kinh độ của cả đoạn.',
  },
  'tk-q19': {
    takeaway: 'Một giờ mùa hè dài hơn một giờ mùa đông.',
    evidenceFocus: 'an hour in summer lasted considerably longer than an hour in winter',
    approach: 'So “duration of an Egyptian hour” với mệnh đề nói một giờ dài bao lâu ở các mùa.',
    connection: 'Người Ai Cập luôn chia thời gian có ánh sáng thành 12 phần. Vì ban ngày dài hơn vào mùa hè, mỗi phần cũng dài hơn, nên chọn True.',
    trap: '“Twelve equal parts” nghĩa là 12 phần bằng nhau trong cùng một ngày. Nó không nói một giờ mùa hè bằng một giờ mùa đông.',
  },
  'tk-q20': {
    takeaway: 'Chiều cao của tháp chưa cho biết nó có cao nhất hay không.',
    evidenceFocus: 'more than ten metres high',
    approach: 'Tìm dữ kiện cần cho so sánh nhất “the tallest structure in China”.',
    connection: 'Đoạn C chỉ cho biết tháp cao hơn 10 mét. Không có chiều cao công trình khác hay thứ hạng, nên chọn Not Given.',
    trap: 'Chiều cao cụ thể không chứng minh một công trình đứng đầu. Cũng không có công trình nào được nêu là cao hơn để chọn False.',
  },
  'tk-q21': {
    takeaway: 'Sai số có thể lên đến 15 phút trong một ngày.',
    evidenceFocus: 'gain or lose fifteen minutes in a single day',
    approach: 'Đối chiếu ngưỡng “within a few minutes a day” với sai số hằng ngày của đồng hồ điển hình.',
    connection: 'Một đồng hồ điển hình có thể nhanh hoặc chậm 15 phút trong một ngày. Sai số đó vượt vài phút, nên chọn False.',
    trap: '“Less than a minute” thuộc đồng hồ con lắc được cải tiến ở đoạn E. Đề hỏi đồng hồ cơ đời đầu ở đoạn D.',
  },
  'tk-q22': {
    takeaway: 'Dẫn chứng nói về sai số. Chi phí chế tạo chưa được nêu.',
    evidenceFocus: 'reduce the daily error',
    approach: 'Xác định điều được so sánh là chi phí chế tạo, rồi kiểm tra đồng hồ nước ở C và đồng hồ con lắc ở E.',
    connection: 'Đoạn C mô tả cách nước chảy. Đoạn E mô tả cơ chế con lắc và mức giảm sai số. Không đoạn nào đưa ra chi phí để xếp loại nào rẻ hơn.',
    trap: 'Cấu tạo nghe đơn giản hơn không đủ để suy ra giá thành thấp hơn. Đây là Not Given.',
  },
  'tk-q23': {
    takeaway: 'Harrison nhận phần lớn tiền thưởng vào cuối đời.',
    evidenceFocus: 'most of the money only late in life',
    approach: 'Kiểm tra riêng hai từ làm thay đổi mệnh đề: “whole” và “immediately”.',
    connection: 'Đoạn F nói Harrison chỉ nhận phần lớn số tiền vào cuối đời. “Most” khác “whole”, và “late in life” trái với “immediately”, nên chọn False.',
    trap: 'Có giải thưởng và chuyến đi thành công không chứng minh thời điểm chi trả. Câu cuối đoạn mới trả lời đúng chi tiết được hỏi.',
  },
  'tk-q24': {
    takeaway: 'Tiếng chuông tạo nhịp sinh hoạt chung cho cả thị trấn.',
    evidenceFocus: 'imposed a shared rhythm on the inhabitants of entire towns',
    approach: 'Đề hỏi mục đích nhắc đến tiếng chuông. Đọc tiếp sau “the regular sound of their bells” để tìm tác động.',
    connection: 'Tiếng chuông tạo nhịp chung cho cả thị trấn và thay đổi giờ làm việc. Đáp án A diễn đạt lại đúng tác động này.',
    trap: 'Tu viện và việc nhiều đồng hồ không có kim phút đều được đề cập. Bài không nói chuông hữu ích hơn kim hay đồng hồ chỉ có ở tu viện.',
    wrongOptions: {
      B: 'Đoạn D nói một số đồng hồ thiếu kim phút nhưng không xếp chuông hữu ích hơn kim.',
      C: 'Tu viện là nơi dùng ban đầu. Đoạn còn nhắc tháp nhà thờ và tác động đến cả thị trấn.',
      D: 'Tác giả mô tả ảnh hưởng của chuông đến nhịp sinh hoạt và không phê phán tiếng ồn.',
    },
  },
  'tk-q25-reference-time': {
    takeaway: 'Thủy thủ cần biết giờ chính xác ở một điểm tham chiếu.',
    evidenceFocus: 'the exact time at a fixed reference point while at sea',
    approach: 'Đọc từ “but” để phân biệt cách xác định vĩ độ với điều kiện cần để tính kinh độ.',
    connection: 'Thủy thủ cần biết chính xác giờ tại một điểm tham chiếu cố định khi đang ở trên biển. Đáp án C nêu khó khăn đó.',
    trap: 'Phương án A đánh tráo kinh độ với vĩ độ. Đoạn cũng không đưa la bàn hoặc hải đồ dòng biển làm nguyên nhân.',
    wrongOptions: {
      A: 'Đoạn F nói thủy thủ xác định được vĩ độ từ vị trí mặt trời. Đề hỏi kinh độ.',
      B: 'Đoạn F nêu việc thiếu giờ tham chiếu chính xác. Không có dẫn chứng quy lỗi cho la bàn.',
      D: 'Đoạn F không quy khó khăn về kinh độ cho hải đồ dòng biển. Câu có “but” nêu yêu cầu về giờ tham chiếu.',
    },
  },
  'tk-q26': {
    takeaway: 'Độ chính xác của đồng hồ nguyên tử hỗ trợ định vị vệ tinh.',
    evidenceFocus: 'underpins technologies that millions use daily, including satellite navigation',
    approach: 'Từ “yet” ở đoạn H báo hiệu lý do độ chính xác tưởng chừng dư thừa lại có ích.',
    connection: 'Định vị vệ tinh dựa vào chênh lệch rất nhỏ giữa thời điểm các tín hiệu đến. Đáp án B giữ đúng mối liên hệ giữa độ chính xác và ứng dụng.',
    trap: 'Việc đổi cơ sở định nghĩa giây sang dao động nguyên tử không có nghĩa là giây bị rút ngắn. “Underpins” chỉ rằng công nghệ đó dựa trên độ chính xác này.',
    wrongOptions: {
      A: 'Đoạn H nêu ứng dụng của đồng hồ nguyên tử. Không có kết luận rằng mọi đồng hồ cơ đều lỗi thời.',
      C: 'Vòng quay Trái Đất là cơ sở so sánh khi mô tả cách định nghĩa giây, còn tác giả nêu định vị vệ tinh làm ứng dụng.',
      D: 'Thay cách định nghĩa một giây không có nghĩa là một giây ngắn đi.',
    },
  },
};

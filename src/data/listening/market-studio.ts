import { choice, completion, diagram, FORM, listeningTest, optionsGroup, SENTENCE } from './author';

export const marketStudio = listeningTest('market-studio', 'Market Studio', [
  {
    title: 'Booking a stall for a makers’ market',
    context: 'You will hear a maker asking about taking a stall at a weekend market.',
    speakers: ['Owen', 'Martha'],
    blocks: [
      {
        groups: [completion('form_completion', FORM, [
          ['Surname: Owen ___', 'Keene', 'Owen đánh vần họ là K, E, E, N, E, gồm cả E cuối.'],
          ['Products to sell: hand-printed ___', 'postcards', 'Owen chọn chỉ bán “postcards” vì số tranh khung chưa đủ.'],
          ['Preferred space: a ___ stall', 'corner', 'Anh chọn “corner” để bảng ảnh được nhìn từ hai hướng.'],
          ['Stall fee after discount: £___', ['38', 'thirty-eight', 'thirty eight'], 'Người mới trả “thirty-eight pounds”, thấp hơn giá thường 45 bảng.'],
          ['Unloading gate: ___ Lane', 'Foundry', 'Xe phải vào qua “Foundry Lane”; cổng đường chính chỉ dành cho người đi bộ.'],
        ])],
        lines: `
          2 Market bookings, Martha here. Are you ringing about the winter market or our regular Sunday event?
          1 The Sunday one, please. I make things in a shared studio across town. One of the other makers said you sometimes keep spaces free for people who haven't done a market before.
          2 That's right. Let's see what you've got in mind. Can I take your name first?
          1 Owen Keene. That's K, E, E, N, E. People quite often leave the last letter off, and then my card payment doesn't go through against the booking.
          2 Thanks for spelling it. And what would you like to put on the table? We keep hot food a little way from paper goods, so it's useful to know now.
          1 Hand-printed postcards. I make framed prints as well, but I haven't got enough of those ready for a whole day, so I'll stick to postcards this time. They'll fit in two wooden trays.
          2 Right. The stalls in the middle are slightly longer, or there's a corner stall left by the window. The corner is smaller, but you'll get people passing on both sides.
          1 Could I take the corner? I'd like to hang one large picture showing how the printing works. More people might see it there.
          2 Fine. A stall would usually cost forty-five pounds for the day. As a first-time trader, you'll pay thirty-eight pounds. That includes a table. If you have a car to unload, use the gate on Foundry Lane. People can walk in from the high street, but we can't let cars in through that entrance.
          1 I've been down Foundry Lane before. That's much easier than trying to turn the car by the bus stop.
        `,
      },
      {
        groups: [completion('form_completion', FORM, [
          ['Drivers must leave the yard by ___ a.m.', ['8:40', '8.40', 'eight forty'], 'Xe phải rời sân trước “eight forty” để mở lối cho khách đi bộ.'],
          ['Cover the supplied table with a ___ cloth.', 'plain', 'Martha yêu cầu khăn “plain” vì nền họa tiết làm khó thấy hàng bày.'],
          ['Attach items to the board using ___, not tape.', 'clips', 'Người bán dùng “clips” để gắn đồ và tránh keo dính.'],
          ['Bring ___ for handwritten price signs.', 'card', 'Owen cần mang “card” đủ cứng để bảng giá đứng trên bàn.'],
          ['Give the booking reference at the ___ desk.', 'information', 'Martha chỉ tới “information desk” để đối chiếu số đặt chỗ.'],
        ])],
        lines: `
          1 The public opening time is nine, isn't it? How long can I keep the car in the yard?
          2 Be out by eight forty, please. We clear the yard a little before opening so people can walk across it safely. I usually tell new traders to arrive before eight if they're trying to decide how the table should look.
          1 I'll aim for that. Do you supply tablecloths as well as tables? I've got a blue one with leaves on it that I can use.
          2 Bring a plain cloth if possible. It's easier to see what's on a table when the background is quiet, and that blue one might be rather busy behind printed designs. Dark colours are fine.
          1 All right. You mentioned a board. Could I use tape to hold the picture up?
          2 Use clips instead. The tape we tried last year left marks when it got hot in the afternoon. You can borrow a couple of clips, but bring some if you've got them already.
          1 I haven't decided about prices yet. Would it be all right to write a price sign when I've unpacked?
          2 Certainly. Bring card to make the signs. Paper tends to fall over at the slightest movement, and the next stall may be selling something completely different at a different price. It helps if customers know which sign belongs to which item.
          1 Great. When I turn up, who checks the name on my booking?
          2 Go straight to the information desk and give them the reference from the message. There may be a queue at the till, but that's for collecting money from the shared sales table later on.
        `,
      },
    ],
  },
  {
    title: 'Facilities at the public weaving studio',
    context: 'You will hear a studio supervisor giving an induction to visitors.',
    speakers: ['Studio supervisor'],
    blocks: [
      {
        groups: [
          choice([['Why is the first induction session shorter than expected?', 'A', 'Khu giặt đang sửa đường ống nên buổi đầu bỏ phần tham quan đó.']], ['A room is being repaired', 'Too few people have booked', 'A tutor must leave early']),
          choice([['How are numbered baskets allocated?', 'B', 'Giỏ mang cùng số với bàn đã được xếp cho khách.']], ['By the kind of material needed', 'By the number on each visitor’s table', 'By the order in which visitors arrive']),
          choice([['What should visitors do with long pieces of waste yarn?', 'C', 'Sợi thừa dài để vào khay nông để lớp khác dùng làm vật đánh dấu.']], ['Wrap them around an empty reel', 'Take them home', 'Put them into the shallow tray']),
          choice([['When may visitors open the high windows?', 'B', 'Chỉ mở cửa sổ cao trong giờ nghỉ, khi mọi người đã rời khỏi bàn.']], ['Before anyone switches a machine on', 'When people have left the tables at break', 'Whenever the room feels too warm']),
          choice([['What do the white tags indicate?', 'A', 'Thẻ trắng gắn vào đồ trưng bày, nên khách có thể xem nhưng không được lấy làm vật liệu.']], ['Samples to look at only', 'Items waiting for repair', 'Materials free to take away']),
        ],
        lines: `
          1 Welcome to the weaving studio. The induction normally includes a visit to the wash room at the back. Some work is being done on the pipes in there, so this first session will finish a little earlier than advertised. There's still time to use the equipment at your tables before lunch.
          1 I hope you found the table listed against your name. Look under it and you'll see a basket with the same number. That's the one to use. The baskets all contain the same things. Even so, the numbers matter because you can leave your own work in one while everybody takes a break.
          1 At the end we'll sweep up. Anything short will go in the waste bin. When you have a long length of yarn left over, put it into the shallow tray on the low shelf. An evening class uses those lengths as markers. We used to wind them onto a reel, but it took too long to find pieces of the right length again.
          1 It can get quite warm by the windows. The high ones swing down across the end of two tables. We'll open those at the break, once everyone has left the tables. While we're working, ask me to open the door at the back if you need more air. It's less likely to catch someone by surprise.
          1 There's a shelf of finished pieces near the door. The ones with white tags are our display samples. You can look closely at those to see how a pattern changes with the thread, but the samples stay here. Anything with a green tag can be used for practice.
        `,
      },
      {
        groups: [optionsGroup('matching', 'What should you do at each point? Choose five letters. Use each letter once.', [
          'Sign for a tool', 'Put the date on something', 'Ask for a demonstration', 'Check whether something is dry',
          'Cover a surface', 'Report a material shortage', 'Return an item to the owner',
        ], [
          ['Before using the sample loom', 'C', 'Người mới phải nhờ hướng dẫn cách nhả lực căng trước khi dùng khung mẫu.'],
          ['When leaving an unfinished piece', 'B', 'Ghi ngày vào thẻ giúp nhận ra đồ đã để quá lâu.'],
          ['Before using the heated iron', 'D', 'Kiểm tra phần vải có khô hết không trước khi ủi.'],
          ['When working with dye', 'E', 'Phải trải tấm lót để thuốc nhuộm không ngấm xuống mặt gỗ.'],
          ['On taking home a borrowed shuttle', 'A', 'Khách ký vào sổ để nhóm biết ai đang giữ con thoi.'],
        ])],
        lines: `
          1 We've also got some rules for individual jobs where a mistake can delay the next person. If you're about to use the sample loom, ask one of us to demonstrate how to release the tension. It takes less than a minute, and the part you need to move isn't particularly obvious the first time.
          1 You may use the rack if your work won't be finished by the end of the day. Put the date on the tag when you leave it. We clear space at the end of the month by checking those dates; a piece from yesterday is likely to still belong to somebody who's working on it.
          1 At the ironing board, test whether the middle of your piece is dry, even if the edges look ready. Wet cloth can stick to the practice iron. You can put it back by the fan and come back to it while you do another job.
          1 The dye is on the other side of the room. Before you open one of the pots, get a mat out to cover the wooden surface. A splash that gets past the board can soak into the table and stain somebody else's work weeks later.
          1 Finally, some of you will want to finish at home and borrow a shuttle. If you take one out of the building, sign the tool book. We can then tell which shuttles are being used and which are supposed to be in the drawer. You don't need to do that for anything that stays on your table.
          1 Those are the things we keep having to remind people about. The full sheet is inside your basket, so you can look at it later when you've actually got the tools in front of you.
        `,
      },
    ],
  },
  {
    title: 'Studying street musicians and passing audiences',
    context: 'You will hear two students discussing a study of how people respond to street musicians.',
    speakers: ['Jamie', 'Leila'],
    blocks: [
      {
        groups: [
          choice([['What did the tutor find unclear about the proposal?', 'C', 'Người hướng dẫn muốn giải thích “audience” có bao gồm người nhìn mà không dừng không.']], ['The length of each observation', 'The choice of performance locations', 'The definition of an audience member']),
          choice([['Why will they avoid comparing different musicians?', 'A', 'Mỗi người chơi và chọn tiết mục khác nhau, khó tách ảnh hưởng của địa điểm.']], ['Performances might influence the results in different ways', 'Players might not agree to participate', 'Too many researchers would be needed']),
          choice([['What surprised Jamie about his first count?', 'C', 'Một số người nghe vẫn đứng phía sau ngoài tầm nhìn của nghệ sĩ.']], ['Listeners tended to leave before songs ended', 'Many people returned with friends', 'Some listeners stayed out of sight of the player']),
          choice([['What do they decide about older observations?', 'B', 'Họ dùng ghi chép cũ để chỉnh cách thu thập rồi bắt đầu bộ số liệu chính mới.']], ['Add them to the main results', 'Use them to improve the research method', 'Ask a tutor to interpret them']),
          choice([['Where will the two observers sit for a trial?', 'A', 'Cả hai ngồi cạnh nhau trên cùng một băng ghế để loại ảnh hưởng của góc nhìn.']], ['Side by side on a bench', 'On opposite sides of the square', 'At a window above the square']),
        ],
        lines: `
          1 The tutor says our idea is all right, but her note against the word audience was quite pointed. Does it mean someone who stops, or does it include the people who turn to look and keep walking?
          2 We'd have to decide that before we count anyone. Another suggestion was to compare two players on the same spot. That might be interesting in its own right, but if one plays fast tunes and the other does quiet songs, we won't be able to say whether we're seeing an effect of the pitch or the music itself.
          1 Let's stick with one musician then. I watched Mel for half an hour on Friday. The surprise was how many people stood in a passage behind the place where she was playing. They could hear everything, but she couldn't actually see them. I'd have missed those people if I'd stood next to her.
          2 We can't put a count like that into the main spreadsheet if nobody else was following those people. I think the older notes should help us work out what to watch and where to sit. We can start the proper results once we've got a method that both of us can use.
          1 All right. Could we sit on opposite sides and see how much the view changes? Or would it be better to try that after we've agreed what to count?
          2 After, definitely. For the first trial let's sit side by side on one bench. If our totals disagree from the same vantage point, we'll know there's something about the counting rule we still need to fix.
        `,
      },
      {
        groups: [optionsGroup('matching', 'Which detail will the students record for each purpose? Use each letter once.', [
          'Total pedestrians on the street', 'The time of each change in volume', 'A rough direction of travel',
          'The number of uninterrupted minutes', 'A weather reading', 'The number of nearby seats', 'A short description of other events',
        ], [
          ['Estimate the proportion of people who stop', 'A', 'Tổng số người qua đường là mẫu số để tính tỷ lệ dừng.'],
          ['Identify people likely to be counted twice', 'C', 'Ghi hướng di chuyển giúp nhận ra nhóm quay lại từ phía đối diện.'],
          ['Recognise competition for attention', 'G', 'Ghi sự kiện lân cận như xiếc đường phố để biết người qua đường đang chú ý gì khác.'],
          ['Compare equal amounts of performance', 'D', 'Đếm số phút chơi liên tục để các lần so sánh có thời lượng tương đương.'],
          ['Test whether opportunities to rest affect stopping', 'F', 'Số ghế gần đó giúp kiểm tra liệu chỗ ngồi có làm người đi đường dừng nhiều hơn.'],
        ])],
        lines: `
          2 Suppose ten people stop at each pitch. That only tells us something if about the same number of people walk past in the first place. Let's get the pedestrian totals as well, using the button on the spare counter. We can divide one figure by the other afterwards.
          1 There's a risk that we count a family on its way in and then count the same people coming back. We needn't write down what they look like. We could keep a rough direction of travel, just towards the river or away from it. Then we'll have something to go on if we see a group turn round.
          2 Last month there was a street circus at the other end of the square. That might pull people's attention elsewhere even if the music is good. Let's leave room for a short note about other things going on nearby. It won't take long unless there's a lot happening.
          1 We should also count the minutes during which Mel is actually playing continuously. In one set she stopped for ages to replace a broken string, which wouldn't be fair to compare with a full half-hour of songs.
          2 Yes. And could we note the number of seats in the immediate area? In some places you can sit down without looking as though you've agreed to listen. I'd like to see whether people are more willing to pause when there's somewhere to rest.
          1 Good idea. We'll count benches as places for three people unless there's a fixed divider. That will be close enough for the comparison.
        `,
      },
    ],
  },
  {
    title: 'Measuring the movement of cloth',
    context: 'You will hear an engineering lecturer describe a test rig for comparing fabrics.',
    speakers: ['Lecturer'],
    blocks: [
      {
        groups: [diagram('/listening/fabric-rig.svg', 'A horizontal fabric test rig. Arrow 31 points to the fixture holding the left end of a strip. Arrow 32 points to the cylindrical guide at the right. Arrow 33 points to the hanging mass. Arrow 34 points to the vertical measuring marks. Arrow 35 points to the transparent protection around the hanging side.', [
          ['31 • Fixed holder: ___', 'clamp', 'Bộ phận giữ một đầu vải không dịch chuyển là “clamp”.'],
          ['32 • Rounded guide: ___', 'roller', 'Đầu vải còn lại đi qua “roller” để đổi hướng với lực cản nhỏ.'],
          ['33 • Suspended load: ___', 'weight', 'Giảng viên treo “weight” vào đầu vải đi xuống để tạo lực.'],
          ['34 • Marked measurement guide: ___', 'scale', 'Đọc phần vải dịch chuyển bằng các vạch trên “scale”.'],
          ['35 • Protective cover: ___', 'shield', '“Shield” trong suốt giữ người đứng ngoài đường rơi của quả cân.'],
        ])],
        lines: `
          1 When a shop describes some cloth as stretchy, that might mean several things. It could move a long way under quite a small pull. Or it may return nearly to its original size when the pull is removed. If we're designing a product, those are separate properties. This simple rig is a way of studying the first one.
          1 Start on the left of the drawing, where a clamp grips one end of a strip. It holds the strip still without the experimenter having to touch it. Check that you've put in the same length of fabric each time, or the grip can make a light fabric look stiffer than it really is.
          1 The free end goes over a roller. A strip could simply be hung straight down, but here we want a long section we can see along the bench. The roller changes the direction of the pull. It's mounted on bearings so it doesn't introduce much resistance of its own.
          1 On the end that hangs down we attach a weight. It should be lifted on gently. If you drop it the last centimetre, the material is subjected to a jump in force and you may stretch it further than you intended before you have taken the first reading.
          1 The scale beside the hanging end has small marks at two-millimetre intervals. Before adding the load, note where the little red line on the holder stands against that scale. You then have a starting position even if the strip isn't exactly the same length as the previous one.
          1 The last thing in the drawing is the clear shield. It keeps people out of the path of the load if a strip tears. The reason it's clear is so you can still see the holder without leaning into the space below the roller.
        `,
      },
      {
        groups: [completion('sentence_completion', SENTENCE, [
          ['Cut several strips in the same ___ for the first comparison.', 'direction', 'Vải co giãn khác nhau theo thớ; lần đầu cắt mọi dải cùng “direction”.'],
          ['Record the room’s ___ before testing the strips.', 'humidity', 'Cần ghi “humidity” vì một số sợi hấp thụ nước từ không khí.'],
          ['Wait for any ___ to stop before taking a reading.', 'movement', 'Chờ “movement” dừng hẳn trước khi đọc thước.'],
          ['Make a second set of readings after the load is ___.', 'removed', 'Ghi bộ số liệu tiếp theo khi tải đã được “removed”.'],
          ['Use the spread of results to detect ___ in the material.', 'variation', 'Độ phân tán cho thấy “variation” giữa các mẫu của cùng tấm vải.'],
        ])],
        lines: `
          1 Take a moment to prepare the material before you put it on the rig. Most woven cloth behaves differently along and across the roll. For this first comparison cut every strip in the same direction. You'll test the other direction separately when you've had some practice keeping the cuts straight.
          1 Then note the humidity in the room. Some fibres take up water from the air, and they can respond quite differently if they've absorbed a lot. The instrument for that is on the windowsill. Read it before you start, since it won't necessarily show the same value after a door has been open all morning.
          1 When you attach the load, wait for the movement to stop before you read the scale. You might see the holder rise and fall briefly. If the strip is particularly soft, that may take several seconds. Don't hold it steady with a finger. That would take away some of the force you're trying to apply.
          1 You'll also make a second set of readings. Wait until the load has been removed to take those. If the strip hasn't gone back to where it started, it may have a permanent extension. Alternatively it might simply need time to recover. That's why we will use a set interval for everyone.
          1 To see what you've learnt, look at the spread of values as well as the average. If pieces from one roll give unusually different readings, you might be seeing genuine variation in the material. Repeating a measurement on one strip will help you decide whether differences came from the cloth or from the way you used the rig.
        `,
      },
    ],
  },
]);

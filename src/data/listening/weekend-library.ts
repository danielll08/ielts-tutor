import { choice, completion, diagram, FORM, listeningTest, optionsGroup, SENTENCE } from './author';

export const weekendLibrary = listeningTest('weekend-library', 'Weekend Library', [
  {
    title: 'Joining a tool library',
    context: 'You will hear a caller asking about joining a library that lends tools.',
    speakers: ['Priya', 'Ellie'],
    blocks: [
      {
        groups: [completion('form_completion', FORM, [
          ['Surname: Priya ___', 'Mistry', 'Priya xác nhận họ là “Mistry” rồi đánh vần M, I, S, T, R, Y.'],
          ['Active email: priya@___.net', 'postlane', 'Địa chỉ đang dùng là priya at postlane dot net, còn hộp thư công việc đã bỏ.'],
          ['Annual membership fee: £___', ['24', 'twenty-four', 'twenty four'], 'Phí tiêu chuẩn cả năm là “twenty-four pounds”; 12 bảng áp dụng cho sinh viên.'],
          ['Joining day: ___', 'Saturday', 'Priya làm việc tối thứ Sáu và chọn “Saturday” để đăng ký trực tiếp.'],
          ['Branch: ___ Mill', 'Juniper', 'Ellie đặt lịch tại “Juniper Mill”, còn Market Lane chỉ là nơi trả đồ.'],
        ])],
        lines: `
          2 Good morning, Westmere Tool Library, Ellie speaking. We lend things like drills and step ladders, and we also have a small repair bench. How can I help?
          1 I saw your shelf at the street fair and picked up a leaflet. My husband wanted to buy a drill just to put up two shelves, and this sounds a lot more sensible. Could I join over the phone?
          2 I can start the application now. You'll have to complete it in person so that we can check your address. Let me open a new record. What's your full name?
          1 Priya Mistry. That's M, I, S, T, R, Y. There are two people called Priya in my road, so if you've started typing already, make sure the surname is there.
          2 Got it. We'll send a reminder each time a loan is due back. Is the work email on the slip you filled in at the fair still good?
          1 I've stopped using it. Could you put priya at postlane dot net instead? Postlane is one word. I'll actually see messages there at weekends.
          2 Right. There is a standard membership fee of twenty-four pounds for the whole year. Students pay twelve. Most hand tools are included, and there's a small charge for some of the larger machines because we get them professionally checked.
          1 That sounds fair. The leaflet says there's a joining session on Friday evening, but that's my late shift. Saturday would be easier if anyone's in then. I could come straight after the food shop.
          2 Saturday is fine. Come to Juniper Mill, where we have the desk that deals with new members. You might also see Market Lane on the map. That's our return point, and you won't find anyone there to issue a new card.
          1 Ah, I'm glad I asked. I've walked past the Market Lane shop before but I don't think I've ever been inside the mill.
        `,
      },
      {
        groups: [completion('form_completion', FORM, [
          ['Photographic ID to bring: ___', 'passport', 'Bằng lái của Priya đang gửi đi đổi, nên cô quyết định mang “passport”.'],
          ['Proof of current address: ___', 'council letter', 'Hóa đơn điện còn địa chỉ cũ, nhưng “council letter” ghi đúng địa chỉ hiện tại.'],
          ['First tool wanted: ___', 'stud detector', 'Máy khoan mượn được từ nhà bên; Priya nhờ giữ “stud detector”.'],
          ['Tool locker number: ___', ['17', 'seventeen'], 'Ellie yêu cầu tìm “number seventeen”, nơi có cánh cửa màu vàng.'],
          ['Bring a ___ to carry the tool home.', 'cloth bag', 'Ellie khuyên mang “a cloth bag” để đựng thiết bị cùng hộp bảo vệ.'],
        ])],
        lines: `
          1 What should I take with me? I changed flats in February and a lot of things are still in boxes. I can find my passport easily enough. My driving licence is away being changed, so I'll bring the passport.
          2 Yes, that's fine for your photograph. Then we need something showing where you live now. You can show us a document on your phone if you prefer. It has to show your name as well, so a letter addressed to the occupier wouldn't work.
          1 The electricity bill still has my previous address. Oh, I've got a council letter with the new address and my name on the same page. I'll bring that. I was going to ring you later to reserve a drill as well.
          2 What kind of wall are you putting the shelves on? We can lend you something to see where the timber is behind the plaster. A lot of people discover after they've made a hole that it's in entirely the wrong place.
          1 The neighbour's just offered me a drill, actually. Would you put a stud detector aside for me? I'd rather check before I make a mess. I can look up how to use it this evening if you tell me the make.
          2 I'll note that. After we issue the card, you collect the tool from a locker across the corridor. Look for number seventeen. It's the one with a yellow door at about shoulder height. The numbers aren't in order because a few lockers were added later.
          1 Will I need any kind of case to get it home? I'll probably be walking and I've only got a little handbag.
          2 Bring a cloth bag. The tool comes in a protective box, but it hasn't got a handle. The box is about the size of a paperback, so you don't need anything huge. We'll show you how to test the batteries while you're there.
        `,
      },
    ],
  },
  {
    title: 'Finding your way around Fernbank',
    context: 'You will hear a guide welcoming visitors to Fernbank Community Garden.',
    speakers: ['Garden guide'],
    blocks: [
      {
        groups: [optionsGroup('map_labelling', 'Label the map. Choose the correct letter, A–G.', [
          'Location A', 'Location B', 'Location C', 'Location D', 'Location E', 'Location F', 'Location G',
        ], [
          ['Seed exchange', 'F', 'Qua cổng ở phía nam, vị trí đầu tiên bên phải đường chính là F.'],
          ['Repair bench', 'A', 'Đi nhánh rẽ trái sau hồ; nhà nhỏ cuối đường phía tây bắc là A.'],
          ['Water station', 'C', 'Điểm lấy nước ở góc đông bắc, ngay phía trên sân chơi, tức C.'],
          ['Quiet deck', 'G', 'Đi hết đường bên đông về phía nam, sau điểm giao với đường ngang, sẽ tới G.'],
          ['Orchard entrance', 'B', 'Cổng vườn cây ăn quả nằm cuối đường trung tâm, thẳng về phía bắc, tại B.'],
        ], {
          src: '/listening/fernbank-map.svg',
          alt: 'North is up. From the south gate, the main path goes north to B, passing F immediately east and the pond west. Beyond the pond a west branch ends at A. From the east end of the cross path, the east path runs north past the playground to C and south to G. E and F are opposite each other near the gate, with E to the west and F to the east. D is on the eastern cross path.',
        })],
        lines: `
          1 Welcome to Fernbank. The garden looks rather small from the street, but two paths disappear behind the old greenhouse and it's very easy to come out somewhere unexpected. Keep the map with the arrow pointing up. You've entered at the bottom of the page, through the gate with the blue posts. You'll leave by the same gate when we're finished.
          1 Let's locate the seed exchange first. As you go in, follow the main path for just a few metres. The first marked place on your right is a cupboard with shallow drawers. That's where you can take a packet or leave one. There's another cupboard further along on that side, but we keep children's gloves in it.
          1 Now, if you've brought something in for the repair bench, continue north until the pond is behind you. Ignore the gap in the hedge just before the pond. The next turning on the left leads all the way to a little building at the west end of that path. That's where the volunteers will be waiting.
          1 There's drinking water in the big metal container at the station in the north-east corner. From the cross path take the east path north, go past the playground, and you'll see it when you reach the fence. The tap by the pond is connected to a tank for the beds, so please don't fill drinking bottles there.
          1 To reach the quiet deck from there, walk back down the east path. Keep going past the junction with the cross path and stop where the path ends at the south. There are no signs on the deck because it's meant to be a quiet place to sit and watch the insects.
          1 The orchard has a separate entrance. If you're back at the main gate, just take the central path and keep going straight, even when you reach the cross path. You'll see an arch across the path at the northern boundary. That's the entrance. We haven't opened the side door for visitors this morning.
        `,
      },
      {
        groups: [
          choice([['What should visitors do before borrowing gloves?', 'B', 'Hướng dẫn yêu cầu chọn cỡ rồi ghi cỡ găng lên thẻ mượn.']], ['Leave a deposit', 'Record the size they take', 'Ask a volunteer to fit them']),
          choice([['Why are visitors asked to leave windfallen apples where they are?', 'C', 'Táo rụng được để lại làm thức ăn và nơi thu hút côn trùng.']], ['Staff need to count them', 'They may still be sprayed', 'They attract insects']),
          choice([['What is available to people without a booked activity?', 'A', 'Khách đi tự do có thể dùng “the birdwatching sheets” mà không cần đặt trước.']], ['Birdwatching sheets', 'A guided repair session', 'A tasting in the greenhouse']),
          choice([['What will happen if the afternoon gets windy?', 'C', 'Nếu dây cờ căng do gió, phần trình diễn chuyển vào nhà kho.']], ['The garden closes early', 'The talk starts later', 'The demonstration moves indoors']),
          choice([['How should visitors report a broken sign?', 'B', 'Người hướng dẫn yêu cầu chụp ảnh để nhóm biết đúng tấm biển cần sửa.']], ['Mark the spot on their map', 'Take a photograph', 'Tell the person at the gate']),
        ],
        lines: `
          1 A few things that will help the day go smoothly. If you're wearing gardening clothes but have forgotten gloves, the cupboard just beyond the seed exchange is open. Pick a size and write it on the loan card before you take the pair. We used to ask for a small deposit, but it turned out the volunteers spent half their day finding change.
          1 Our trees are still quite young, and the fruit you can reach will be available to pick next month. You might see good-looking apples already lying under the branches. We leave those to attract insects into the orchard, so please keep them where they are. The gardener can explain why that matters for next year's crop.
          1 You don't need to have booked an activity to enjoy a visit. The birdwatching sheets are next to the gate, and you can borrow a clipboard if you'd like to take one round. The repair session is already full, and we won't have the greenhouse tasting until our open weekend next month.
          1 At three, there'll be a short demonstration of making pots from old newspaper. It's usually outside because it's easier to gather around a table. We use the bunting to judge the wind. If it's stretched out instead of hanging loosely, we'll move the demonstration into the shed. It will still start at three, and you'll hear a bell.
          1 Finally, we put in new signs last spring. If you see a broken one, take a photograph so we can identify the exact sign. There's a contact address on your map. Our gate volunteer is often swapped at lunchtime and may be dealing with a queue, so sending a photo is much more likely to reach the right person.
        `,
      },
    ],
  },
  {
    title: 'Designing a book-share study',
    context: 'You will hear two students discussing a project on book-sharing shelves.',
    speakers: ['Meera', 'Hannah'],
    blocks: [
      {
        groups: [
          choice([['Why have the students dropped their original comparison between neighbourhoods?', 'B', 'Họ không tách được khác biệt về giao thông, loại nhà và các tiện ích.']], ['One neighbourhood has no shelf', 'Too many features differ between areas', 'The council cannot share its figures']),
          choice([['How will the students choose the four shelves?', 'C', 'Cả hai quyết định chọn những kệ ở các điểm dừng trên cùng một tuyến xe buýt.']], ['Select the most heavily used sites', 'Ask residents to nominate favourites', 'Use sites along the same bus route']),
          choice([['What problem did the pilot reveal about taking photographs?', 'A', 'Ảnh khó cho biết sách được lấy khi nào, vì có khoảng cách dài giữa hai lần chụp.']], ['They give an incomplete record of timing', 'They cannot show which shelves are full', 'They make volunteers feel watched']),
          choice([['Why will paper logs be used?', 'C', 'Dùng giấy để người không có điện thoại hoặc pin vẫn ghi được.']], ['They are easier for students to code', 'They help prevent duplicate entries', 'They are accessible without a phone']),
          choice([['What will the students do about school holidays?', 'B', 'Họ quyết định thu thập dữ liệu cả kỳ nghỉ rồi đánh dấu riêng những ngày đó.']], ['End the project before they start', 'Collect data and mark those dates', 'Extend the study by one week']),
        ],
        lines: `
          1 Hannah, I've had another look at the plan we handed in. I'd hoped to compare a wealthier area with a less wealthy one. But in our two areas everything changes at once. One has buses every ten minutes and blocks of flats, and the other is houses and has barely any shops. We couldn't work out what accounted for any difference.
          2 Fair point. The council did say we could have their figures, but that wouldn't solve it. What if we took four shelves just along the number sixty-three route? We could visit each of them without a car and they'd all serve people making the same basic journey.
          1 Great. I did a little pilot at the one by the station. I took a picture of it every morning. What the pictures don't tell you is when a book left. It could be five minutes after the first picture or just before the next one. That matters if we want to say anything about patterns at different times of day.
          2 Could we ask people to make a tally when they take something? There's an online form we could put behind one of those square codes, but last week my phone died on the way to college. Not everyone carries one to begin with. A sheet of paper and a pencil would let them all take part.
          1 Yes. The term dates are awkward, though. Two of our weeks fall in the school holidays. Do we want to cut it short?
          2 I'd keep those weeks in. Let's flag the holiday days on the record so we can see whether anything unusual is going on. Keeping both sorts of days seems better than treating the ones we happen to have chosen as typical.
        `,
      },
      {
        groups: [optionsGroup('matching', 'Match each task to the reason for doing it. You may use each letter once.', [
          'Make comparisons fairer', 'Protect participants’ identities', 'Check whether people interpret something the same way',
          'Save time on the final visit', 'Find out why a transaction went unrecorded', 'Identify books unsuitable for the shelf', 'Avoid losing records in wet weather',
        ], [
          ['Round observation periods to fixed slots', 'A', 'Khung giờ cố định giúp so sánh các địa điểm vì thời lượng quan sát bằng nhau.'],
          ['Use tally marks instead of names', 'B', 'Dấu gạch ghi lượt sử dụng mà không cho biết danh tính.'],
          ['Ask two students to classify the same books', 'C', 'So sánh nhãn của hai người cho biết quy tắc phân loại có được hiểu như nhau không.'],
          ['Fit a clear cover over each log', 'G', 'Bìa trong ngăn mưa làm nhòe hoặc hỏng phiếu giấy.'],
          ['Interview a few people who walk away', 'E', 'Trao đổi ngắn giúp biết vì sao có người lấy sách mà không ghi lượt.'],
        ])],
        lines: `
          2 For the details of the recording sheet, we said we'd visit whenever we could. That could mean sitting there fifty minutes at the station and only twenty at the sports centre. Let's use fixed observation slots of the same length. Then if we get different counts we won't simply be comparing different amounts of time.
          1 Agreed. In another study I saw visitors write their names. It wouldn't help our questions at all, and somebody might take a book on a personal subject and feel uncomfortable about leaving their name there. They can just put a tally mark on the page.
          2 I also want two of us to classify the same ten books. The sheet currently says fiction, reference and children's, but what about an illustrated dictionary? If we give the same book different labels, we'll know there's something in our instructions we need to agree on.
          1 Remember to bring something to keep those logs dry. The roof sticks out only a little way and I saw the rain come under it sideways on Tuesday. A clear cover over each log would mean people can still see where to put their marks, and we wouldn't lose a week's work.
          2 One more task. Let's talk to a few people who take a book and just walk away. I don't mean tell them off. I'd like to know why their transactions weren't recorded. A visitor might not have seen the log, or perhaps the pencil has rolled away. Those would suggest very different changes to the arrangement.
          1 Good. We'll introduce ourselves after they've left the shelf area so we haven't prompted them while they're making the choice. If someone's in a hurry, that's fine. We can write one sentence about what we heard and leave it at that.
        `,
      },
    ],
  },
  {
    title: 'Reading temperature in small gardens',
    context: 'You will hear part of an environmental science lecture about measuring urban temperatures.',
    speakers: ['Lecturer'],
    blocks: [
      {
        groups: [diagram('/listening/temperature-screen.svg', 'Cutaway of a temperature screen on a stand. Arrow 31 points to the slatted side. Arrow 32 points to the central measuring component. Arrow 33 points to the outer coating. Arrow 34 points to the wire opening at the bottom. Arrow 35 points to the surface under the stand.', [
          ['31 • Openings in the side walls: ___', 'slots', 'Giảng viên gọi các khe cho không khí đi qua là “slots”.'],
          ['32 • Component at the centre: ___', 'sensor', 'Thiết bị ở giữa vỏ che được gọi là “sensor”.'],
          ['33 • Reflective surface treatment: ___', 'paint', 'Lớp “paint” trắng phản xạ phần lớn bức xạ tới.'],
          ['34 • Wire opening at the base: ___', 'notch', 'Dây đi qua rãnh “notch” dưới đáy để tránh nước mưa.'],
          ['35 • Preferred surface beneath the stand: ___', 'grass', 'Khi so sánh các vườn, nhóm dựng giá trên “grass”.'],
        ])],
        lines: `
          1 Private gardens are often missing from city temperature maps. A weather station on a rooftop can be excellent at recording the weather above the buildings, while telling us very little about the air where someone sits under a tree. Today we're looking at a simple field instrument that allows us to make useful comparisons at the scale of a single street.
          1 Look at the side walls in the drawing. You can see several horizontal slots. These are narrow enough to shade the inside when the sun is fairly high, yet together they give the wind enough space to carry fresh air through. If we put the instrument in a plastic box with solid sides, we would be measuring a warm pocket of air trapped by our own equipment.
          1 At the very centre of the space is the sensor. It's roughly the size of a large coin, although it looks much bigger on the page. Its position matters because the inside surfaces warm up slightly as the day goes on. If a sensor touches one of them, the number on the screen may reflect the temperature of the material rather than the surrounding air.
          1 The outer coating shown here is white paint. Its role is to reflect much of the incoming radiation. A dark casing of the same shape might give equally reliable readings on a cloudy afternoon, and then start producing systematically higher values as soon as a gap opened in the clouds.
          1 Notice where the wire leaves the box. It passes through a notch cut into the bottom edge. This keeps the wire out of the way when a technician opens the front and makes it harder for rain travelling along the wire to get into the housing. The wire then runs down the inside of the stand.
          1 What should the stand be above? For our comparison we chose grass. We could have picked another surface, but in a study of ten gardens we did want a constant. Pavement can hold heat after sunset for long enough to shift the evening values.
        `,
      },
      {
        groups: [completion('sentence_completion', SENTENCE, [
          ['Team members checked every instrument against a reference unit before ___ to the sites.', 'transport', 'Việc đối chiếu máy chuẩn được làm “before transport”.'],
          ['Taking simultaneous readings reduced the effect of short-lived changes in ___.', 'cloud', 'Các điểm đo cùng lúc để đám “cloud” đi ngang không tạo khác biệt giả giữa các vườn.'],
          ['Garden owners were asked to log any use of a ___.', 'sprinkler', 'Chủ vườn ghi lần bật “sprinkler” để nhóm giải thích giá trị giảm.'],
          ['The clearest temperature difference occurred during the ___.', 'evening', 'Khác biệt rõ nhất vào “evening”, sau khi nắng đã xuống.'],
          ['The team reports the ___ so readers can see the spread in the readings.', 'range', 'Giảng viên dùng “range” để thể hiện khoảng giữa giá trị nhỏ nhất và lớn nhất.'],
        ])],
        lines: `
          1 Now consider what happens after your instruments have been built. They rarely agree to the last decimal place. Before transport, we ran them all beside a reference instrument for an hour. We labelled one that was consistently high and adjusted its readings afterwards. Had it gone straight into a garden, we might have been tempted to explain its unusual readings by looking at the garden itself.
          1 Once they were in their positions, we set the instruments to take readings simultaneously. This is different from watching the street with one portable device, visiting one garden after another. A brief change in cloud can alter the amount of heat reaching a site. On a walk, a passing cloud could make the last few gardens seem cooler simply because they were visited later.
          1 We did ask households to continue their usual routines. However, they were asked to put a note in a shared diary whenever they used a sprinkler. The instrument was far enough away not to get wet, but there was sometimes a marked dip in readings as water evaporated from the lawn. Without those notes we would have needed to guess what had happened.
          1 We expected the clearest differences in the middle of the afternoon, but the greatest and most consistent contrast appeared in the evening. Gardens behind brick walls took longer to cool once direct sunshine had gone. On hotter days it took nearly two hours for the readings to come together again.
          1 Finally, don't overlook what the result means for a reader. If you report one average, it can sound as though every garden cooled by almost that amount. The team reported the range alongside the average so that readers could see how far apart the smallest and largest changes were. That matters if someone wants to repeat the project on another street.
        `,
      },
    ],
  },
]);

import { choice, completion, diagram, FORM, listeningTest, optionsGroup, SENTENCE } from './author';

export const harbourWorks = listeningTest('harbour-works', 'Harbour Works', [
  {
    title: 'Booking a harbour clean-up',
    context: 'You will hear a volunteer making arrangements for a harbour clean-up.',
    speakers: ['Alex', 'Coordinator'],
    blocks: [
      {
        groups: [completion('form_completion', FORM, [
          ['Volunteer: Alex ___', 'Wren', 'Alex nói họ “Wren” và đánh vần W, R, E, N.'],
          ['Number of people in the booking: ___', ['3', 'three'], 'Một người hủy, nên Alex đặt chỗ cho “three”.'],
          ['Date: 19 ___', 'June', 'Ngày 19 tháng Sáu có chỗ cho cả nhóm, còn tháng Năm đã kín.'],
          ['Meeting point: ___ steps', 'granite', 'Nhóm tập trung ở “granite steps”, cạnh phòng bán vé cũ.'],
          ['Start time: ___ a.m.', ['9:15', '9.15', 'nine fifteen'], 'Khách được yêu cầu có mặt vào “nine fifteen” để chia thiết bị.'],
        ])],
        lines: `
          2 Harbour Volunteers, how can I help?
          1 Hello. I saw that you're looking for people to collect litter on the beach and around the old pier. I go kayaking there sometimes and I'd like to help. Is the online form also for groups?
          2 It is, but I can take your details now and send you the group link afterwards. That way everyone else can give us their own details. What name shall I put on the reservation?
          1 Alex Wren. Wren like the bird. That's W, R, E, N. Originally four of us were going to come, but my flatmate has been called in to work. So just three in the booking, please.
          2 Fine. We only take eight per leader because the ground is uneven in a couple of places. Now, we advertised the nineteenth of May first and that's filled up, but the nineteenth of June has space for three. Would that suit everybody?
          1 June would be easier, actually. Two of us will be finishing a course the week before, and we haven't made any plans for after that. Where should we come?
          2 Do you know the former ticket office by the harbour? The granite steps next to it are our meeting point. There are some wooden steps closer to the car park, but those are used by the sailing club and you won't see our group from there.
          1 All right. What's the earliest we'd need to be there? I'll have to check the bus.
          2 We'll go down to the beach at half past nine, but please come at nine fifteen. It takes a few minutes to hand out equipment and sort people into teams.
        `,
      },
      {
        groups: [completion('form_completion', FORM, [
          ['Footwear required: ___', 'boots', 'Nhân viên yêu cầu “boots” dù thời tiết tốt, vì đá trơn gần mép nước.'],
          ['Equipment provided: litter pickers and ___', 'gloves', 'Đơn vị tổ chức cung cấp dụng cụ kẹp rác và “gloves” chống cắt.'],
          ['Unwanted rope goes in the ___ bag.', 'orange', 'Dây thừng bỏ vào túi “orange”; túi đen dùng cho rác hỗn hợp.'],
          ['Bring your own ___ for after the morning session.', 'lunch', 'Có nước và trà, nhưng người tham gia phải mang “lunch”.'],
          ['If delayed, call extension ___.', ['406'], 'Máy nhánh dự phòng đọc là “four oh six”.'],
        ])],
        lines: `
          1 Should we dress for walking on sand? I was thinking of wearing my old trainers if it's dry.
          2 Wear boots, even if the forecast is good. The stones towards the water can be slippery. We've got a few pairs in the office, though it's better to wear your own if they're a good fit. The path back is all right in ordinary shoes.
          1 What about equipment? My brother has one of those long litter pickers. I could bring it along.
          2 You can leave it at home. Our teams get litter pickers and gloves. We use thick gloves that will stand up to broken plastic or wire. If you see anything you can't pick up safely, call the team leader; there are special boxes for sharp things.
          1 At the kayak club we find loads of broken rope. Do you recycle it with the nets or does it go with the rubbish?
          2 We've got someone who collects worn rope, so put it in the orange bag. Black ones are for the general waste. Try not to put loose seaweed in either bag because it gets surprisingly heavy.
          1 Is there a break between the beach and the pier? The café at that end was closed when I went past last week.
          2 We'll provide water and tea and take a break, but bring your own lunch. The café should reopen next month. If it's warm there's a good spot to eat behind the ticket office out of the wind.
          1 Thanks. What should I do if the bus is late? The mobile number on the poster had a digit missing.
          2 Ring this office number and choose extension four oh six. It goes through to the person who'll be at the meeting point. I'll include it in the message.
        `,
      },
    ],
  },
  {
    title: 'A new ferry timetable',
    context: 'You will hear a transport officer explaining a new ferry service.',
    speakers: ['Transport officer'],
    blocks: [
      {
        groups: [
          choice([['Why was the mid-morning crossing moved?', 'A', 'Chuyến được chỉnh giờ để hành khách đến bằng xe buýt còn kịp lên phà.']], ['To allow a connection from the bus', 'To avoid periods of strong current', 'To give crews a longer break']),
          choice([['Which passengers need to reserve in advance?', 'C', 'Chỗ để xe đạp có giới hạn, nên khách mang xe phải đặt trước.']], ['People travelling with children', 'Passengers buying return tickets', 'Passengers taking bicycles']),
          choice([['What must passengers do if the ticket machine fails?', 'B', 'Nếu máy lỗi, khách lên tàu và mua qua nhân viên bằng thiết bị cầm tay.']], ['Wait for the next crossing', 'Pay a member of staff on board', 'Buy a ticket at the bus office']),
          choice([['Why are there new benches at East Quay?', 'C', 'Ghế mới đưa người đợi ra khỏi đường lùi của xe giao hàng.']], ['To make more room for bicycles', 'To provide shade in summer', 'To keep waiting passengers out of the delivery lane']),
          choice([['Who can get a cheaper season pass?', 'A', 'Mức giảm dành cho người làm việc ở đảo có giấy xác nhận của chỗ làm.']], ['People employed on the island', 'Anyone living in the harbour district', 'People buying two passes together']),
        ],
        lines: `
          1 The new ferry timetable takes effect from Monday. Most crossings are unchanged, including the first boat used by people opening shops on the island. The crossing in the middle of the morning, however, is eight minutes later. Too many people on the valley bus watched the boat leave while they were still walking down from the stop. That small adjustment should let them reach it.
          1 There's been a change in how we carry bicycles, too. The racks have been moved out of the aisle to leave a free path to the exit. There are only six spaces now. Passengers bringing a bicycle must reserve a space first. Everyone else is fine just turning up, and children travel under the same rules as before.
          1 The new ticket machines take cards. We know it can be frustrating if the screen freezes, particularly at the quay on the island, because there isn't another machine close by. If that happens, get on as usual. You'll be able to pay a member of staff on board using their handheld reader. There is no extra charge for paying that way.
          1 You may have noticed the new benches at East Quay. When the weather was good people used to wait against the nearest wall. Unfortunately that put them in the lane where delivery vans reverse. The benches are set back beside the rail, so people will be in sight of the boat without getting in the way of vehicles.
          1 Lastly, the season pass can be bought in the bus office or on our website. We introduced a lower rate for people who work on the island. You will need a letter from your employer for the first application. Living near a quay doesn't qualify you on its own, and you can still buy a pass at the full rate wherever you live.
        `,
      },
      {
        groups: [optionsGroup('matching', 'Which change has been made at each stop? Choose five letters. Use each letter once.', [
          'A new noticeboard', 'Brighter steps', 'An accessible ramp', 'A lower ticket window',
          'A door that shuts automatically', 'A weatherproof bike rack', 'A drinking-water tap',
        ], [
          ['West Landing', 'C', 'Dốc mới cho phép khách đi xe lăn xuống lối lên phà không cần người nâng.'],
          ['Shell Point', 'G', 'Bến có điểm lấy nước uống để khách đi bộ đổ đầy chai.'],
          ['Anchor Reach', 'B', 'Đèn được gắn thấp vào mép các bậc để dễ nhìn vào ban đêm.'],
          ['Old Cut', 'F', 'Mái che mới giữ xe đạp khô khi khách để lại qua đêm.'],
          ['Island Terminal', 'A', 'Một bảng thông báo mới hiển thị chuyến kế tiếp ngay khi khách tới.'],
        ])],
        lines: `
          1 Let me go through the developments that are specific to each stop. West Landing had a narrow gangway reached by two shallow steps. People with pushchairs usually managed, but wheelchair users had to wait for help. A sloping entrance has been put in beside the steps, meeting the gangway where it's widest.
          1 At Shell Point the café is a long way up the hill. Walkers told us that was annoying when all they wanted was to refill a bottle. There's a tap giving drinking water beside the gate now. It will be switched off during the coldest weeks to protect the pipe.
          1 Anchor Reach serves several boats that come back after dark. The light on top of the shelter throws a shadow over the steps, which is the opposite of what you'd want. We fitted small lights close to the edges at foot level, so take a moment to let your eyes adjust when you get off a boat there.
          1 At Old Cut, quite a few people leave bicycles overnight and take the ferry home. The bars have been there a long time, but until now there was nothing over them. The new cover keeps rain off parked bikes even when it comes in from the water. We didn't add any extra spaces.
          1 The island terminal still has the same little ticket office. When you enter, look for the noticeboard that's just been installed to your left. It shows the next departure. The paper timetable beside it is still useful for planning, but you won't need to work out which crossing the crew is preparing.
        `,
      },
    ],
  },
  {
    title: 'Assessing packaging claims',
    context: 'You will hear two classmates planning a presentation on reusable packaging.',
    speakers: ['Mina', 'Beth'],
    blocks: [
      {
        groups: [
          choice([['Which question will the presentation focus on?', 'B', 'Nhóm muốn biết hộp phải được dùng lại bao nhiêu lần mới bù được chi phí ban đầu.']], ['Which material is easiest to recycle?', 'How many uses offset the initial cost?', 'Which shops offer discounts for returns?']),
          choice([['Why do they decide against using the supplier’s chart?', 'C', 'Biểu đồ bỏ qua hộp thất lạc và hư, nên giả định quá lạc quan.']], ['It presents the figures unclearly', 'It uses prices from a different year', 'It assumes no containers are lost']),
          choice([['What did Beth find surprising on her visit?', 'A', 'Hộp thường được trả ở cửa hàng khác với nơi phát.']], ['Containers often came back to a different shop', 'Most customers returned containers immediately', 'Some staff refused to accept returns']),
          choice([['How will they estimate the cost of cleaning?', 'C', 'Hóa đơn điện không tách riêng được, nên họ sẽ quan sát một lượt rửa đủ tải.']], ['Use figures from an equipment catalogue', 'Compare the shops’ monthly bills', 'Observe a full wash cycle']),
          choice([['What do they think the opening slide should contain?', 'A', 'Họ chọn ảnh một chiếc hộp qua nhiều lần dùng để mở đầu bằng vật thể cụ thể.']], ['A picture of a used container', 'A definition of reusable packaging', 'A chart of the overall results']),
        ],
        lines: `
          1 Have you thought about how narrow we want to make this? I started comparing five different materials, but our tutor said we'd have time for one clear question.
          2 How about asking how many times a reusable container needs to go round before the business gets back what it spent on it? There are plenty of people making claims about that, and we could actually test the assumptions behind their figures.
          1 Okay. Have you seen the chart from the company that sells the blue boxes? It's attractive. But every box they send out is assumed to come back. What about ones that get cracked or end up permanently under somebody's sink?
          2 Let's leave that chart out and make our own. One thing that surprised me on Tuesday was how often a container turned up at a different branch from the one that gave it out. I thought the shop on the hill would get its own boxes back, but people bought lunch there and dropped the boxes at the station later.
          1 The business is paying towards the return trip whichever branch the boxes come back to. What about cleaning? I could ask for the electricity bills, but the cafés also run an oven and several fridges.
          2 Why don't we watch what happens for one complete wash cycle when the machine's full? We can check the water and energy use, and see whether staff handle the boxes before and after. A catalogue won't allow for that.
          1 Yes. And to make the question real at the beginning, how about a photograph of the box you brought back? The scratched lid makes it obvious it's been used a fair bit. We can explain the details once the audience has something concrete to think about.
        `,
      },
      {
        groups: [optionsGroup('matching', 'Match each source to its main use in the presentation. Use each letter once.', [
          'Show what customers can see before ordering', 'Track stock that drops out of circulation', 'Calculate a fixed upfront cost',
          'Show when results stop being representative', 'Check the return terms offered elsewhere',
          'Find out how a customer arrives at a decision', 'Explain seasonal changes in staff hours',
        ], [
          ['Purchase invoice', 'C', 'Hóa đơn cho biết giá lô hộp đầu, tức chi phí cố định trả trước.'],
          ['Discard register', 'B', 'Sổ loại bỏ chỉ ra số hộp nứt hay mất nắp, không quay vòng được nữa.'],
          ['Menu photographs', 'A', 'Ảnh thực đơn ghi đúng thông tin khách nhìn thấy trước khi gọi món.'],
          ['Exit interviews', 'F', 'Phỏng vấn ngay sau khi mua giúp hiểu lý do khách chọn hộp nào.'],
          ['Calendar of town events', 'D', 'Lịch sự kiện giúp chỉ ra các ngày doanh số khác thường, khó xem là đại diện.'],
        ])],
        lines: `
          2 Right. Let's sort the evidence before we get lost in it. We've got the invoice for the first batch. It doesn't tell us how many have survived, but it gives us the initial amount the shop paid. We can keep that separate from costs that rise with each use.
          1 There was a list behind the counter that the staff update when a box cracks or a lid is missing. They called it the discard register. That's a much less indirect way of seeing how many drop out of use than asking whether staff remember running out.
          2 Good. I took photographs of the menus. I wanted a record of what's actually displayed before you order. One branch has a small sign in the window. The other branch only mentions the deposit under a picture of the salad, where people might miss it.
          1 I'm also doing short exit interviews. I'm not asking them to remember everything they bought in a month. I'll just ask why they chose one container or the other on that occasion. Price might matter, but it could be because they need both hands free later.
          2 And did you check the town events calendar? There's a street race on the only Sunday we're measuring. We don't need to throw its numbers away, but we should say when a result reflects that event and when it reflects a normal lunch service.
          1 That makes sense. We'll put a bracket round the race figures on our chart. Otherwise people might walk away expecting every weekend to be that busy.
        `,
      },
    ],
  },
  {
    title: 'How a settling column works',
    context: 'You will hear part of a lecture about sample preparation in river research.',
    speakers: ['Lecturer'],
    blocks: [
      {
        groups: [diagram('/listening/settling-column.svg', 'A vertical settling column with a top opening and bottom drain. Arrow 31 points to the grid over the opening, 32 to the ring across the column, 33 to the side outlet, 34 to the flexible line beneath the base, and 35 to the container under it.', [
          ['31 • Screen over the opening: ___', 'mesh', 'Lớp “mesh” giữ lại lá và cành trước khi chúng lọt vào ống.'],
          ['32 • Reference mark: ___', 'ring', '“Ring” là vòng đánh dấu mực chuẩn quanh thành ống.'],
          ['33 • Adjustable side outlet: ___', 'valve', '“Valve” bên hông cho lấy mẫu ở một độ sâu cố định.'],
          ['34 • Flexible line from the base: ___', 'hose', '“Hose” dẫn phần đậm đặc ra khỏi đáy.'],
          ['35 • Bottom collection container: ___', 'bucket', 'Nhóm hứng phần thải trong “bucket” để mang đi xử lý.'],
        ])],
        lines: `
          1 A river can carry sand and quite fine mineral particles at the same time. If we want to know how much of the finest material it contains, it helps to let some of the coarser material fall out of a sample first. The transparent column in today's drawing is a teaching version of an instrument we use for that purpose.
          1 At the opening there's a mesh. It'll hold back floating sticks and any largish leaves while still allowing the sand through with the water. If there's much plant matter on the mesh, set it aside in a tray. We sometimes want to know what was filtered out, particularly after bad weather.
          1 Around the column we have painted a narrow ring. The bottom of the water surface should line up with the ring once the column is filled. What matters is that every group starts with the same depth, so that a grain of a given size has about the same distance to travel in each trial.
          1 About halfway down you'll see a small valve. It lets you take liquid from a fixed level without lowering a scoop through the top. Lowering a scoop would disturb the very material you're trying to measure. Open the valve as gently as you can and keep your collecting cup close.
          1 Below the column there's a flexible hose. We use it to take out the concentrated material after the trial. The hose bends away from the base so that we can guide what comes out without lifting the frame.
          1 The container under the hose can be a plain bucket. Later you'll take the bucket to the disposal point. The material would coat the inside of a narrow sink pipe, particularly if all the groups emptied their columns one after another.
        `,
      },
      {
        groups: [completion('sentence_completion', SENTENCE, [
          ['Before a trial, check the frame with a ___ to make sure the column is vertical.', 'level', 'Dụng cụ đặt trên khung để kiểm tra phương thẳng đứng là “level”.'],
          ['Use a timer to keep the ___ period consistent across groups.', 'waiting', 'Nhóm phải giữ “waiting period” như nhau trước khi lấy mẫu.'],
          ['Write down the water ___ because it affects how fast grains settle.', 'temperature', 'Giảng viên yêu cầu ghi “temperature”, vì nhiệt độ ảnh hưởng lực cản của nước.'],
          ['Measure the sample’s ___ after it has dried completely.', 'mass', 'Nhóm cân “mass” sau khi nước bay hơi hết.'],
          ['Repeat runs from a single batch to measure the method’s ___.', 'precision', 'Lặp trên cùng mẻ để biết “precision”, tức độ nhất quán của kết quả.'],
        ])],
        lines: `
          1 Before a trial, check the frame with a level. It's quite easy to get the column to look upright from the front when it's actually leaning towards you. If it leans, particles hit the side wall instead of falling into the bottom, so the result can be different even when the sample is identical.
          1 You can take a reading at any stage after filling if what you want is a demonstration. For the comparison, though, all groups should use the same waiting period, starting the timer as soon as the filling has stopped. Two extra minutes could be enough to lose more of the particles from around the side opening.
          1 There's something you should write down before the first measurement: the temperature of the water. The resistance a particle meets as it falls is slightly different in warm and cold water. The difference is fairly small in this room, but you'll encounter a much wider range outdoors.
          1 Next, place the sample from the side outlet in a shallow dish. There will still be some fine mineral material in it. Let the water evaporate completely, then record the mass of the remaining material, making an allowance for the dish itself. If you try to weigh it early, the amount of water left will matter more than the sediment.
          1 At the end I'd like you to repeat the run several times using the same well-mixed batch. We're trying to get a measure of precision here: do we get similar results when everything is meant to be unchanged? Going out for a new sample each time would make it impossible to tell whether variation came from the river or from us.
        `,
      },
    ],
  },
]);

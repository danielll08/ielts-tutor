import { choice, completion, FORM, listeningTest, optionsGroup, SENTENCE } from './author';

export const woodlandSurvey = listeningTest('woodland-survey', 'Woodland Survey', [
  {
    title: 'Borrowing a wildlife camera',
    context: 'You will hear a caller arranging to borrow a wildlife camera from a community equipment library.',
    speakers: ['Equipment Librarian', 'Caller'],
    blocks: [
      {
        groups: [completion('form_completion', FORM, [
          ['Family name: ___', 'Whitnall', 'Người gọi đánh vần họ là W H I T N A L L.'],
          ['Collection day: ___', 'Thursday', 'Thông tin chốt là thứ Năm vì lô thiết bị thứ Tư đã hết.'],
          ['Camera model: ___', ['Night Scout', 'Nightscout'], 'Thủ thư chọn “Night Scout” vì màn hình nhỏ thuận tiện để kiểm tra góc đặt.'],
          ['Deposit: £___', ['25', 'twenty-five', 'twenty five'], 'Khoản đặt cọc hiện tại là £25. Con số £30 là của năm trước.'],
          ['Proof of address accepted: ___', 'bank statement', 'Hoá đơn đứng tên người khác nên người gọi sẽ mang “bank statement” của mình.'],
        ])],
        lines: `
          1 Good morning, Bridge Street Equipment Library. How can I help?
          2 Hello. I'd like to borrow one of your wildlife cameras. Something has been digging beside the compost bin and my children are desperate to find out what it is.
          1 Of course. Have you borrowed from us before?
          2 Only under my partner's account. I'd better give you my own details. My surname's Whitnall. That's W H I T N A L L, with two Ls at the end.
          1 Thank you. Now, the website may still show Wednesday as the first collection date. Those cameras have already gone, but a second batch is due back on Thursday. I can reserve one for you then.
          2 Thursday suits me. Does it matter which model we use?
          1 Normally I'd offer the Garden Eye first because you can strap it to a very thin tree. For your garden I'd suggest the Night Scout instead. It's got a small display, so you can check the angle while you're setting it up. People often come back with footage of nothing but the fence.
          2 Ah, good point. And what do I pay when I come in?
          1 There isn't a rental fee. You leave a deposit of twenty-five pounds, which we refund when the kit comes back complete. Last year it was thirty, so an old leaflet might give you the wrong amount.
          2 Right. The website also asks for a recent bill, but our electricity account's in my partner's name.
          1 A bank statement with your own name and current address is fine. You can show it on your phone. We just need to see that it's recent and that the address matches the one you give us.
        `,
      },
      {
        groups: [completion('form_completion', FORM, [
          ['Collect from the desk beside the ___', 'lift', 'Quầy phát thiết bị nằm cạnh “lift”. Quầy cạnh cửa chính chỉ để trả sách.'],
          ['Batteries included: ___', ['8', 'eight'], 'Túi có sẵn tám pin sau khi thủ thư kiểm tra danh sách.'],
          ['Use a ___ to clean the lens.', 'soft cloth', 'Chỉ lau kính bằng “soft cloth”. Bàn chải dùng ở chân đỡ.'],
          ['Keep clips no longer than ___ seconds.', ['20', 'twenty'], 'Mỗi đoạn phim nên để hai mươi giây để còn chỗ lưu qua cả đêm.'],
          ['Return the camera inside the ___', ['canvas bag', 'bag'], 'Máy được trả trong “canvas bag” có thẻ mã vạch.'],
        ])],
        lines: `
          2 When I come into the building, do I collect everything from the desk just inside the front door?
          1 That one's only for ordinary book returns. Walk past the noticeboard and collect the camera at the desk beside the lift. It's on the ground floor, so you needn't go upstairs.
          2 Excellent. The camping lantern we borrowed last summer came without batteries. Do I need to bring any this time?
          1 No. I was about to say six, because that's what was in our older kits. Let me check the list. Yes, this one comes with eight batteries. The camera switches itself on and off, so a fresh set should last the whole week.
          2 If the weather turns wet, is there anything I should do when I bring it indoors?
          1 Let it dry at room temperature before you put the cover back. If there's a mark on the lens, use a soft cloth. The brush in the kit is for getting dirt out of the feet on the stand. A brush could leave a mark on the lens itself.
          2 And how long a video should I set it to take? I think the demonstration had it running for a whole minute.
          1 Twenty seconds per clip is plenty. That leaves space on the card for repeated visits overnight. You can change that setting if you're filming in the daytime and can empty the card regularly.
          2 Got it. Where do I drop it off at the end of the loan?
          1 Bring it back to this desk inside the canvas bag you collect it in. There's a barcode on the tag that lets us scan the whole kit straight back into the system.
        `,
      },
    ],
  },
  {
    title: 'Getting around the woodland reserve',
    context: 'You will hear a ranger welcoming visitors to Alder Fold Reserve and describing the site.',
    speakers: ['Ranger'],
    blocks: [
      {
        groups: [optionsGroup('map_labelling', 'Label the map. Choose the correct letter, A to E.', [
          'A', 'B', 'C', 'D', 'E',
        ], [
          ['Tool store', 'D', 'Từ cổng, rẽ phải ngay trước khi đến ngã tư. Đường cụt ở phía đông dẫn đến D.'],
          ['Viewing screen', 'C', 'Đi từ ngã tư sang phía tây tới bờ ao. Vị trí cạnh ao là C.'],
          ['First-aid cabin', 'A', 'Từ ngã tư đi tiếp về phía bắc, chọn nhánh bên trái tại chạc đường để tới A.'],
          ['Water refill point', 'E', 'Đi về phía đông từ ngã tư. Điểm tiếp nước là E, ở cuối đường.'],
          ['Seed nursery', 'B', 'Nhánh phải của chạc đường phía bắc dẫn tới khu ươm cây B.'],
        ], {
          src: '/listening/alder-fold-map.svg',
          alt: 'North-up reserve map. From the south gate the path first branches right to D, then reaches a crossroads. The west arm ends at C beside the pond, and the east arm ends at E. The northern path forks left to A and right to B.',
        })],
        lines: `
          1 Before you set off, take a look at the map on your sheet. The gate where we're standing is at the bottom. The map faces north, which is straight ahead of us. All five places I'll mention are marked with letters.
          1 If you've volunteered to mend steps this morning, you'll want the tool store. Go through the gate and take the first right. You'll reach the store at the end of that short path. If you get as far as the crossroads, you've missed the turn.
          1 The screen for watching birds is farther in. Go to the crossroads, then take the path on your left, towards the pond on the west side. There's a wooden wall with narrow holes so the birds can't see you moving. The path ends right at the screen and there isn't a way around the pond from there.
          1 From the crossroads, follow the main path north to a fork. Both branches climb a little, so it can be difficult to see the buildings from below. Take the left branch if you need the first-aid cabin. On busy days a ranger stays there with a radio.
          1 We've also added a water refill point. To get there from the crossroads, go east and carry on until the path stops. The taps are low enough for children to reach.
          1 As for the seed nursery, go back to that fork north of the crossroads and take the branch to the right. You can look through the fence from the path. In summer the little plants are easy to overlook because the trays are below waist height.
        `,
      },
      {
        groups: [
          choice([['What change is planned for the morning bird walk?', 'C', 'Giờ xuất phát và tuyến đi giữ nguyên, nhưng số người giảm để đi yên hơn.']],
            ['It will start earlier.', 'It will follow a different route.', 'It will take fewer people.']),
          choice([['Where should visitors leave food wrappers?', 'B', 'Thùng ở cổng phục vụ rác mang theo. Thùng gần ao chỉ đựng dụng cụ.']],
            ['In the bins by the pond', 'In the bin at the entrance', 'In the first-aid cabin']),
          completion('sentence_completion', SENTENCE, [
            ['Keep dogs on a ___ near the pond.', 'lead', 'Gần ao phải dùng dây dắt “lead”, ngay cả khi chó nghe lời.'],
            ['Young visitors can borrow a pair of ___', 'binoculars', 'Trẻ được mượn “binoculars” để quan sát chim.'],
            ['In strong winds, an update goes on the reserve’s ___', 'website', 'Nếu gió mạnh, thông báo cập nhật trên “website” trước khi khách lên đường.'],
          ]),
        ],
        lines: `
          1 A few details before I let you go. There's been talk of moving the morning bird walk to an earlier time, but we're still starting at ten. We're keeping the same route too. What has changed is the number of places. A smaller group makes less noise on the boards, so you stand a better chance of seeing birds feed.
          1 If you brought a snack, carry the wrappers with you until you get back to the entrance. That's where our general waste bin is. The blue boxes by the pond are for equipment, although they do look rather like litter bins from a distance.
          1 Dogs are welcome. We require a lead near the pond even if your dog normally comes straight back when called. There are young birds in the grass that can be hard to see from the path.
          1 For children who've never watched wildlife this way, we lend out binoculars. I'll show them how to focus on the fence first. Once they know what a clear picture looks like, finding a bird is much less frustrating.
          1 Finally we do stay open in light rain. When winds are strong, however, branches can come down on the entrance track. On those mornings we post an update on the reserve website before people set out. It's worth looking before you start the journey, especially if you're coming by bus.
        `,
      },
    ],
  },
  {
    title: 'Planning a survey of insect visitors',
    context: 'You will hear two students discussing how to compare the insects that visit gardens on campus.',
    speakers: ['Jamie', 'Priya'],
    blocks: [
      {
        groups: [
          choice([['What surprised Jamie about last year’s project?', 'B', 'Hai người gặp khó khi phân loại cùng một con, dù ảnh chụp rõ.']],
            ['The poor quality of the photographs', 'The difficulty of consistent identification', 'The limited number of study sites']),
          choice([['Why does Priya prefer roof gardens to balconies?', 'C', 'Khu vườn mái có chỗ cho cả hai đứng quan sát và đặt thiết bị an toàn.']],
            ['They have fewer large planters.', 'They are available for a longer period.', 'They have enough space for both observers.']),
          choice([['What do they decide to count?', 'A', 'Họ chỉ ghi con nào đã đậu lên hoa vì bay qua không chứng minh nó đến lấy thức ăn.']],
            ['Insects that land on a flower', 'Insects within one metre of a flower', 'Insects visible from both positions']),
          optionsGroup('matching', 'Which person will be responsible for each task? Use each letter as often as needed.',
            ['Jamie', 'Priya', 'Both students'], [
              ['Write to the grounds team', 'A', 'Jamie chủ động liên hệ vì đã biết người phụ trách.'],
              ['Prepare a sample recording sheet', 'B', 'Priya đề nghị tự chuẩn bị tờ ghi mẫu trước buổi thử.'],
            ]),
        ],
        lines: `
          1 Did you get a chance to look at last year's project? They covered enough sites and the photos were clearer than I expected. I was surprised that two people could look at the same insect and put it in different categories.
          2 That could matter more than the number of sites. We should practise on the same set of photographs before we collect anything ourselves.
          1 Agreed. What about using balconies in the student residence? We can get onto them for the whole term and there are flowers in most of the planters.
          2 I'd choose the roof gardens. The terraces aren't open for quite as many weeks, but we need room for both of us to watch without knocking our equipment over or blocking someone's door. The gardens are wide enough. A narrow balcony isn't.
          1 True. Do we count everything in the air within a metre of a flower?
          2 I'd only record an insect once it actually lands on a flower. It could fly past for any number of reasons. Landing is something we can agree happened, and it's a better sign that the flower attracted it.
          1 Right. I'll write to the grounds team then. I met the supervisor when my class put up the first set of planters. It should only take a short email to establish which doors we can use, though we may have to arrange for someone to let us onto one roof.
          2 While you do that I'll prepare a sample recording sheet. We can try it together, but I'll set up the columns and put an example at the top so we both know what to write in each space.
        `,
      },
      {
        groups: [optionsGroup('matching', 'Match each concern with the change the students agree to make.', [
          'Observe at alternating heights', 'Set a shorter observation period', 'Avoid observations on certain days',
          'Double-check a sample of records', 'Use the same footwear', 'Select sites with the same plant',
        ], [
          ['Different flowers could account for different results.', 'F', 'Hai nơi cần có cùng một loài hoa, cụ thể là lavender.'],
          ['Each observer may see a different part of the garden.', 'A', 'Họ đổi độ cao quan sát sau mỗi lượt, một người đứng và một người ngồi.'],
          ['Attention slips as the visit goes on.', 'B', 'Họ rút mỗi phiên quan sát từ nửa giờ xuống mười hai phút.'],
          ['The gardener’s schedule could interfere with comparisons.', 'C', 'Họ bỏ những ngày làm vườn để tránh ghi dữ liệu ngay sau khi người làm vườn đến.'],
          ['Errors might go unnoticed after entering the data.', 'D', 'Họ sẽ đối chiếu một mẫu gồm mười dòng với ghi chép gốc sau khi nhập.'],
        ])],
        lines: `
          1 My main concern is that the gardens don't have identical flowers. If one has a lot more insects, we might be measuring the plants rather than the garden itself.
          2 Then let's find gardens with the same plant and count visitors only on that plant. I can see lavender in the photograph of both sites. We can check the labels when we visit.
          1 Here's something else. I can see across the boxes when I stand up, but you can see under some of the leaves if you sit down. If we always look from the same position, we could disagree simply because we had different views.
          2 How about one of us sits and one stands, then we swap heights after each round? That way we both record from both positions across the morning.
          1 Good. I also tried watching for half an hour yesterday. By the end I was just staring at one corner. Twelve minutes would be easier to concentrate for, and we could do more rounds without adding any visits.
          2 Twelve it is. We should also check the gardening rota. They water several beds and move the pots every Friday. We can't tell how that affects insect activity, so let's avoid observations altogether on gardening days.
          1 Fine. Do you want to enter the first set of counts together?
          2 I think either of us can enter them. Before we analyse anything we could choose ten lines at random and double-check them against our paper notes. Then if we find the same sort of error more than once, we can look through the whole column before we carry on.
        `,
      },
    ],
  },
  {
    title: 'Slackline bridges for woodland animals',
    context: 'You will hear a lecture about testing simple rope bridges for animals between areas of woodland.',
    speakers: ['Lecturer'],
    blocks: [
      {
        groups: [completion('sentence_completion', SENTENCE, [
          ['Young animals cross roads when they leave to find their own ___', 'territory', 'Khi rời nơi sinh ra, cá thể non đi tìm “territory” của riêng mình.'],
          ['Researchers compare bridges with a site across a similar ___', 'gap', 'Vị trí đối chứng phải có “gap” tương tự nhưng không có cầu.'],
          ['Before installing a bridge, the team uses coloured ___ to check its height.', 'tape', '“Tape” có màu giúp đội đánh dấu độ cao dự kiến trước khi lắp cầu.'],
          ['A strip of ___ makes the crossing surface less slippery.', 'bark', 'Lớp “bark” sần giúp bám chân khi dây ẩm.'],
          ['Movements traced from the camera can be checked in the soft ___ below.', 'soil', 'Dấu trong “soil” mềm làm bằng chứng bổ sung cho ghi hình.'],
        ])],
        lines: `
          1 When a narrow road divides an area of woodland, the space between the trees may look trivial to us. For some small animals it is a major change. Adults often spend the whole season within a familiar area. It's the young animals, leaving to look for their own territory, that are more likely to attempt a crossing on the ground.
          1 What evidence would show that a rope bridge actually helps? Images of animals on the bridge are a start, but it's important to consider what would have happened without it. We choose a second site across a similar gap, at about the same height, and leave it as it is. This gives us a comparison for changes that could be due to the weather or an unusually successful breeding season.
          1 We check the proposed height before we put up the bridge. A length of coloured tape lets us mark the position and view it from the road below. The rope itself is much harder to see against leaves. With the tape in place it's easy to agree whether vehicles with high loads will have enough clearance.
          1 Some of the first bridges were made from a single uncovered rope. When it rained, the fibres could get slick. The version we now use has a strip of bark secured along the top. It's rough enough to grip, and unlike a wide plank it still allows the structure to move in the wind.
          1 Cameras are the main source of evidence. We also look for tracks in the soft soil below the ends of the rope. It doesn't prove an animal went all the way across, but it helps confirm which animals approached when a camera photographed only a tail or a blurred shape.
        `,
      },
      {
        groups: [completion('sentence_completion', SENTENCE, [
          ['Cooling at night changes the amount of ___ in the rope.', 'tension', 'Vật liệu co lại ban đêm và làm “tension” tăng lên.'],
          ['Every week the team checks for wear at the ___', 'anchors', '“Anchors” là chỗ cố định dây dễ bị mài mòn nên đội kiểm tra hằng tuần.'],
          ['One camera is positioned to record any ___ above the bridge.', 'predators', 'Góc máy cao hơn giúp phát hiện “predators” đang đợi con mồi.'],
          ['Results may differ when the surrounding trees lose their ___', 'leaves', 'Cây mất “leaves” làm lối đi lộ ra và thay đổi hành vi.'],
          ['Volunteers can help by collecting local ___ from nearby residents.', 'observations', 'Nhóm xin “observations” từ người dân để tìm địa điểm cần khảo sát.'],
        ])],
        lines: `
          1 Providing a bridge is only the first step. The material contracts as it cools overnight, which increases the tension in the rope. The difference is small compared with the overall force, but repeating that change hundreds of times can matter. The structure has to cope on a cold night as well as on the day we install it.
          1 We check the anchors for wear once a week. A rope may show little damage in the middle while the fittings at either end are rubbing against a rough surface. It is cheaper to replace a small fitting early than to come back and hang the whole bridge again.
          1 Another consideration is that crossing animals can become visible from above. We position one camera to pick up predators waiting over the bridge. The older set-up only faced down towards the rope, so we might have missed an animal that drove others away without ever touching it.
          1 All of this is influenced by the season. The surrounding trees may lose their leaves, exposing both ends of the crossing. A route used frequently in summer could be ignored in winter even while the structure is in good condition. Ideally, we collect records for at least one complete year before judging a site.
          1 There is work for volunteers even if they can't get up into a tree. For example, we ask them to collect observations from nearby residents. Several people may have seen the same animal crossing at a particular bend in the road. Their records won't tell us directly whether a bridge would work in that exact spot, but they show us where to start looking.
        `,
      },
    ],
  },
]);

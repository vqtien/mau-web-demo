// Dữ liệu sản phẩm cho trang danh mục và chi tiết (assets/trang-con.js). Nội dung minh họa.
// Tên sản phẩm phải trùng với mảng P trong index.html để link "san-pham.html?id=…" khớp.
window.CH = {
  ten_hang: 'Thương hiệu',
  mo_tat_ca: 'Thức ăn, pate, bánh thưởng, đồ chơi, đồ vệ sinh và phụ kiện cho chó mèo. Hàng chính hãng, hạn dùng rõ ràng, bác sĩ thú y tư vấn miễn phí.',
  cam_ket: ['Hàng chính hãng, có tem nhập khẩu', 'Đổi thức ăn chưa mở trong 7 ngày nếu boss không hợp', 'Giao 2 giờ nội thành, miễn phí từ 399K', 'Bác sĩ thú y tư vấn khẩu phần qua Zalo'],
  dm: [
    { id: 'thucan', ten: 'Thức ăn hạt', mo: 'Hạt khô cho chó mèo theo độ tuổi, giống và nhu cầu: mèo con, chó lớn, kiểm soát cân nặng.' },
    { id: 'pate', ten: 'Pate', mo: 'Pate, súp thưởng giúp boss uống thêm nước, hợp mèo kén ăn và thú cưng lớn tuổi.' },
    { id: 'banh', ten: 'Bánh thưởng', mo: 'Bánh thưởng, xương gặm sạch răng, dùng khi huấn luyện hoặc làm phần thưởng nhỏ.' },
    { id: 'dochoi', ten: 'Đồ chơi', mo: 'Bóng, dây kéo, cần câu mèo giúp boss vận động, bớt buồn chán khi ở nhà một mình.' },
    { id: 'vesinh', ten: 'Vệ sinh, tắm', mo: 'Cát vệ sinh, sữa tắm, khăn ướt, xịt khử mùi cho nhà sạch và boss thơm tho.' },
    { id: 'phukien', ten: 'Phụ kiện', mo: 'Dây dắt, vòng cổ, bát ăn, nệm ngủ, túi vận chuyển cho những chuyến đi chơi.' }
  ],
  sp: [
    { ten: 'Hạt cho chó trưởng thành vị gà 3kg', hang: 'Royal Canin', dm: 'thucan', gia: 465000, goc: 520000, anh: '1589924691995-400dc9ecc119', nhan: 'Bán chạy', noi: 10,
      tom: 'Hạt cho chó từ 1 tuổi, đạm từ thịt gà, bổ sung omega 3 và 6 cho lông mượt.',
      mo: 'Hạt cho chó trưởng thành vị gà là lựa chọn quen thuộc của nhiều gia đình nuôi chó nhỏ và vừa. Đạm chính từ thịt gà dễ tiêu, chất xơ vừa phải giúp phân khô gọn, dầu cá cung cấp omega 3 và 6 cho bộ lông óng mượt. Hạt kích thước vừa miệng, giòn, giúp làm sạch mảng bám khi nhai.',
      chon: [['Khối lượng', [['3kg', 0], ['8kg', 680000]]]], ts: [['Dành cho', 'Chó từ 1 tuổi, 5 – 25 kg'], ['Xuất xứ', 'Pháp']] },
    { ten: 'Pate cho mèo vị cá ngừ 85g', hang: 'Whiskas', dm: 'pate', gia: 18000, anh: '1592194996308-7b43878e84a6', noi: 9,
      tom: 'Pate dạng sốt, cá ngừ thật, giúp mèo uống thêm nước mỗi ngày.',
      mo: 'Pate vị cá ngừ dạng sốt mềm, mùi thơm vừa phải, được nhiều bé mèo kén ăn đón nhận. Một gói nhỏ vừa đủ một bữa phụ, có thể trộn cùng hạt khô để bữa ăn hấp dẫn hơn. Lượng nước trong pate giúp mèo giảm nguy cơ sỏi thận khi uống ít nước.',
      chon: [['Đóng gói', [['1 gói', 0], ['Hộp 12 gói', 180000]]]], ts: [['Dành cho', 'Mèo từ 1 tuổi'], ['Xuất xứ', 'Thái Lan']] },
    { ten: 'Hạt cho mèo con 1,5kg', hang: 'Me-O', dm: 'thucan', gia: 189000, goc: 225000, anh: '1574158622682-e40e69881006', nhan: '-16%', noi: 9,
      tom: 'Hạt nhỏ cho mèo từ 2 – 12 tháng tuổi, giàu DHA và canxi.',
      mo: 'Mèo con lớn rất nhanh trong năm đầu nên cần nhiều đạm và năng lượng hơn mèo trưởng thành. Hạt cho mèo con có kích thước nhỏ, dễ nhai, bổ sung DHA cho não và mắt, canxi cho xương răng chắc khỏe. Có thể ngâm nước ấm cho mèo dưới 3 tháng tuổi.',
      chon: [['Khối lượng', [['1,5kg', 0], ['400g', -130000]]]], ts: [['Dành cho', 'Mèo 2 – 12 tháng tuổi'], ['Xuất xứ', 'Thái Lan']] },
    { ten: 'Bánh thưởng xương gặm sạch răng', hang: 'PetHouse', dm: 'banh', gia: 59000, anh: '1568640347023-a616a30bc3bd', nhan: 'Mới', noi: 8,
      tom: 'Xương gặm hình bàn chải, giúp giảm mảng bám và hơi thở hôi.',
      mo: 'Xương gặm sạch răng có rãnh như bàn chải, khi chó gặm sẽ cọ sạch mảng bám ở mặt răng. Thành phần ít muối, không đường, không phẩm màu. Mỗi ngày một thanh vừa giúp boss bận rộn, vừa giữ răng miệng khỏe.',
      chon: [['Cỡ', [['Chó nhỏ (gói 7 thanh)', 0], ['Chó lớn (gói 7 thanh)', 30000]]]], ts: [['Dành cho', 'Chó từ 4 tháng tuổi'], ['Xuất xứ', 'Việt Nam']] },
    { ten: 'Cát vệ sinh đậu nành 6L', hang: 'Cature', dm: 'vesinh', gia: 145000, anh: '1514888286974-6c03e2ca1dba', noi: 9,
      tom: 'Cát đậu nành vón nhanh, ít bụi, xả được bồn cầu.',
      mo: 'Cát đậu nành làm từ bã đậu tự nhiên, vón cục nhanh và chắc, ít bụi nên không bám lông, không dính chân mèo đi khắp nhà. Mùi trà xanh nhẹ giúp khử mùi tốt. Phần cát vón có thể xả thẳng xuống bồn cầu với lượng nhỏ.',
      chon: [['Mùi', [['Trà xanh', 0], ['Đào', 0], ['Không mùi', 0]]]], ts: [['Dung tích', '6 lít (khoảng 2,4 kg)'], ['Xuất xứ', 'Trung Quốc']] },
    { ten: 'Dây dắt kèm vòng cổ phản quang', hang: 'PetHouse', dm: 'phukien', gia: 129000, goc: 159000, anh: '1583337130417-3346a1be7dee', nhan: '-19%', noi: 7,
      tom: 'Dây dắt 1,5 m, vòng cổ có viền phản quang, khóa bấm chắc chắn.',
      mo: 'Bộ dây dắt và vòng cổ bằng vải dù mềm, không cứa lông, viền phản quang giúp người đi đường thấy boss khi dắt đi dạo buổi tối. Khóa bấm bằng nhựa cứng, móc kim loại xoay 360 độ để dây không bị xoắn.',
      chon: [['Cỡ', [['S (cổ 25 – 35 cm)', 0], ['M (cổ 35 – 45 cm)', 20000], ['L (cổ 45 – 55 cm)', 40000]]], ['Màu', [['Cam', 0], ['Xanh', 0], ['Đen', 0]]]], ts: [['Chất liệu', 'Vải dù, khóa nhựa'], ['Xuất xứ', 'Việt Nam']] },
    { ten: 'Sữa tắm mượt lông hương bưởi', hang: 'Bio-Groom', dm: 'vesinh', gia: 165000, anh: '1544568100-847a948585b9', noi: 8,
      tom: 'Sữa tắm dịu nhẹ, khử mùi, giúp lông mềm mượt, dùng cho cả chó và mèo.',
      mo: 'Sữa tắm hương bưởi có độ pH phù hợp da thú cưng, làm sạch mà không làm khô da. Chiết xuất bưởi và yến mạch giúp khử mùi hôi, giảm rụng lông, lông sau khi sấy bồng và mượt. Đây cũng là loại sữa tắm đang dùng ở dịch vụ spa của PetHouse.',
      chon: [['Dung tích', [['355ml', 0], ['1 lít', 210000]]]], ts: [['Dành cho', 'Chó mèo từ 3 tháng tuổi'], ['Xuất xứ', 'Mỹ']] },
    { ten: 'Đồ chơi bóng gặm phát tiếng', hang: 'Kong', dm: 'dochoi', gia: 89000, anh: '1543466835-00a7907e9de1', nhan: 'Quà tặng', noi: 8,
      tom: 'Bóng cao su bền, kêu chít chít khi cắn, giúp boss vận động.',
      mo: 'Bóng gặm bằng cao su tự nhiên, đàn hồi tốt, chịu được những cú gặm mạnh. Bên trong có còi nhỏ kêu khi cắn, kích thích boss chơi lâu hơn. Rửa được bằng nước, không chứa BPA.',
      chon: [['Cỡ', [['S', 0], ['M', 25000], ['L', 50000]]]], ts: [['Chất liệu', 'Cao su tự nhiên'], ['Xuất xứ', 'Mỹ']] },
    { ten: 'Pate cho chó vị bò rau củ 400g', hang: 'Pedigree', dm: 'pate', gia: 45000, anh: '1601758124510-52d02ddb7cbd', noi: 7,
      tom: 'Pate lon thịt bò và rau củ, trộn cùng hạt cho bữa ăn thêm ngon.',
      mo: 'Pate thịt bò kèm cà rốt và đậu Hà Lan, kết cấu mềm, hợp chó lớn tuổi răng yếu hoặc chó đang hồi phục. Một lon dùng được 2 – 3 bữa cho chó 10 kg, phần còn lại đậy kín giữ trong tủ lạnh tối đa 2 ngày.',
      chon: [['Đóng gói', [['1 lon', 0], ['Thùng 6 lon', 220000]]]], ts: [['Dành cho', 'Chó mọi độ tuổi'], ['Xuất xứ', 'Thái Lan']] },
    { ten: 'Cần câu lông vũ cho mèo', hang: 'PetHouse', dm: 'dochoi', gia: 39000, anh: '1592194996308-7b43878e84a6', noi: 6,
      tom: 'Cần câu đàn hồi, đầu lông vũ và chuông nhỏ, mèo nào cũng mê.',
      mo: 'Cần câu mèo dài 90 cm, thân dẻo, đầu gắn lông vũ và chuông nhỏ. Chơi cùng mèo 10 – 15 phút mỗi ngày giúp mèo vận động, đỡ cào phá đồ đạc và gắn bó với chủ hơn. Có kèm 2 đầu lông thay thế.',
      ts: [['Chiều dài', '90 cm'], ['Xuất xứ', 'Việt Nam']] },
    { ten: 'Nệm ngủ tròn lông mềm', hang: 'PetHouse', dm: 'phukien', gia: 259000, goc: 299000, anh: '1514888286974-6c03e2ca1dba', noi: 7,
      tom: 'Nệm tròn thành cao, lông mềm, giặt máy được.',
      mo: 'Nệm ngủ dạng tổ tròn với thành cao để boss tựa đầu, lớp lông mềm giữ ấm mùa lạnh. Đáy chống trượt, nệm có thể giặt máy ở chế độ nhẹ. Hợp mèo và chó nhỏ thích cuộn tròn khi ngủ.',
      chon: [['Đường kính', [['50 cm', 0], ['60 cm', 60000], ['70 cm', 110000]]], ['Màu', [['Kem', 0], ['Xám', 0], ['Hồng', 0]]]], ts: [['Chất liệu', 'Lông nhung, bông PP'], ['Xuất xứ', 'Việt Nam']] },
    { ten: 'Bát ăn chống gù inox', hang: 'PetHouse', dm: 'phukien', gia: 99000, anh: '1589924691995-400dc9ecc119', noi: 6,
      tom: 'Bát inox đặt trên đế nghiêng 15 độ, giảm mỏi cổ khi ăn.',
      mo: 'Bát ăn inox 304 dễ rửa, không bám mùi, đặt trên đế gỗ nghiêng 15 độ giúp boss ăn không phải cúi thấp, hạn chế nôn trớ. Đế có chân cao su chống trượt.',
      chon: [['Loại', [['Bát đơn', 0], ['Bát đôi', 60000]]]], ts: [['Chất liệu', 'Inox 304, gỗ thông'], ['Xuất xứ', 'Việt Nam']] },
    { ten: 'Súp thưởng cho mèo vị gà 4 thanh', hang: 'Ciao', dm: 'banh', gia: 42000, anh: '1574158622682-e40e69881006', noi: 8,
      tom: 'Súp dạng thanh bóp, mèo liếm trực tiếp, dùng khi huấn luyện hoặc cho uống thuốc.',
      mo: 'Súp thưởng dạng kem đựng trong thanh nhỏ, chỉ cần xé và bóp cho mèo liếm. Vị gà thơm, rất hợp để dỗ mèo cắt móng, chải lông hay uống thuốc. Mỗi thanh khoảng 7 kcal, cho ăn 1 – 2 thanh mỗi ngày.',
      chon: [['Vị', [['Gà', 0], ['Cá ngừ', 0], ['Cá hồi', 0]]]], ts: [['Đóng gói', '4 thanh × 14 g'], ['Xuất xứ', 'Nhật Bản']] }
  ],
  noi_dung: {
    thucan: {
      doan: ['Thức ăn hạt là phần chính trong khẩu phần mỗi ngày nên cần chọn đúng theo độ tuổi, cân nặng và thể trạng của boss. {ten} có công thức cân bằng đạm, béo, chất xơ, vitamin và khoáng chất, giúp boss khỏe mạnh, lông mượt và tiêu hóa tốt.',
        'Khi đổi sang hạt mới, mời bạn trộn dần trong 7 ngày: ngày đầu 25% hạt mới, tăng dần đến 100% để bụng boss quen. Nếu chưa biết nên cho ăn bao nhiêu, bạn có thể dùng công cụ Tính khẩu phần ở trang chủ hoặc nhắn bác sĩ của PetHouse.'],
      diem: ['Công thức theo độ tuổi, cân nặng', 'Bổ sung omega cho da lông', 'Hạt giòn giúp giảm mảng bám'],
      dung: 'Chia lượng hạt mỗi ngày thành 2 – 3 bữa, luôn để sẵn nước sạch. Bảo quản túi đã mở bằng kẹp hoặc hộp kín, nơi khô thoáng, dùng hết trong 6 tuần.'
    },
    pate: {
      doan: ['Pate giúp bữa ăn của boss thơm ngon hơn và bổ sung thêm nước, đặc biệt quan trọng với mèo vốn ít uống nước. {ten} có kết cấu mềm, mùi vị tự nhiên, dùng riêng hoặc trộn cùng hạt khô đều được.',
        'Với boss lớn tuổi, răng yếu hoặc vừa ốm dậy, pate là lựa chọn dễ ăn và dễ tiêu. Mời bạn chia nhỏ lượng pate theo khuyến nghị trên bao bì để không vượt quá năng lượng cần thiết mỗi ngày.'],
      diem: ['Bổ sung nước cho thú cưng', 'Hợp boss kén ăn, răng yếu', 'Trộn cùng hạt khô dễ dàng'],
      dung: 'Dùng ngay sau khi mở. Phần còn lại đậy kín, giữ trong ngăn mát tủ lạnh và dùng hết trong 48 giờ, để ra nhiệt độ phòng trước khi cho ăn.'
    },
    banh: {
      doan: ['Bánh thưởng là cách nhanh nhất để khen boss khi huấn luyện hoặc khi boss ngoan. {ten} được chọn vì thành phần đơn giản, ít muối, không đường, kích thước vừa phải để thưởng nhiều lần trong ngày.',
        'Bác sĩ thú y khuyên lượng bánh thưởng không quá 10% năng lượng mỗi ngày. Nếu ngày hôm đó boss được thưởng nhiều, bạn có thể bớt một chút hạt ở bữa chính để boss giữ cân nặng ổn định.'],
      diem: ['Thành phần đơn giản, ít muối', 'Tiện mang theo khi đi dạo', 'Hợp dùng khi huấn luyện'],
      dung: 'Cho ăn với lượng nhỏ, quan sát boss nhai kỹ. Đóng kín túi sau khi dùng, để nơi khô ráo, tránh ánh nắng trực tiếp.'
    },
    dochoi: {
      doan: ['Đồ chơi giúp boss vận động, xả năng lượng và bớt buồn khi ở nhà một mình, từ đó hạn chế cắn phá đồ đạc. {ten} làm từ chất liệu an toàn, bền và dễ vệ sinh.',
        'Mời bạn thay đổi đồ chơi mỗi tuần để boss không chán, và kiểm tra thường xuyên: đồ chơi rách, sứt mẻ nên thay mới để tránh boss nuốt phải mảnh nhỏ.'],
      diem: ['Chất liệu an toàn, không BPA', 'Giúp boss vận động mỗi ngày', 'Dễ rửa, dễ vệ sinh'],
      dung: 'Chọn cỡ đồ chơi lớn hơn miệng boss. Chơi cùng boss 10 – 15 phút mỗi ngày, cất đồ chơi khi không có người trông với boss hay gặm mạnh.'
    },
    vesinh: {
      doan: ['Nhà sạch, boss thơm là điều sen nào cũng mong. {ten} giúp việc vệ sinh hằng ngày nhẹ nhàng hơn, giảm mùi hôi và giữ da lông boss khỏe.',
        'Với cát vệ sinh, mời bạn xúc phần vón mỗi ngày và thay toàn bộ cát sau 2 – 3 tuần. Với sữa tắm, chó tắm 2 – 4 tuần một lần, mèo ít hơn; tắm quá thường xuyên có thể làm khô da.'],
      diem: ['Khử mùi tốt', 'Dịu nhẹ với da thú cưng', 'Đang dùng tại spa PetHouse'],
      dung: 'Đọc kỹ hướng dẫn trên bao bì. Sữa tắm: làm ướt lông, xoa đều, để 3 – 5 phút rồi xả sạch, sấy khô hoàn toàn. Cất xa tầm tay trẻ em.'
    },
    phukien: {
      doan: ['Phụ kiện tốt giúp việc chăm boss mỗi ngày thuận tiện và an toàn hơn. {ten} được PetHouse chọn vì chất liệu bền, dễ vệ sinh và hợp với khí hậu nóng ẩm.',
        'Nếu chưa chắc cỡ, mời bạn đo vòng cổ hoặc chiều dài lưng của boss rồi nhắn PetHouse qua Zalo. Đổi cỡ miễn phí trong 7 ngày nếu sản phẩm còn nguyên tem.'],
      diem: ['Chất liệu bền, dễ vệ sinh', 'Nhiều cỡ, nhiều màu', 'Đổi cỡ miễn phí trong 7 ngày'],
      dung: 'Kiểm tra khóa, móc trước mỗi lần dắt đi dạo. Giặt nệm, lau bát ăn thường xuyên để tránh vi khuẩn.'
    }
  }
};

// Bài viết Góc kiến thức: trang.html?p=… (assets/trang-con.js)
window.TRANG = {
  'don-meo-ve-nha': {
    nhom: 'Góc kiến thức', ve: './#kien-thuc', nho: 'Mèo con · đọc 3 phút', ten: 'Tuần đầu đón mèo về nhà cần chuẩn bị gì?', anh: '1574158622682-e40e69881006',
    tom: 'Mèo con mới về nhà thường nhút nhát và dễ căng thẳng. Chuẩn bị đủ đồ và cho bé thời gian làm quen là điều quan trọng nhất.',
    nut: ['Xem đồ cho mèo', 'danh-muc.html'],
    html: `<h2>Đồ cần có trước ngày đón</h2>
<ul><li>Khay vệ sinh và cát vón cục, đặt ở góc yên tĩnh.</li><li>Hạt cho mèo con (kitten), hỏi chủ cũ bé đang ăn loại gì để đổi dần.</li><li>Bát ăn, bát nước riêng; nước sạch thay mỗi ngày.</li><li>Ổ ngủ ấm, có thể lót áo cũ có mùi của bạn.</li><li>Lồng vận chuyển để đưa bé đi khám.</li></ul>
<h2>Ba ngày đầu</h2>
<p>Mời bạn cho bé ở trong một phòng nhỏ có đủ đồ dùng, để bé tự khám phá. Tránh bế ẵm nhiều hoặc cho cả nhà vây quanh. Khi bé đã ăn uống, đi vệ sinh bình thường mới mở rộng ra cả nhà.</p>
<h2>Lịch tiêm phòng</h2>
<ul><li>Mũi 1: lúc 8 – 9 tuần tuổi.</li><li>Mũi 2: 3 – 4 tuần sau mũi 1.</li><li>Mũi dại: từ 12 tuần tuổi.</li></ul>
<p>Tẩy giun trước khi tiêm 1 tuần. Nếu bé bỏ ăn quá 1 ngày, mời bạn đưa bé đến bác sĩ thú y.</p>`
  },
  'cho-di-dao-bao-lau': {
    nhom: 'Góc kiến thức', ve: './#kien-thuc', nho: 'Vận động · đọc 3 phút', ten: 'Chó cần đi dạo bao nhiêu phút mỗi ngày?', anh: '1548199973-03cce0bbc87b',
    tom: 'Đi dạo giúp chó giữ cân nặng, bớt phá phách và ngủ ngon hơn. Thời gian phù hợp tùy giống, tuổi và sức khỏe.',
    nut: ['Xem dây dắt, vòng cổ', 'danh-muc.html'],
    html: `<ul class="tc-facts"><li><b>30 phút</b><small>Chó nhỏ</small></li><li><b>1 giờ</b><small>Chó vừa</small></li><li><b>1 – 2 giờ</b><small>Chó lớn, năng động</small></li></ul>
<h2>Chia thành 2 lần</h2>
<p>Thay vì đi một lần dài, mời bạn chia thành buổi sáng và buổi chiều mát. Tránh đi lúc 11 – 15 giờ vì mặt đường nóng có thể làm bỏng chân chó.</p>
<h2>Theo độ tuổi</h2>
<ul><li>Chó con: 5 phút cho mỗi tháng tuổi, 2 lần mỗi ngày, sau khi đã tiêm phòng đủ.</li><li>Chó già: đi chậm, ngắn hơn, nhiều lần trong ngày.</li><li>Giống mũi ngắn (pug, bulldog): tránh trời nóng, mang nước theo.</li></ul>
<h2>Dấu hiệu nên nghỉ</h2>
<p>Thở hổn hển nhiều, lưỡi chuyển tím, đi khập khiễng hoặc nằm bệt xuống. Mời bạn cho chó nghỉ chỗ mát, uống nước và theo dõi.</p>`
  },
  'banh-thuong-bao-nhieu': {
    nhom: 'Góc kiến thức', ve: './#kien-thuc', nho: 'Dinh dưỡng · đọc 2 phút', ten: 'Bánh thưởng bao nhiêu là vừa?', anh: '1568640347023-a616a30bc3bd',
    tom: 'Bánh thưởng giúp huấn luyện hiệu quả nhưng cho quá nhiều dễ làm boss tăng cân và lười ăn bữa chính.',
    nut: ['Xem bánh thưởng', 'danh-muc.html'],
    html: `<h2>Quy tắc 10%</h2>
<p>Năng lượng từ bánh thưởng không nên quá 10% tổng năng lượng mỗi ngày. Ví dụ chó 8 kg cần khoảng 540 kcal/ngày thì bánh thưởng tối đa khoảng 54 kcal, tức 5 – 6 miếng bánh nhỏ.</p>
<h2>Khi cho bánh thưởng</h2>
<ul><li>Bẻ nhỏ miếng bánh, boss vẫn vui như khi được cả miếng.</li><li>Trừ bớt lượng hạt bữa chính vào ngày cho nhiều bánh.</li><li>Ưu tiên bánh ít muối, không có xylitol, socola, nho khô.</li></ul>
<p>Bạn có thể dùng công cụ tính khẩu phần trên trang chủ để biết boss cần bao nhiêu năng lượng mỗi ngày.</p>`
  }
};

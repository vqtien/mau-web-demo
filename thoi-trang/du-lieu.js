// Dữ liệu sản phẩm cho trang danh mục và chi tiết (assets/trang-con.js). Nội dung minh họa.
// Tên sản phẩm trùng với mảng P trong index.html.
window.CH = {
  ten_hang: 'Dòng',
  mo_tat_ca: 'Đầm, váy, áo, quần may tại xưởng Nắng, vải mềm mát, form dễ mặc cho dáng người Việt.',
  cam_ket: ['Đổi size miễn phí trong 7 ngày', 'Được kiểm hàng, thử đồ trước khi thanh toán', 'Miễn phí giao hàng đơn từ 499K', 'Vải được giặt thử trước khi đưa vào bán'],
  dm: [
    { id: 'vay', ten: 'Đầm, váy', mo: 'Đầm hoa, váy maxi, chân váy xòe: nữ tính, thoải mái cho đi làm, đi chơi.' },
    { id: 'ao', ten: 'Áo', mo: 'Áo sơ mi, áo thun, áo khoác: dễ phối, mặc được nhiều dịp.' },
    { id: 'quan', ten: 'Quần', mo: 'Quần jean, quần tây form suông, tôn dáng mà vẫn thoải mái.' }
  ],
  sp: [
    { ten: 'Đầm hoa cổ chéo', dm: 'vay', hang: 'Mùa Nắng', gia: 459000, goc: 559000, anh: '1496747611176-843222e1e57c', nhan: '-18%', noi: 10,
      tom: 'Đầm cổ chéo dáng xòe nhẹ, vải voan lụa in hoa, có lớp lót.',
      mo: 'Đầm hoa cổ chéo là thiết kế bán chạy nhất của bộ sưu tập Mùa Nắng. Phần cổ đắp chéo khéo léo giúp khuôn ngực gọn gàng, eo chiết nhẹ và chân váy xòe vừa phải che khéo vòng hông, phù hợp cả dáng người mảnh lẫn người có da có thịt.',
      chon: [['Màu', [['Hoa đỏ', 0], ['Hoa xanh', 0]]], ['Size', [['S', 0], ['M', 0], ['L', 0], ['XL', 0]]]], ts: [['Chất liệu', 'Voan lụa, lót cotton'], ['Chiều dài', 'Qua gối 5 cm (size M)']] },
    { ten: 'Áo sơ mi thêu hoa', dm: 'ao', hang: 'Basic', gia: 329000, anh: '1564257631407-4deb1f99d992', nhan: 'Mới', noi: 8,
      tom: 'Sơ mi trắng cotton, thêu hoa nhỏ ở ngực, dáng suông.',
      mo: 'Áo sơ mi thêu hoa được may từ cotton thoáng mát, điểm nhấn là cụm hoa thêu tay nhỏ xinh trước ngực. Dáng suông vừa người, có thể bỏ áo vào quần jean, chân váy hoặc mặc ngoài như áo khoác mỏng.',
      chon: [['Size', [['S', 0], ['M', 0], ['L', 0], ['XL', 0]]]], ts: [['Chất liệu', 'Cotton 100%'], ['Màu', 'Trắng']] },
    { ten: 'Quần jean ống suông', dm: 'quan', hang: 'Denim', gia: 449000, anh: '1604176354204-9268737828e4', noi: 7,
      tom: 'Jean cạp cao, ống suông dài, vải co giãn nhẹ.',
      mo: 'Quần jean ống suông cạp cao giúp đôi chân trông dài và thẳng hơn. Vải denim pha một chút sợi co giãn nên ngồi lâu vẫn thoải mái, màu wash nhẹ, càng giặt càng đẹp.',
      chon: [['Màu', [['Xanh nhạt', 0], ['Xanh đậm', 0]]], ['Size', [['S', 0], ['M', 0], ['L', 0], ['XL', 0]]]], ts: [['Chất liệu', 'Denim cotton pha 2% spandex'], ['Kiểu dáng', 'Cạp cao, ống suông']] },
    { ten: 'Áo khoác bomber', dm: 'ao', hang: 'Mùa Nắng', gia: 599000, goc: 699000, anh: '1591047139829-d91aecb6caea', nhan: '-14%', noi: 7,
      tom: 'Bomber dáng lửng, vải kaki dày dặn, lót trong mềm.',
      mo: 'Áo khoác bomber dáng lửng là món đồ dễ phối cho những ngày se lạnh hoặc đi xe máy buổi tối. Vải kaki dày vừa phải, lót trong mềm, bo tay và bo gấu co giãn giữ ấm tốt.',
      chon: [['Màu', [['Nâu đất', 0], ['Xanh rêu', 0]]], ['Size', [['S', 0], ['M', 0], ['L', 0], ['XL', 0]]]], ts: [['Chất liệu', 'Kaki cotton, lót poly mềm'], ['Túi', '2 túi hai bên, 1 túi trong']] },
    { ten: 'Váy maxi xòe', dm: 'vay', hang: 'Mùa Nắng', gia: 519000, anh: '1595777457583-95e059d581b8', nhan: 'Bán chạy', noi: 9,
      tom: 'Maxi dài chấm gót, xòe rộng, hợp đi biển, chụp ảnh.',
      mo: 'Váy maxi xòe dài chấm gót, phần thân trên ôm vừa và chân váy xòe rộng bay bổng khi bước đi. Đây là lựa chọn quen thuộc cho những chuyến đi biển, đi Đà Lạt hay buổi chụp ảnh ngoài trời.',
      chon: [['Màu', [['Đỏ', 0], ['Xanh lá', 0], ['Tím', 0]]], ['Size', [['S', 0], ['M', 0], ['L', 0], ['XL', 0]]]], ts: [['Chất liệu', 'Lụa đũi mềm'], ['Chiều dài', '125 cm (size M)']] },
    { ten: 'Áo thun in hình', dm: 'ao', hang: 'Basic', gia: 159000, anh: '1503342217505-b0a15ec3261c', noi: 6,
      tom: 'Áo thun cotton dày, in hình bền màu, form rộng vừa.',
      mo: 'Áo thun in hình may từ cotton 2 chiều dày dặn, không mỏng xuyên, hình in công nghệ nhiệt không bong tróc sau nhiều lần giặt. Form rộng vừa phải, mặc đi học, đi chơi đều hợp.',
      chon: [['Size', [['S', 0], ['M', 0], ['L', 0], ['XL', 0]]]], ts: [['Chất liệu', 'Cotton 2 chiều 250gsm'], ['Màu', 'Đen']] },
    { ten: 'Chân váy xòe', dm: 'vay', hang: 'Basic', gia: 279000, goc: 329000, anh: '1583496661160-fb5886a0aaaa', nhan: '-15%', noi: 6,
      tom: 'Chân váy xòe dài qua gối, lưng chun sau, có túi.',
      mo: 'Chân váy xòe dài qua gối là món đồ nền tảng trong tủ đồ công sở. Lưng chun phía sau giúp mặc thoải mái cả ngày, có túi hai bên tiện lợi và chất vải đứng form, ít nhăn.',
      chon: [['Size', [['S', 0], ['M', 0], ['L', 0], ['XL', 0]]]], ts: [['Chất liệu', 'Tuyết mưa'], ['Màu', 'Đen']] },
    { ten: 'Đầm hai dây lụa', dm: 'vay', hang: 'Mùa Nắng', gia: 489000, anh: '1539008835657-9e8e9680c956', noi: 7,
      tom: 'Đầm hai dây lụa satin, dây chỉnh được, dáng suông nhẹ.',
      mo: 'Đầm hai dây lụa satin có độ rủ mềm, ánh vải nhẹ sang trọng. Dây vai điều chỉnh được độ dài, có thể mặc riêng khi đi tiệc hoặc khoác thêm áo blazer, cardigan để đi làm.',
      chon: [['Màu', [['Xanh nhạt', 0], ['Hồng', 0]]], ['Size', [['S', 0], ['M', 0], ['L', 0], ['XL', 0]]]], ts: [['Chất liệu', 'Lụa satin'], ['Dây vai', 'Điều chỉnh được']] }
  ],
  noi_dung: {
    vay: {
      doan: ['Mỗi mẫu đầm, váy của Nắng đều được may thử và mặc thử trên nhiều dáng người trước khi bán. {ten} được chọn vải kỹ để mặc mát trong thời tiết nóng, ít nhăn khi ngồi lâu, phù hợp cả đi làm lẫn đi chơi cuối tuần.',
        'Nếu bạn phân vân về size, mời bạn dùng bảng chọn size trên trang chủ hoặc nhắn cho shop chiều cao, cân nặng và số đo vòng eo. Nhân viên sẽ tư vấn size vừa nhất, và bạn vẫn được đổi size miễn phí trong 7 ngày nếu chưa ưng.'],
      diem: ['Đường may kỹ, có lót ở những mẫu vải mỏng', 'Form chuẩn dáng người Việt', 'Dễ phối giày cao gót lẫn giày bệt, sandal'],
      tieu_de_dung: 'Hướng dẫn giặt, bảo quản',
      dung: 'Giặt tay hoặc cho vào túi giặt, chế độ nhẹ, nước dưới 30°C. Không dùng thuốc tẩy, phơi trong bóng râm, lộn trái khi phơi để giữ màu. Ủi ở nhiệt độ thấp, với vải lụa nên ủi hơi nước.'
    },
    ao: {
      doan: ['{ten} là món đồ dễ phối, có thể mặc cùng quần jean, chân váy hay quần tây. Nắng chọn chất vải thoáng, thấm hút mồ hôi tốt, đường may chắc chắn để áo giữ form lâu sau nhiều lần giặt.',
        'Bạn có thể xem gợi ý phối đồ ở mục Phối đồ trên trang chủ, hoặc nhắn shop để được gợi ý thêm theo phong cách và dịp mặc của mình.'],
      diem: ['Vải thoáng, thấm hút tốt', 'Giữ form sau nhiều lần giặt', 'Phối được nhiều phong cách'],
      tieu_de_dung: 'Hướng dẫn giặt, bảo quản',
      dung: 'Giặt máy chế độ nhẹ, lộn trái áo trước khi giặt, đặc biệt với áo in hình hoặc thêu. Không vắt quá mạnh, phơi bằng móc ở nơi thoáng gió. Ủi mặt trái ở nhiệt độ vừa.'
    },
    quan: {
      doan: ['{ten} được thiết kế để vừa tôn dáng vừa thoải mái khi đi lại, ngồi làm việc cả ngày. Phần cạp và đũng quần được may thử nhiều lần để không bị cấn, không bị chật khi ngồi xuống.',
        'Quần có độ dài chuẩn cho người cao khoảng 1m55 – 1m65. Nếu bạn cần lên gấu ngắn hơn, cửa hàng nhận sửa miễn phí khi mua tại cửa hàng.'],
      diem: ['Cạp cao tôn dáng', 'Vải có độ co giãn nhẹ', 'Sửa gấu miễn phí tại cửa hàng'],
      tieu_de_dung: 'Hướng dẫn giặt, bảo quản',
      dung: 'Lần giặt đầu nên giặt riêng để tránh phai màu sang đồ khác. Lộn trái quần, giặt nước lạnh, không ngâm lâu. Phơi trong bóng râm để giữ màu denim.'
    }
  }
};

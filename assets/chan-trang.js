// Chân trang chung cho các mẫu: vẽ biểu tượng mạng xã hội, mở hộp nội dung chính sách / giới thiệu.
(() => {
  const I = {
    facebook: '<path fill="currentColor" d="M13.5 22v-8h2.7l.4-3.2h-3.1V8.8c0-.9.3-1.5 1.6-1.5h1.7V4.4c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.5-4 4.1v2.4H7.6V14h2.8v8h3.1Z"/>',
    instagram: '<rect x="3.5" y="3.5" width="17" height="17" rx="5" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="17.3" cy="6.7" r="1.2" fill="currentColor"/>',
    tiktok: '<path fill="currentColor" d="M16.6 3h-3.2v12.2a2.8 2.8 0 1 1-2-2.7V9.2a6 6 0 1 0 5.2 6V9.1a7 7 0 0 0 4 1.3V7.2a4 4 0 0 1-4-4.2Z"/>',
    youtube: '<rect x="2.5" y="5.5" width="19" height="13" rx="4" fill="currentColor"/><path d="M10 9v6l5.2-3Z" fill="#111"/>',
    zalo: '<path fill="currentColor" d="M12 3C6.8 3 2.7 6.6 2.7 11c0 2.4 1.2 4.6 3.2 6.1L5 21l4.2-2.2c.9.2 1.8.3 2.8.3 5.2 0 9.3-3.6 9.3-8.1S17.2 3 12 3Z"/><text x="12" y="13.6" text-anchor="middle" font-family="Arial,sans-serif" font-size="6.2" font-weight="700" fill="#111">Zalo</text>',
    shopee: '<path fill="currentColor" d="M5 8h14l-1.2 12.2a1 1 0 0 1-1 .8H7.2a1 1 0 0 1-1-.8Z"/><path d="M9 8V7a3 3 0 0 1 6 0v1" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M14 12.3c-.6-.5-1.3-.7-2-.7-1 0-1.7.5-1.7 1.2 0 1.6 3.6.9 3.6 2.7 0 .8-.8 1.4-1.9 1.4-.8 0-1.6-.3-2.2-.8" fill="none" stroke="#111" stroke-width="1.3" stroke-linecap="round"/>'
  };
  const ME = document.currentScript;
  // hướng dẫn dùng các chức năng của mẫu (assets/huong-dan.js, cùng mã phiên bản): hàng "Hướng dẫn dùng web" ở chân trang
  // mở thẳng tệp trên máy (file://): trình duyệt chặn trang con đọc trang chủ, nên chính sách, hướng dẫn mở bằng hộp nổi
  const FILE = location.protocol === 'file:';
  const MAU_HD = (location.pathname.match(/([^/]+)\/(?:[^/]*\.html)?$/) || [])[1] || '';
  window.HD_P = window.HD ? Promise.resolve() : new Promise(r => {
    if (!ME || !ME.src) return r();
    const u = new URL(ME.src), s = document.createElement('script');
    s.src = new URL('huong-dan.js' + u.search, u).href;
    s.onload = s.onerror = r;
    document.head.appendChild(s);
  });
  window.HD_P.then(() => {
    const L = (window.HD || {})[MAU_HD], cp = document.querySelector('footer .ft-copy');
    if (!L || !cp || document.querySelector('.ft-hd')) return;
    const row = document.createElement('div');
    row.className = cp.className.replace('ft-copy', 'ft-hd');
    row.innerHTML = `<b>Hướng dẫn dùng web</b><span>${L.map(([k, t]) => `<a href="${FILE ? '#' : 'trang.html?p=hd-' + k}" data-hd="${k}">${t}</a>`).join('')}</span>`;
    cp.before(row);
  });
  // thanh công cụ mẫu (ẩn khi mẫu đang nằm trong khung xem trước hoặc khung thiết bị)
  if (window.self === window.top) {
    // thư mục mẫu (tiem-banh, my-pham…) cho nút Báo giá mẫu này; form mở bằng assets/bao-gia.js (cùng mã phiên bản)
    const MAU = (location.pathname.match(/([^/]+)\/(?:[^/]*\.html)?$/) || [])[1] || '';
    if (ME && ME.src) {
      const u = new URL(ME.src);
      const bg = document.createElement('script');
      bg.src = new URL('bao-gia.js' + u.search, u).href;
      bg.defer = true;
      document.head.appendChild(bg);
    }
    const ic = {
      back: '<path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>',
      pc: '<rect x="2.5" y="4" width="19" height="12.5" rx="1.8" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M8 20h8M12 16.5V20" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>',
      tab: '<rect x="4" y="2.5" width="16" height="19" rx="2.4" fill="none" stroke="currentColor" stroke-width="1.8"/><circle cx="12" cy="18.3" r="1" fill="currentColor"/>',
      dt: '<rect x="6.5" y="2.5" width="11" height="19" rx="2.6" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M10.5 5.3h3" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>'
    };
    const svg = k => `<svg viewBox="0 0 24 24" aria-hidden="true">${ic[k]}</svg>`;
    const bar = document.createElement('div');
    bar.className = 'mau-bar';
    bar.setAttribute('role', 'toolbar');
    bar.setAttribute('aria-label', 'Công cụ xem mẫu');
    bar.innerHTML = `<a href="../" aria-label="Quay về danh sách mẫu website">${svg('back')}Mẫu khác</a><a class="mau-bg" href="https://mitsoft.com.vn/bao-gia?loai=web&amp;mau=${MAU}" data-quote="web" data-mau="${MAU}">Báo giá mẫu này</a><span class="sep"></span>` +
      `<button type="button" data-dev="pc" aria-pressed="true" title="Xem trên máy tính">${svg('pc')}Máy tính</button>` +
      `<button type="button" data-dev="tab" aria-pressed="false" title="Xem trên máy tính bảng">${svg('tab')}Máy tính bảng</button>` +
      `<button type="button" data-dev="dt" aria-pressed="false" title="Xem trên điện thoại">${svg('dt')}Điện thoại</button>`;
    document.body.appendChild(bar);
    const DEV = { tab: [820, 1180, 'Máy tính bảng · 820 × 1180'], dt: [390, 844, 'Điện thoại · 390 × 844'] };
    let khung, frame, dev = 'pc';
    const fit = () => {
      if (!khung || dev === 'pc') return;
      // giữ đúng chiều rộng thiết bị (cỡ chữ thật), chỉ thu nhỏ khi cửa sổ hẹp hơn máy;
      // màn hình thấp thì cắt bớt chiều cao khung, trang bên trong vẫn cuộn được
      const [w, h] = DEV[dev], pad = dev === 'tab' ? 36 : 28;
      const k = Math.min(1, (innerWidth - 48) / (w + pad));
      frame.style.height = Math.min(h, Math.max(360, (innerHeight - 110) / k - pad)) + 'px';
      khung.firstElementChild.style.transform = `scale(${k})`;
    };
    const set = d => {
      dev = d;
      bar.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', b.dataset.dev === d));
      if (d === 'pc') { khung && khung.classList.remove('on'); document.body.classList.remove('mau-xem'); return; }
      if (!khung) {
        khung = document.createElement('div');
        khung.className = 'mau-khung';
        khung.innerHTML = '<div class="mau-dev"><iframe title="Xem mẫu trên thiết bị"></iframe></div><div class="mau-cap"></div>';
        document.body.appendChild(khung);
        frame = khung.querySelector('iframe');
        frame.src = location.pathname + location.search;
      }
      const [w, h, cap] = DEV[d];
      frame.style.width = w + 'px';
      khung.firstElementChild.className = 'mau-dev' + (d === 'tab' ? ' tab' : '');
      khung.querySelector('.mau-cap').textContent = cap + ' · bấm "Máy tính" để quay lại';
      khung.classList.add('on'); document.body.classList.add('mau-xem'); fit();
    };
    bar.addEventListener('click', e => { const b = e.target.closest('[data-dev]'); if (b) set(b.dataset.dev); });
    addEventListener('resize', fit);
    addEventListener('keydown', e => { if (e.key === 'Escape' && dev !== 'pc' && !document.querySelector('dialog[open]')) set('pc'); });
  }
  document.querySelectorAll('[data-mxh]').forEach(a => {
    const k = a.dataset.mxh;
    a.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true">${I[k] || ''}</svg>`;
    a.setAttribute('aria-label', a.getAttribute('aria-label') || k);
    a.addEventListener('click', e => { if (a.getAttribute('href') === '#') { e.preventDefault(); show('mxh'); } });
  });

  // Nội dung mẫu: khi làm website thật, thay bằng chính sách của cửa hàng
  const T = {
    'gioi-thieu': ['Giới thiệu', ['Câu chuyện thành lập, đội ngũ, giá trị cửa hàng theo đuổi.', 'Hình ảnh cửa hàng, giấy phép kinh doanh, chứng nhận (nếu có).']],
    'tuyen-dung': ['Tuyển dụng', ['Danh sách vị trí đang tuyển, mức lương, quyền lợi.', 'Nút nộp hồ sơ gửi thẳng về email hoặc Zalo của chủ cửa hàng.']],
    'bao-mat': ['Chính sách bảo mật', ['Chỉ dùng họ tên, số điện thoại để xác nhận đơn, lịch hẹn.', 'Không bán, không chia sẻ thông tin khách cho bên thứ ba.', 'Khách có thể yêu cầu xóa thông tin bất cứ lúc nào.']],
    'doi-tra': ['Chính sách đổi trả', ['Đổi hàng trong 7 ngày nếu còn nguyên tem mác, hóa đơn.', 'Hàng lỗi do nhà sản xuất: đổi mới hoặc hoàn tiền 100%.', 'Cửa hàng chịu phí giao hàng đổi lần đầu.']],
    'van-chuyen': ['Chính sách giao hàng', ['Nội thành giao trong ngày, tỉnh 2 – 4 ngày.', 'Miễn phí giao hàng theo giá trị đơn, ghi rõ trên trang giỏ hàng.', 'Khách được kiểm hàng trước khi thanh toán.']],
    'thanh-toan': ['Hướng dẫn thanh toán', ['Tiền mặt khi nhận hàng hoặc tại cửa hàng.', 'Chuyển khoản, quét mã QR ngân hàng, ví điện tử.', 'Xuất hóa đơn điện tử theo yêu cầu.']],
    'huy-lich': ['Đổi, hủy lịch hẹn', ['Đổi hoặc hủy lịch miễn phí trước giờ hẹn 2 tiếng.', 'Đến trễ quá 15 phút, lịch có thể được dời sang khung giờ trống gần nhất.']],
    'huy-phong': ['Chính sách hủy phòng', ['Hủy trước 3 ngày: miễn phí.', 'Hủy trong vòng 3 ngày: tính phí 1 đêm đầu.', 'Đổi ngày miễn phí nếu còn phòng trống.']],
    'hoc-phi': ['Học phí và hoàn phí', ['Đóng học phí theo tháng hoặc theo khóa (giảm thêm khi đóng cả khóa).', 'Học thử 1 buổi miễn phí trước khi đăng ký.', 'Hoàn phần học phí chưa học nếu nghỉ vì lý do chính đáng.']],
    'bao-hanh': ['Bảo hành, đổi hàng', ['Hàng giao sai chủng loại, số lượng: đổi ngay trong ngày.', 'Nhận lại hàng thừa còn nguyên đai kiện theo giá xuất.']],
    'cong-no': ['Thanh toán công nợ', ['Khách công trình có thể thanh toán theo đợt, chốt công nợ cuối tháng.', 'Gửi bảng đối chiếu công nợ qua Zalo hoặc email.']],
    'quy-dinh': ['Quy định khám chữa bệnh', ['Mang theo CCCD, thẻ BHYT (nếu có) khi đến khám.', 'Kết quả xét nghiệm trả qua Zalo hoặc nhận tại quầy.', 'Thông tin bệnh án được bảo mật theo quy định.']],
    'bao-hanh-nk': ['Bảo hành răng sứ, implant', ['Răng sứ toàn sứ bảo hành 10 năm, sứ kim loại 3 năm.', 'Implant bảo hành theo hãng trụ, có thẻ bảo hành điện tử.', 'Tái khám định kỳ 6 tháng miễn phí.']],
    'tra-gop': ['Mua trả góp', ['Trả góp 0% lãi qua thẻ tín dụng hoặc công ty tài chính.', 'Chỉ cần CCCD, duyệt hồ sơ khoảng 15 phút.', 'Trả trước từ 0đ, kỳ hạn 6 – 24 tháng tùy gói.']],
    'hoi-vien': ['Quy định thành viên', ['Mỗi 10.000đ chi tiêu được 1 điểm, tra điểm bằng số điện thoại.', 'Điểm có hạn dùng 12 tháng kể từ lần sử dụng gần nhất.', 'Thẻ chỉ dùng cho chính chủ, không quy đổi thành tiền mặt.']],
    'bao-luu': ['Bảo lưu, chuyển nhượng gói', ['Gói 3 tháng trở lên được bảo lưu 1 lần, tối đa 30 ngày.', 'Chuyển nhượng gói cho người thân, phí 200.000đ.', 'Không hoàn tiền gói đã kích hoạt.']],
    'moi-gioi': ['Phí môi giới', ['Người mua, người thuê không mất phí xem nhà và tư vấn.', 'Phí môi giới chỉ thu khi giao dịch hoàn tất, ghi rõ trong hợp đồng ký gửi.', 'Hỗ trợ miễn phí thủ tục công chứng, sang tên, hồ sơ vay ngân hàng.']],
    'boi-thuong': ['Bồi thường hàng hóa', ['Hàng hư hỏng, mất mát do lỗi vận chuyển được bồi thường theo giá trị khai báo.', 'Mua thêm bảo hiểm hàng hóa để được bồi thường đến 100% giá trị.', 'Báo sự cố trong 24 giờ kể từ khi nhận hàng, kèm ảnh chụp và biên bản giao nhận.']],
    'dat-banh': ['Đặt bánh, đổi lịch nhận', ['Bánh kem đặt trước ít nhất 1 ngày, cọc 50% qua chuyển khoản.', 'Đổi ngày, giờ nhận miễn phí nếu báo trước 12 tiếng.', 'Bánh lỗi do tiệm: làm lại hoặc hoàn tiền 100%.']],
    'bao-hanh-may': ['Bảo hành, đổi trả', ['Bảo hành chính hãng 12 tháng, tra cứu bằng số IMEI.', 'Lỗi nhà sản xuất trong 30 ngày đầu: đổi máy mới cùng loại.', 'Dán cường lực miễn phí trọn đời máy.']],
    'mxh': ['Mạng xã hội', ['Khi làm website thật, mỗi biểu tượng sẽ mở đúng trang Facebook, Zalo, TikTok, Instagram… của cửa hàng bạn.']]
  };
  window.CT_TEXT = T;
  // link Giới thiệu, Tuyển dụng, Chính sách… mở trang riêng (trang.html trong thư mục mẫu); riêng mạng xã hội vẫn mở hộp thông báo
  document.querySelectorAll('a[data-cs]').forEach(a => { if (a.dataset.cs !== 'mxh' && !FILE) a.setAttribute('href', 'trang.html?p=' + a.dataset.cs); });
  let dlg;
  function show(k, H) {
    const [t, list] = H ? [H[1], H[4]] : T[k] || ['Thông tin', []];
    if (!dlg) {
      dlg = document.createElement('dialog');
      dlg.className = 'cs';
      document.body.appendChild(dlg);
      dlg.addEventListener('click', e => {
        const th = e.target.closest('[data-thu]');
        if (th) { dlg.close(); const l = th.dataset.thu; if (l[0] === '#') { history.replaceState(null, '', l); document.getElementById(l.slice(1))?.scrollIntoView({ behavior: 'smooth' }); } else if (l === './') scrollTo(0, 0); else location.href = l; return; }
        if (e.target === dlg || e.target.closest('[data-close]')) dlg.close();
      });
    }
    const ac = document.querySelector('.ft')?.style.getPropertyValue('--ft-ac');
    dlg.style.setProperty('--ft-ac', ac || '#e5e5e5');
    dlg.innerHTML = H
      ? `<div class="cs-in"><small style="margin:0 0 4px;font-weight:700;letter-spacing:.08em">HƯỚNG DẪN DÙNG WEB</small><h3>${t}</h3><p style="margin:0 0 10px;color:#555">${H[3]}</p><ol>${list.map(x => `<li>${x}</li>`).join('')}</ol>${H[5] ? `<p style="margin:0 0 14px;font-size:.92rem"><b>Mẹo nhỏ:</b> ${H[5]}</p>` : ''}<button type="button" data-thu="${H[2]}">Thử ngay</button> <button type="button" data-close style="background:#eee">Đóng</button></div>`
      : `<div class="cs-in"><h3>${t}</h3><ul>${list.map(x => `<li>${x}</li>`).join('')}</ul><small>Nội dung minh họa. Khi làm website thật, MITSOFT điền theo thông tin của cửa hàng bạn.</small><button type="button" data-close>Đã hiểu</button></div>`;
    dlg.showModal();
  }
  document.addEventListener('click', e => {
    const a = e.target.closest('[data-cs]');
    if (a && (a.dataset.cs === 'mxh' || a.tagName !== 'A' || FILE)) { e.preventDefault(); show(a.dataset.cs); }
    const h = FILE && e.target.closest('[data-hd]');
    if (h) { e.preventDefault(); show('', ((window.HD || {})[MAU_HD] || []).find(x => x[0] === h.dataset.hd)); }
  });
})();

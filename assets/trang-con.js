// Trang con của các mẫu website: danh mục (danh-muc.html), chi tiết sản phẩm (san-pham.html),
// trang thông tin ở chân trang (trang.html?p=gioi-thieu …).
// Đầu trang, chân trang, phông, màu mượn từ index.html của chính mẫu đó, nên trang con luôn khớp giao diện trang chủ.
// Dữ liệu sản phẩm nằm ở du-lieu.js trong thư mục mẫu (window.CH).
(() => {
  const KIND = document.body.dataset.trang;
  const main = document.getElementById('tc');
  const Q = new URLSearchParams(location.search);
  const D = window.CH || null;
  const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const slug = s => s.normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'D').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  const vnd = n => n.toLocaleString('vi-VN') + 'đ';
  const IMG = (id, w = 700) => /^https?:|^\.|^data:/.test(id) ? id : `https://images.unsplash.com/photo-${id}?w=${w}&h=${w}&fit=crop&q=72`;
  const FOLDER = location.pathname.replace(/[^/]*$/, '');
  const KEY = 'tc-gio:' + FOLDER;

  // ---------- 1. mượn đầu trang, chân trang, CSS từ trang chủ của mẫu ----------
  async function borrow() {
    const html = await fetch('./', { credentials: 'same-origin' }).then(r => r.text());
    const doc = new DOMParser().parseFromString(html, 'text/html');
    const mine = document.querySelector('link[href*="trang-con.css"]');
    doc.head.querySelectorAll('link[rel=stylesheet],link[rel=preconnect],style,link[rel=icon]').forEach(n => document.head.insertBefore(document.importNode(n, true), mine));
    const header = [...doc.body.querySelectorAll('header')].find(h => !h.closest('aside,dialog,.drawer,[class*=cart]'));
    const pre = [];
    if (header && header.parentElement === doc.body) {
      for (let n = header.previousElementSibling; n; n = n.previousElementSibling) {
        if (!/^(SCRIPT|DIALOG|ASIDE|NOSCRIPT)$/.test(n.tagName) && !n.matches('.shade,.toast,.drawer')) pre.unshift(n);
      }
    }
    const footer = doc.querySelector('footer');
    const top = [...pre, header].filter(Boolean).map(n => document.importNode(n, true));
    top.forEach(n => main.before(n));
    if (footer) main.after(document.importNode(footer, true));
    // link "#muc" trên trang chủ -> "./#muc"
    document.querySelectorAll('header a[href^="#"],footer a[href^="#"]').forEach(a => {
      const h = a.getAttribute('href');
      if (!a.dataset.cs && !a.dataset.mxh) a.setAttribute('href', h.length > 1 ? './' + h : './');
    });
    // nút trong đầu trang: bỏ onclick của trang chủ; nút giỏ mở giỏ ở trang con; nút menu bật tắt menu
    const hdr = top.find(n => n.tagName === 'HEADER') || top[top.length - 1];
    if (hdr) {
      hdr.querySelectorAll('[onclick]').forEach(b => b.removeAttribute('onclick'));
      hdr.querySelectorAll('button').forEach(b => {
        const t = b.textContent.toLowerCase();
        if (/giỏ/.test(t) || /cart|gio/.test(b.id + ' ' + b.className)) { b.dataset.tcCart = '1'; return; }
        if (b.hasAttribute('aria-expanded') || /burger|menu|ham/.test(b.className + ' ' + (b.getAttribute('aria-label') || '').toLowerCase())) {
          b.addEventListener('click', () => {
            const m = hdr.querySelector('ul,nav:not(:has(button))') || hdr.querySelector('nav');
            const o = m && m.classList.toggle('open');
            m && m.classList.toggle('on', o);
            b.setAttribute('aria-expanded', !!o);
          });
        }
      });
      hdr.querySelectorAll('input[type=search],input[placeholder*="Tìm"]').forEach(i => {
        i.addEventListener('keydown', e => { if (e.key === 'Enter' && D) location.href = 'danh-muc.html?q=' + encodeURIComponent(i.value.trim()); });
      });
      // đầu trang trong suốt (đè lên ảnh lớn ở trang chủ): cho nền đặc để chữ trắng vẫn đọc được
      requestAnimationFrame(() => {
        const cs = getComputedStyle(hdr);
        const clear = /rgba\(\s*0,\s*0,\s*0,\s*0\s*\)|transparent/.test(cs.backgroundColor) && cs.backgroundImage === 'none';
        if (clear && footer) {
          const f = document.querySelector('footer');
          hdr.style.background = getComputedStyle(f).backgroundColor;
        }
        if (/fixed|absolute/.test(cs.position)) main.style.paddingTop = (hdr.getBoundingClientRect().bottom + 24) + 'px';
      });
    }
    // ô ngày hôm nay ở thanh trên cùng (trang chủ tự điền bằng script riêng)
    document.querySelectorAll('#today').forEach(e => { if (!e.textContent.trim()) e.textContent = new Date().toLocaleDateString('vi-VN', { weekday: 'long', day: '2-digit', month: '2-digit', year: 'numeric' }); });
    // --tc-ac (nếu mẫu khai báo) dùng cho nút, mục đang chọn ở trang con; không có thì lấy màu nhấn chân trang
    const ftEl = document.querySelector('.ft');
    const ac = ftEl?.style.getPropertyValue('--tc-ac') || ftEl?.style.getPropertyValue('--ft-ac');
    if (ac) main.style.setProperty('--ac', ac.trim());
    // chữ trên nền màu nhấn: màu nhấn sáng thì chữ tối
    const m = (ac || '').trim().match(/^#?([0-9a-f]{6})$/i);
    if (m) {
      const n = parseInt(m[1], 16), lum = (0.299 * (n >> 16) + 0.587 * (n >> 8 & 255) + 0.114 * (n & 255)) / 255;
      if (lum > 0.62) main.classList.add('tc-light-ac');
    }
    const cs = doc.querySelector('script[src*="chan-trang.js"]');
    const s = document.createElement('script');
    s.src = cs ? cs.getAttribute('src') : '../assets/chan-trang.js';
    await new Promise(r => { s.onload = s.onerror = r; document.body.appendChild(s); });
    return { name: (footer?.querySelector('.ft-logo span')?.textContent || doc.title.split(/[–-]/)[0]).trim(), footer: document.querySelector('footer'), title: doc.title };
  }

  // ---------- 2. giỏ hàng (lưu trong máy, dùng chung các trang con của một mẫu) ----------
  const cart = JSON.parse(localStorage.getItem(KEY) || '[]');
  let cartEl, shade;
  const save = () => { localStorage.setItem(KEY, JSON.stringify(cart)); paintCount(); paintCart(); };
  function paintCount() {
    const n = cart.reduce((a, x) => a + x.q, 0);
    document.querySelectorAll('[data-tc-cart]').forEach(b => {
      const c = [...b.querySelectorAll('b,span,i,em,small')].find(x => /^\s*\d+\s*$/.test(x.textContent));
      if (c) c.textContent = n;
    });
    const st = document.querySelector('.tc-sticky small');
    if (st) st.textContent = n ? `Giỏ: ${n}` : '';
  }
  function toast(t) {
    let e = document.querySelector('.tc-toast');
    if (!e) { e = document.createElement('div'); e.className = 'tc-toast'; e.setAttribute('role', 'status'); document.body.appendChild(e); }
    e.textContent = t; e.classList.add('on'); clearTimeout(toast.t); toast.t = setTimeout(() => e.classList.remove('on'), 2200);
  }
  function buildCart() {
    shade = document.createElement('div'); shade.className = 'tc-shade';
    cartEl = document.createElement('aside'); cartEl.className = 'tc-cart'; cartEl.setAttribute('aria-label', 'Giỏ hàng');
    cartEl.innerHTML = `<div class="tc-ch"><h3>Giỏ hàng</h3><button type="button" class="tc-x" aria-label="Đóng giỏ">×</button></div><ul></ul>
      <form><div class="tc-tot"><span>Tổng</span><span class="tc-sum">0đ</span></div>
      <input type="tel" required pattern="[0-9 ]{9,12}" placeholder="Số điện thoại nhận hàng" aria-label="Số điện thoại">
      <button class="tc-btn" type="submit">Đặt hàng</button><div class="tc-ok" role="status"></div></form>`;
    document.body.append(shade, cartEl);
    const close = () => { cartEl.classList.remove('on'); shade.classList.remove('on'); };
    shade.onclick = close; cartEl.querySelector('.tc-x').onclick = close;
    addEventListener('keydown', e => { if (e.key === 'Escape') close(); });
    cartEl.querySelector('ul').onclick = e => {
      const b = e.target.closest('button[data-j]'); if (!b) return;
      const x = cart[b.dataset.j]; x.q += +b.dataset.d; if (x.q <= 0) cart.splice(b.dataset.j, 1); save();
    };
    cartEl.querySelector('form').onsubmit = e => {
      e.preventDefault(); const ok = cartEl.querySelector('.tc-ok'); ok.style.display = 'block';
      ok.textContent = cart.length ? `Đã nhận đơn ${cartEl.querySelector('.tc-sum').textContent}. Mã đơn: DH${Math.floor(1000 + Math.random() * 9000)}. Cửa hàng sẽ gọi xác nhận. (Bản mẫu, chưa gửi đi đâu)` : 'Giỏ đang trống, mời bạn chọn sản phẩm trước.';
    };
    document.addEventListener('click', e => {
      const b = e.target.closest('[data-tc-cart]'); if (!b) return;
      e.preventDefault(); e.stopPropagation(); cartEl.classList.add('on'); shade.classList.add('on');
    }, true);
    paintCart(); paintCount();
  }
  function paintCart() {
    if (!cartEl) return;
    cartEl.querySelector('ul').innerHTML = cart.length ? cart.map((x, j) => `<li><img src="${esc(IMG(x.img, 120))}" alt=""><div>${esc(x.n)}<small>${esc(x.v || '')}${x.v ? ' · ' : ''}${vnd(x.p)}</small><div class="tc-q"><button type="button" data-j="${j}" data-d="-1" aria-label="Bớt">−</button><span>${x.q}</span><button type="button" data-j="${j}" data-d="1" aria-label="Thêm">+</button></div></div><b>${vnd(x.p * x.q)}</b></li>`).join('')
      : '<li style="display:block;border:0;color:#6b7178">Giỏ đang trống. Mời bạn chọn sản phẩm nhé.</li>';
    cartEl.querySelector('.tc-sum').textContent = vnd(cart.reduce((a, x) => a + x.p * x.q, 0));
  }
  function add(p, v, price, q = 1) {
    const k = p.id + '|' + (v || ''); const f = cart.find(x => x.k === k);
    f ? f.q += q : cart.push({ k, n: p.ten, v, p: price, img: p.anh, q }); save(); toast(`Đã thêm ${p.ten}${v ? ' (' + v + ')' : ''} vào giỏ`);
  }

  // ---------- 3. dữ liệu ----------
  if (D) {
    D.sp.forEach(p => { p.id = p.id || slug(p.ten); });
    D.dmMap = Object.fromEntries(D.dm.map(c => [c.id, c]));
  }
  const fill = (s, p) => s.replace(/\{ten\}/g, p.ten).replace(/\{hang\}/g, p.hang || '').replace(/\{dm\}/g, (D.dmMap[p.dm]?.ten || '').toLowerCase());
  const card = p => `<a class="tc-card" href="san-pham.html?id=${p.id}">${p.nhan ? `<span class="tc-tag">${esc(p.nhan)}</span>` : ''}<div class="tc-im"><img loading="lazy" src="${esc(IMG(p.anh, 480))}" alt="${esc(p.ten)}"></div><div class="tc-in">${p.hang ? `<small>${esc(p.hang)}</small>` : ''}<h3>${esc(p.ten)}</h3><div class="tc-price"><b>${vnd(p.gia)}</b>${p.goc ? `<s>${vnd(p.goc)}</s>` : ''}${p.dv ? `<span class="tc-unit">/ ${esc(p.dv)}</span>` : ''}</div></div></a>`;
  const bc = list => `<ol class="tc-bc" aria-label="Đường dẫn">${list.map(([t, h]) => `<li>${h ? `<a href="${h}">${esc(t)}</a>` : `<span aria-current="page">${esc(t)}</span>`}</li>`).join('')}</ol>`;

  // ---------- 4. trang danh mục ----------
  function pageCat(site) {
    const c = Q.get('c') || 'all', kw = (Q.get('q') || '').trim().toLowerCase();
    const cat = D.dmMap[c];
    const title = kw ? `Kết quả tìm “${Q.get('q').trim()}”` : cat ? cat.ten : 'Tất cả sản phẩm';
    document.title = `${title} – ${site.name}`;
    const all = D.sp.filter(p => kw ? (p.ten + ' ' + (p.hang || '') + ' ' + (D.dmMap[p.dm]?.ten || '')).toLowerCase().includes(kw) : (!cat || p.dm === c));
    const brands = [...new Set(all.map(p => p.hang).filter(Boolean))];
    const max = Math.max(...D.sp.map(p => p.gia));
    const steps = D.muc_gia || (max > 5e6 ? [5e6, 15e6] : max > 1e6 ? [5e5, 1e6] : max > 2e5 ? [2e5, 4e5] : [5e4, 2e5]);
    const ranges = [[0, steps[0], `Dưới ${vnd(steps[0])}`], [steps[0], steps[1], `${vnd(steps[0])} – ${vnd(steps[1])}`], [steps[1], Infinity, `Trên ${vnd(steps[1])}`]];
    const link = id => `danh-muc.html${id === 'all' ? '' : '?c=' + id}`;
    const catItems = [['all', D.ten_tat_ca || 'Tất cả sản phẩm', D.sp.length], ...D.dm.map(d => [d.id, d.ten, D.sp.filter(p => p.dm === d.id).length])];
    main.innerHTML = bc([['Trang chủ', './'], ['Sản phẩm', cat || kw ? 'danh-muc.html' : ''], ...(cat || kw ? [[title, '']] : [])]) +
      `<div class="tc-cat-head"><div><h1>${esc(title)}</h1><p>${esc(kw ? `Tìm thấy ${all.length} sản phẩm phù hợp.` : cat ? cat.mo : D.mo_tat_ca || 'Toàn bộ sản phẩm đang bán tại cửa hàng, cập nhật giá mỗi ngày.')}</p></div></div>
      <nav class="tc-catlist" aria-label="Danh mục">${catItems.map(([id, t]) => `<a href="${link(id)}" ${id === (cat ? c : kw ? '' : 'all') ? 'aria-current="page"' : ''}>${esc(t)}</a>`).join('')}</nav>
      <div class="tc-cat"><aside class="tc-side">
        <div class="tc-box"><h3>Danh mục sản phẩm</h3><ul class="tc-cats">${catItems.map(([id, t, n]) => `<li><a href="${link(id)}" ${id === (cat ? c : kw ? '' : 'all') ? 'aria-current="page"' : ''}>${esc(t)}<span>${n}</span></a></li>`).join('')}</ul></div>
        <div class="tc-box"><h3>Khoảng giá</h3>${ranges.map((r, i) => `<label class="tc-chk"><input type="checkbox" data-r="${i}">${r[2]}</label>`).join('')}</div>
        ${brands.length > 1 ? `<div class="tc-box"><h3>${esc(D.ten_hang || 'Thương hiệu')}</h3>${brands.map(b => `<label class="tc-chk"><input type="checkbox" data-b="${esc(b)}">${esc(b)}</label>`).join('')}</div>` : ''}
      </aside><div><div class="tc-bar"><span class="tc-count"></span><select aria-label="Sắp xếp"><option value="hot">Nổi bật</option><option value="asc">Giá thấp đến cao</option><option value="desc">Giá cao đến thấp</option><option value="az">Tên A – Z</option></select></div><div class="tc-grid"></div></div></div>`;
    const grid = main.querySelector('.tc-grid'), sel = main.querySelector('select');
    const draw = () => {
      const rs = [...main.querySelectorAll('[data-r]:checked')].map(x => ranges[x.dataset.r]);
      const bs = [...main.querySelectorAll('[data-b]:checked')].map(x => x.dataset.b);
      let L = all.filter(p => (!rs.length || rs.some(r => p.gia >= r[0] && p.gia < r[1])) && (!bs.length || bs.includes(p.hang)));
      const s = sel.value;
      L = [...L].sort((a, b) => s === 'asc' ? a.gia - b.gia : s === 'desc' ? b.gia - a.gia : s === 'az' ? a.ten.localeCompare(b.ten, 'vi') : (b.noi || 0) - (a.noi || 0));
      main.querySelector('.tc-count').textContent = `${L.length} sản phẩm`;
      grid.innerHTML = L.length ? L.map(card).join('') : '<div class="tc-empty">Chưa có sản phẩm phù hợp. Mời bạn bỏ bớt bộ lọc hoặc xem danh mục khác.</div>';
    };
    main.addEventListener('change', draw); draw();
  }

  // ---------- 5. trang chi tiết sản phẩm ----------
  function pageProduct(site) {
    const p = D.sp.find(x => x.id === Q.get('id')) || D.sp[0];
    const cat = D.dmMap[p.dm] || { ten: 'Sản phẩm', id: 'all' };
    const N = D.noi_dung?.[p.dm] || {};
    document.title = `${p.ten} – ${site.name}`;
    const imgs = [p.anh, ...(p.anh_them || []), ...(N.anh || [])].filter((x, i, a) => x && a.indexOf(x) === i).slice(0, 4);
    const opts = p.chon || []; // [[nhãn, [[giá trị, cộng thêm giá]]]]
    const pick = opts.map(() => 0);
    let qty = 1;
    const price = () => p.gia + opts.reduce((a, [, vs], i) => a + (vs[pick[i]][1] || 0), 0);
    const vText = () => opts.map(([l, vs], i) => vs[pick[i]][0]).join(', ');
    const paras = [p.mo, ...(N.doan || [])].filter(Boolean).map(s => `<p>${esc(fill(s, p))}</p>`).join('');
    const hl = [...(p.diem || []), ...(N.diem || [])];
    const specs = [...(p.hang ? [[D.ten_hang || 'Thương hiệu', p.hang]] : []), ['Danh mục', cat.ten], ...(p.ts || []), ...(N.ts || [])];
    const rel = D.sp.filter(x => x.dm === p.dm && x !== p).concat(D.sp.filter(x => x.dm !== p.dm)).slice(0, 4);
    main.innerHTML = bc([['Trang chủ', './'], ['Sản phẩm', 'danh-muc.html'], [cat.ten, `danh-muc.html?c=${cat.id}`], [p.ten, '']]) +
      `<div class="tc-pd"><div class="tc-gal"><div class="tc-main"><img src="${esc(IMG(imgs[0], 900))}" alt="${esc(p.ten)}"></div>
        ${imgs.length > 1 ? `<div class="tc-thumbs">${imgs.map((im, i) => `<button type="button" data-im="${esc(im)}" aria-pressed="${i === 0}" aria-label="Ảnh ${i + 1}"><img src="${esc(IMG(im, 160))}" alt=""></button>`).join('')}</div>` : ''}</div>
      <div class="tc-info">${p.hang ? `<small>${esc(D.ten_hang || 'Thương hiệu')}: ${esc(p.hang)}</small>` : ''}<h1>${esc(p.ten)}</h1>
        <div class="tc-price"><b class="tc-now"></b>${p.goc ? `<s class="tc-old"></s><span class="tc-save"></span>` : ''}${p.dv ? `<span class="tc-unit">/ ${esc(p.dv)}</span>` : ''}</div>
        ${p.tom ? `<p class="tc-lede">${esc(p.tom)}</p>` : ''}
        ${opts.map(([l, vs], i) => `<div class="tc-opt"><b>${esc(l)}</b><div class="tc-opts" data-o="${i}">${vs.map(([v, plus], k) => `<button type="button" data-k="${k}" aria-pressed="${k === 0}">${esc(v)}${plus ? ` <small>(${plus > 0 ? '+' : '−'}${vnd(Math.abs(plus))})</small>` : ''}</button>`).join('')}</div></div>`).join('')}
        <div class="tc-buy"><div class="tc-qty"><button type="button" data-q="-1" aria-label="Bớt">−</button><span class="tc-qn">1</span><button type="button" data-q="1" aria-label="Thêm">+</button></div>
          <button class="tc-btn tc-add" type="button">Thêm vào giỏ</button><button class="tc-btn tc-line tc-now-buy" type="button">Mua ngay</button></div>
        <ul class="tc-perks">${(D.cam_ket || ['Hàng chính hãng, có hóa đơn', 'Đổi trả trong 7 ngày nếu lỗi', 'Giao nhanh nội thành']).map(x => `<li>${esc(x)}</li>`).join('')}</ul>
      </div></div>
      <div class="tc-desc"><div class="tc-text"><h2>Mô tả sản phẩm</h2>${paras}${hl.length ? `<h3 style="margin:22px 0 8px">Điểm nổi bật</h3><ul>${hl.map(x => `<li>${esc(fill(x, p))}</li>`).join('')}</ul>` : ''}${N.dung ? `<h3 style="margin:22px 0 8px">${esc(N.tieu_de_dung || 'Hướng dẫn sử dụng, bảo quản')}</h3><p>${esc(fill(N.dung, p))}</p>` : ''}</div>
        <div><h2>Thông tin chi tiết</h2><table class="tc-specs"><tbody>${specs.map(([k, v]) => `<tr><th scope="row">${esc(k)}</th><td>${esc(v)}</td></tr>`).join('')}</tbody></table></div></div>
      <div class="tc-rel"><h2>Có thể bạn cũng thích</h2><div class="tc-grid">${rel.map(card).join('')}</div></div>
      <div class="tc-sticky"><div style="flex:1"><b class="tc-now2"></b><small style="display:block;color:#6b7178"></small></div><button class="tc-btn tc-add" type="button">Thêm vào giỏ</button></div>`;
    document.body.classList.add('tc-has-sticky');
    const paint = () => {
      const pr = price();
      main.querySelector('.tc-now').textContent = vnd(pr); main.querySelector('.tc-now2').textContent = vnd(pr * qty);
      if (p.goc) { const g = p.goc + (pr - p.gia); main.querySelector('.tc-old').textContent = vnd(g); main.querySelector('.tc-save').textContent = `Tiết kiệm ${vnd(g - pr)}`; }
      main.querySelector('.tc-qn').textContent = qty;
      paintCount();
    };
    main.addEventListener('click', e => {
      const b = e.target.closest('button'); if (!b) return;
      if (b.dataset.im) { main.querySelector('.tc-main img').src = IMG(b.dataset.im, 900); main.querySelectorAll('.tc-thumbs button').forEach(x => x.setAttribute('aria-pressed', x === b)); }
      else if (b.dataset.k !== undefined) { const o = b.parentElement; pick[o.dataset.o] = +b.dataset.k; o.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x === b)); paint(); }
      else if (b.dataset.q) { qty = Math.max(1, qty + +b.dataset.q); paint(); }
      else if (b.classList.contains('tc-add')) add(p, vText(), price(), qty);
      else if (b.classList.contains('tc-now-buy')) { add(p, vText(), price(), qty); cartEl.classList.add('on'); shade.classList.add('on'); }
    });
    paint();
  }

  // ---------- 6. trang thông tin ở chân trang ----------
  const R = {
    'gioi-thieu': ['Giới thiệu', s => [
      `<p>Chào mừng bạn đến với <b>${s.name}</b>.${s.desc ? ' ' + s.desc.replace(/\.?$/, '.') : ''} Chúng tôi bắt đầu từ một cơ sở nhỏ, với mong muốn đơn giản: khách đến một lần thì muốn quay lại lần nữa.</p>`,
      `<p>Mỗi sản phẩm, dịch vụ đều được chọn và kiểm tra kỹ trước khi đến tay khách. Giá niêm yết rõ ràng, tư vấn đúng nhu cầu, không bán thứ khách không cần.</p>`,
      `<h2>Điều chúng tôi cam kết</h2><ul><li>Nguồn gốc rõ ràng, có hóa đơn chứng từ đầy đủ.</li><li>Giá niêm yết công khai trên website và tại cửa hàng.</li><li>Lắng nghe góp ý, xử lý khiếu nại trong 24 giờ.</li><li>Bảo mật thông tin khách hàng tuyệt đối.</li></ul>`,
      `<h2>Ghé thăm chúng tôi</h2><p>Bạn có thể đến trực tiếp cửa hàng, gọi hotline hoặc nhắn Zalo để được tư vấn. Thông tin liên hệ nằm ở cột bên cạnh và ở chân trang.</p>`]],
    'tuyen-dung': ['Tuyển dụng', s => [
      `<p>${s.name} đang tìm thêm đồng đội yêu nghề, thích giao tiếp và muốn gắn bó lâu dài. Môi trường trẻ, có đào tạo từ đầu, thu nhập theo năng lực.</p>`,
      `<div class="tc-jobs"><div class="tc-job"><h3>Nhân viên tư vấn, chăm sóc khách hàng</h3><small>Toàn thời gian · 2 người</small><ul><li>Đón khách, tư vấn sản phẩm, dịch vụ phù hợp.</li><li>Ghi nhận đơn, lịch hẹn và phản hồi của khách.</li></ul></div>
       <div class="tc-job"><h3>Nhân viên thu ngân, kho</h3><small>Toàn thời gian · 1 người</small><ul><li>Thanh toán, in hóa đơn, chốt ca cuối ngày.</li><li>Kiểm hàng nhập, sắp xếp kho, báo hàng sắp hết.</li></ul></div>
       <div class="tc-job"><h3>Cộng tác viên bán hàng online</h3><small>Bán thời gian · không giới hạn</small><ul><li>Trả lời tin nhắn Facebook, Zalo; đăng bài sản phẩm.</li><li>Làm tại nhà, thưởng theo đơn.</li></ul></div></div>`,
      `<h2>Quyền lợi</h2><ul><li>Lương cứng cộng thưởng doanh số, xét tăng lương 6 tháng một lần.</li><li>Đóng bảo hiểm đầy đủ sau thời gian thử việc.</li><li>Nghỉ lễ, Tết theo luật; du lịch hằng năm.</li></ul>`,
      `<h2>Cách ứng tuyển</h2><p>Mời bạn gửi họ tên, số điện thoại và vị trí muốn ứng tuyển qua Zalo hoặc đến trực tiếp cửa hàng. Chúng tôi sẽ gọi lại hẹn phỏng vấn trong 2 ngày làm việc.</p>`]],
    'bao-mat': ['Chính sách bảo mật', s => [
      `<p>${s.name} tôn trọng và bảo vệ thông tin cá nhân của khách hàng. Chính sách này cho biết chúng tôi thu thập thông tin gì, dùng vào việc gì và bạn có quyền gì.</p>`,
      `<h2>Thông tin chúng tôi thu thập</h2><ul><li>Họ tên, số điện thoại, địa chỉ nhận hàng khi bạn đặt hàng hoặc đặt lịch.</li><li>Lịch sử mua hàng để tích điểm và chăm sóc sau bán.</li></ul>`,
      `<h2>Mục đích sử dụng</h2><ul><li>Xác nhận đơn hàng, lịch hẹn và giao hàng.</li><li>Gửi thông tin bảo hành, ưu đãi (bạn có thể từ chối bất cứ lúc nào).</li></ul>`,
      `<h2>Cam kết</h2><ul><li>Không bán, không chia sẻ thông tin của bạn cho bên thứ ba vì mục đích quảng cáo.</li><li>Chỉ nhân viên phụ trách mới xem được thông tin đơn hàng.</li><li>Bạn có thể yêu cầu xem, sửa hoặc xóa thông tin của mình qua hotline.</li></ul>`]],
    'doi-tra': ['Chính sách đổi trả', s => [
      `<p>Mua sắm tại ${s.name}, bạn yên tâm đổi trả nếu sản phẩm chưa phù hợp.</p>`,
      `<h2>Điều kiện đổi trả</h2><ul><li>Trong 7 ngày kể từ ngày nhận hàng.</li><li>Sản phẩm còn nguyên tem, nhãn, chưa qua sử dụng.</li><li>Có hóa đơn hoặc mã đơn hàng.</li></ul>`,
      `<h2>Trường hợp được đổi miễn phí</h2><ul><li>Giao sai mẫu, sai màu, sai kích cỡ.</li><li>Sản phẩm lỗi do nhà sản xuất hoặc hư hỏng khi vận chuyển.</li></ul>`,
      `<h2>Cách đổi trả</h2><ol><li>Gọi hotline hoặc nhắn Zalo, gửi ảnh sản phẩm và mã đơn.</li><li>Cửa hàng xác nhận và hẹn nhận lại hàng tận nơi hoặc tại cửa hàng.</li><li>Đổi sản phẩm mới hoặc hoàn tiền trong 3 ngày làm việc.</li></ol>`]],
    'van-chuyen': ['Chính sách giao hàng', s => [
      `<p>${s.name} giao hàng toàn quốc, đóng gói cẩn thận, được kiểm hàng trước khi thanh toán.</p>`,
      `<h2>Thời gian giao</h2><ul><li>Nội thành: trong ngày, đơn đặt trước 16:00.</li><li>Tỉnh thành khác: 2 – 4 ngày làm việc.</li></ul>`,
      `<h2>Phí giao hàng</h2><ul><li>Miễn phí cho đơn từ mức giá ghi trên đầu trang.</li><li>Đơn nhỏ hơn: tính theo bảng giá đơn vị vận chuyển, hiện rõ trước khi đặt.</li></ul>`,
      `<h2>Khi nhận hàng</h2><p>Bạn được mở hộp kiểm tra. Nếu hàng sai hoặc hư hỏng, mời bạn từ chối nhận và báo ngay cho cửa hàng để được gửi lại.</p>`]],
    'thanh-toan': ['Hướng dẫn thanh toán', s => [
      `<p>${s.name} hỗ trợ nhiều cách thanh toán để bạn tiện nhất.</p>`,
      `<h2>Các cách thanh toán</h2><ul><li>Tiền mặt khi nhận hàng hoặc tại cửa hàng.</li><li>Chuyển khoản, quét mã QR ngân hàng.</li><li>Ví điện tử phổ biến.</li><li>Thẻ ATM, Visa, Mastercard tại quầy.</li></ul>`,
      `<h2>Hóa đơn</h2><p>Cửa hàng xuất hóa đơn điện tử theo yêu cầu. Mời bạn ghi tên công ty, mã số thuế khi đặt hàng.</p>`,
      `<h2>Lưu ý</h2><p>Chỉ chuyển khoản vào số tài khoản đứng tên cửa hàng ghi trên hóa đơn hoặc website. Mọi thay đổi số tài khoản sẽ được thông báo chính thức.</p>`]]
  };
  function pageInfo(site) {
    const k = Q.get('p') || 'gioi-thieu';
    const T = window.CT_TEXT || {};
    const ft = site.footer;
    site.desc = ft?.querySelector('.ft-brand p')?.textContent.trim() || '';
    let title, body;
    // trang chi tiết riêng của mẫu (dịch vụ, tin tức, căn nhà…): window.TRANG trong du-lieu.js
    const P = (window.TRANG || {})[k];
    if (P) return pageDetail(site, k, P);
    const HL = (window.HD || {})[(location.pathname.match(/([^/]+)\/(?:[^/]*\.html)?$/) || [])[1]];
    const H = k.startsWith('hd-') && HL && HL.find(x => x[0] === k.slice(3));
    if (H) return pageGuide(site, k, H, HL);
    if (R[k]) { title = R[k][0]; body = R[k][1](site).join(''); }
    else {
      const [t, list] = T[k] || ['Thông tin', []];
      title = t;
      body = `<p>Dưới đây là các quy định chính của ${site.name}. Nếu cần giải đáp thêm, mời bạn gọi hotline hoặc nhắn Zalo.</p><h2>Nội dung chính</h2><ul>${list.map(x => `<li>${esc(x)}</li>`).join('')}</ul><h2>Hỗ trợ</h2><p>Mọi thắc mắc, khiếu nại được tiếp nhận và phản hồi trong 24 giờ làm việc.</p>`;
    }
    document.title = `${title} – ${site.name}`;
    const links = [...(ft?.querySelectorAll('[data-cs]') || [])].filter(a => a.dataset.cs !== 'mxh').map(a => [a.dataset.cs, a.textContent.trim()]);
    if (!links.some(([x]) => x === k)) links.unshift([k, title]);
    const contact = ft ? [...ft.querySelectorAll('.ft > div:last-child li')].map(li => `<li>${li.innerHTML}</li>`).join('') : '';
    main.innerHTML = bc([['Trang chủ', './'], [title, '']]) +
      `<div class="tc-page"><div class="tc-text"><h1>${esc(title)}</h1>${body}<p class="tc-note">Nội dung minh họa cho website mẫu. Khi làm website thật, MITSOFT điền theo thông tin của cửa hàng bạn.</p></div>
      <aside class="tc-side"><div class="tc-box"><h3>Thông tin</h3><ul class="tc-cats">${links.map(([x, t]) => `<li><a href="trang.html?p=${x}" ${x === k ? 'aria-current="page"' : ''}>${esc(t)}</a></li>`).join('')}</ul></div>
      ${contact ? `<div class="tc-box"><h3>Liên hệ</h3><ul class="tc-contact">${contact}</ul></div>` : ''}
      ${D ? `<a class="tc-btn" href="danh-muc.html">Xem sản phẩm</a>` : `<a class="tc-btn" href="./">Về trang chủ</a>`}</aside></div>`;
  }

  // trang hướng dẫn một chức năng của mẫu (dữ liệu: assets/huong-dan.js)
  function pageGuide(site, k, [, ten, link, gt, buoc, meo], HL) {
    const thu = /^[#?]/.test(link) ? './' + link : link;
    document.title = `Hướng dẫn: ${ten} – ${site.name}`;
    main.innerHTML = bc([['Trang chủ', './'], ['Hướng dẫn', ''], [ten, '']]) +
      `<div class="tc-page"><div class="tc-text"><small class="tc-kick">HƯỚNG DẪN DÙNG WEB</small><h1>${esc(ten)}</h1><p class="tc-lead">${esc(gt)}</p>
      <h2>Các bước</h2><ol class="tc-steps">${buoc.map(b => `<li>${esc(b)}</li>`).join('')}</ol>
      ${meo ? `<p class="tc-tip"><b>Mẹo nhỏ:</b> ${esc(meo)}</p>` : ''}
      <p><a class="tc-btn" href="${esc(thu)}" style="display:inline-flex">Thử ngay trên trang</a></p>
      <p class="tc-note">Hướng dẫn cho website mẫu. Khi làm website thật, MITSOFT viết hướng dẫn theo đúng các chức năng của cửa hàng bạn.</p></div>
      <aside class="tc-side"><div class="tc-box"><h3>Hướng dẫn khác</h3><ul class="tc-cats">${HL.map(([x, t]) => `<li><a href="trang.html?p=hd-${x}" ${'hd-' + x === k ? 'aria-current="page"' : ''}>${esc(t)}</a></li>`).join('')}</ul></div>
      <a class="tc-btn tc-line" href="./">Về trang chủ</a></aside></div>`;
  }

  function pageDetail(site, k, P) {
    const TR = window.TRANG;
    const hero = P.anh ? `<img class="tc-hero" src="https://images.unsplash.com/photo-${P.anh}?w=1300&h=650&fit=crop&q=72" alt="${esc(P.ten)}">` : '';
    const sib = Object.entries(TR).filter(([, x]) => x.nhom === P.nhom);
    document.title = `${P.ten} – ${site.name}`;
    main.innerHTML = bc([['Trang chủ', './'], ...(P.nhom ? [[P.nhom, P.ve || './']] : []), [P.ten, '']]) +
      `<div class="tc-page"><div class="tc-text">${P.nho ? `<small class="tc-kick">${esc(P.nho)}</small>` : ''}<h1>${esc(P.ten)}</h1>${P.tom ? `<p class="tc-lead">${esc(P.tom)}</p>` : ''}${hero}${P.html}<p class="tc-note">Nội dung minh họa cho website mẫu. Khi làm website thật, MITSOFT điền theo thông tin của bạn.</p></div>
      <aside class="tc-side">${P.nut ? `<a class="tc-btn" href="${P.nut[1]}">${esc(P.nut[0])}</a>` : ''}
      ${sib.length > 1 ? `<div class="tc-box"><h3>${esc(P.nhom)}</h3><ul class="tc-cats">${sib.map(([x, t]) => `<li><a href="trang.html?p=${x}" ${x === k ? 'aria-current="page"' : ''}>${esc(t.ten)}</a></li>`).join('')}</ul></div>` : ''}
      <a class="tc-btn tc-line" href="${P.ve || './'}">Về ${esc((P.nhom || 'trang chủ').toLowerCase())}</a></aside></div>`;
  }

  // ---------- chạy ----------
  main.innerHTML = '<p class="tc-loading">Đang tải…</p>';
  borrow().then(async site => {
    if ((Q.get('p') || '').startsWith('hd-')) await window.HD_P;
    if (D) buildCart();
    if (KIND === 'danh-muc' && D) pageCat(site);
    else if (KIND === 'san-pham' && D) pageProduct(site);
    else pageInfo(site);
    paintCount();
    if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView();
  }).catch(err => {
    main.innerHTML = location.protocol === 'file:'
      ? `<p class="tc-loading">Trang con chỉ mở được khi mẫu chạy trên web (ví dụ mitsoft.com.vn/mau-web/), trình duyệt không cho đọc tệp trên máy. Mời bạn mở <a href="index.html">trang chủ</a> của mẫu: hướng dẫn, chính sách ở chân trang sẽ hiện bằng hộp nổi.</p>`
      : `<p class="tc-loading">Không tải được trang. Mời bạn mở <a href="./">trang chủ</a>.</p>`;
    console.error(err);
  });
})();

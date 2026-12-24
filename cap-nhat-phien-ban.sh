#!/bin/bash
# Gắn mã phiên bản (?v=…) cho tệp dùng chung và du-lieu.js, để trình duyệt tải bản mới
# (máy chủ cho trình duyệt giữ tệp .js/.css 30 ngày). Chạy lại mỗi khi sửa các tệp này.
cd "$(dirname "$0")"
h() { cat "$@" | md5 | cut -c1-8; }
CT=$(h assets/chan-trang.js assets/chan-trang.css assets/bao-gia.js assets/huong-dan.js)
TC=$(h assets/trang-con.js assets/trang-con.css)
KA=$(h assets/kieu-app.js assets/kieu-app.css)
for f in */*.html; do
  d=$(dirname "$f")
  sed -i '' -E "s#\.\./assets/chan-trang\.(js|css)(\?v=[a-z0-9]+)?\"#../assets/chan-trang.\1?v=$CT\"#g; s#\.\./assets/trang-con\.(js|css)(\?v=[a-z0-9]+)?\"#../assets/trang-con.\1?v=$TC\"#g; s#\.\./assets/kieu-app\.(js|css)(\?v=[a-z0-9]+)?\"#../assets/kieu-app.\1?v=$KA\"#g" "$f"
  if [ -f "$d/du-lieu.js" ]; then
    DL=$(h "$d/du-lieu.js")
    sed -i '' -E "s#\"du-lieu\.js(\?v=[a-z0-9]+)?\"#\"du-lieu.js?v=$DL\"#g" "$f"
  fi
done
sed -i '' -E "s#\"assets/bao-gia\.js(\?v=[a-z0-9]+)?\"#\"assets/bao-gia.js?v=$CT\"#g" index.html
echo "chan-trang $CT · trang-con $TC · kieu-app $KA"

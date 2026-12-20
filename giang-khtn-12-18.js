/* MẸ GIẢNG KHTN — tuần 12–17 (26/11 → 27/12/2026): chương IV Âm thanh, chương V Ánh sáng, chương VI Từ.
   Cùng khuôn với giang-khtn-on.js: bài có `ngay` hiện ở trang chủ mục "Hôm nay mẹ giảng" đúng ngày đó và trong trang tuần;
   `luyen` là bài luyện có chấm (tn = trắc nghiệm, dien = điền ngắn). Trong câu tn, đáp án đúng luôn đặt đầu (dung: 0) vì app tự đảo thứ tự khi hiện.
   Có hình SVG (trường hinh) cho các bài ánh sáng và từ trường; bộ vẽ nhỏ G nằm ngay dưới.
   Thêm vào index.html:  <script src="giang-khtn-12-18.js"></script>  (sau giang-khtn-on.js). */
(() => {
  window.KIM_GIANG = window.KIM_GIANG || {};
  const TN = (cd, q, a, gt, hinh) => Object.assign({ loai: "tn", cd, q, a, dung: 0, gt }, hinh ? { hinh } : {});
  const DI = (cd, q, dap, gt, goi, hinh) => Object.assign({ loai: "dien", cd, q, dap, gt, goi: goi || "Gõ câu trả lời" }, hinh ? { hinh } : {});
  const SO = (n, dv) => [`${n}`, `${n} ${dv}`, `${n}${dv}`];
  const DO_ = (n) => [`${n}°`, `${n}`, `${n} độ`, `${n} do`, `${n}o`];

  /* ===== Bộ vẽ hình nhỏ ===== */
  const G = (() => {
    const MAU = "#3a2f26", DO = "#d9463b", XANH = "#1d6fa5", VANG = "#e8a317", XAM = "#9a8f85";
    const rad = (d) => (d * Math.PI) / 180;
    const svg = (w, h, s) => `<svg viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg" style="width:100%;max-width:${w}px;display:block;margin:0 auto;font-family:inherit">${s}</svg>`;
    const ln = (x1, y1, x2, y2, o = {}) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${o.c || MAU}" stroke-width="${o.w || 2}" stroke-linecap="round"${o.dash ? ' stroke-dasharray="6 5"' : ""}/>`;
    const tx = (x, y, s, o = {}) => `<text x="${x}" y="${y}" font-size="${o.fs || 13}" font-weight="${o.fw || 700}" fill="${o.c || MAU}" text-anchor="${o.an || "middle"}" dominant-baseline="middle">${s}</text>`;
    const dot = (x, y, c) => `<circle cx="${x}" cy="${y}" r="4" fill="${c || MAU}"/>`;
    /* đoạn thẳng có đầu mũi tên đặt ở vị trí t (0..1) trên đoạn */
    function mt(x1, y1, x2, y2, o = {}) {
      const t = o.t == null ? 0.55 : o.t, x = x1 + (x2 - x1) * t, y = y1 + (y2 - y1) * t;
      const a = Math.atan2(y2 - y1, x2 - x1), d = 9, c = o.c || VANG;
      const p = (k) => `${x - d * Math.cos(a + k)},${y - d * Math.sin(a + k)}`;
      return ln(x1, y1, x2, y2, { c, w: o.w || 2.4, dash: o.dash }) + `<polygon points="${x + 3 * Math.cos(a)},${y + 3 * Math.sin(a)} ${p(0.45)} ${p(-0.45)}" fill="${c}"/>`;
    }
    /* cung góc tâm (cx,cy) bán kính r từ góc a1 đến a2 (độ, đo từ trục thẳng đứng hướng lên, dương về bên phải) */
    function cung(cx, cy, r, a1, a2, nhan, c) {
      const P = (a) => [cx + r * Math.sin(rad(a)), cy - r * Math.cos(rad(a))];
      const [x1, y1] = P(a1), [x2, y2] = P(a2), am = (a1 + a2) / 2;
      return `<path d="M ${x1} ${y1} A ${r} ${r} 0 0 ${a2 > a1 ? 1 : 0} ${x2} ${y2}" fill="none" stroke="${c || DO}" stroke-width="1.8"/>` + (nhan ? tx(cx + (r + 14) * Math.sin(rad(am)), cy - (r + 14) * Math.cos(rad(am)), nhan, { c: c || DO, fs: 12 }) : "");
    }
    const guongNgang = (y) => { let s = ln(30, y, 290, y, { w: 3 }); for (let x = 38; x < 290; x += 14) s += ln(x, y + 2, x - 8, y + 10, { c: XAM, w: 1.2 }); return s + tx(268, y + 20, "gương", { fs: 11, c: XAM, fw: 500 }); };
    /* Phản xạ trên gương phẳng nằm ngang. i = góc tới (độ). o.nhanToi / o.nhanPx: nhãn hai góc; o.gocGuong: nhãn góc giữa tia tới và mặt gương; o.anPx: ẩn tia phản xạ */
    function phanXa(i, o = {}) {
      const cx = 160, cy = 165, L = 125, sx = cx - L * Math.sin(rad(i)), sy = cy - L * Math.cos(rad(i)), rx = cx + L * Math.sin(rad(i));
      let s = guongNgang(cy) + ln(cx, cy, cx, 28, { dash: 1, c: XAM }) + tx(cx, 18, "N", { c: XAM });
      s += mt(sx, sy, cx, cy) + tx(sx - 8, sy - 10, "S") + tx(cx, cy + 16, "I");
      if (!o.anPx) s += mt(cx, cy, rx, sy) + tx(rx + 8, sy - 10, "R");
      if (o.nhanToi !== "") s += cung(cx, cy, 34, -i, 0, o.nhanToi || "i");
      if (!o.anPx && o.nhanPx !== "") s += cung(cx, cy, 34, 0, i, o.nhanPx || "i'", XANH);
      if (o.gocGuong) s += cung(cx, cy, 50, -90, -i, o.gocGuong, MAU);
      return svg(320, 200, s);
    }
    /* Ba loại chùm sáng */
    function chumSang() {
      let s = "";
      [0, 1, 2].forEach((k) => { s += mt(15, 30 + k * 22, 95, 30 + k * 22); });
      s += tx(55, 100, "song song", { fs: 12 });
      [[30, 28], [52, 52], [74, 76]].forEach(([y1]) => { s += mt(120, y1, 200, 52); });
      s += tx(160, 100, "hội tụ", { fs: 12 });
      [28, 52, 76].forEach((y2) => { s += mt(225, 52, 305, y2); });
      s += tx(265, 100, "phân kì", { fs: 12 });
      return svg(320, 115, s);
    }
    /* Vùng tối sau vật cản với nguồn sáng hẹp (rong = false) hoặc nguồn sáng rộng (rong = true) */
    function vungToi(rong) {
      const xs = 28, xv = 130, xm = 280, v1 = 80, v2 = 120;
      const cat = (ys, yv) => ys + ((yv - ys) * (xm - xs)) / (xv - xs);
      let s = ln(xm, 10, xm, 190, { w: 3 }) + tx(xm + 14, 20, "màn", { fs: 11, c: XAM, fw: 500 }) + `<rect x="${xv - 4}" y="${v1}" width="8" height="${v2 - v1}" fill="${MAU}"/>` + tx(xv, v2 + 14, "vật cản", { fs: 11, c: XAM, fw: 500 });
      if (!rong) {
        const a = cat(100, v1), b = cat(100, v2);
        s += `<polygon points="${xv},${v1} ${xm},${a} ${xm},${b} ${xv},${v2}" fill="#3a2f26" opacity="0.75"/>`;
        s += mt(xs, 100, xm, a, { t: 0.25 }) + mt(xs, 100, xm, b, { t: 0.25 }) + dot(xs, 100, VANG) + tx(xs, 118, "nguồn hẹp", { fs: 11, an: "start" }) + tx(215, 100, "vùng tối", { c: "#fff", fs: 12 });
      } else {
        const s1 = 85, s2 = 115, a1 = cat(s2, v1), a2 = cat(s1, v1), b1 = cat(s2, v2), b2 = cat(s1, v2);
        s += `<polygon points="${xv},${v1} ${xm},${a1} ${xm},${b2} ${xv},${v2}" fill="#3a2f26" opacity="0.35"/>`;
        s += `<polygon points="${xv},${v1} ${xm},${a2} ${xm},${b1} ${xv},${v2}" fill="#3a2f26" opacity="0.75"/>`;
        s += mt(xs, s2, xm, a1, { t: 0.2 }) + mt(xs, s1, xm, a2, { t: 0.2 }) + mt(xs, s2, xm, b1, { t: 0.2 }) + mt(xs, s1, xm, b2, { t: 0.2 });
        s += `<rect x="${xs - 4}" y="${s1}" width="8" height="${s2 - s1}" rx="3" fill="${VANG}"/>` + tx(xs - 6, 134, "nguồn rộng", { fs: 11, an: "start" });
        s += tx(232, 100, "vùng tối", { c: "#fff", fs: 11 }) + tx(232, a1 + 14, "tối không hoàn toàn", { fs: 10, c: MAU, fw: 500 });
      }
      return svg(320, 200, s);
    }
    /* Ảnh S' của điểm S qua gương phẳng đặt thẳng đứng; d = nhãn khoảng cách; o.hoi = ẩn nhãn bên ảnh */
    function anhGuong(d, o = {}) {
      const xg = 160; let s = ln(xg, 15, xg, 185, { w: 3 });
      for (let y = 22; y < 185; y += 14) s += ln(xg + 2, y, xg + 10, y + 8, { c: XAM, w: 1.2 });
      s += tx(xg + 26, 22, "gương", { fs: 11, c: XAM, fw: 500 });
      s += ln(80, 100, 240, 100, { dash: 1, c: XAM }) + dot(80, 100, DO) + tx(72, 84, "S", { c: DO }) + `<circle cx="240" cy="100" r="4" fill="none" stroke="${XANH}" stroke-width="2"/>` + tx(248, 84, "S'", { c: XANH });
      s += ln(118, 94, 122, 106, { c: MAU, w: 1.6 }) + ln(198, 94, 202, 106, { c: MAU, w: 1.6 });
      s += `<polyline points="${xg - 9},100 ${xg - 9},109 ${xg},109" fill="none" stroke="${MAU}" stroke-width="1.5"/>`;
      s += tx(120, 120, d || "d", { fs: 12 }) + tx(200, 120, o.hoi ? "?" : d || "d", { fs: 12 });
      if (o.tia) { s += mt(80, 100, xg, 55) + mt(xg, 55, 110, 24, { c: VANG }) + ln(xg, 55, 240, 100, { dash: 1, c: XANH, w: 1.4 }) + mt(80, 100, xg, 150) + mt(xg, 150, 110, 181, { c: VANG }) + ln(xg, 150, 240, 100, { dash: 1, c: XANH, w: 1.4 }); }
      return svg(320, 200, s);
    }
    /* Đường sức từ của thanh nam châm: cực Bắc bên trái */
    function duongSuc() {
      let s = `<rect x="110" y="88" width="50" height="24" fill="${DO}"/><rect x="160" y="88" width="50" height="24" fill="${XANH}"/>` + tx(135, 100, "N", { c: "#fff" }) + tx(185, 100, "S", { c: "#fff" });
      const duong = (h, dx) => {
        const x1 = 110 - dx * 0.2, x2 = 210 + dx * 0.2;
        [[-1, 88], [1, 112]].forEach(([k, y0]) => {
          const yc = y0 + k * h;
          s += `<path d="M ${x1} ${y0} C ${x1 - dx} ${yc}, ${x2 + dx} ${yc}, ${x2} ${y0}" fill="none" stroke="${MAU}" stroke-width="1.6"/>`;
          const ym = y0 + k * h * 0.75; s += `<polygon points="166,${ym} 154,${ym - 5} 154,${ym + 5}" fill="${MAU}"/>`;
        });
      };
      duong(48, 30); duong(92, 70);
      s += ln(40, 100, 108, 100, { w: 1.6 }) + ln(212, 100, 280, 100, { w: 1.6 });
      s += `<polygon points="52,100 64,95 64,105" fill="${MAU}"/><polygon points="258,100 270,95 270,105" fill="${MAU}"/>`;
      return svg(320, 200, s);
    }
    return { phanXa, chumSang, vungToi, anhGuong, duongSuc };
  })();

  /* ===== Thứ Năm 26/11 · Bài 12: Sóng âm ===== */
  window.KIM_GIANG["on-khtn-1126"] = {
    mon: "khtn", ngay: "2026-11-26",
    tieuDe: "Mẹ giảng KHTN · Vì sao gảy dây đàn thì nghe thấy tiếng, và tiếng ấy đi đến tai Kim bằng cách nào",
    sgk: "KHTN 7, Bài 12 Sóng âm (tr. 60–63)",
    motCau: "Âm thanh không tự nhiên mà có. Lúc nào cũng có một vật đang rung, sự rung ấy đẩy lớp không khí bên cạnh rung theo, lớp này đẩy lớp kế tiếp, cứ thế lan đến tai. Hiểu chuỗi đó là trả lời được cả ba câu hỏi của bài: âm sinh ra từ đâu, truyền đi thế nào, và ở đâu thì âm không truyền được.",
    phan: [
      { ten: "Vì sao vật phải rung thì mới phát ra âm?",
        doan: [
          "Kim căng một sợi dây chun rồi gảy. Dây rung qua rung lại rất nhanh và Kim nghe thấy tiếng 'tưng'. Lấy tay giữ dây lại, dây hết rung, tiếng tắt ngay. Chuyển động qua lại quanh một vị trí như thế gọi là dao động, và vị trí lúc dây đứng yên gọi là vị trí cân bằng.",
          "Vật phát ra âm gọi là nguồn âm. Mọi nguồn âm đều dao động. Có khi mắt không nhìn thấy vì dao động quá nhỏ và quá nhanh: mặt trống, màng loa, cột không khí trong ống sáo. Muốn kiểm tra, rắc vài hạt gạo lên mặt trống rồi gõ, hạt gạo nảy lên.",
        ],
        kn: [
          { ten: "Tìm bộ phận dao động", de: "Đề hay hỏi bộ phận nào phát ra âm. Kim tìm xem cái gì đang rung.", vd: "Đàn ghi-ta: dây đàn. Trống: mặt trống. Sáo: cột không khí trong ống sáo. Người nói: dây thanh trong cổ họng." },
          { ten: "Dao động khác chuyển động thường", de: "Dao động là đi qua đi lại quanh một chỗ, không phải đi thẳng một mạch.", vd: "Xích đu, quả lắc đồng hồ là dao động. Xe chạy trên đường thì không phải." },
        ] },
      { ten: "Âm đi từ dây đàn đến tai bằng cách nào?",
        doan: [
          "Dây đàn rung làm lớp không khí sát nó rung theo. Lớp không khí ấy lại làm lớp bên cạnh rung, giống hàng quân cờ đô-mi-nô đổ nối nhau. Bản thân không khí không chạy từ đàn đến tai; chỉ có dao động được truyền đi. Sự lan truyền dao động của nguồn âm trong môi trường gọi là sóng âm.",
          "Vì cần có các hạt vật chất để truyền dao động, âm truyền được trong chất khí, chất lỏng, chất rắn. Trong chân không chẳng có gì để rung nên âm không truyền được. Đó là lí do thí nghiệm hút hết không khí trong bình thì không còn nghe tiếng chuông đồng hồ, dù vẫn nhìn thấy búa gõ.",
        ],
        hop: { nhan: "Thử ngay tại bàn học", chu: "Áp một tai xuống mặt bàn, lấy móng tay gõ thật nhẹ ở đầu bàn bên kia. Nghe rõ hơn hẳn so với khi ngẩng đầu lên: gỗ (chất rắn) truyền âm tốt hơn không khí." } },
    ],
    doiChieu: [
      ["Dao động", "Chuyển động qua lại quanh vị trí cân bằng"],
      ["Nguồn âm", "Vật phát ra âm; luôn đang dao động"],
      ["Sóng âm", "Dao động của nguồn âm lan truyền trong môi trường"],
      ["Môi trường truyền âm", "Rắn, lỏng, khí. Chân không thì không"],
    ],
    meo: "Gặp câu hỏi về âm, Kim tự hỏi theo thứ tự: cái gì đang rung, dao động truyền qua chất gì, có đến được tai không.",
    tuKiemTra: [
      { q: "Vì sao khi bịt chặt mặt trống bằng bàn tay thì tiếng trống tắt?", a: "Vì bàn tay làm mặt trống ngừng dao động. Không còn dao động thì không còn nguồn âm." },
      { q: "Hai nhà du hành đứng cạnh nhau ngoài không gian có nói chuyện trực tiếp được không?", a: "Không, vì ngoài không gian là chân không, âm không truyền được. Họ phải dùng bộ đàm." },
    ],
    luyen: { phut: 12, tieuDe: "Luyện 12 phút · Sóng âm", cau: [
      TN("Dao động", "Chuyển động nào sau đây là dao động?", ["Chiếc xích đu đung đưa", "Ô tô chạy thẳng trên đường", "Viên bi lăn xuống dốc", "Máy bay bay ngang trời"], "Xích đu đi qua đi lại quanh vị trí cân bằng nên là dao động."),
      TN("Nguồn âm", "Khi thổi sáo, bộ phận dao động phát ra âm là:", ["Cột không khí trong ống sáo", "Ngón tay người thổi", "Thân sáo bằng trúc", "Lỗ sáo"], "Hơi thổi làm cột không khí trong ống sáo dao động và phát ra âm."),
      DI("Môi trường truyền âm", "Âm không truyền được trong môi trường nào? (gõ tên môi trường)", ["chân không"], "Chân không không có hạt vật chất để truyền dao động.", "Ví dụ: không khí"),
      TN("Sóng âm", "Khi âm truyền từ loa đến tai, thứ được truyền đi là:", ["Dao động", "Không khí từ loa", "Màng loa", "Dòng điện"], "Không khí không chạy từ loa đến tai; chỉ có dao động lan truyền qua các lớp không khí."),
      TN("Nguồn âm", "Vật nào sau đây đang là nguồn âm?", ["Chiếc chuông đang reo", "Chiếc trống để trong góc phòng", "Cây đàn treo trên tường", "Cái loa đã tắt"], "Nguồn âm là vật đang phát ra âm, tức là đang dao động."),
      TN("Môi trường truyền âm", "Áp tai xuống mặt bàn nghe tiếng gõ nhẹ ở đầu bàn kia rõ hơn nghe qua không khí. Điều đó cho thấy:", ["Chất rắn truyền âm tốt hơn chất khí", "Chất rắn không truyền âm", "Âm chỉ truyền trong chất rắn", "Không khí không truyền âm"], "Gỗ truyền dao động tốt hơn không khí nên nghe rõ hơn."),
      DI("Dao động", "Vị trí của dây đàn khi đứng yên, chưa gảy, gọi là vị trí gì? (hai chữ)", ["cân bằng", "vị trí cân bằng"], "Dao động là chuyển động qua lại quanh vị trí cân bằng.", "Vị trí …"),
      TN("Môi trường truyền âm", "Hút dần không khí ra khỏi bình có chiếc đồng hồ đang reo. Hiện tượng nào xảy ra?", ["Tiếng chuông nhỏ dần dù búa vẫn gõ", "Tiếng chuông to dần", "Búa ngừng gõ", "Tiếng chuông cao hơn"], "Càng ít không khí, âm truyền ra càng kém. Đồng hồ vẫn chạy nhưng âm không có môi trường để truyền."),
    ] },
  };

  /* ===== Chủ nhật 29/11 · Bài 13: Độ to và độ cao của âm ===== */
  window.KIM_GIANG["on-khtn-1129"] = {
    mon: "khtn", ngay: "2026-11-29",
    tieuDe: "Mẹ giảng KHTN · Âm to và âm cao là hai chuyện khác nhau: một bên do rung mạnh, một bên do rung nhanh",
    sgk: "KHTN 7, Bài 13 Độ to và độ cao của âm (tr. 64–67)",
    motCau: "Tiếng muỗi vo ve thì nhỏ nhưng cao; tiếng trống thì to nhưng trầm. Vậy to – nhỏ và cao – thấp là hai tính chất riêng. Vật rung mạnh (biên độ lớn) cho âm to. Vật rung nhanh (tần số lớn) cho âm cao. Cả bài chỉ cần giữ chắc hai cặp này và không đổi chéo.",
    phan: [
      { ten: "Vì sao gõ mạnh thì trống kêu to hơn?",
        doan: [
          "Gõ nhẹ, mặt trống chỉ rung lên xuống một chút. Gõ mạnh, mặt trống lệch khỏi vị trí cân bằng xa hơn. Khoảng lệch xa nhất so với vị trí cân bằng gọi là biên độ dao động.",
          "Biên độ càng lớn thì lớp không khí bị đẩy càng mạnh, âm đến tai càng to. Biên độ nhỏ thì âm nhỏ. Vì thế tiếng đàn tắt dần: dây rung yếu dần, biên độ nhỏ dần.",
        ],
        kn: [
          { ten: "Từ khoá nhận ra câu hỏi về độ to", de: "Mạnh, nhẹ, to, nhỏ, biên độ.", vd: "Gảy mạnh dây đàn → biên độ lớn → âm to. Độ cao của nốt nhạc không đổi." },
        ] },
      { ten: "Vì sao dây đàn mảnh, căng lại kêu cao hơn dây to, chùng?",
        doan: [
          "Dây mảnh và căng rung nhanh hơn dây to và chùng. Số dao động vật thực hiện trong một giây gọi là tần số, đơn vị là héc, kí hiệu Hz. Dây rung 440 lần mỗi giây thì tần số là 440 Hz.",
          "Tần số càng lớn, âm càng cao, còn gọi là bổng. Tần số càng nhỏ, âm càng thấp, còn gọi là trầm. Tai người nghe được các âm có tần số từ khoảng 20 Hz đến 20 000 Hz.",
        ],
        buoc: [
          { so: 1, ten: "Tìm số dao động và thời gian", de: "Thời gian phải tính bằng giây.", vd: "Cánh ong đập 6 600 lần trong 20 giây." },
          { so: 2, ten: "Chia để ra tần số", de: "Tần số = số dao động : số giây.", vd: "6 600 : 20 = 330 Hz." },
          { so: 3, ten: "So sánh độ cao", de: "Tần số lớn hơn thì âm cao hơn.", vd: "Cánh muỗi 600 Hz, cánh ong 330 Hz → tiếng muỗi cao hơn tiếng ong." },
        ],
        hop: { nhan: "Thử với thước nhựa", chu: "Đặt thước nhô ra mép bàn, giữ chặt phần trên bàn rồi bật đầu thước. Phần nhô ra ngắn: thước rung nhanh, âm cao. Phần nhô ra dài: rung chậm, âm trầm. Bật mạnh hơn thì chỉ to hơn chứ không cao hơn." } },
    ],
    doiChieu: [
      ["Biên độ lớn", "Âm to"],
      ["Biên độ nhỏ", "Âm nhỏ"],
      ["Tần số lớn (rung nhanh)", "Âm cao, bổng"],
      ["Tần số nhỏ (rung chậm)", "Âm thấp, trầm"],
    ],
    meo: "Mạnh đi với to, nhanh đi với cao. Đề nói 'gõ mạnh hơn' thì nghĩ đến biên độ; đề nói 'dao động nhiều lần hơn trong một giây' thì nghĩ đến tần số.",
    tuKiemTra: [
      { q: "Một vật thực hiện 1 200 dao động trong 1 phút. Tần số là bao nhiêu?", a: "1 phút = 60 giây. Tần số = 1 200 : 60 = 20 Hz. Lỗi hay gặp là quên đổi phút ra giây." },
      { q: "Bạn Lan hát cùng một nốt nhưng lần sau hát to hơn. Đại lượng nào của dây thanh thay đổi?", a: "Biên độ dao động lớn hơn. Tần số không đổi vì vẫn là nốt đó." },
    ],
    luyen: { phut: 15, tieuDe: "Luyện 15 phút · Độ to và độ cao của âm", cau: [
      TN("Độ to của âm", "Độ to của âm phụ thuộc vào đại lượng nào của nguồn âm?", ["Biên độ dao động", "Tần số dao động", "Màu sắc của nguồn âm", "Khối lượng của nguồn âm"], "Biên độ lớn thì âm to, biên độ nhỏ thì âm nhỏ."),
      TN("Độ cao của âm", "Độ cao (bổng, trầm) của âm phụ thuộc vào:", ["Tần số dao động", "Biên độ dao động", "Thời gian phát âm", "Khoảng cách đến tai"], "Tần số lớn thì âm cao, tần số nhỏ thì âm thấp."),
      DI("Tần số", "Một dây đàn thực hiện 1 500 dao động trong 5 giây. Tần số là bao nhiêu Hz? (ghi số)", SO(300, "Hz"), "Tần số = 1 500 : 5 = 300 Hz.", "Ví dụ: 440"),
      DI("Tần số", "Một lá thép thực hiện 3 000 dao động trong 1 phút. Tần số là bao nhiêu Hz? (ghi số)", SO(50, "Hz"), "1 phút = 60 giây; 3 000 : 60 = 50 Hz.", "Nhớ đổi phút ra giây"),
      TN("Độ cao của âm", "Vật A dao động với tần số 200 Hz, vật B với tần số 500 Hz. Kết luận nào đúng?", ["Vật B phát ra âm cao hơn", "Vật A phát ra âm cao hơn", "Vật B phát ra âm to hơn", "Hai âm cao như nhau"], "Tần số lớn hơn thì âm cao hơn. Chưa biết biên độ nên không so sánh được độ to."),
      TN("Độ to của âm", "Gảy mạnh hơn vào cùng một dây đàn thì âm phát ra:", ["To hơn", "Cao hơn", "Trầm hơn", "Nhỏ hơn"], "Gảy mạnh làm biên độ dao động lớn hơn nên âm to hơn; độ cao không đổi."),
      TN("Tần số", "Tai người nghe được âm có tần số trong khoảng nào?", ["Từ 20 Hz đến 20 000 Hz", "Từ 0 Hz đến 20 Hz", "Trên 20 000 Hz", "Mọi tần số"], "Khoảng nghe được của tai người là từ 20 Hz đến 20 000 Hz."),
      TN("Phân biệt to và cao", "Tiếng muỗi vo ve có đặc điểm gì so với tiếng trống trường?", ["Nhỏ hơn nhưng cao hơn", "To hơn và cao hơn", "Nhỏ hơn và trầm hơn", "To hơn nhưng trầm hơn"], "Cánh muỗi rung rất nhanh (tần số lớn) nhưng rất nhẹ (biên độ nhỏ)."),
    ] },
  };

  /* ===== Thứ Năm 03/12 · Bài 14: Phản xạ âm, chống ô nhiễm tiếng ồn ===== */
  window.KIM_GIANG["on-khtn-1203"] = {
    mon: "khtn", ngay: "2026-12-03",
    tieuDe: "Mẹ giảng KHTN · Vì sao phòng trống thì vang còn rạp chiếu phim phải treo rèm nhung",
    sgk: "KHTN 7, Bài 14 Phản xạ âm, chống ô nhiễm tiếng ồn (tr. 68–71)",
    motCau: "Âm gặp mặt chắn thì dội lại, giống quả bóng ném vào tường. Tường cứng và nhẵn dội âm tốt; rèm, thảm, xốp thì 'nuốt' bớt âm. Biết điều đó, người ta chống tiếng ồn theo ba hướng: giảm ở nơi phát ra, làm nó tản đi trên đường truyền, và chặn lại trước khi đến tai.",
    phan: [
      { ten: "Vì sao nói to trong phòng trống lại nghe vang?",
        doan: [
          "Âm đi đến bức tường thì bị dội lại. Âm dội lại gọi là âm phản xạ. Trong phòng trống, tường gạch và sàn đá hoa đều cứng, nhẵn nên âm dội qua dội lại nhiều lần, Kim nghe thấy tiếng mình ngân dài.",
          "Vật cứng, bề mặt nhẵn phản xạ âm tốt: tường gạch, mặt kính, mặt đá hoa, tấm kim loại. Vật mềm, xốp, bề mặt sần sùi phản xạ âm kém: rèm nhung, thảm len, xốp, cao su xốp. Vì vậy rạp chiếu phim, phòng thu âm phủ rèm và tường sần để âm không dội lung tung.",
        ],
        kn: [
          { ten: "Xếp vật vào hai nhóm", de: "Hỏi: cứng và nhẵn, hay mềm và xốp?", vd: "Cửa kính: cứng, nhẵn → phản xạ tốt. Chăn bông: mềm, xốp → phản xạ kém." },
        ] },
      { ten: "Chống tiếng ồn thì tác động vào đâu?",
        doan: [
          "Tiếng ồn là âm thanh to và kéo dài, gây hại cho sức khoẻ và sinh hoạt của con người. Nơi nào thường xuyên có tiếng ồn như thế thì bị ô nhiễm tiếng ồn.",
          "Âm đi theo ba chặng: nguồn phát, đường truyền, tai người nghe. Mỗi biện pháp chống ồn tác động vào một chặng. Khi làm bài, Kim chỉ cần hỏi biện pháp đó đang chặn ở chặng nào.",
        ],
        buoc: [
          { so: 1, ten: "Hạn chế nguồn phát ra tiếng ồn", de: "Làm cho nơi phát ra bớt ồn.", vd: "Cấm bóp còi gần trường học, bệnh viện; không mở nhạc to sau 10 giờ đêm." },
          { so: 2, ten: "Phân tán tiếng ồn trên đường truyền", de: "Làm âm tản ra nhiều hướng trước khi đến nơi.", vd: "Trồng nhiều cây xanh quanh nhà, ven đường." },
          { so: 3, ten: "Ngăn tiếng ồn truyền đến tai", de: "Dựng vật chắn hoặc vật hấp thụ âm.", vd: "Xây tường cách âm ven đường cao tốc, lắp cửa kính hai lớp, đeo nút bịt tai." },
        ] },
    ],
    doiChieu: [
      ["Âm phản xạ", "Âm dội lại khi gặp mặt chắn"],
      ["Phản xạ âm tốt", "Vật cứng, nhẵn: tường gạch, kính, đá hoa"],
      ["Phản xạ âm kém", "Vật mềm, xốp, sần sùi: rèm nhung, thảm, xốp"],
      ["Tiếng ồn", "Âm to, kéo dài, gây hại sức khoẻ"],
    ],
    meo: "Ba chặng của tiếng ồn: nguồn, đường truyền, tai. Biện pháp nào cũng rơi vào một trong ba chặng đó.",
    tuKiemTra: [
      { q: "Vì sao trong phòng có nhiều rèm, đệm, sách vở thì nói không bị vang?", a: "Vì các vật mềm, xốp phản xạ âm kém, chúng hấp thụ bớt âm nên âm không dội lại nhiều lần." },
      { q: "Nhà Kim ở cạnh đường lớn. Nêu ba việc có thể làm, mỗi việc ứng với một chặng.", a: "Nguồn: đề nghị đặt biển cấm bóp còi. Đường truyền: trồng hàng cây trước nhà. Đến tai: lắp cửa kính hai lớp, đóng cửa khi học." },
    ],
    luyen: { phut: 12, tieuDe: "Luyện 12 phút · Phản xạ âm và tiếng ồn", cau: [
      TN("Phản xạ âm", "Âm phản xạ là:", ["Âm dội lại khi gặp một mặt chắn", "Âm truyền thẳng đến tai", "Âm có tần số lớn", "Âm phát ra từ loa"], "Âm gặp mặt chắn bị dội lại gọi là âm phản xạ."),
      TN("Phản xạ âm", "Vật nào sau đây phản xạ âm tốt nhất?", ["Mặt đá hoa", "Tấm thảm len", "Miếng xốp", "Rèm nhung"], "Vật cứng, bề mặt nhẵn phản xạ âm tốt."),
      TN("Phản xạ âm", "Tường của phòng thu âm thường được làm sần sùi, phủ vật liệu mềm để:", ["Giảm âm phản xạ", "Tăng âm phản xạ", "Làm phòng đẹp hơn", "Làm âm truyền nhanh hơn"], "Vật mềm, sần sùi phản xạ âm kém nên âm không bị dội lại lẫn vào bản thu."),
      DI("Phản xạ âm", "Rèm nhung, xốp, thảm là những vật phản xạ âm tốt hay kém? (gõ một chữ)", ["kém", "kem", "phản xạ âm kém"], "Vật mềm, xốp, bề mặt sần sùi phản xạ âm kém.", "tốt / kém"),
      TN("Tiếng ồn", "Âm thanh nào sau đây là tiếng ồn gây ô nhiễm?", ["Tiếng máy khoan bê tông kéo dài suốt ngày cạnh lớp học", "Tiếng chim hót buổi sáng", "Tiếng cô giáo giảng bài", "Tiếng nhạc nhỏ khi đọc sách"], "Tiếng ồn là âm to, kéo dài, gây hại cho sức khoẻ và sinh hoạt."),
      TN("Chống ô nhiễm tiếng ồn", "Trồng nhiều cây xanh ven đường là biện pháp:", ["Phân tán tiếng ồn trên đường truyền", "Hạn chế nguồn phát ra tiếng ồn", "Ngăn tiếng ồn ngay tại tai", "Làm tăng âm phản xạ"], "Lá cây làm âm tản ra nhiều hướng trên đường truyền."),
      TN("Chống ô nhiễm tiếng ồn", "Biện pháp nào tác động vào nguồn phát ra tiếng ồn?", ["Quy định không bóp còi ở khu vực bệnh viện", "Xây tường cách âm", "Đeo nút bịt tai", "Đóng kín cửa sổ"], "Cấm bóp còi làm giảm tiếng ồn ngay từ nơi phát ra. Ba việc kia chặn tiếng ồn trên đường đến tai."),
      TN("Chống ô nhiễm tiếng ồn", "Công nhân làm việc trong xưởng máy thường đeo chụp tai để:", ["Ngăn tiếng ồn truyền đến tai", "Giảm tiếng ồn của máy", "Phân tán tiếng ồn", "Nghe rõ hơn"], "Chụp tai chặn tiếng ồn ở chặng cuối, ngay trước khi đến tai."),
    ] },
  };

  /* ===== Chủ nhật 06/12 · Bài 15: Năng lượng ánh sáng. Tia sáng, vùng tối ===== */
  window.KIM_GIANG["on-khtn-1206"] = {
    mon: "khtn", ngay: "2026-12-06",
    tieuDe: "Mẹ giảng KHTN · Vì sao bóng của Kim có lúc sắc nét, có lúc lại nhoè viền",
    sgk: "KHTN 7, Bài 15 Năng lượng ánh sáng. Tia sáng, vùng tối (khoảng tr. 72–77)",
    motCau: "Ánh sáng là một dạng năng lượng và nó đi theo đường thẳng. Vì đi thẳng nên gặp vật cản là bị chặn lại, phía sau vật cản có bóng tối. Nguồn sáng nhỏ cho bóng sắc nét; nguồn sáng rộng cho thêm một vùng viền mờ. Bài này chỉ có ba ý đó.",
    phan: [
      { ten: "Vì sao nói ánh sáng là năng lượng?",
        doan: [
          "Phơi áo ngoài nắng thì áo khô và ấm: ánh sáng đã chuyển thành nhiệt. Chiếc máy tính bỏ túi có tấm pin nhỏ, đưa ra chỗ sáng là chạy: ánh sáng đã chuyển thành điện. Thứ gì biến đổi được thành nhiệt, thành điện thì là năng lượng.",
        ],
        kn: [
          { ten: "Ánh sáng thành nhiệt năng", de: "Vật được chiếu sáng nóng lên.", vd: "Bình nước nóng năng lượng mặt trời, bếp mặt trời." },
          { ten: "Ánh sáng thành điện năng", de: "Pin mặt trời nhận ánh sáng và tạo ra dòng điện.", vd: "Đèn sân vườn năng lượng mặt trời, máy tính bỏ túi." },
        ] },
      { ten: "Tia sáng và chùm sáng khác nhau thế nào?",
        doan: [
          "Để vẽ đường đi của ánh sáng, người ta dùng một đường thẳng có mũi tên chỉ hướng truyền, gọi là tia sáng. Thực tế không có ánh sáng nào mảnh như một nét vẽ; ánh sáng luôn là một chùm gồm rất nhiều tia. Tia sáng là mô hình để vẽ và tính cho gọn.",
          "Có ba loại chùm sáng. Chùm song song: các tia không cắt nhau. Chùm hội tụ: các tia chụm lại một điểm. Chùm phân kì: các tia loe rộng ra.",
        ],
        hinh: G.chumSang() },
      { ten: "Vì sao sau vật cản lại có bóng, và vì sao bóng có viền mờ?",
        doan: [
          "Ánh sáng đi thẳng nên không vòng ra sau vật cản được. Vùng phía sau vật cản không nhận được ánh sáng từ nguồn sáng gọi là vùng tối. Với nguồn sáng hẹp (bóng đèn pin nhỏ), ranh giới giữa vùng tối và vùng sáng rõ nét.",
          "Với nguồn sáng rộng (bóng đèn dài, cửa sổ), có những chỗ trên tường chỉ bị che một phần của nguồn sáng, vẫn nhận được ánh sáng từ phần còn lại. Chỗ đó tối mờ, gọi là vùng tối không hoàn toàn. Vì thế bóng có lõi đen ở giữa và viền nhạt xung quanh.",
        ],
        hinh: G.vungToi(false) + G.vungToi(true),
        hop: { nhan: "Thử với đèn pin", chu: "Trong phòng tối, chiếu đèn pin điện thoại vào bàn tay đặt sát tường: bóng sắc nét. Đưa tay ra xa tường, lại gần đèn: bóng to ra và viền nhoè dần." } },
    ],
    doiChieu: [
      ["Tia sáng", "Đường thẳng có mũi tên chỉ hướng truyền của ánh sáng"],
      ["Chùm sáng", "Song song, hội tụ, phân kì"],
      ["Vùng tối", "Sau vật cản, không nhận được ánh sáng từ nguồn"],
      ["Vùng tối không hoàn toàn", "Chỉ nhận được một phần ánh sáng; có khi nguồn sáng rộng"],
    ],
    meo: "Ánh sáng đi thẳng. Mọi câu về bóng tối đều giải bằng cách kẻ đường thẳng từ nguồn sáng qua mép vật cản.",
    tuKiemTra: [
      { q: "Vì sao bóng của cột cờ lúc giữa trưa nắng gắt lại rõ nét hơn lúc trời nhiều mây?", a: "Trời nắng, Mặt Trời là nguồn sáng khá hẹp nên bóng rõ. Trời nhiều mây, ánh sáng tới từ cả bầu trời (nguồn rất rộng) nên bóng nhoè, gần như không thấy." },
      { q: "Pin mặt trời và bình nước nóng năng lượng mặt trời khác nhau ở chỗ nào?", a: "Pin mặt trời chuyển ánh sáng thành điện năng; bình nước nóng chuyển ánh sáng thành nhiệt năng." },
    ],
    luyen: { phut: 12, tieuDe: "Luyện 12 phút · Ánh sáng, tia sáng, vùng tối", cau: [
      TN("Năng lượng ánh sáng", "Đèn sân vườn dùng tấm pin mặt trời. Ban ngày tấm pin chuyển năng lượng ánh sáng thành:", ["Điện năng", "Âm thanh", "Chuyển động", "Từ trường"], "Pin mặt trời biến ánh sáng thành điện, tích lại để tối thắp đèn."),
      TN("Tia sáng", "Tia sáng được vẽ bằng:", ["Đường thẳng có mũi tên chỉ hướng truyền", "Đường cong có mũi tên", "Một hình tròn", "Đường gấp khúc"], "Tia sáng là mô hình biểu diễn đường truyền của ánh sáng."),
      DI("Chùm sáng", "Chùm sáng có các tia loe rộng ra trên đường truyền gọi là chùm sáng gì? (hai chữ)", ["phân kì", "phân kỳ", "chùm phân kì", "chùm sáng phân kì"], "Phân kì: các tia càng đi càng tách xa nhau.", "song song / hội tụ / phân kì", G.chumSang()),
      TN("Chùm sáng", "Chùm sáng có các tia chụm lại tại một điểm gọi là:", ["Chùm sáng hội tụ", "Chùm sáng song song", "Chùm sáng phân kì", "Tia sáng"], "Hội tụ: các tia gặp nhau tại một điểm."),
      TN("Vùng tối", "Trong hình, vùng phía sau vật cản được tô đậm gọi là gì?", ["Vùng tối", "Vùng sáng", "Nguồn sáng", "Chùm sáng hội tụ"], "Ánh sáng từ nguồn bị vật cản chặn lại, phía sau là vùng tối.", G.vungToi(false)),
      TN("Vùng tối", "Vùng tối không hoàn toàn xuất hiện khi:", ["Nguồn sáng rộng", "Nguồn sáng rất hẹp", "Không có vật cản", "Không có nguồn sáng"], "Nguồn rộng thì có chỗ chỉ bị che một phần nguồn sáng, tạo vùng tối không hoàn toàn.", G.vungToi(true)),
      TN("Vùng tối", "Bóng tối sau vật cản xuất hiện là do:", ["Ánh sáng truyền theo đường thẳng nên bị vật cản chặn lại", "Ánh sáng đi vòng qua vật cản", "Vật cản phát ra bóng tối", "Tường hút hết ánh sáng"], "Vì đi thẳng nên ánh sáng không tới được vùng phía sau vật cản."),
      TN("Năng lượng ánh sáng", "Hiện tượng nào cho thấy ánh sáng chuyển thành nhiệt năng?", ["Yên xe để ngoài nắng nóng lên", "Quạt quay khi cắm điện", "Chuông reo khi bấm nút", "Nam châm hút đinh sắt"], "Vật được chiếu sáng nóng lên: năng lượng ánh sáng đã chuyển thành nhiệt năng."),
    ] },
  };

  /* ===== Chủ nhật 13/12 · Bài 16: Sự phản xạ ánh sáng ===== */
  window.KIM_GIANG["on-khtn-1213"] = {
    mon: "khtn", ngay: "2026-12-13",
    tieuDe: "Mẹ giảng KHTN · Góc tới đo từ đâu, và vì sao tờ giấy trắng không soi gương được",
    sgk: "KHTN 7, Bài 16 Sự phản xạ ánh sáng (khoảng tr. 78–81)",
    motCau: "Chiếu tia sáng vào gương, nó bật lại như quả bóng đập xuống sàn: tới nghiêng bao nhiêu thì bật ra nghiêng bấy nhiêu. Điều cần cẩn thận nhất là độ nghiêng ấy đo so với pháp tuyến, tức đường vuông góc với mặt gương, không đo so với mặt gương.",
    phan: [
      { ten: "Gọi tên các đường và các góc trên hình",
        doan: [
          "Tia sáng đi tới gương là tia tới SI. Điểm I nơi tia chạm gương là điểm tới. Từ I kẻ đường vuông góc với mặt gương, vẽ nét đứt, gọi là pháp tuyến IN. Tia bật ra là tia phản xạ IR.",
          "Góc giữa tia tới và pháp tuyến là góc tới, kí hiệu i. Góc giữa tia phản xạ và pháp tuyến là góc phản xạ, kí hiệu i'. Cả hai góc đều lấy pháp tuyến làm mốc.",
        ],
        hinh: G.phanXa(40) },
      { ten: "Định luật phản xạ ánh sáng nói gì?",
        doan: [
          "Có hai ý. Một: tia phản xạ nằm trong mặt phẳng tới, tức mặt phẳng chứa tia tới và pháp tuyến. Hai: góc phản xạ bằng góc tới, i' = i.",
          "Chỗ dễ sai: đề cho góc giữa tia tới và mặt gương. Pháp tuyến vuông góc với gương nên góc tới bằng 90° trừ đi góc đó. Trong hình dưới, tia tới hợp với mặt gương 30° thì góc tới là 60°, góc phản xạ cũng 60°.",
        ],
        hinh: G.phanXa(60, { gocGuong: "30°", nhanToi: "60°", nhanPx: "60°" }),
        buoc: [
          { so: 1, ten: "Vẽ pháp tuyến tại điểm tới", de: "Nét đứt, vuông góc với mặt gương.", vd: "Không có pháp tuyến thì không xác định được góc nào cả." },
          { so: 2, ten: "Tìm góc tới", de: "Nếu đề cho góc với mặt gương thì lấy 90° trừ đi.", vd: "Tia tới hợp với gương 25° → góc tới 65°." },
          { so: 3, ten: "Vẽ tia phản xạ", de: "Ở bên kia pháp tuyến, tạo với pháp tuyến một góc bằng góc tới.", vd: "Góc phản xạ 65°; góc giữa tia tới và tia phản xạ là 130°." },
        ] },
      { ten: "Vì sao mặt hồ lặng soi được bóng cây còn tờ giấy thì không?",
        doan: [
          "Mặt nhẵn như gương, mặt hồ lặng: các tia tới song song bật ra cũng song song, theo một hướng, nên tạo được ảnh rõ. Hiện tượng này gọi là phản xạ, hay phản xạ gương.",
          "Mặt gồ ghề như tờ giấy, bức tường, mặt hồ gợn sóng: mỗi chỗ nghiêng một kiểu nên các tia bật ra tứ phía. Đó là phản xạ khuếch tán. Tờ giấy vẫn hắt ánh sáng lại, nhờ thế ta nhìn thấy nó từ mọi phía, nhưng không tạo ra ảnh.",
        ] },
    ],
    doiChieu: [
      ["Pháp tuyến", "Đường vuông góc với mặt gương tại điểm tới"],
      ["Góc tới i", "Góc giữa tia tới và pháp tuyến"],
      ["Góc phản xạ i'", "Góc giữa tia phản xạ và pháp tuyến; i' = i"],
      ["Phản xạ khuếch tán", "Mặt không nhẵn, tia phản xạ đi mọi hướng, không cho ảnh rõ"],
    ],
    meo: "Thấy chữ 'mặt gương' trong đề cho góc thì dừng lại một giây: lấy 90° trừ đi rồi mới làm tiếp.",
    tuKiemTra: [
      { q: "Tia tới hợp với tia phản xạ một góc 80°. Góc tới bằng bao nhiêu?", a: "Pháp tuyến chia đôi góc giữa tia tới và tia phản xạ, nên góc tới = 80° : 2 = 40°." },
      { q: "Vì sao ngồi ở góc nào trong lớp Kim cũng đọc được chữ trên bảng?", a: "Mặt bảng không nhẵn bóng nên phản xạ khuếch tán, ánh sáng hắt đi mọi hướng. Nếu bảng bóng loáng thì sẽ bị chói ở một số chỗ ngồi." },
    ],
    luyen: { phut: 15, tieuDe: "Luyện 15 phút · Phản xạ ánh sáng", cau: [
      TN("Thuật ngữ phản xạ", "Trong hình, đường nét đứt IN gọi là gì?", ["Pháp tuyến", "Tia tới", "Tia phản xạ", "Mặt gương"], "Pháp tuyến là đường vuông góc với mặt gương tại điểm tới.", G.phanXa(45, { nhanToi: "", nhanPx: "" })),
      TN("Thuật ngữ phản xạ", "Góc tới là góc tạo bởi:", ["Tia tới và pháp tuyến", "Tia tới và mặt gương", "Tia phản xạ và mặt gương", "Tia tới và tia phản xạ"], "Góc tới và góc phản xạ đều đo so với pháp tuyến."),
      DI("Định luật phản xạ", "Góc tới bằng 35°. Góc phản xạ bằng bao nhiêu độ? (ghi số)", DO_(35), "Góc phản xạ bằng góc tới: 35°.", "Ví dụ: 20", G.phanXa(35, { nhanToi: "35°", nhanPx: "?" })),
      DI("Góc với mặt gương", "Tia tới hợp với mặt gương một góc 30° như hình. Góc tới bằng bao nhiêu độ? (ghi số)", DO_(60), "Góc tới đo so với pháp tuyến: 90° − 30° = 60°.", "Ví dụ: 20", G.phanXa(60, { gocGuong: "30°", nhanToi: "?", anPx: 1 })),
      DI("Góc với mặt gương", "Tia tới hợp với mặt gương một góc 50°. Góc phản xạ bằng bao nhiêu độ? (ghi số)", DO_(40), "Góc tới = 90° − 50° = 40°, nên góc phản xạ cũng bằng 40°.", "Ví dụ: 20"),
      DI("Định luật phản xạ", "Góc tới bằng 25°. Góc giữa tia tới và tia phản xạ bằng bao nhiêu độ? (ghi số)", DO_(50), "Góc phản xạ cũng 25°; hai góc nằm hai bên pháp tuyến nên cộng lại: 25° + 25° = 50°.", "Ví dụ: 20"),
      TN("Định luật phản xạ", "Chiếu tia sáng vuông góc với mặt gương. Tia phản xạ sẽ:", ["Quay ngược lại theo đường cũ", "Đi sát mặt gương", "Xuyên qua gương", "Lệch sang phải 45°"], "Tia tới trùng pháp tuyến nên góc tới bằng 0°, góc phản xạ bằng 0°: tia bật ngược trở lại."),
      TN("Phản xạ khuếch tán", "Ta đọc được chữ trên trang sách từ nhiều phía là nhờ:", ["Phản xạ khuếch tán trên mặt giấy", "Phản xạ gương trên mặt giấy", "Trang sách tự phát sáng", "Trang sách hấp thụ hết ánh sáng"], "Mặt giấy không nhẵn nên ánh sáng hắt ra mọi hướng, ngồi ở đâu cũng nhận được."),
    ] },
  };

  /* ===== Thứ Năm 17/12 · Bài 17: Ảnh của vật qua gương phẳng ===== */
  window.KIM_GIANG["on-khtn-1217"] = {
    mon: "khtn", ngay: "2026-12-17",
    tieuDe: "Mẹ giảng KHTN · Người trong gương đứng ở đâu, và vì sao không chạm tay vào được",
    sgk: "KHTN 7, Bài 17 Ảnh của vật qua gương phẳng (khoảng tr. 82–85)",
    motCau: "Ảnh trong gương phẳng trông như ở phía sau gương, xa gương đúng bằng khoảng cách từ vật đến gương, và to bằng vật. Nhưng phía sau gương chẳng có ánh sáng nào thật sự đi tới, nên ảnh ấy không hứng được lên màn: nó là ảnh ảo.",
    phan: [
      { ten: "Vì sao gọi là ảnh ảo?",
        doan: [
          "Ánh sáng từ điểm S đến gương rồi bật lại vào mắt. Mắt quen cho rằng ánh sáng đi thẳng, nên 'nhìn ngược' theo các tia phản xạ và thấy chúng như xuất phát từ một điểm S' sau gương. Thật ra không có tia sáng nào đi qua S'; chỉ có đường kéo dài của các tia phản xạ gặp nhau ở đó.",
          "Vì thế đặt một tờ giấy ra sau gương sẽ không thấy gì trên giấy. Ảnh không hứng được trên màn chắn gọi là ảnh ảo. Trên hình, đường kéo dài và ảnh ảo vẽ bằng nét đứt.",
        ],
        hinh: G.anhGuong("", { tia: 1 }) },
      { ten: "Ba tính chất cần thuộc",
        doan: [
          "Ảnh của vật qua gương phẳng là ảnh ảo; có độ lớn bằng vật; khoảng cách từ ảnh đến gương bằng khoảng cách từ vật đến gương. Nói gọn: vật và ảnh đối xứng với nhau qua mặt gương.",
        ],
        hinh: G.anhGuong("d"),
        kn: [
          { ten: "Bẫy 'cách gương' và 'cách vật'", de: "Ảnh cách gương bằng vật cách gương. Còn ảnh cách vật thì gấp đôi.", vd: "Kim đứng cách gương 1,5 m: ảnh cách gương 1,5 m, ảnh cách Kim 3 m." },
          { ten: "Bẫy 'lùi ra xa thì ảnh nhỏ đi'", de: "Ảnh luôn to bằng vật. Lùi xa thấy ảnh nhỏ là vì ảnh ở xa mắt hơn, giống nhìn một người đứng xa.", vd: "Kim cao 1,5 m thì ảnh cao 1,5 m dù đứng gần hay xa gương." },
        ] },
      { ten: "Dựng ảnh của một vật như thế nào?",
        doan: ["Cách nhanh nhất là dùng tính đối xứng. Với vật AB, làm lần lượt cho từng điểm đầu mút rồi nối lại."],
        buoc: [
          { so: 1, ten: "Kẻ đường vuông góc từ A đến gương", de: "Kéo dài ra phía sau gương bằng nét đứt.", vd: "Dùng êke cho vuông." },
          { so: 2, ten: "Lấy A' sao cho cách gương bằng A", de: "Đo khoảng cách từ A đến gương, lấy đúng bằng thế ở phía sau.", vd: "A cách gương 2 cm thì A' cũng cách gương 2 cm." },
          { so: 3, ten: "Làm tương tự với B rồi nối A'B'", de: "Nối bằng nét đứt vì là ảnh ảo.", vd: "A'B' dài bằng AB." },
        ] },
    ],
    doiChieu: [
      ["Ảnh ảo", "Không hứng được trên màn chắn"],
      ["Độ lớn của ảnh", "Bằng vật"],
      ["Khoảng cách ảnh – gương", "Bằng khoảng cách vật – gương"],
      ["Khoảng cách ảnh – vật", "Gấp đôi khoảng cách vật – gương"],
    ],
    meo: "Ba chữ: ảo, bằng, đối xứng. Đọc kĩ đề hỏi ảnh cách gương hay ảnh cách vật.",
    tuKiemTra: [
      { q: "Kim đứng cách gương 2 m rồi bước lại gần gương 0,5 m. Lúc này ảnh cách Kim bao nhiêu?", a: "Kim cách gương 1,5 m, ảnh cách gương 1,5 m, nên ảnh cách Kim 3 m." },
      { q: "Vì sao chữ trên áo Kim nhìn trong gương lại bị ngược?", a: "Vì ảnh đối xứng với vật qua mặt gương: phần bên phải của vật thành bên trái của ảnh." },
    ],
    luyen: { phut: 12, tieuDe: "Luyện 12 phút · Ảnh qua gương phẳng", cau: [
      TN("Ảnh qua gương phẳng", "Ảnh của một vật qua gương phẳng là:", ["Ảnh ảo, lớn bằng vật", "Ảnh thật, lớn bằng vật", "Ảnh ảo, nhỏ hơn vật", "Ảnh thật, nhỏ hơn vật"], "Ảnh không hứng được trên màn và có độ lớn bằng vật."),
      DI("Khoảng cách ảnh", "Điểm S cách gương phẳng 5 cm như hình. Ảnh S' cách gương bao nhiêu cm? (ghi số)", SO(5, "cm"), "Ảnh cách gương bằng vật cách gương: 5 cm.", "Ví dụ: 8", G.anhGuong("5 cm", { hoi: 1 })),
      DI("Khoảng cách ảnh", "Một bạn đứng cách gương phẳng 1,5 m. Ảnh của bạn ấy cách bạn ấy bao nhiêu mét? (ghi số)", ["3", "3 m", "3m", "3,0", "3.0"], "Ảnh cách gương 1,5 m; bạn cách ảnh 1,5 + 1,5 = 3 m.", "Ví dụ: 2"),
      DI("Độ lớn của ảnh", "Một cây bút chì dài 12 cm đặt trước gương phẳng. Ảnh của nó dài bao nhiêu cm? (ghi số)", SO(12, "cm"), "Ảnh qua gương phẳng lớn bằng vật.", "Ví dụ: 8"),
      TN("Ảnh ảo", "Ảnh ảo là ảnh:", ["Không hứng được trên màn chắn", "Hứng được trên màn chắn", "Luôn nhỏ hơn vật", "Chỉ thấy trong bóng tối"], "Phía sau gương không có ánh sáng thật đi tới nên không hứng được ảnh."),
      TN("Độ lớn của ảnh", "Kim lùi ra xa gương phẳng. Độ lớn ảnh của Kim trong gương:", ["Không đổi", "Nhỏ dần", "Lớn dần", "Lúc lớn lúc nhỏ"], "Ảnh luôn lớn bằng vật; trông nhỏ đi chỉ vì ảnh ở xa mắt hơn."),
      TN("Dựng ảnh", "Khi dựng ảnh của điểm A qua gương phẳng, điểm A' được lấy:", ["Trên đường vuông góc với gương kẻ từ A, sau gương, cách gương bằng A", "Ngay trên mặt gương", "Phía trước gương, cạnh A", "Ở bất kì chỗ nào sau gương"], "Vật và ảnh đối xứng nhau qua mặt gương."),
      DI("Khoảng cách ảnh", "Ảnh của ngọn nến cách ngọn nến 40 cm. Ngọn nến cách gương bao nhiêu cm? (ghi số)", SO(20, "cm"), "Khoảng cách vật – ảnh gấp đôi khoảng cách vật – gương: 40 : 2 = 20 cm.", "Ví dụ: 8"),
    ] },
  };

  /* ===== Chủ nhật 20/12 · Bài 18 Nam châm, Bài 19 Từ trường ===== */
  window.KIM_GIANG["on-khtn-1220"] = {
    /* 20/12: dời từ 20/12 sang 24/12 để Kim tập trung ôn thi KHTN ngày 22/12 (xem giang-khtn-on-thi-hk1.js) */
    mon: "khtn", ngay: "2026-12-24",
    tieuDe: "Mẹ giảng KHTN · Nam châm hút đinh sắt từ xa bằng cách nào khi chưa hề chạm vào",
    sgk: "KHTN 7, Bài 18 Nam châm, Bài 19 Từ trường (khoảng tr. 86–92)",
    motCau: "Nam châm tác dụng lên đinh sắt mà không cần chạm, vì quanh nam châm có một vùng không gian đặc biệt gọi là từ trường. Từ trường không nhìn thấy được; người ta rắc mạt sắt để 'chụp ảnh' nó và vẽ đường sức từ để mô tả nó.",
    phan: [
      { ten: "Nam châm hút gì, và hai cực của nó khác nhau thế nào?",
        doan: [
          "Nam châm hút sắt, thép, niken, coban. Các vật liệu bị nam châm hút gọi là vật liệu có từ tính. Nhôm, đồng, gỗ, nhựa không bị hút. Vì vậy 'nam châm hút kim loại' là câu sai: lon nhôm, dây đồng đều là kim loại mà không bị hút.",
          "Nam châm nào cũng có hai cực, là hai đầu hút mạnh nhất. Để nam châm tự do, một đầu luôn quay về hướng Bắc, gọi là cực Bắc, kí hiệu N, thường sơn đỏ; đầu kia là cực Nam, kí hiệu S, thường sơn xanh.",
        ],
        kn: [
          { ten: "Hai nam châm đặt gần nhau", de: "Cùng tên thì đẩy nhau, khác tên thì hút nhau.", vd: "N gần N: đẩy. N gần S: hút." },
          { ten: "Dùng quy tắc để tìm cực", de: "Đưa cực N của nam châm đã biết lại gần một đầu của thanh chưa biết.", vd: "Nếu bị đẩy thì đầu đó là cực N; nếu hút thì là cực S." },
        ] },
      { ten: "Từ trường là gì, và làm sao nhìn thấy nó?",
        doan: [
          "Vùng không gian quanh nam châm, nơi có lực từ tác dụng lên vật có từ tính hay nam châm khác, gọi là từ trường. Quanh dây dẫn có dòng điện cũng có từ trường.",
          "Rắc mạt sắt lên tấm nhựa đặt trên nam châm rồi gõ nhẹ, mạt sắt tự xếp thành những đường cong. Hình ảnh đó gọi là từ phổ. Chỗ mạt sắt dày là nơi từ trường mạnh, chính là hai đầu cực. Vẽ lại các đường ấy ta được đường sức từ. Quy ước: ở bên ngoài nam châm, đường sức từ đi ra từ cực Bắc và đi vào cực Nam.",
        ],
        hinh: G.duongSuc(),
        hop: { nhan: "Ghi nhớ chiều đường sức", chu: "Ra Bắc, vào Nam. Trên hình, các mũi tên rời khỏi đầu N màu đỏ và hướng về đầu S màu xanh." } },
    ],
    doiChieu: [
      ["Vật liệu có từ tính", "Sắt, thép, niken, coban"],
      ["Tương tác hai nam châm", "Cùng tên đẩy nhau, khác tên hút nhau"],
      ["Từ phổ", "Hình ảnh mạt sắt xếp quanh nam châm"],
      ["Chiều đường sức từ", "Bên ngoài nam châm: ra từ cực Bắc, vào cực Nam"],
    ],
    meo: "Nam châm không hút mọi kim loại. Đường sức từ: ra Bắc, vào Nam.",
    tuKiemTra: [
      { q: "Có hai thanh giống hệt nhau, một thanh là nam châm, một thanh là sắt thường. Không dùng thêm vật gì, làm sao biết thanh nào là nam châm?", a: "Đưa đầu thanh này chạm vào giữa thanh kia. Giữa thanh nam châm hầu như không hút, còn đầu nam châm hút mạnh. Nếu hút mạnh thì thanh đang cầm là nam châm." },
      { q: "Vì sao mạt sắt bám nhiều nhất ở hai đầu thanh nam châm?", a: "Vì từ trường mạnh nhất ở hai cực, lực từ ở đó lớn nhất." },
    ],
    luyen: { phut: 12, tieuDe: "Luyện 12 phút · Nam châm và từ trường", cau: [
      TN("Vật liệu từ", "Nam châm hút được vật nào sau đây?", ["Chiếc kẹp giấy bằng thép", "Chiếc thìa nhôm", "Sợi dây đồng", "Cục tẩy"], "Thép là vật liệu có từ tính; nhôm và đồng thì không."),
      TN("Vật liệu từ", "Câu nào đúng?", ["Nam châm hút sắt, thép, niken, coban", "Nam châm hút mọi kim loại", "Nam châm hút mọi vật nhẹ", "Nam châm chỉ hút nam châm khác"], "Chỉ một số vật liệu có từ tính mới bị nam châm hút."),
      DI("Tương tác nam châm", "Đưa cực N của nam châm này lại gần cực S của nam châm kia. Chúng hút hay đẩy nhau? (gõ một chữ)", ["hút", "hut", "hút nhau"], "Hai cực khác tên thì hút nhau.", "hút / đẩy"),
      TN("Tương tác nam châm", "Đưa cực N của nam châm lại gần một đầu của thanh kim loại thì thấy hai bên đẩy nhau. Kết luận:", ["Thanh kim loại là nam châm và đầu đó là cực N", "Thanh kim loại là sắt thường", "Đầu đó là cực S", "Thanh kim loại làm bằng nhôm"], "Chỉ hai cực cùng tên của hai nam châm mới đẩy nhau. Sắt thường thì luôn bị hút."),
      TN("Từ trường", "Từ trường tồn tại ở đâu?", ["Quanh nam châm và quanh dây dẫn có dòng điện", "Chỉ bên trong nam châm", "Quanh mọi vật bằng kim loại", "Quanh mọi vật bằng gỗ"], "Nam châm và dòng điện đều tạo ra từ trường xung quanh."),
      DI("Đường sức từ", "Ở bên ngoài nam châm, đường sức từ đi ra từ cực nào? (gõ tên cực)", ["bắc", "cực bắc", "n", "bac", "cuc bac"], "Quy ước: ra từ cực Bắc, vào cực Nam.", "Bắc / Nam", G.duongSuc()),
      TN("Từ phổ", "Trong từ phổ, nơi mạt sắt xếp dày cho biết:", ["Từ trường ở đó mạnh", "Từ trường ở đó yếu", "Ở đó không có từ trường", "Ở đó có nhiều không khí"], "Mạt sắt dày là nơi từ trường mạnh, thưa là nơi từ trường yếu."),
      TN("Cực nam châm", "Treo thanh nam châm bằng sợi chỉ cho quay tự do. Khi đứng yên, thanh nam châm nằm theo hướng:", ["Bắc – Nam", "Đông – Tây", "Thẳng đứng", "Mỗi lần một hướng"], "Nam châm tự do luôn định hướng Bắc – Nam; đầu chỉ hướng Bắc là cực Bắc."),
    ] },
  };

  /* ===== Chủ nhật 27/12 · Bài 19 (tiếp) la bàn, Bài 20 nam châm điện ===== */
  window.KIM_GIANG["on-khtn-1227"] = {
    mon: "khtn", ngay: "2026-12-27",
    tieuDe: "Mẹ giảng KHTN · Vì sao la bàn biết hướng Bắc, và nam châm bật tắt được làm ra sao",
    sgk: "KHTN 7, Bài 19 Từ trường (phần Trái Đất, la bàn), Bài 20 Chế tạo nam châm điện đơn giản (khoảng tr. 93–97)",
    motCau: "Trái Đất tự nó là một nam châm khổng lồ, nên mọi kim nam châm tự do đều bị nó xoay về hướng Bắc – Nam: đó là la bàn. Còn nam châm điện là nam châm do dòng điện tạo ra, có điện thì hút, ngắt điện thì thôi, nên con người điều khiển được.",
    phan: [
      { ten: "Vì sao kim la bàn luôn chỉ một hướng?",
        doan: [
          "Xung quanh Trái Đất có từ trường. Kim la bàn là một nam châm nhỏ quay tự do trên trục, nên từ trường Trái Đất xoay nó nằm dọc theo hướng Bắc – Nam. Đầu sơn đỏ chỉ hướng Bắc.",
          "La bàn chỉ đúng khi quanh nó không có từ trường nào khác mạnh hơn. Đặt cạnh nam châm, loa, điện thoại hay vật bằng sắt, kim sẽ lệch.",
        ],
        buoc: [
          { so: 1, ten: "Đặt la bàn nằm ngang", de: "Xa nam châm và vật có từ tính.", vd: "Không đặt trên bàn sắt, cạnh loa." },
          { so: 2, ten: "Chờ kim đứng yên rồi xoay vỏ", de: "Xoay sao cho đầu kim đỏ trùng vạch chữ N trên mặt chia độ.", vd: "Lúc này các chữ N, E, S, W trên mặt la bàn chỉ đúng Bắc, Đông, Nam, Tây." },
          { so: 3, ten: "Đọc hướng cần tìm", de: "Xem hướng đó lệch bao nhiêu độ so với hướng Bắc.", vd: "Cổng trường nằm ở vạch 90°: hướng Đông." },
        ] },
      { ten: "Nam châm điện gồm những gì, vì sao bật tắt được?",
        doan: [
          "Quấn dây đồng có vỏ cách điện nhiều vòng quanh một chiếc đinh sắt, nối hai đầu dây với pin qua một công tắc. Đóng công tắc, dòng điện chạy qua cuộn dây tạo ra từ trường, chiếc đinh hút được ghim sắt. Ngắt công tắc, hết dòng điện, hết từ trường, ghim rơi xuống.",
          "Lõi sắt non ở giữa làm từ trường mạnh lên nhiều. Muốn nam châm điện mạnh hơn nữa thì tăng dòng điện (thêm pin) hoặc quấn thêm vòng dây. Đổi chiều nối pin thì hai cực từ đổi chỗ cho nhau.",
        ],
        kn: [
          { ten: "So với nam châm thường", de: "Nam châm thường lúc nào cũng hút, độ mạnh cố định. Nam châm điện bật tắt được, mạnh yếu chỉnh được, đổi cực được.", vd: "Cần cẩu ở bãi phế liệu: bật điện để nhấc sắt vụn, ngắt điện để thả." },
          { ten: "Ứng dụng", de: "Chỗ nào cần lực từ bật tắt nhanh thì dùng nam châm điện.", vd: "Chuông điện, cần cẩu điện, khoá cửa từ." },
        ] },
    ],
    doiChieu: [
      ["La bàn", "Kim nam châm quay tự do, chỉ hướng Bắc – Nam nhờ từ trường Trái Đất"],
      ["Nam châm điện", "Ống dây quấn quanh lõi sắt non, nối với nguồn điện"],
      ["Tăng lực từ", "Tăng dòng điện hoặc tăng số vòng dây"],
      ["Đổi chiều dòng điện", "Hai cực từ đổi chỗ"],
    ],
    meo: "Nam châm điện: có điện thì có từ, hết điện thì hết từ. La bàn: để xa mọi thứ bằng sắt.",
    tuKiemTra: [
      { q: "Vì sao không nên để la bàn cạnh điện thoại khi xác định hướng?", a: "Trong điện thoại có nam châm (ở loa) và linh kiện bằng kim loại có từ tính, làm kim la bàn lệch khỏi hướng Bắc – Nam." },
      { q: "Nam châm điện tự làm chỉ hút được 2 chiếc ghim. Nêu hai cách để nó hút được nhiều hơn.", a: "Mắc thêm pin để dòng điện lớn hơn, hoặc quấn thêm nhiều vòng dây quanh đinh sắt." },
    ],
    luyen: { phut: 12, tieuDe: "Luyện 12 phút · La bàn và nam châm điện", cau: [
      TN("Từ trường Trái Đất", "Kim la bàn chỉ hướng Bắc – Nam là nhờ:", ["Từ trường của Trái Đất", "Sức gió", "Lực hút của Mặt Trăng", "Ánh sáng Mặt Trời"], "Trái Đất có từ trường, tác dụng lên kim nam châm của la bàn."),
      TN("La bàn", "Bộ phận chính của la bàn là:", ["Kim nam châm quay tự do", "Mặt kính", "Vỏ nhựa", "Dây đeo"], "Kim nam châm là bộ phận chỉ hướng; các phần khác để đỡ và bảo vệ."),
      TN("La bàn", "Trường hợp nào la bàn chỉ sai hướng?", ["Đặt la bàn cạnh một thanh nam châm", "Đặt la bàn trên bàn gỗ", "Cầm la bàn ngoài sân", "Đặt la bàn nằm ngang trên nền gạch"], "Nam châm ở gần có từ trường mạnh hơn từ trường Trái Đất tại đó, làm kim lệch."),
      DI("Nam châm điện", "Lõi của nam châm điện thường làm bằng vật liệu gì? (gõ tên)", ["sắt non", "sắt", "sat non", "lõi sắt non", "đinh sắt"], "Lõi sắt non làm từ trường của ống dây mạnh lên.", "Ví dụ: nhôm"),
      TN("Nam châm điện", "Ngắt công tắc của nam châm điện đang hút ghim sắt thì:", ["Ghim sắt rơi ra vì hết từ trường", "Ghim vẫn bị hút như cũ", "Ghim bị hút mạnh hơn", "Ghim bị đẩy ra xa"], "Không còn dòng điện thì ống dây không còn từ trường."),
      TN("Nam châm điện", "Cách nào làm nam châm điện mạnh hơn?", ["Mắc thêm pin và quấn thêm vòng dây", "Bớt pin đi", "Rút lõi sắt ra", "Tháo bớt vòng dây"], "Dòng điện lớn hơn, nhiều vòng dây hơn thì lực từ mạnh hơn."),
      TN("Nam châm điện", "Đổi chiều nối hai cực của pin thì nam châm điện:", ["Đổi cực từ: đầu N thành S, đầu S thành N", "Mất hẳn từ tính", "Mạnh gấp đôi", "Không hút sắt nữa"], "Đổi chiều dòng điện làm đổi chiều từ trường."),
      TN("Nam châm điện", "Vì sao cần cẩu ở bãi sắt vụn dùng nam châm điện chứ không dùng nam châm thường?", ["Vì ngắt điện là thả được sắt xuống", "Vì nam châm điện nhẹ hơn", "Vì nam châm thường không hút sắt", "Vì nam châm điện hút cả nhôm"], "Nam châm điện bật tắt được nên nhấc lên và thả xuống theo ý muốn."),
    ] },
  };
})();

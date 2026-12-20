/* ÔN THI KHTN CUỐI KÌ I — 20/12 và 21/12/2026 (Kim thi ngày 22/12). Bản 2 (20/12): giảng dài hơn, bài tập theo dạng của các đề ôn.
   Bốn bài, mỗi ngày hai bài. Bài nào cũng giảng cả Hoá trị – công thức hoá học (Bài 7) và Tốc độ (Bài 8–11),
   kèm bộ luyện 15 phút gồm 4 câu Hoá và 4 câu Lí theo ba dạng của đề: nhiều lựa chọn, đúng/sai, trả lời ngắn.
   Dạng tự luận nằm ở mục "Kim tự kiểm tra": Kim làm ra giấy rồi mở lời giải để so.
   Cùng khuôn với giang-khtn-12-18.js. Trong câu tn, đáp án đúng luôn đặt đầu (dung: 0) vì app tự đảo thứ tự khi hiện.
   Có hình SVG (trường hinh) cho đồ thị quãng đường – thời gian; bộ vẽ DT nằm ngay dưới.
   Thêm vào index.html:  <script src="giang-khtn-on-thi-hk1.js"></script>  (sau giang-khtn-12-18.js). */
(() => {
  window.KIM_GIANG = window.KIM_GIANG || {};
  const TN = (cd, q, a, gt, hinh) => Object.assign({ loai: "tn", cd, q, a, dung: 0, gt }, hinh ? { hinh } : {});
  /* câu đúng/sai: một nhận định, Kim chọn Đúng hoặc Sai */
  const DS = (cd, q, dung, gt, hinh) => TN(cd + " · đúng/sai", "Nhận định sau đúng hay sai? " + q, dung ? ["Đúng", "Sai"] : ["Sai", "Đúng"], gt, hinh);
  const DI = (cd, q, dap, gt, goi, hinh) => Object.assign({ loai: "dien", cd: cd + " · trả lời ngắn", q, dap, gt, goi: goi || "Gõ câu trả lời" }, hinh ? { hinh } : {});
  /* các cách gõ một số kèm đơn vị: "1,2", "1.2", "1,2 m/s", "1,2m/s"… */
  const SO = (n, ...dv) => { const s = String(n), ds = [s, s.replace(",", ".")]; const r = [];
    ds.forEach((x) => { r.push(x); dv.forEach((d) => { r.push(`${x} ${d}`); r.push(`${x}${d}`); }); }); return [...new Set(r)]; };
  const CT = (thuong, chiSoDuoi) => [thuong, chiSoDuoi];
  const TL = (q, a, hinh) => Object.assign({ q: "Tự luận, làm ra giấy · " + q, a }, hinh ? { hinh } : {});

  /* ===== Bộ vẽ đồ thị quãng đường – thời gian =====
     o: { tMax, sMax, buocT, buocS, dvT, dvS, duong: [{ pts: [[t, s], …], mau, nhan }], giong: [[t, s], …] (kẻ đường gióng nét đứt) } */
  const DT = (o) => {
    const MAU = "#3a2f26", XAM = "#d9cfc4", W = 340, H = 250, x0 = 52, y0 = 206, rw = 262, rh = 176;
    const X = (t) => x0 + (t / o.tMax) * rw, Y = (s) => y0 - (s / o.sMax) * rh;
    const tx = (x, y, s, an, fs, c, fw) => `<text x="${x}" y="${y}" font-size="${fs || 12}" font-weight="${fw || 600}" fill="${c || MAU}" text-anchor="${an || "middle"}" dominant-baseline="middle">${s}</text>`;
    let g = "";
    for (let t = 0; t <= o.tMax + 1e-9; t += o.buocT) { g += `<line x1="${X(t)}" y1="${y0}" x2="${X(t)}" y2="${Y(o.sMax)}" stroke="${XAM}" stroke-width="1"/>` + tx(X(t), y0 + 14, String(t).replace(".", ",")); }
    for (let s = 0; s <= o.sMax + 1e-9; s += o.buocS) { g += `<line x1="${x0}" y1="${Y(s)}" x2="${X(o.tMax)}" y2="${Y(s)}" stroke="${XAM}" stroke-width="1"/>` + (s ? tx(x0 - 8, Y(s), String(s), "end") : ""); }
    g += `<line x1="${x0}" y1="${y0}" x2="${X(o.tMax) + 16}" y2="${y0}" stroke="${MAU}" stroke-width="2"/><polygon points="${X(o.tMax) + 22},${y0} ${X(o.tMax) + 13},${y0 - 4} ${X(o.tMax) + 13},${y0 + 4}" fill="${MAU}"/>`;
    g += `<line x1="${x0}" y1="${y0}" x2="${x0}" y2="${Y(o.sMax) - 16}" stroke="${MAU}" stroke-width="2"/><polygon points="${x0},${Y(o.sMax) - 22} ${x0 - 4},${Y(o.sMax) - 13} ${x0 + 4},${Y(o.sMax) - 13}" fill="${MAU}"/>`;
    g += tx(X(o.tMax) + 22, y0 + 31, `t (${o.dvT})`, "end", 12, MAU, 700) + tx(x0 + 8, Y(o.sMax) - 22, `s (${o.dvS})`, "start", 12, MAU, 700);
    (o.giong || []).forEach(([t, s]) => { g += `<line x1="${X(t)}" y1="${y0}" x2="${X(t)}" y2="${Y(s)}" stroke="#9a8f85" stroke-width="1.4" stroke-dasharray="5 4"/><line x1="${x0}" y1="${Y(s)}" x2="${X(t)}" y2="${Y(s)}" stroke="#9a8f85" stroke-width="1.4" stroke-dasharray="5 4"/>`; });
    o.duong.forEach((d) => {
      const c = d.mau || "#d9463b";
      g += `<polyline points="${d.pts.map(([t, s]) => `${X(t)},${Y(s)}`).join(" ")}" fill="none" stroke="${c}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>`;
      d.pts.forEach(([t, s]) => { g += `<circle cx="${X(t)}" cy="${Y(s)}" r="4" fill="${c}"/>`; });
      if (d.nhan) { const [t, s] = d.pts[d.pts.length - 1]; g += tx(X(t) - 6, Y(s) - 14, d.nhan, "end", 13, c, 800); }
    });
    return `<svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg" style="width:100%;max-width:${W}px;display:block;margin:0 auto;font-family:inherit">${g}</svg>`;
  };
  const DO = "#d9463b", XANH = "#1d6fa5";
  const H_XE_DAP = DT({ tMax: 10, sMax: 50, buocT: 2, buocS: 10, dvT: "s", dvS: "m", duong: [{ pts: [[0, 0], [10, 50]] }], giong: [[10, 50]] });
  const H_O_TO = DT({ tMax: 5, sMax: 120, buocT: 1, buocS: 30, dvT: "h", dvS: "km", duong: [{ pts: [[0, 0], [2, 60], [3, 60], [5, 120]] }], giong: [[2, 60], [3, 60], [5, 120]] });
  const H_HAI_XE = DT({ tMax: 4, sMax: 160, buocT: 1, buocS: 40, dvT: "h", dvS: "km", duong: [{ pts: [[0, 0], [4, 160]], mau: DO, nhan: "xe A" }, { pts: [[0, 0], [4, 80]], mau: XANH, nhan: "xe B" }] });
  const H_DI_BO = DT({ tMax: 30, sMax: 2000, buocT: 5, buocS: 500, dvT: "min", dvS: "m", duong: [{ pts: [[0, 0], [15, 1000], [20, 1000], [30, 2000]] }], giong: [[15, 1000], [20, 1000], [30, 2000]] });

  const SGK = "KHTN 7, Bài 7 (tr. 40–44) và Bài 8–11 (tr. 45–59)";

  /* =====================================================================
     Chủ nhật 20/12 · Bài 1: hoá trị là gì, lập công thức; tốc độ là gì, đổi đơn vị
     ===================================================================== */
  window.KIM_GIANG["on-khtn-2012-1"] = {
    mon: "khtn",
    ngay: "2026-12-20",
    tieuDe: "Ôn thi KHTN · Bài 1 · Hoá trị là gì và lập công thức hoá học thế nào; tốc độ là gì và đổi đơn vị ra sao",
    sgk: SGK,
    motCau: "Hoá trị cho biết một nguyên tử liên kết được với bao nhiêu nguyên tử khác; biết hoá trị là viết được công thức hoá học mà không phải học thuộc. Tốc độ cho biết mỗi giây hoặc mỗi giờ vật đi được bao xa; biết hai trong ba đại lượng s, v, t là tính được đại lượng còn lại. Bài này giảng lại hai ý gốc đó từ đầu.",
    phan: [
      {
        ten: "Hoá học · Vì sao nước là H₂O mà không phải HO hay H₃O?",
        doan: [
          "Mỗi nguyên tử có một khả năng liên kết nhất định, giống như mỗi người có một số bàn tay để nắm tay người khác. Nguyên tử H chỉ có một 'tay'. Nguyên tử O có hai 'tay'. Muốn mọi tay đều được nắm, một O phải nắm hai H. Vì thế phân tử nước có 2 H và 1 O, viết là H₂O.",
          "Con số chỉ khả năng liên kết đó gọi là hoá trị, viết bằng chữ số La Mã: I, II, III, IV, V, VI. Người ta lấy H làm mốc hoá trị I. Nguyên tử nào liên kết được với bao nhiêu nguyên tử H thì có hoá trị bấy nhiêu.",
          "Nói theo cách của sách: trong chất cộng hoá trị, hoá trị của một nguyên tố bằng số cặp electron mà nguyên tử của nó dùng chung với nguyên tử khác. H dùng chung 1 cặp nên hoá trị I. O dùng chung 2 cặp nên hoá trị II.",
        ],
        kn: [
          { ten: "HCl", de: "Một Cl liên kết với một H.", vd: "Cl có hoá trị I." },
          { ten: "H₂O", de: "Một O liên kết với hai H.", vd: "O có hoá trị II. Từ đây O cũng được dùng làm mốc thứ hai." },
          { ten: "NH₃", de: "Một N liên kết với ba H.", vd: "N có hoá trị III." },
          { ten: "CH₄", de: "Một C liên kết với bốn H.", vd: "C có hoá trị IV." },
        ],
        hop: { nhan: "Chất không có H thì sao?", chu: "Dùng mốc O hoá trị II. Trong CO₂, một C liên kết với hai O, mỗi O cần 2 'tay', nên C phải có 4 'tay': hoá trị IV. Trong SO₂, S cũng có hoá trị IV. Một nguyên tố có thể có vài hoá trị khác nhau tuỳ hợp chất, ví dụ S có hoá trị II trong H₂S, IV trong SO₂, VI trong SO₃." },
      },
      {
        ten: "Hoá học · Quy tắc hoá trị nói gì?",
        doan: [
          "Trong một phân tử, tổng số 'tay' của bên này phải bằng tổng số 'tay' của bên kia, không tay nào bị thừa. Với hợp chất hai nguyên tố AxBy, A có hoá trị a và B có hoá trị b, điều đó viết thành: x · a = y · b. Sách phát biểu: tích của chỉ số và hoá trị của nguyên tố này bằng tích của chỉ số và hoá trị của nguyên tố kia.",
          "Kiểm tra với nước H₂O: bên H có 2 · I = 2, bên O có 1 · II = 2. Hai bên bằng nhau nên công thức đúng. Thử với HO: 1 · I = 1 nhưng 1 · II = 2, không bằng nhau, nên HO sai.",
          "Chỉ số là con số nhỏ viết ở chân bên phải kí hiệu, cho biết phân tử có mấy nguyên tử của nguyên tố đó. Chỉ số 1 thì không viết.",
        ],
        hop: { nhan: "Đề hay hỏi kiểu này", chu: "'Trong H₂S, so sánh tích chỉ số và hoá trị của H với tích chỉ số và hoá trị của S.' Trả lời: bằng nhau, vì 2 · I = 1 · II. Đây chỉ là quy tắc hoá trị viết bằng lời." },
      },
      {
        ten: "Hoá học · Lập công thức hoá học khi biết hoá trị",
        doan: [
          "Đề cho hai nguyên tố và hoá trị của chúng, hỏi công thức. Kim làm đúng bốn bước dưới đây, bài nào cũng vậy. Ví dụ xuyên suốt: hợp chất của Al (hoá trị III) và O (hoá trị II).",
        ],
        buoc: [
          { so: 1, ten: "Viết công thức dạng chung", de: "Đặt chỉ số là x và y.", vd: "AlxOy." },
          { so: 2, ten: "Viết quy tắc hoá trị", de: "Chỉ số nhân hoá trị của từng nguyên tố.", vd: "x · III = y · II." },
          { so: 3, ten: "Lập tỉ lệ rồi rút gọn", de: "x : y = b : a, tức lấy chéo hoá trị, rồi rút gọn về tỉ lệ tối giản.", vd: "x : y = II : III = 2 : 3. Chọn x = 2, y = 3." },
          { so: 4, ten: "Viết công thức và thử lại", de: "Thay chỉ số vào, kiểm tra hai tích có bằng nhau không.", vd: "Al₂O₃. Thử lại: 2 · III = 3 · II = 6." },
        ],
        hop: { nhan: "Bước rút gọn rất hay quên", chu: "S (VI) và O (II): lấy chéo được S₂O₆, tỉ lệ 2 : 6 rút gọn thành 1 : 3, công thức đúng là SO₃. C (IV) và O (II): C₂O₄ rút gọn thành CO₂. Hai nguyên tố cùng hoá trị thì chỉ số đều là 1: Mg (II) và O (II) cho MgO." },
      },
      {
        ten: "Vật lí · Tốc độ là gì, vì sao phải lấy quãng đường chia thời gian?",
        doan: [
          "Bạn An chạy 100 m hết 20 s, bạn Bình chạy 90 m hết 15 s. Hai bạn chạy quãng đường khác nhau trong thời gian khác nhau nên chưa so được ngay. Cách công bằng là hỏi: mỗi giây mỗi bạn chạy được mấy mét? An: 100 : 20 = 5 m mỗi giây. Bình: 90 : 15 = 6 m mỗi giây. Bình nhanh hơn.",
          "Số mét đi được trong mỗi giây chính là tốc độ, kí hiệu v. Tốc độ cho biết mức độ nhanh hay chậm của chuyển động. Công thức: v = s : t, trong đó s là quãng đường, t là thời gian đi hết quãng đường đó.",
          "Từ một công thức suy ra hai công thức còn lại: s = v · t và t = s : v. Kim vẽ tam giác, s ở trên, v và t ở dưới. Che đại lượng cần tìm: hai đại lượng còn lại nằm ngang hàng thì nhân, nằm trên dưới thì chia.",
        ],
        kn: [
          { ten: "Ý nghĩa của một con số tốc độ", de: "Đề hay hỏi 'tốc độ 10 m/s cho biết điều gì'.", vd: "Cứ mỗi giây vật đi được 10 m." },
          { ten: "Hai cách so sánh nhanh chậm", de: "Cùng quãng đường thì ai mất ít thời gian hơn là nhanh hơn. Cùng thời gian thì ai đi được xa hơn là nhanh hơn.", vd: "Cùng chạy 60 m, An hết 10 s, Bình hết 12 s: An nhanh hơn." },
        ],
      },
      {
        ten: "Vật lí · Đơn vị tốc độ và vì sao 1 m/s = 3,6 km/h",
        doan: [
          "Đơn vị tốc độ ghép từ đơn vị độ dài và đơn vị thời gian. Quãng đường đo bằng mét, thời gian đo bằng giây thì tốc độ có đơn vị m/s. Quãng đường đo bằng km, thời gian đo bằng giờ thì tốc độ có đơn vị km/h. Hai đơn vị này dùng nhiều nhất ở Việt Nam.",
          "1 m/s nghĩa là mỗi giây đi 1 m. Một giờ có 3600 giây nên một giờ đi được 3600 m, tức 3,6 km. Vậy 1 m/s = 3,6 km/h. Đổi m/s sang km/h thì nhân 3,6. Đổi km/h sang m/s thì chia 3,6.",
          "Muốn so sánh hoặc sắp xếp nhiều tốc độ, Kim đổi tất cả về cùng một đơn vị rồi mới so. Trong lúc tính, thời gian phải khớp với đơn vị tốc độ: tốc độ tính bằng km/h thì thời gian tính bằng giờ, tốc độ tính bằng m/s thì thời gian tính bằng giây.",
        ],
        kn: [
          { ten: "km/h sang m/s", de: "Chia 3,6.", vd: "36 km/h = 10 m/s; 54 km/h = 15 m/s; 72 km/h = 20 m/s." },
          { ten: "m/s sang km/h", de: "Nhân 3,6.", vd: "5 m/s = 18 km/h; 25 m/s = 90 km/h." },
        ],
        hop: { nhan: "Quên con số 3,6 thì làm sao?", chu: "Tự đổi lại từ đầu: 36 km/h = 36 000 m : 3600 s = 10 m/s. Chỉ cần nhớ một cặp '36 km/h = 10 m/s' là suy ra được mọi cặp khác." },
      },
    ],
    doiChieu: [
      ["Hoá trị", "Con số cho biết khả năng liên kết của nguyên tử, viết bằng số La Mã"],
      ["Quy tắc hoá trị", "x · a = y · b"],
      ["Chỉ số", "Số nguyên tử của nguyên tố trong phân tử, viết ở chân kí hiệu"],
      ["Tốc độ", "Quãng đường đi được trong một đơn vị thời gian, v = s : t"],
      ["1 m/s", "3,6 km/h"],
    ],
    meo: "Hoá: viết AxBy, viết x · a = y · b, lấy chéo, rút gọn, thử lại. Lí: ghi s, v, t ra nháp, đổi đơn vị cho khớp rồi mới thay vào công thức.",
    tuKiemTra: [
      TL("Lập công thức hoá học của hợp chất tạo bởi P (hoá trị V) và O (hoá trị II). Trình bày đủ các bước.", "Công thức dạng chung: PxOy. Theo quy tắc hoá trị: x · V = y · II. Suy ra x : y = II : V = 2 : 5. Chọn x = 2, y = 5. Công thức: P₂O₅. Thử lại: 2 · V = 5 · II = 10."),
      TL("Bạn An chạy 100 m hết 16 s, bạn Bình chạy 150 m hết 25 s. Bạn nào chạy nhanh hơn?", "Tốc độ của An: v = 100 : 16 = 6,25 m/s. Tốc độ của Bình: v = 150 : 25 = 6 m/s. Vì 6,25 m/s lớn hơn 6 m/s nên An chạy nhanh hơn. Bài thi cần ghi đủ công thức, phép tính, đơn vị và câu kết luận."),
    ],
    luyen: {
      phut: 15,
      tieuDe: "Bộ 1 · 15 phút · Hoá trị và tốc độ: phần gốc",
      cau: [
        TN("Khái niệm hoá trị", "Trong chất cộng hoá trị, hoá trị của một nguyên tố được xác định bằng:", ["Số cặp electron mà nguyên tử của nguyên tố đó dùng chung với nguyên tử khác", "Số proton trong hạt nhân nguyên tử", "Số lớp electron của nguyên tử", "Khối lượng nguyên tử tính theo amu"], "Hoá trị nói về khả năng liên kết. Mỗi cặp electron dùng chung là một liên kết, nên số cặp dùng chung chính là hoá trị."),
        TN("Xác định hoá trị", "Trong phân tử NH₃, một nguyên tử N liên kết với ba nguyên tử H. Hoá trị của N trong hợp chất này là:", ["III", "I", "II", "IV"], "H có hoá trị I. Một N liên kết với ba H nên N có hoá trị III."),
        DS("Quy tắc hoá trị", "Trong phân tử H₂S, tích của chỉ số và hoá trị của H bằng tích của chỉ số và hoá trị của S.", true, "Bên H: 2 · I = 2. Bên S: 1 · II = 2. Hai tích bằng nhau, đúng với quy tắc hoá trị."),
        DI("Lập công thức", "Lập công thức hoá học của hợp chất tạo bởi Al (hoá trị III) và O (hoá trị II). Gõ chỉ số bằng số thường, ví dụ H2O.", CT("Al2O3", "Al₂O₃"), "x · III = y · II nên x : y = 2 : 3. Công thức Al₂O₃. Thử lại: 2 · III = 3 · II = 6.", "Ví dụ: H2O"),
        TN("Đơn vị tốc độ", "Đơn vị nào dưới đây KHÔNG phải là đơn vị của tốc độ?", ["km · h", "m/s", "km/h", "cm/s"], "Tốc độ là quãng đường chia cho thời gian nên đơn vị có dạng độ dài / thời gian. km · h là độ dài nhân thời gian."),
        DI("Tính tốc độ", "Kim đi bộ 300 m hết 250 s. Tốc độ của Kim là bao nhiêu m/s? (ghi số)", SO("1,2", "m/s"), "v = s : t = 300 : 250 = 1,2 m/s.", "Ví dụ: 2,5"),
        DS("Đổi đơn vị", "Tốc độ 54 km/h lớn hơn tốc độ 16 m/s.", false, "Đổi về cùng đơn vị: 54 : 3,6 = 15 m/s, nhỏ hơn 16 m/s. Không được so 54 với 16 khi đơn vị còn khác nhau."),
        TN("Sắp xếp tốc độ", "Xe đạp chạy 15 km/h, một người chạy 5 m/s, xe máy chạy 36 km/h, con chim bay 12 m/s. Thứ tự tốc độ tăng dần là:", ["Xe đạp, người chạy, xe máy, con chim", "Người chạy, con chim, xe đạp, xe máy", "Xe đạp, xe máy, người chạy, con chim", "Người chạy, xe đạp, con chim, xe máy"], "Đổi hết sang km/h: người chạy 5 × 3,6 = 18 km/h; con chim 12 × 3,6 = 43,2 km/h. Thứ tự: 15, 18, 36, 43,2 km/h."),
      ],
    },
  };

  /* =====================================================================
     Chủ nhật 20/12 · Bài 2: tính ngược hoá trị, khối lượng phân tử; tính s, t; đo tốc độ
     ===================================================================== */
  window.KIM_GIANG["on-khtn-2012-2"] = {
    mon: "khtn",
    ngay: "2026-12-20",
    tieuDe: "Ôn thi KHTN · Bài 2 · Tính hoá trị từ công thức, khối lượng phân tử; tính quãng đường, thời gian và cách đo tốc độ",
    sgk: SGK,
    motCau: "Bài 1 đi từ hoá trị ra công thức. Bài này đi chiều ngược lại: đề cho công thức, hỏi hoá trị, hỏi công thức nói lên điều gì, hỏi phân tử nặng bao nhiêu. Phần Lí cũng đổi chiều: cho tốc độ, hỏi quãng đường hoặc thời gian, rồi đến cách người ta đo tốc độ trong phòng thí nghiệm và trên đường.",
    phan: [
      {
        ten: "Hoá học · Cho công thức, tính hoá trị thế nào?",
        doan: [
          "Vẫn chỉ một công thức x · a = y · b. Ở bài 1, x và y là ẩn. Ở đây chỉ số đã có sẵn trong công thức, ẩn là hoá trị.",
          "Ví dụ: tính hoá trị của Fe trong Fe₂O₃, biết O hoá trị II. Gọi hoá trị của Fe là a. Theo quy tắc hoá trị: 2 · a = 3 · II = 6, nên a = III. Sắt trong hợp chất này có hoá trị III.",
          "Ví dụ khác: hoá trị của N trong N₂O₅. 2 · a = 5 · II = 10, nên a = V.",
        ],
        kn: [
          { ten: "CO và CO₂", de: "Cùng là C với O nhưng hoá trị của C khác nhau.", vd: "CO: 1 · a = 1 · II nên C hoá trị II. CO₂: 1 · a = 2 · II nên C hoá trị IV." },
          { ten: "Kiểm tra một công thức đúng hay sai", de: "Tính hai tích rồi so sánh.", vd: "CaCl với Ca (II), Cl (I): 1 · II khác 1 · I nên sai. Công thức đúng là CaCl₂." },
        ],
      },
      {
        ten: "Hoá học · Một công thức hoá học cho biết những gì?",
        doan: [
          "Nhìn vào một công thức, Kim đọc được ba điều: chất do những nguyên tố nào tạo nên, mỗi phân tử có mấy nguyên tử của từng nguyên tố, và khối lượng phân tử là bao nhiêu.",
          "Ví dụ CaCO₃: chất do ba nguyên tố Ca, C, O tạo nên; một phân tử có 1 nguyên tử Ca, 1 nguyên tử C, 3 nguyên tử O. Chỉ số 3 đứng ngay sau O nên chỉ thuộc về O.",
          "Đơn chất chỉ có một nguyên tố, công thức thường là kí hiệu kèm chỉ số: khí oxygen O₂, khí hydrogen H₂, khí nitrogen N₂. Kim loại như sắt, đồng thì công thức trùng với kí hiệu: Fe, Cu.",
        ],
      },
      {
        ten: "Hoá học · Khối lượng phân tử tính thế nào?",
        doan: [
          "Khối lượng phân tử bằng tổng khối lượng của tất cả nguyên tử trong phân tử, đơn vị amu. Nguyên tố nào có chỉ số thì lấy khối lượng nguyên tử nhân với chỉ số trước rồi mới cộng.",
        ],
        kn: [
          { ten: "H₂O", de: "2 nguyên tử H và 1 nguyên tử O.", vd: "2 · 1 + 16 = 18 amu." },
          { ten: "CO₂", de: "1 nguyên tử C và 2 nguyên tử O.", vd: "12 + 2 · 16 = 44 amu." },
          { ten: "CuSO₄", de: "1 Cu, 1 S, 4 O.", vd: "64 + 32 + 4 · 16 = 160 amu. Lỗi hay gặp: quên nhân 4, ra 112." },
        ],
        hop: { nhan: "Khối lượng nguyên tử hay dùng", chu: "H = 1; C = 12; N = 14; O = 16; Na = 23; Mg = 24; Al = 27; S = 32; Cl = 35,5; K = 39; Ca = 40; Fe = 56; Cu = 64. Đề thi thường cho sẵn những số này." },
      },
      {
        ten: "Vật lí · Tính quãng đường và thời gian, vì sao hay sai ở bước đổi đơn vị?",
        doan: [
          "s = v · t và t = s : v. Phép tính thì dễ. Điểm thường mất ở chỗ thời gian và tốc độ không cùng hệ đơn vị.",
          "Tốc độ tính bằng km/h thì thời gian phải tính bằng giờ. Đổi phút ra giờ bằng cách chia 60: 30 phút = 0,5 h; 15 phút = 0,25 h; 45 phút = 0,75 h; 20 phút = 1/3 h. Một giờ 30 phút là 1,5 h, không phải 1,3 h.",
          "Tốc độ tính bằng m/s thì quãng đường phải tính bằng mét và thời gian tính bằng giây: 1,2 km = 1200 m; 5 phút = 300 s.",
        ],
        kn: [
          { ten: "Tính quãng đường", de: "Ô tô chạy 60 km/h trong 1 giờ 30 phút.", vd: "t = 1,5 h; s = 60 × 1,5 = 90 km." },
          { ten: "Tính thời gian", de: "Đạp xe 4 m/s trên quãng đường 1,2 km.", vd: "s = 1200 m; t = 1200 : 4 = 300 s = 5 phút." },
          { ten: "Bài hỏi giờ đến nơi", de: "Tính tốc độ từ đoạn đã đi, rồi tính thời gian cho đoạn còn lại.", vd: "Đi 16 km hết 20 phút thì tốc độ 48 km/h. Còn 8 km nữa cần 8 : 48 = 1/6 h = 10 phút." },
        ],
      },
      {
        ten: "Vật lí · Người ta đo tốc độ bằng cách nào?",
        doan: [
          "Không có dụng cụ nào trong phòng thí nghiệm của trường đo thẳng ra tốc độ. Muốn có tốc độ phải đo hai đại lượng là quãng đường và thời gian, rồi tính v = s : t.",
          "Cách thứ nhất dùng thước và đồng hồ bấm giây: đo quãng đường bằng thước, bấm đồng hồ lúc vật xuất phát và lúc vật về đích. Cách này phụ thuộc tay người bấm nên kém chính xác khi vật chạy nhanh. Vì vậy thường đo ba lần rồi lấy giá trị trung bình.",
          "Cách thứ hai dùng cổng quang điện nối với đồng hồ đo thời gian hiện số. Vật đi qua cổng thứ nhất thì đồng hồ tự chạy, qua cổng thứ hai thì đồng hồ tự dừng. Không phụ thuộc tay bấm nên chính xác hơn, hợp với vật nhỏ chuyển động nhanh như viên bi.",
          "Thiết bị bắn tốc độ trên đường làm đúng việc đó: camera ghi lại thời gian ô tô chạy giữa hai vạch mốc đã biết khoảng cách, máy tính ra v = s : t rồi so với tốc độ giới hạn. Tốc kế gắn trên xe máy, ô tô thì cho người lái biết tốc độ ngay lúc đó.",
        ],
        kn: [
          { ten: "Bài camera bắn tốc độ", de: "Hai vạch mốc cách nhau 5 m, ô tô đi hết 0,25 s, giới hạn 60 km/h.", vd: "v = 5 : 0,25 = 20 m/s = 72 km/h. Lớn hơn 60 km/h nên ô tô vượt quá tốc độ." },
          { ten: "Bài hỏi thời gian tối thiểu", de: "Hai vạch cách nhau 6 m, giới hạn 54 km/h. Xe đi giữa hai vạch ít nhất bao lâu thì không vượt?", vd: "54 km/h = 15 m/s; t = 6 : 15 = 0,4 s. Đi nhanh hơn 0,4 s là vượt tốc độ." },
        ],
      },
    ],
    doiChieu: [
      ["Khối lượng phân tử", "Tổng khối lượng các nguyên tử trong phân tử, đơn vị amu"],
      ["s = v · t", "Quãng đường = tốc độ × thời gian"],
      ["t = s : v", "Thời gian = quãng đường : tốc độ"],
      ["Tốc kế", "Dụng cụ trên xe cho biết tốc độ ngay lúc đó"],
      ["Cổng quang điện", "Bộ phận bật, tắt đồng hồ hiện số khi vật đi qua"],
    ],
    meo: "Tính hoá trị: chỉ số đã có sẵn, thay vào x · a = y · b. Khối lượng phân tử: nhân chỉ số trước, cộng sau. Bài tốc độ: đổi phút ra giờ bằng cách chia 60.",
    tuKiemTra: [
      TL("Tính hoá trị của C trong CH₄ và trong CO₂. Nêu nhận xét.", "CH₄: gọi hoá trị của C là a, ta có 1 · a = 4 · I nên a = IV. CO₂: 1 · a = 2 · II nên a = IV. Nhận xét: trong cả hai hợp chất C đều có hoá trị IV."),
      TL("Một xe máy chạy với tốc độ 45 km/h trong 20 phút, sau đó chạy với tốc độ 30 km/h trong 30 phút. Tính tổng quãng đường xe đã đi.", "Đổi: 20 phút = 1/3 h; 30 phút = 0,5 h. Đoạn một: s₁ = 45 × 1/3 = 15 km. Đoạn hai: s₂ = 30 × 0,5 = 15 km. Tổng quãng đường: s = 15 + 15 = 30 km."),
    ],
    luyen: {
      phut: 15,
      tieuDe: "Bộ 2 · 15 phút · Tính hoá trị, khối lượng phân tử; quãng đường, thời gian, đo tốc độ",
      cau: [
        TN("Tính hoá trị", "Trong hợp chất Fe₂O₃ (O hoá trị II), hoá trị của Fe là:", ["III", "II", "VI", "I"], "2 · a = 3 · II = 6 nên a = III."),
        DI("Lập công thức", "Lập công thức hoá học của hợp chất tạo bởi S (hoá trị VI) và O (hoá trị II). Nhớ rút gọn. Gõ chỉ số bằng số thường.", CT("SO3", "SO₃"), "x · VI = y · II nên x : y = 2 : 6 = 1 : 3. Công thức SO₃. Thử lại: 1 · VI = 3 · II.", "Ví dụ: CO2"),
        TN("Khối lượng phân tử", "Khối lượng phân tử của copper(II) sulfate CuSO₄ là: (Cu = 64, S = 32, O = 16)", ["160 amu", "112 amu", "144 amu", "96 amu"], "64 + 32 + 4 · 16 = 160 amu. Ra 112 là quên nhân chỉ số 4 của O."),
        DS("Kiểm tra công thức", "Biết Ca có hoá trị II và Cl có hoá trị I. Công thức CaCl thoả mãn quy tắc hoá trị.", false, "CaCl cho 1 · II = 2 và 1 · I = 1, hai tích không bằng nhau. Công thức đúng là CaCl₂."),
        TN("Tính quãng đường", "Ô tô chạy với tốc độ 60 km/h trong 1 giờ 30 phút. Quãng đường đi được là:", ["90 km", "78 km", "40 km", "9000 km"], "1 giờ 30 phút = 1,5 h; s = 60 × 1,5 = 90 km. Kết quả 78 km là do lấy 1 giờ 30 phút = 1,3 h."),
        DI("Tính thời gian", "Kim đạp xe với tốc độ 4 m/s trên quãng đường 1,2 km. Kim đi hết bao nhiêu phút? (ghi số)", SO("5", "phút", "phut", "min", "p"), "1,2 km = 1200 m; t = 1200 : 4 = 300 s = 5 phút.", "Ví dụ: 12"),
        TN("Thiết bị bắn tốc độ", "Camera của thiết bị bắn tốc độ ghi được ô tô chạy giữa hai vạch mốc cách nhau 5 m hết 0,25 s. Đoạn đường giới hạn 60 km/h. Kết luận nào đúng?", ["Ô tô chạy 20 m/s, tức 72 km/h, vượt quá giới hạn", "Ô tô chạy 20 m/s, tức 20 km/h, không vượt giới hạn", "Ô tô chạy 1,25 m/s, không vượt giới hạn", "Ô tô chạy 20 m/s, tức khoảng 5,6 km/h, không vượt giới hạn"], "v = 5 : 0,25 = 20 m/s. Đổi sang km/h thì nhân 3,6 được 72 km/h, lớn hơn 60 km/h."),
        TN("Thời gian tối thiểu", "Trên đoạn đường giới hạn 54 km/h, thiết bị bắn tốc độ dùng hai vạch mốc cách nhau 6 m. Xe không vượt quá tốc độ nếu thời gian đi giữa hai vạch ít nhất là:", ["0,4 s", "Khoảng 0,11 s", "2,5 s", "9 s"], "54 km/h = 15 m/s. t = s : v = 6 : 15 = 0,4 s. Lấy 6 : 54 ra 0,11 là chưa đổi km/h sang m/s."),
      ],
    },
  };

  /* =====================================================================
     Thứ Hai 21/12 · Bài 3: phần trăm khối lượng, tìm công thức; đồ thị quãng đường – thời gian
     ===================================================================== */
  window.KIM_GIANG["on-khtn-2112-1"] = {
    mon: "khtn",
    ngay: "2026-12-21",
    tieuDe: "Ôn thi KHTN · Bài 3 · Phần trăm khối lượng và tìm công thức hoá học; vẽ và đọc đồ thị quãng đường – thời gian",
    sgk: SGK,
    motCau: "Hai nội dung này thường nằm ở phần tự luận của đề. Phần trăm khối lượng trả lời câu hỏi: trong phân tử, mỗi nguyên tố chiếm bao nhiêu phần khối lượng. Đồ thị quãng đường – thời gian kể lại cả chuyến đi bằng một đường vẽ: lúc nào đi nhanh, lúc nào đi chậm, lúc nào dừng.",
    phan: [
      {
        ten: "Hoá học · Phần trăm khối lượng của một nguyên tố là gì?",
        doan: [
          "Phân tử nước H₂O nặng 18 amu. Trong 18 amu đó, hai nguyên tử H góp 2 amu, một nguyên tử O góp 16 amu. Vậy O chiếm 16 phần trong 18 phần, tức 16 : 18 ≈ 88,9% khối lượng. H chiếm phần còn lại, 11,1%.",
          "Cách tính chung: phần trăm khối lượng của nguyên tố = (chỉ số × khối lượng nguyên tử của nguyên tố đó) : khối lượng phân tử × 100%. Nói gọn là lấy phần chia cho tổng.",
          "Tổng phần trăm của tất cả nguyên tố trong hợp chất luôn bằng 100%. Với hợp chất hai nguyên tố, tính xong một nguyên tố thì lấy 100% trừ đi là ra nguyên tố kia.",
        ],
        buoc: [
          { so: 1, ten: "Tính khối lượng phân tử", de: "Nhân chỉ số trước, cộng sau.", vd: "SO₂: 32 + 2 · 16 = 64 amu." },
          { so: 2, ten: "Tính phần của nguyên tố cần hỏi", de: "Chỉ số nhân khối lượng nguyên tử.", vd: "Phần của O: 2 · 16 = 32 amu." },
          { so: 3, ten: "Chia cho khối lượng phân tử", de: "Nhân 100% để ra phần trăm.", vd: "%O = 32 : 64 × 100% = 50%." },
          { so: 4, ten: "Nguyên tố còn lại", de: "Lấy 100% trừ đi.", vd: "%S = 100% − 50% = 50%." },
        ],
        hop: { nhan: "Lỗi hay gặp", chu: "Quên nhân chỉ số. Trong SO₂ nếu chỉ lấy 16 : 64 thì ra 25%, sai. Phải lấy 2 · 16 = 32 rồi mới chia." },
      },
      {
        ten: "Hoá học · Cho phần trăm và khối lượng phân tử, tìm công thức thế nào?",
        doan: [
          "Đây là bài đi ngược. Đề cho khối lượng phân tử và phần trăm của một nguyên tố, hỏi công thức. Kim tìm xem mỗi nguyên tố góp bao nhiêu amu, rồi đổi số amu đó ra số nguyên tử.",
          "Ví dụ hay gặp trong đề: hợp chất FexOy có khối lượng phân tử 160 amu, trong đó Fe chiếm 70% khối lượng. Tìm công thức. (Fe = 56, O = 16)",
        ],
        buoc: [
          { so: 1, ten: "Khối lượng của Fe trong phân tử", de: "Khối lượng phân tử nhân phần trăm.", vd: "160 × 70% = 112 amu." },
          { so: 2, ten: "Số nguyên tử Fe", de: "Chia cho khối lượng một nguyên tử Fe.", vd: "x = 112 : 56 = 2." },
          { so: 3, ten: "Khối lượng của O", de: "Lấy phần còn lại.", vd: "160 − 112 = 48 amu." },
          { so: 4, ten: "Số nguyên tử O", de: "Chia cho khối lượng một nguyên tử O.", vd: "y = 48 : 16 = 3. Công thức Fe₂O₃." },
        ],
      },
      {
        ten: "Vật lí · Đồ thị quãng đường – thời gian vẽ thế nào?",
        doan: [
          "Trục nằm ngang ghi thời gian t, trục thẳng đứng ghi quãng đường s. Mỗi cặp số (thời gian, quãng đường đã đi tính từ lúc xuất phát) là một điểm. Nối các điểm lại được đồ thị.",
          "Ví dụ ở hình dưới: bạn A đi bộ từ nhà ra công viên. Trong 15 phút đầu đi được 1000 m, dừng lại 5 phút, rồi đi tiếp 1000 m trong 10 phút cuối. Bảng số liệu: lúc 0 phút đi được 0 m; lúc 15 phút đi được 1000 m; lúc 20 phút vẫn 1000 m; lúc 30 phút đi được 2000 m.",
          "Vật chuyển động với tốc độ không đổi thì đồ thị là một đoạn thẳng nằm nghiêng. Vật đứng yên thì thời gian vẫn trôi mà quãng đường không tăng, đồ thị là một đoạn nằm ngang.",
        ],
        hinh: H_DI_BO,
      },
      {
        ten: "Vật lí · Đọc đồ thị: tìm quãng đường, thời gian và tốc độ",
        doan: [
          "Tìm quãng đường tại một thời điểm: từ thời điểm đó trên trục ngang gióng thẳng lên gặp đồ thị, rồi gióng ngang sang trục đứng. Tìm thời điểm khi biết quãng đường thì gióng theo chiều ngược lại.",
          "Tìm tốc độ trên một đoạn: lấy quãng đường đi được trong đoạn đó chia cho thời gian của đoạn đó. Quãng đường đi được trong một đoạn bằng số đọc ở cuối đoạn trừ số đọc ở đầu đoạn.",
          "Đường nào dốc hơn thì tốc độ lớn hơn, vì cùng một khoảng thời gian mà quãng đường tăng nhiều hơn.",
        ],
        kn: [
          { ten: "15 phút đầu của bạn A", de: "Đi được 1000 m trong 15 phút.", vd: "v = 1000 : 15 ≈ 66,7 m/min." },
          { ten: "Từ phút 15 đến phút 20", de: "Đồ thị nằm ngang.", vd: "Bạn A đứng yên, tốc độ bằng 0." },
          { ten: "10 phút cuối", de: "Quãng đường tăng từ 1000 m lên 2000 m, tức đi thêm 1000 m.", vd: "v = 1000 : 10 = 100 m/min. Nhanh hơn đoạn đầu, đúng với việc đoạn này dốc hơn." },
        ],
        hop: { nhan: "Lỗi hay gặp", chu: "Tính tốc độ của đoạn sau mà lấy cả quãng đường từ lúc xuất phát. Ở 10 phút cuối, nếu lấy 2000 : 10 thì sai, vì trong 10 phút đó bạn A chỉ đi thêm 1000 m." },
      },
    ],
    doiChieu: [
      ["Phần trăm khối lượng", "Phần của nguyên tố chia cho khối lượng cả phân tử, nhân 100%"],
      ["Đoạn thẳng nằm nghiêng", "Vật chuyển động với tốc độ không đổi"],
      ["Đoạn nằm ngang", "Vật đứng yên"],
      ["Đường dốc hơn", "Tốc độ lớn hơn"],
    ],
    meo: "Phần trăm: phần chia cho tổng, nhớ nhân chỉ số. Tìm công thức: ra amu trước, ra số nguyên tử sau. Đồ thị: dốc hơn là nhanh hơn, nằm ngang là đứng yên, tốc độ từng đoạn tính bằng hiệu quãng đường chia hiệu thời gian.",
    tuKiemTra: [
      TL("Hợp chất X tạo bởi C và H, có khối lượng phân tử 16 amu, trong đó C chiếm 75% khối lượng. Xác định công thức hoá học của X. (C = 12, H = 1)", "Khối lượng của C trong phân tử: 16 × 75% = 12 amu, ứng với 12 : 12 = 1 nguyên tử C. Khối lượng của H: 16 − 12 = 4 amu, ứng với 4 : 1 = 4 nguyên tử H. Công thức của X là CH₄."),
      TL("Dựa vào đồ thị của một ô tô ở hình dưới: a) Mô tả chuyển động của ô tô trong 5 giờ. b) Tính tốc độ của ô tô trong 2 giờ đầu và trong 2 giờ cuối.", "a) Trong 2 giờ đầu ô tô đi được 60 km. Từ giờ thứ 2 đến giờ thứ 3 ô tô dừng lại. Từ giờ thứ 3 đến giờ thứ 5 ô tô đi tiếp 60 km nữa, tổng cộng 120 km. b) Hai giờ đầu: v = 60 : 2 = 30 km/h. Hai giờ cuối: quãng đường đi thêm là 120 − 60 = 60 km, v = 60 : 2 = 30 km/h.", H_O_TO),
    ],
    luyen: {
      phut: 15,
      tieuDe: "Bộ 3 · 15 phút · Phần trăm khối lượng, tìm công thức; đồ thị quãng đường – thời gian",
      cau: [
        TN("Phần trăm khối lượng", "Phần trăm khối lượng của O trong SO₂ là bao nhiêu? (S = 32, O = 16)", ["50%", "25%", "33,3%", "66,7%"], "Khối lượng phân tử: 32 + 2 · 16 = 64 amu. Phần của O là 2 · 16 = 32. %O = 32 : 64 = 50%. Ra 25% là quên nhân chỉ số 2."),
        DI("Phần trăm khối lượng", "Đá vôi có thành phần chính là CaCO₃. Ca chiếm bao nhiêu phần trăm khối lượng của CaCO₃? (Ca = 40, C = 12, O = 16). Ghi số.", ["40", "40%", "40 %"], "Khối lượng phân tử: 40 + 12 + 3 · 16 = 100 amu. %Ca = 40 : 100 = 40%.", "Ví dụ: 25"),
        TN("Tìm công thức", "Hợp chất FexOy có khối lượng phân tử 160 amu, trong đó Fe chiếm 70% khối lượng. Công thức của hợp chất là: (Fe = 56, O = 16)", ["Fe₂O₃", "FeO", "Fe₃O₄", "FeO₂"], "Khối lượng Fe: 160 × 70% = 112 amu, tức 112 : 56 = 2 nguyên tử Fe. Khối lượng O: 160 − 112 = 48 amu, tức 48 : 16 = 3 nguyên tử O. Công thức Fe₂O₃."),
        DS("Phần trăm khối lượng", "Trong nước H₂O, oxygen chiếm khoảng 88,9% khối lượng. (H = 1, O = 16)", true, "Khối lượng phân tử: 2 · 1 + 16 = 18 amu. %O = 16 : 18 × 100% ≈ 88,9%."),
        DS("Đọc đồ thị", "Hình trên là đồ thị quãng đường – thời gian của một người đi xe đạp. Từ giây thứ 4 đến giây thứ 6, người đó đi được 30 m.", false, "Tốc độ là 50 : 10 = 5 m/s. Từ giây thứ 4 đến giây thứ 6 là 2 giây, đi được 5 × 2 = 10 m. Con số 30 m là quãng đường tính từ lúc xuất phát đến giây thứ 6.", H_XE_DAP),
        DI("Đoạn nằm ngang", "Hình trên là đồ thị quãng đường – thời gian của một ô tô. Ô tô dừng lại nghỉ trong bao nhiêu giờ? (ghi số)", SO("1", "h", "giờ", "gio", "tiếng"), "Từ giờ thứ 2 đến giờ thứ 3 đồ thị nằm ngang, quãng đường vẫn là 60 km. Ô tô đứng yên trong 3 − 2 = 1 giờ.", "Ví dụ: 2", H_O_TO),
        TN("Tốc độ từng đoạn", "Vẫn đồ thị của ô tô đó. Tốc độ của ô tô trong 2 giờ đầu là:", ["30 km/h", "60 km/h", "24 km/h", "20 km/h"], "Trong 2 giờ đầu ô tô đi được 60 km nên v = 60 : 2 = 30 km/h. Kết quả 24 km/h là tốc độ tính cho cả 5 giờ.", H_O_TO),
        TN("So sánh hai đường", "Hình trên là đồ thị quãng đường – thời gian của xe A và xe B cùng xuất phát. Nhận xét nào đúng?", ["Xe A nhanh hơn vì trong cùng 4 giờ xe A đi được quãng đường dài hơn", "Xe B nhanh hơn vì đường của xe B nằm thấp hơn", "Hai xe nhanh như nhau vì cùng đi trong 4 giờ", "Không so sánh được vì hai đường không cắt nhau"], "Sau 4 giờ xe A đi 160 km (40 km/h), xe B đi 80 km (20 km/h). Đường nào dốc hơn thì tốc độ lớn hơn.", H_HAI_XE),
      ],
    },
  };

  /* =====================================================================
     Thứ Hai 21/12 · Bài 4: tổng ôn và tốc độ với an toàn giao thông
     ===================================================================== */
  window.KIM_GIANG["on-khtn-2112-2"] = {
    mon: "khtn",
    ngay: "2026-12-21",
    tieuDe: "Ôn thi KHTN · Bài 4 · Tổng ôn trước ngày thi: các dạng hoá trị, tốc độ trên cả quãng đường, tốc độ và an toàn giao thông",
    sgk: SGK,
    motCau: "Bài cuối gom lại các dạng đã học thành một bảng để Kim nhận ra dạng ngay khi đọc đề, giảng thêm hai nội dung còn lại của chương Tốc độ (tốc độ trên cả quãng đường và an toàn giao thông), rồi làm một đề thử.",
    phan: [
      {
        ten: "Hoá học · Bốn dạng bài của Bài 7 và cách nhận ra từng dạng",
        doan: [
          "Đọc đề xong, Kim tự hỏi: đề cho gì, hỏi gì. Bốn dạng dưới đây phủ gần hết các câu về hoá trị và công thức hoá học trong đề thi.",
        ],
        kn: [
          { ten: "Dạng 1 · Cho công thức, hỏi hoá trị", de: "Thay chỉ số vào x · a = y · b, tìm a.", vd: "N₂O₅: 2 · a = 5 · II nên N có hoá trị V." },
          { ten: "Dạng 2 · Cho hoá trị, hỏi công thức", de: "Viết AxBy, lấy chéo hoá trị, rút gọn, thử lại.", vd: "Al (III) và S (II): Al₂S₃ vì 2 · III = 3 · II." },
          { ten: "Dạng 3 · Cho công thức, hỏi phần trăm khối lượng", de: "Phần của nguyên tố chia cho khối lượng phân tử.", vd: "NH₃: 17 amu; %H = 3 : 17 ≈ 17,6%; %N ≈ 82,4%." },
          { ten: "Dạng 4 · Cho phần trăm và khối lượng phân tử, hỏi công thức", de: "Tính số amu của từng nguyên tố, rồi chia cho khối lượng nguyên tử.", vd: "S và O, 80 amu, S chiếm 40%: S góp 32 amu (1 nguyên tử), O góp 48 amu (3 nguyên tử). Công thức SO₃." },
        ],
        hop: { nhan: "Ba chỗ dễ mất điểm", chu: "Viết hoá trị bằng số thường thay vì số La Mã. Quên rút gọn chỉ số. Quên nhân chỉ số khi tính khối lượng phân tử." },
      },
      {
        ten: "Vật lí · Tốc độ trên cả quãng đường tính thế nào?",
        doan: [
          "Khi chuyến đi có nhiều đoạn với tốc độ khác nhau, tốc độ trên cả quãng đường bằng tổng quãng đường chia cho tổng thời gian. Không được cộng hai tốc độ rồi chia đôi.",
          "Ví dụ: xe đạp lên một con dốc dài 3 km với tốc độ 10 km/h, rồi xuống dốc 3 km với tốc độ 30 km/h. Thời gian lên dốc: 3 : 10 = 0,3 h. Thời gian xuống dốc: 3 : 30 = 0,1 h. Tổng quãng đường 6 km, tổng thời gian 0,4 h. Tốc độ trên cả quãng đường: 6 : 0,4 = 15 km/h.",
          "Nếu lấy (10 + 30) : 2 = 20 km/h thì sai. Lí do: xe mất nhiều thời gian ở đoạn chậm hơn, nên tốc độ chung nghiêng về phía tốc độ chậm.",
        ],
      },
      {
        ten: "Vật lí · Vì sao tốc độ càng lớn càng nguy hiểm?",
        doan: [
          "Khi người lái thấy vật cản và đạp phanh, xe không dừng ngay mà còn đi thêm một quãng. Tốc độ càng lớn thì quãng đường đi thêm càng dài, người lái càng ít thời gian để xử lí. Khi va chạm, tốc độ càng cao thì hậu quả càng nặng.",
          "Vì vậy luật quy định tốc độ giới hạn cho từng loại xe và từng loại đường. Khi trời mưa, đường trơn, ma sát giữa bánh xe và mặt đường giảm, xe cần quãng đường dài hơn mới dừng được. Biển báo trên đường cao tốc do đó ghi tốc độ tối đa khi trời mưa thấp hơn khi trời khô.",
          "Luật cũng quy định khoảng cách an toàn với xe chạy phía trước, tốc độ càng lớn thì khoảng cách càng phải dài. Ví dụ xe chạy 100 km/h phải giữ khoảng cách tối thiểu 70 m. Biển báo khoảng cách trên đường cao tốc giúp người lái ước lượng khoảng cách này.",
        ],
      },
      {
        ten: "Vật lí · Quy tắc 3 giây dùng thế nào?",
        doan: [
          "Quy tắc 3 giây giúp ước lượng nhanh khoảng cách an toàn: khoảng cách an toàn (m) = tốc độ (m/s) × 3 (s). Nói cách khác, khoảng cách an toàn là quãng đường xe đi được trong 3 giây.",
          "Tốc độ trong đề thường cho bằng km/h. Kim phải đổi sang m/s trước, rồi mới nhân 3.",
        ],
        kn: [
          { ten: "Xe chạy 54 km/h", de: "Đổi sang m/s rồi nhân 3.", vd: "54 km/h = 15 m/s; khoảng cách an toàn 15 × 3 = 45 m." },
          { ten: "Xe chạy 90 km/h", de: "Đổi sang m/s rồi nhân 3.", vd: "90 km/h = 25 m/s; khoảng cách an toàn 25 × 3 = 75 m." },
        ],
        hop: { nhan: "Lỗi hay gặp", chu: "Lấy thẳng số km/h nhân 3. Ví dụ 72 × 3 = 216 là sai; phải đổi 72 km/h = 20 m/s rồi mới nhân, ra 60 m." },
      },
      {
        ten: "Trước khi nộp bài, Kim soát lại những gì?",
        doan: [
          "Phần Hoá: hoá trị viết bằng số La Mã; chỉ số đã rút gọn; khối lượng phân tử đã nhân đủ chỉ số; phần trăm của các nguyên tố cộng lại bằng 100%.",
          "Phần Lí: mỗi đáp số có đơn vị; thời gian đã đổi cho khớp với đơn vị tốc độ; kết quả hợp lí với đời thường (người đi bộ khoảng 1,5 m/s, xe đạp khoảng 4 m/s, xe máy trong phố khoảng 40 km/h, ô tô trên cao tốc khoảng 100 km/h).",
          "Câu tự luận viết đủ bốn dòng: tóm tắt đề, công thức, thay số và tính, câu kết luận.",
        ],
      },
    ],
    doiChieu: [
      ["Tốc độ trên cả quãng đường", "Tổng quãng đường : tổng thời gian"],
      ["Khoảng cách an toàn", "Khoảng cách tối thiểu phải giữ với xe phía trước"],
      ["Quy tắc 3 giây", "Khoảng cách an toàn (m) = tốc độ (m/s) × 3"],
    ],
    meo: "Đọc đề, gọi tên dạng trước khi tính. Bài nhiều đoạn đường: tổng quãng đường chia tổng thời gian. Quy tắc 3 giây: đổi sang m/s trước.",
    tuKiemTra: [
      TL("Tính phần trăm khối lượng của mỗi nguyên tố trong SO₃. (S = 32, O = 16)", "Khối lượng phân tử: 32 + 3 · 16 = 80 amu. %S = 32 : 80 × 100% = 40%. %O = 100% − 40% = 60%."),
      TL("Một xe máy đi đoạn đường đầu dài 20 km hết 30 phút, đoạn đường sau dài 10 km hết 30 phút. Tính tốc độ của xe trên từng đoạn và trên cả quãng đường.", "Đổi 30 phút = 0,5 h. Đoạn đầu: v₁ = 20 : 0,5 = 40 km/h. Đoạn sau: v₂ = 10 : 0,5 = 20 km/h. Cả quãng đường: s = 20 + 10 = 30 km; t = 0,5 + 0,5 = 1 h; v = 30 : 1 = 30 km/h."),
      TL("Giải thích vì sao trên đường cao tốc, tốc độ tối đa cho phép khi trời mưa thấp hơn khi trời khô.", "Khi trời mưa mặt đường trơn, ma sát giữa bánh xe và mặt đường giảm, nên từ lúc phanh đến lúc dừng hẳn xe đi thêm một quãng dài hơn. Tầm nhìn của người lái cũng kém hơn. Phải giảm tốc độ để kịp dừng xe khi gặp tình huống bất ngờ."),
    ],
    luyen: {
      phut: 15,
      tieuDe: "Bộ 4 · 15 phút · Đề thử: hoá trị và tốc độ",
      cau: [
        TN("Tính hoá trị", "Hoá trị của N trong hợp chất N₂O₅ (O hoá trị II) là:", ["V", "II", "III", "X"], "2 · a = 5 · II = 10 nên a = V."),
        DI("Lập công thức", "Lập công thức hoá học của hợp chất tạo bởi Al (hoá trị III) và S (hoá trị II). Gõ chỉ số bằng số thường.", CT("Al2S3", "Al₂S₃"), "x · III = y · II nên x : y = 2 : 3. Công thức Al₂S₃. Thử lại: 2 · III = 3 · II = 6.", "Ví dụ: Na2O"),
        TN("Tìm công thức", "Hợp chất Y tạo bởi S và O, có khối lượng phân tử 80 amu, trong đó S chiếm 40% khối lượng. Công thức của Y là: (S = 32, O = 16)", ["SO₃", "SO₂", "S₂O", "SO"], "Khối lượng S: 80 × 40% = 32 amu, tức 1 nguyên tử S. Khối lượng O: 80 − 32 = 48 amu, tức 48 : 16 = 3 nguyên tử O. Công thức SO₃."),
        DS("Phần trăm khối lượng", "Trong ammonia NH₃, hydrogen chiếm khoảng 5,9% khối lượng. (N = 14, H = 1)", false, "Khối lượng phân tử: 14 + 3 · 1 = 17 amu. %H = 3 : 17 × 100% ≈ 17,6%. Con số 5,9% là do lấy 1 : 17, quên nhân chỉ số 3."),
        TN("Tốc độ trên cả quãng đường", "Kim đạp xe 1,2 km đầu hết 6 phút, rồi 0,6 km tiếp theo hết 4 phút. Tốc độ của Kim tính trên cả quãng đường là:", ["3 m/s", "Khoảng 2,9 m/s", "0,18 m/s", "180 m/s"], "Tổng quãng đường 1800 m, tổng thời gian 10 phút = 600 s. v = 1800 : 600 = 3 m/s. Cộng hai tốc độ (3,33 và 2,5) rồi chia đôi ra 2,9 là sai cách."),
        TN("Giờ đến nơi", "Xe buýt chạy từ bến A đến bến B dài 24 km với tốc độ không đổi. Xe xuất phát lúc 6 h 30 min. Lúc 6 h 50 min xe còn cách bến B 8 km. Xe đến bến B lúc:", ["7 h 00 min", "7 h 10 min", "6 h 58 min", "7 h 20 min"], "Trong 20 phút xe đi được 24 − 8 = 16 km, tức tốc độ 48 km/h. Còn 8 km cần 8 : 48 = 1/6 h = 10 phút. Xe đến nơi lúc 7 h 00 min."),
        TN("Quy tắc 3 giây", "Một ô tô chạy với tốc độ 72 km/h. Theo quy tắc 3 giây, khoảng cách an toàn với xe phía trước vào khoảng:", ["60 m", "216 m", "24 m", "20 m"], "72 km/h = 20 m/s. Khoảng cách an toàn = 20 × 3 = 60 m. Lấy 72 × 3 = 216 là chưa đổi sang m/s."),
        DI("Đồ thị hai xe", "Hình trên là đồ thị quãng đường – thời gian của xe A và xe B, hai xe xuất phát cùng lúc, cùng chỗ và đi cùng chiều. Sau 3 giờ hai xe cách nhau bao nhiêu km? (ghi số)", SO("60", "km"), "Sau 3 giờ xe A đi được 120 km, xe B đi được 60 km. Hai xe cách nhau 120 − 60 = 60 km.", "Ví dụ: 25", H_HAI_XE),
      ],
    },
  };
})();

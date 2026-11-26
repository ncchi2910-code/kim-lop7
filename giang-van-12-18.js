/* MẸ GIẢNG VĂN — tuần 14 (07/12 và 10/12/2026): Viết bài văn biểu cảm về con người hoặc sự việc (Bài 4, tr. 98–101).
   Cùng khuôn với giang-van-on.js: phần giảng đặt thành câu hỏi "vì sao", bài luyện 20 phút có chấm,
   có câu sx (sắp xếp câu thành đoạn, sai chỗ nào giải thích chỗ đó). Trong câu tn, đáp án đúng đặt đầu (dung: 0), app tự đảo khi hiện.
   Các đoạn văn mẫu trong file là đoạn tự soạn, không trích từ sách.
   Thêm vào index.html:  <script src="giang-van-12-18.js"></script>  (sau giang-van-on.js). */
(() => {
  window.KIM_GIANG = window.KIM_GIANG || {};
  const TN = (cd, q, a, gt) => ({ loai: "tn", cd, q, a, dung: 0, gt });

  /* ===== Thứ Hai 07/12 · Bài văn biểu cảm: hiểu kiểu bài và lập dàn ý ===== */
  window.KIM_GIANG["van-bieu-cam-1207"] = {
    mon: "van", ngay: "2026-12-07",
    tieuDe: "Mẹ giảng Văn · Bài văn biểu cảm khác bài kể chuyện ở đâu, và vì sao vẫn phải có kể, có tả",
    sgk: "Ngữ văn 7 tập 1, Bài 4, Viết bài văn biểu cảm về con người hoặc sự việc (tr. 98–101)",
    motCau: "Bài kể chuyện trả lời câu hỏi 'chuyện gì đã xảy ra'. Bài biểu cảm trả lời câu hỏi 'em cảm thấy thế nào và vì sao'. Người đọc không thể tin một tình cảm chỉ được nói suông, nên người viết phải đưa ra vài chi tiết thật rồi mới nói cảm xúc của mình về chi tiết đó. Cứ mỗi chi tiết đi kèm một cảm xúc là bài đi đúng hướng.",
    phan: [
      { ten: "Vì sao viết 'em rất yêu bà' mười lần vẫn chưa phải bài văn biểu cảm hay?",
        doan: [
          "Câu 'em rất yêu bà' chỉ báo tin rằng có tình cảm. Người đọc chưa thấy tình cảm ấy từ đâu ra nên không rung động. Tình cảm phải có chỗ bám: một dáng ngồi, một câu nói, một việc bà đã làm.",
          "So hai cách viết. Cách một: 'Bà rất thương em. Em rất yêu bà.' Cách hai: 'Những tối mất điện, bà ngồi quạt cho em đến khi em ngủ. Sau này em mới biết tay bà mỏi lắm, và mỗi lần nghĩ lại em thấy thương bà vô cùng.' Cách hai có một việc cụ thể, rồi có cảm xúc của người viết về việc ấy. Đó là biểu cảm.",
        ],
        kn: [
          { ten: "Kể và tả là chỗ dựa", de: "Chỉ kể, tả vừa đủ để người đọc hình dung: một hai câu cho mỗi chi tiết.", vd: "Một câu tả mái tóc bà, một câu kể bà quạt cho em ngủ." },
          { ten: "Cảm xúc là phần chính", de: "Sau mỗi chi tiết phải có câu nói em nghĩ gì, thấy gì.", vd: "Em thấy lòng bình yên. Em thương bà. Em tự nhủ sẽ chăm học hơn." },
        ],
        hop: { nhan: "Dấu hiệu bài bị lạc sang kể chuyện", chu: "Đọc lại thân bài, nếu ba bốn câu liền chỉ có 'rồi… sau đó… tiếp theo…' mà không có câu nào nói về cảm xúc, suy nghĩ của mình thì bài đang thành bài kể." } },
      { ten: "Vì sao bài biểu cảm xưng 'em' hoặc 'tôi'?",
        doan: [
          "Vì tình cảm là của chính người viết. Xưng 'em', 'tôi' thì mới nói trực tiếp được 'em nhớ', 'em thương', 'em tiếc'. Ngôi thứ nhất cũng làm lời văn chân thật, như đang tâm sự.",
          "Có hai cách bộc lộ cảm xúc, nên dùng xen kẽ. Trực tiếp: gọi tên cảm xúc (yêu, nhớ, thương, biết ơn, xúc động). Gián tiếp: để cảm xúc hiện ra qua hình ảnh, qua hành động của mình (em chạy ra ôm bà thật chặt).",
        ] },
      { ten: "Ba phần của bài văn, mỗi phần làm việc gì?",
        doan: ["Dàn ý giúp Kim khỏi viết lan man. Mỗi phần trả lời một câu hỏi của người đọc."],
        buoc: [
          { so: 1, ten: "Mở bài: viết về ai, việc gì, tình cảm chung ra sao", de: "Giới thiệu người hoặc sự việc và nêu ấn tượng, cảm xúc bao trùm. Hai đến bốn câu.", vd: "Trong gia đình, người em gần gũi nhất là bà nội. Cứ nghĩ đến bà, em lại thấy lòng ấm áp." },
          { so: 2, ten: "Thân bài: những điều gì làm em có tình cảm ấy", de: "Hai hoặc ba đoạn. Mỗi đoạn một khía cạnh: vài nét về người hoặc việc, rồi cảm xúc, suy nghĩ của em. Với sự việc: đi theo trình tự diễn biến, mỗi chặng một cảm xúc.", vd: "Đoạn 1: dáng vẻ của bà và cảm giác thân thương. Đoạn 2: kỉ niệm bà quạt cho em ngủ và lòng biết ơn. Đoạn 3: bà dạy em điều gì và em nghĩ gì." },
          { so: 3, ten: "Kết bài: tình cảm ấy đọng lại thành điều gì", de: "Khẳng định lại tình cảm, nêu mong ước hoặc điều tự hứa. Không kể thêm chuyện mới.", vd: "Em mong bà luôn khoẻ mạnh. Em sẽ dành nhiều thời gian hơn để trò chuyện với bà." },
        ] },
    ],
    doiChieu: [
      ["Bài kể chuyện", "Trọng tâm là sự việc: chuyện gì xảy ra, kết thúc thế nào"],
      ["Bài biểu cảm", "Trọng tâm là tình cảm, suy nghĩ của người viết"],
      ["Kể, tả trong bài biểu cảm", "Chỗ dựa cho cảm xúc, viết vừa đủ"],
      ["Mở bài", "Giới thiệu đối tượng và cảm xúc chung"],
      ["Thân bài", "Mỗi đoạn: chi tiết cụ thể rồi cảm xúc, suy nghĩ"],
      ["Kết bài", "Khẳng định tình cảm, mong ước, lời tự hứa"],
    ],
    meo: "Viết xong mỗi đoạn thân bài, Kim tìm trong đoạn một câu có chi tiết thật và một câu có chữ 'em thấy', 'em nghĩ', 'em thương' hay tương tự. Thiếu một trong hai thì viết thêm.",
    tuKiemTra: [
      { q: "Vì sao bài biểu cảm vẫn cần kể và tả?", a: "Vì cảm xúc cần chỗ bám. Có chi tiết cụ thể thì người đọc mới hiểu tình cảm từ đâu ra và tin là thật. Nhưng kể tả chỉ vừa đủ, không lấn phần cảm xúc." },
      { q: "Câu 'Sau đó cả lớp xếp hàng ra sân' là kể hay biểu cảm? Sửa thế nào cho có cảm xúc?", a: "Là câu kể. Thêm cảm xúc: 'Lúc cả lớp xếp hàng ra sân, em hồi hộp đến mức tim đập thình thịch.'" },
      { q: "Kết bài có nên kể thêm một kỉ niệm mới không?", a: "Không. Kết bài để khép lại: khẳng định tình cảm, nêu mong ước hoặc lời tự hứa." },
    ],
    luyen: { phut: 20, tieuDe: "Luyện 20 phút · Nhận ra câu biểu cảm, xếp dàn ý và xếp đoạn văn", cau: [
      TN("Kiểu bài biểu cảm", "Mục đích chính của bài văn biểu cảm về một người thân là:", ["Bày tỏ tình cảm, suy nghĩ của em về người đó", "Kể lại toàn bộ cuộc đời người đó", "Tả thật kĩ ngoại hình người đó", "Thuyết phục người đọc yêu quý người đó"], "Biểu cảm là bộc lộ tình cảm của chính người viết. Kể, tả chỉ để làm nền."),
      TN("Câu kể và câu biểu cảm", "Câu nào bộc lộ cảm xúc trực tiếp?", ["Nhìn đôi bàn tay chai sần của mẹ, em thương mẹ vô cùng.", "Mẹ em năm nay bốn mươi tuổi.", "Sáng nào mẹ cũng dậy từ năm giờ.", "Mẹ đi chợ rồi về nấu cơm."], "Câu này có chi tiết (bàn tay chai sần) và gọi tên cảm xúc (thương). Ba câu kia chỉ kể, tả."),
      TN("Câu kể và câu biểu cảm", "Câu nào bộc lộ cảm xúc gián tiếp, qua hành động?", ["Vừa thấy bố ở cổng trường, em chạy ào ra ôm chầm lấy bố.", "Em rất yêu bố.", "Bố em là kĩ sư xây dựng.", "Bố đi công tác ba tháng."], "Không có từ gọi tên cảm xúc, nhưng hành động chạy ào ra ôm chầm cho thấy nỗi nhớ và niềm vui."),
      { loai: "sx", cd: "Xếp dàn ý bài biểu cảm", q: "Xếp 6 ý sau thành dàn ý cho bài văn biểu cảm về bà nội. Chạm từng ý theo thứ tự Kim sẽ viết.",
        gt: "Mở bài giới thiệu và nêu cảm xúc chung; thân bài đi từ dáng vẻ bên ngoài, đến kỉ niệm cụ thể, đến điều sâu hơn là bài học bà dạy; kết bài khẳng định tình cảm rồi mới đến mong ước, lời hứa.",
        cau: [
          { c: "Giới thiệu bà nội và tình cảm chung: bà là người em gần gũi, yêu thương nhất.", v: "mở bài: người đọc cần biết em viết về ai và tình cảm chung trước tiên" },
          { c: "Vài nét về dáng vẻ của bà (mái tóc, đôi tay, giọng nói) và cảm giác thân thương mỗi khi ở bên bà.", v: "thân bài 1: bắt đầu từ điều dễ thấy nhất là dáng vẻ bên ngoài" },
          { c: "Kỉ niệm nhớ nhất: những tối bà quạt cho em ngủ, và lòng biết ơn của em.", v: "thân bài 2: sau dáng vẻ là một kỉ niệm cụ thể kèm cảm xúc" },
          { c: "Điều bà dạy em về cách sống, và suy nghĩ của em khi lớn hơn mới hiểu.", v: "thân bài 3: ý sâu nhất để sau cùng, khi người đọc đã biết bà là người thế nào" },
          { c: "Khẳng định lại: tình thương của bà là điều quý giá em luôn mang theo.", v: "kết bài, câu đầu: gom lại tình cảm đã nói ở thân bài" },
          { c: "Mong bà khoẻ mạnh, tự hứa sẽ dành thời gian trò chuyện với bà nhiều hơn.", v: "kết bài, câu cuối: mong ước và lời hứa luôn đứng sau cùng" },
        ] },
      { loai: "sx", cd: "Xếp đoạn: biểu cảm về bà", q: "Xếp 7 câu sau thành một đoạn thân bài biểu cảm về bà. Chạm từng câu theo thứ tự hợp lí.",
        gt: "Đoạn đi theo trình tự: nêu người và tình cảm → tả vài nét → kể một kỉ niệm → cảm xúc lúc ấy → suy nghĩ khi lớn hơn → tình cảm bây giờ → mong ước. Kể tả đi trước làm chỗ dựa, cảm xúc và suy nghĩ đi sau.",
        cau: [
          { c: "Trong gia đình, người em thương nhất là bà nội.", v: "câu mở đoạn: nêu người được nói tới và tình cảm chung" },
          { c: "Bà năm nay đã ngoài bảy mươi, lưng hơi còng, mái tóc bạc trắng.", v: "tả vài nét để người đọc hình dung ra bà, đứng ngay sau câu mở" },
          { c: "Em nhớ nhất những tối mất điện, bà ngồi quạt cho em bằng chiếc quạt nan và kể chuyện ngày xưa.", v: "kỉ niệm cụ thể: đây là chỗ dựa cho các cảm xúc phía sau" },
          { c: "Tiếng quạt đều đều và giọng kể chậm rãi của bà khiến em thấy lòng bình yên lạ.", v: "cảm xúc lúc ấy: phải đứng sau câu kể kỉ niệm vì nó nói về tiếng quạt, giọng kể vừa nhắc" },
          { c: "Lớn hơn một chút, em mới hiểu bà đã cố thức quạt cho em dù tay rất mỏi.", v: "suy nghĩ khi lớn hơn: có cụm 'lớn hơn một chút' nên đứng sau cảm xúc thuở bé" },
          { c: "Mỗi lần nghĩ đến điều đó, em vừa thương bà vừa thấy mình cần quan tâm đến bà nhiều hơn.", v: "tình cảm bây giờ: 'điều đó' chỉ việc bà cố thức quạt ở câu trước" },
          { c: "Em mong bà luôn khoẻ mạnh để em được nghe bà kể chuyện thật lâu nữa.", v: "câu kết đoạn: mong ước luôn đứng cuối" },
        ] },
      TN("Bố cục bài biểu cảm", "Phần nào của bài nêu mong ước và lời tự hứa của người viết?", ["Kết bài", "Mở bài", "Đoạn đầu thân bài", "Nhan đề"], "Kết bài khép lại bằng việc khẳng định tình cảm, nêu mong ước, lời hứa."),
      TN("Kể tả trong bài biểu cảm", "Một đoạn thân bài có năm câu, cả năm câu đều kể 'sau đó… rồi… tiếp theo…'. Đoạn này cần sửa thế nào?", ["Bớt câu kể và thêm câu nêu cảm xúc, suy nghĩ của em về việc được kể", "Kể thêm cho thật đầy đủ", "Thêm lời thoại của các nhân vật", "Chuyển sang ngôi thứ ba"], "Kể chỉ là chỗ dựa. Đoạn biểu cảm phải có câu nói em thấy gì, nghĩ gì."),
      TN("Ngôi kể", "Vì sao bài văn biểu cảm nên xưng 'em' hoặc 'tôi'?", ["Vì tình cảm là của chính người viết, xưng như vậy mới bộc lộ trực tiếp và chân thật", "Vì đề bài nào cũng bắt buộc", "Vì như vậy bài văn dài hơn", "Vì ngôi thứ ba không dùng được trong văn"], "Ngôi thứ nhất cho phép nói thẳng 'em nhớ', 'em thương', lời văn như lời tâm sự."),
    ] },
  };

  /* ===== Thứ Năm 10/12 · Bài văn biểu cảm về một sự việc ===== */
  window.KIM_GIANG["van-bieu-cam-1210"] = {
    mon: "van", ngay: "2026-12-10",
    tieuDe: "Mẹ giảng Văn · Biểu cảm về một sự việc: đi theo diễn biến, và ở mỗi chặng dừng lại để nói lòng mình",
    sgk: "Ngữ văn 7 tập 1, Bài 4, Viết bài văn biểu cảm về con người hoặc sự việc (tr. 98–101)",
    motCau: "Viết về một người thì sắp ý theo từng nét của người ấy. Viết về một sự việc thì sắp ý theo thời gian: trước, trong và sau sự việc. Cảm xúc của Kim cũng đổi theo từng chặng, ví dụ hồi hộp, rồi xúc động, rồi tự hào. Bài hay là bài cho người đọc thấy được sự thay đổi đó.",
    phan: [
      { ten: "Vì sao nên chia sự việc thành ba chặng?",
        doan: [
          "Một sự việc đáng nhớ thường không chỉ có một cảm xúc. Trước buổi biểu diễn Kim lo, lúc đứng trên sân khấu Kim run rồi mạnh dạn dần, lúc nghe vỗ tay Kim vui. Chia chặng giúp Kim không bỏ sót cảm xúc nào và người đọc theo được.",
        ],
        buoc: [
          { so: 1, ten: "Trước sự việc", de: "Hoàn cảnh ngắn gọn và tâm trạng lúc đầu.", vd: "Sáng hôm ấy em dậy sớm hơn mọi ngày, vừa háo hức vừa lo." },
          { so: 2, ten: "Trong sự việc", de: "Chọn một hai khoảnh khắc đáng nhớ nhất, kể ngắn rồi nói cảm xúc.", vd: "Khi cô đọc tên lớp em, em nghe tim mình đập rất rõ." },
          { so: 3, ten: "Sau sự việc", de: "Cảm xúc còn lại và điều em nhận ra.", vd: "Trên đường về em cứ mỉm cười mãi. Em hiểu rằng cố gắng cùng nhau vui hơn cố gắng một mình." },
        ] },
      { ten: "Làm sao để câu kể mang theo cảm xúc?",
        doan: [
          "Không cần tách riêng một câu kể rồi một câu cảm xúc. Kim có thể gắn cảm xúc ngay vào câu kể bằng ba cách dưới đây.",
        ],
        kn: [
          { ten: "Thêm từ chỉ cảm xúc vào câu kể", de: "Từ chỉ tâm trạng đặt cạnh hành động.", vd: "Em bước lên sân khấu. → Em hồi hộp bước lên sân khấu." },
          { ten: "Thêm một hình ảnh so sánh", de: "So sánh giúp người đọc cảm được mức độ.", vd: "Tiếng vỗ tay vang lên. → Tiếng vỗ tay vang lên như một cơn mưa rào làm em nhẹ cả người." },
          { ten: "Thêm suy nghĩ của mình", de: "Một vế câu nói em nghĩ gì lúc đó.", vd: "Các bạn mang sách đến rất nhiều, em không ngờ lớp mình lại quan tâm đến thế." },
        ],
        hop: { nhan: "Sau bài luyện, viết tay", chu: "Kim chọn một sự việc có thật (buổi lễ 20/11, lần quyên góp sách, một trận thi đấu), viết phần thân bài khoảng 12 câu theo ba chặng, rồi gạch chân các từ chỉ cảm xúc. Mỗi chặng phải có ít nhất một từ được gạch." } },
    ],
    doiChieu: [
      ["Biểu cảm về con người", "Sắp ý theo từng nét, từng kỉ niệm về người ấy"],
      ["Biểu cảm về sự việc", "Sắp ý theo thời gian: trước, trong, sau"],
      ["Trước sự việc", "Hoàn cảnh và tâm trạng lúc đầu"],
      ["Trong sự việc", "Khoảnh khắc đáng nhớ và cảm xúc lúc đó"],
      ["Sau sự việc", "Cảm xúc còn lại, điều em nhận ra"],
    ],
    meo: "Trước, trong, sau: mỗi chặng một cảm xúc. Câu kể nào cũng thử thêm một từ chỉ tâm trạng xem có hay hơn không.",
    tuKiemTra: [
      { q: "Thêm cảm xúc vào câu: 'Cô giáo trao cho em tấm giấy khen.'", a: "Ví dụ: 'Khi cô giáo trao tấm giấy khen, em run run đón lấy mà mắt cứ cay cay vì vui.'" },
      { q: "Vì sao nên viết cả cảm xúc lúc đầu, kể cả khi đó là lo lắng hay sợ?", a: "Vì nhờ có lo lắng lúc đầu, người đọc mới thấy niềm vui lúc sau lớn thế nào. Cảm xúc thay đổi làm bài văn thật và có sức lay động." },
    ],
    luyen: { phut: 20, tieuDe: "Luyện 20 phút · Biểu cảm về một sự việc", cau: [
      TN("Biểu cảm về sự việc", "Khi viết bài biểu cảm về một sự việc, thân bài nên sắp xếp theo:", ["Trình tự thời gian: trước, trong và sau sự việc", "Thứ tự bảng chữ cái", "Từ việc ít quan trọng đến việc không liên quan", "Thứ tự ngẫu nhiên"], "Cảm xúc thay đổi theo diễn biến nên đi theo thời gian là dễ theo dõi nhất."),
      TN("Câu kể và câu biểu cảm", "Câu nào đã gắn cảm xúc vào lời kể?", ["Em hồi hộp bước lên sân khấu, hai bàn tay lạnh ngắt.", "Em bước lên sân khấu.", "Sân khấu ở giữa sân trường.", "Tiết mục của lớp em diễn thứ ba."], "Có từ chỉ tâm trạng (hồi hộp) và chi tiết cho thấy cảm xúc (bàn tay lạnh ngắt)."),
      { loai: "sx", cd: "Xếp đoạn: buổi quyên góp sách", q: "Xếp 8 câu sau thành phần thân bài biểu cảm về buổi lớp em quyên góp sách tặng các bạn vùng lũ. Chạm từng câu theo thứ tự hợp lí.",
        gt: "Thứ tự đi theo ba chặng. Trước: cô phát động và nỗi băn khoăn của em. Trong: sáng hôm sau các bạn mang sách đến, em bất ngờ; cả lớp cùng bọc sách, viết thiệp và niềm vui lúc ấy. Sau: thùng sách được chuyển đi, cảm xúc còn lại và điều em nhận ra.",
        cau: [
          { c: "Chiều thứ Sáu, cô chủ nhiệm kể cho cả lớp nghe về những ngôi trường vừa bị lũ cuốn trôi hết sách vở.", v: "trước sự việc: hoàn cảnh mở đầu, có mốc thời gian 'chiều thứ Sáu'" },
          { c: "Nghe cô kể, em thấy thương các bạn nhưng cũng băn khoăn không biết mình giúp được gì.", v: "tâm trạng lúc đầu: phải đứng ngay sau lời kể của cô" },
          { c: "Sáng thứ Hai, vừa bước vào lớp, em đã thấy trên bàn cô một chồng sách cao ngất.", v: "trong sự việc: mốc 'sáng thứ Hai' cho biết đã sang chặng mới" },
          { c: "Em ngạc nhiên và vui vì không ngờ bạn nào cũng nhớ mang sách đến.", v: "cảm xúc về chồng sách vừa nhìn thấy ở câu trước" },
          { c: "Giờ ra chơi, cả lớp xúm lại bọc từng cuốn và viết những tấm thiệp nhỏ kẹp vào trong.", v: "khoảnh khắc đáng nhớ thứ hai, diễn ra sau khi sách đã được mang đến" },
          { c: "Lúc nắn nót viết dòng chữ 'Chúc bạn học tốt', em thấy như mình đang nói chuyện với một người bạn thật.", v: "cảm xúc gắn với việc viết thiệp ở câu trước" },
          { c: "Buổi chiều, thùng sách được chuyển đi, lớp học trở lại bình thường nhưng lòng em vẫn còn ấm áp.", v: "sau sự việc: mốc 'buổi chiều', nêu cảm xúc còn lại" },
          { c: "Em hiểu rằng một việc nhỏ, khi nhiều người cùng làm, có thể mang lại niềm vui lớn cho người khác.", v: "điều em nhận ra: luôn đứng cuối để khép phần thân bài" },
        ] },
      TN("Bộc lộ cảm xúc", "Cách nào KHÔNG giúp câu kể có thêm cảm xúc?", ["Kể thêm thật nhiều việc khác xảy ra hôm đó", "Thêm từ chỉ tâm trạng", "Thêm một hình ảnh so sánh", "Thêm suy nghĩ của mình lúc ấy"], "Kể thêm việc chỉ làm bài dài ra và dễ lạc sang bài kể chuyện."),
      TN("Biểu cảm về sự việc", "Phần 'sau sự việc' trong thân bài nên viết gì?", ["Cảm xúc còn đọng lại và điều em nhận ra", "Giới thiệu sự việc sẽ kể", "Tả thật kĩ địa điểm", "Danh sách những người có mặt"], "Sau sự việc là lúc nhìn lại: còn cảm xúc gì, hiểu thêm điều gì."),
      TN("Bộc lộ cảm xúc", "Câu 'Tiếng vỗ tay vang lên như một cơn mưa rào làm em nhẹ cả người' dùng cách nào để bộc lộ cảm xúc?", ["Dùng hình ảnh so sánh và nêu cảm giác của mình", "Chỉ kể lại sự việc", "Dùng lời thoại", "Liệt kê số liệu"], "Có so sánh (như một cơn mưa rào) và cảm giác của người viết (nhẹ cả người)."),
      TN("Mở bài", "Mở bài nào hợp với bài biểu cảm về buổi quyên góp sách?", ["Trong học kì vừa qua, buổi lớp em quyên góp sách tặng các bạn vùng lũ là kỉ niệm làm em xúc động nhất.", "Lũ lụt là hiện tượng nước sông dâng cao tràn vào đồng ruộng, làng mạc.", "Lớp em có bốn mươi hai bạn, trong đó có hai mươi bạn nữ.", "Sách là kho tàng tri thức của nhân loại."], "Mở bài cần giới thiệu sự việc và nêu cảm xúc chung của người viết."),
      TN("Kết bài", "Kết bài nào hợp nhất?", ["Buổi quyên góp ấy đã qua nhưng niềm vui được sẻ chia vẫn ở lại trong em, và em mong lớp mình sẽ còn làm nhiều việc như thế.", "Sau đó chúng em vào học tiết Toán như thường lệ.", "Tóm lại hôm đó có rất nhiều sách.", "Em xin hết."], "Kết bài khẳng định lại cảm xúc và nêu mong ước, không kể thêm việc mới."),
    ] },
  };
})();

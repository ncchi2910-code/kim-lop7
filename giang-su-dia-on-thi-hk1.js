/* ÔN THI SỬ – ĐỊA CUỐI KÌ I — 20/12, 21/12, 22/12/2026 (Kim thi ngày 23/12).
   Soạn theo hai phiếu ôn tập của thầy cô: Lịch sử Bài 5 (Ấn Độ từ thế kỉ IV đến giữa thế kỉ XIX) và
   Địa lí (Bài 6 phần 1 dân cư, tôn giáo châu Á; Bài 7 phần 2 Bắc Á và Đông Á; Bài 9 phần 1 + 2 châu Phi).
   Mỗi ngày có 2 bài: một bài Sử, một bài Địa. Phần giảng của ba ngày giống nhau (là đề cương chuẩn để HỌC THUỘC),
   bài luyện mỗi ngày một kiểu: ngày 1 nhận biết, ngày 2 tự nhớ và gõ lại từ khoá, ngày 3 đề thử.
   Cùng khuôn KIM_GIANG; câu tn đặt đáp án đúng đầu tiên (dung: 0) vì app tự đảo thứ tự.
   Thêm vào index.html:  <script src="giang-su-dia-on-thi-hk1.js"></script>  (sau giang-khtn-on-thi-hk1.js). */
(() => {
  window.KIM_GIANG = window.KIM_GIANG || {};
  const TN = (cd, q, a, gt) => ({ loai: "tn", cd, q, a, dung: 0, gt });
  const DS = (cd, q, dung, gt) => TN(cd + " · đúng/sai", "Nhận định sau đúng hay sai? " + q, dung ? ["Đúng", "Sai"] : ["Sai", "Đúng"], gt);
  /* câu gõ từ khoá: chỉ cần câu trả lời có chứa một trong các cách viết ở dap */
  const DI = (cd, q, dap, gt, goi) => ({ loai: "dien", cd: cd + " · gõ từ khoá", q, dap, gt, chua: true, goi: goi || "Gõ từ khoá" });
  const K = (ten, de, tuKhoa) => ({ ten, de, vd: "Từ khoá: " + tuKhoa });
  const DO = (q, a) => ({ q: "Mẹ dò bài · " + q, a });

  /* ======================================================================
     LỊCH SỬ · BÀI 5 · ẤN ĐỘ TỪ THẾ KỈ IV ĐẾN GIỮA THẾ KỈ XIX
     ====================================================================== */
  const SU_SGK = "Lịch sử 7, Bài 5 (tr. 29–33) · Phiếu ôn tập cuối kì I của thầy cô";
  const SU_MOTCAU = "Đây là đề cương chuẩn của phiếu ôn tập Bài 5, Kim cần HỌC THUỘC. Cách học: đọc to từng mục hai lần, che màn hình lại và tự nói các từ khoá, sau đó làm bài luyện. Đúng từ 10/12 câu trở lên mới tính là thuộc; chưa đạt thì đọc lại mục sai rồi bấm Luyện lại.";
  const SU_PHAN = [
    {
      ten: "Phần I · Câu 1 · Vương triều Gúp-ta",
      kn: [
        K("Thời gian thành lập", "Đầu thế kỉ IV.", "đầu thế kỉ IV"),
        K("Người thành lập", "San-đra Gúp-ta I lên ngôi, lập ra Vương triều Gúp-ta.", "San-đra Gúp-ta I"),
        K("Chính trị", "Lãnh thổ được mở rộng. Đến đầu thế kỉ V, vương triều thống nhất được phần lớn bán đảo Ấn Độ.", "thống nhất phần lớn bán đảo Ấn Độ"),
        K("Kinh tế", "Có những tiến bộ vượt bậc. Nông nghiệp: công cụ bằng sắt được dùng rộng rãi, nhiều công trình thuỷ lợi được xây dựng. Thủ công nghiệp phát triển, sản phẩm đẹp và tinh xảo. Thương nghiệp: buôn bán trong nước được đẩy mạnh, có quan hệ thương mại với A-rập và nhiều nước Đông Nam Á.", "công cụ sắt, thuỷ lợi, buôn bán với A-rập và Đông Nam Á"),
        K("Xã hội", "Đời sống nhân dân ổn định và sung túc hơn các thời trước. Vì vậy thời Gúp-ta được gọi là thời kì hoàng kim của Ấn Độ.", "ổn định, sung túc, thời kì hoàng kim"),
      ],
    },
    {
      ten: "Phần I · Câu 1 · Vương triều Hồi giáo Đê-li",
      kn: [
        K("Thời gian thành lập", "Năm 1206. Từ cuối thế kỉ XII, người Hồi giáo gốc Thổ Nhĩ Kỳ đã xâm nhập và chiếm miền Bắc Ấn Độ.", "năm 1206"),
        K("Người thành lập, nguồn gốc", "Người Hồi giáo gốc Thổ Nhĩ Kỳ.", "Hồi giáo gốc Thổ Nhĩ Kỳ"),
        K("Chính trị", "Nhà vua có quyền hành cao nhất. Đất nước chia thành nhiều khu vực hành chính do các tướng lĩnh Hồi giáo cai quản. Vương triều tiến hành chiến tranh xâm chiếm các tiểu quốc ở Nam Ấn.", "vua quyền cao nhất, tướng lĩnh Hồi giáo cai quản, xâm chiếm Nam Ấn"),
        K("Kinh tế", "Nông nghiệp: nghề trồng lúa giữ vai trò quan trọng, được khuyến khích. Thủ công nghiệp phát triển với kĩ thuật cao hơn trước. Thương nghiệp phát triển, nhiều thành thị và hải cảng lớn ra đời.", "trồng lúa, thủ công nghiệp, thành thị và hải cảng"),
        K("Xã hội", "Người Hồi giáo được hưởng nhiều đặc quyền. Có sự phân biệt sắc tộc và tôn giáo nên mâu thuẫn dân tộc gay gắt, nhiều cuộc đấu tranh của nhân dân bùng nổ.", "phân biệt sắc tộc, tôn giáo; mâu thuẫn gay gắt; đấu tranh"),
      ],
    },
    {
      ten: "Phần I · Câu 1 · Vương triều Mô-gôn",
      kn: [
        K("Thời gian thành lập", "Đầu thế kỉ XVI (năm 1526).", "đầu thế kỉ XVI"),
        K("Người thành lập, nguồn gốc", "Người Hồi giáo tự nhận là dòng dõi Mông Cổ ở Ấn Độ lật đổ Vương triều Đê-li, lập ra Vương triều Mô-gôn.", "dòng dõi Mông Cổ, lật đổ Đê-li"),
        K("Chính trị", "Vua tiêu biểu là A-cơ-ba. Ông cải cách bộ máy nhà nước từ trung ương đến địa phương, chia đất nước thành 15 tỉnh, vua trực tiếp bổ nhiệm quan lại, sửa đổi luật pháp. Các chính sách tích cực làm cho xã hội ổn định.", "A-cơ-ba, cải cách bộ máy, 15 tỉnh, sửa luật"),
        K("Kinh tế", "Nhà nước đo đạc lại ruộng đất, định lại mức thuế, thống nhất hệ thống đo lường. Nông nghiệp trồng thêm nhiều loại cây mới (hồ tiêu, mía, chàm). Thủ công nghiệp và thương nghiệp tiếp tục phát triển, đạt nhiều thành tựu mới.", "đo ruộng đất, định thuế, thống nhất đo lường, cây trồng mới"),
        K("Xã hội", "Xây dựng khối hoà hợp dân tộc, hạn chế sự phân biệt sắc tộc và tôn giáo, hạn chế sự bóc lột của quý tộc với người dân. Sau thời A-cơ-ba, tình trạng chia rẽ và khủng hoảng xuất hiện trở lại.", "hoà hợp dân tộc, hạn chế phân biệt; sau A-cơ-ba chia rẽ, khủng hoảng"),
      ],
      hop: { nhan: "Mẹo nhớ ba mốc", chu: "IV – 1206 – XVI. Gúp-ta do người Ấn lập, là thời hoàng kim. Đê-li do người Hồi giáo gốc Thổ Nhĩ Kỳ lập, xã hội nhiều mâu thuẫn. Mô-gôn do người Hồi giáo gốc Mông Cổ lập, vua A-cơ-ba hoà hợp dân tộc." },
    },
    {
      ten: "Phần I · Câu 2 · Thành tựu văn hoá tiêu biểu",
      kn: [
        K("Tôn giáo", "Đạo Bà La Môn phát triển thành Hin-đu giáo (từ thời Gúp-ta), là tôn giáo thịnh hành ở Ấn Độ đến ngày nay. Phật giáo phân hoá thành hai giáo phái và tiếp tục phát triển. Hồi giáo được du nhập và trở thành tôn giáo lớn từ thời Vương triều Đê-li.", "Hin-đu giáo, Phật giáo, Hồi giáo"),
        K("Chữ viết", "Chữ Phạn đạt đến mức hoàn chỉnh, trở thành ngôn ngữ và văn tự để sáng tác văn học, là nguồn gốc của chữ Hin-đi ngày nay.", "chữ Phạn hoàn chỉnh"),
        K("Văn học", "Phong phú, đa dạng với nhiều thể loại: thơ ca, lịch sử, kịch thơ, truyện thần thoại. Nổi tiếng nhất là Ka-li-đa-sa, tác giả vở kịch Sơ-kun-tơ-la.", "Ka-li-đa-sa, Sơ-kun-tơ-la"),
        K("Kiến trúc, điêu khắc", "Chịu ảnh hưởng sâu sắc của ba tôn giáo lớn: Phật giáo, Hin-đu giáo, Hồi giáo. Công trình tiêu biểu: chùa hang A-gian-ta (Phật giáo), đền Kha-giu-ra-hô (Hin-đu giáo), lăng Ta-giơ Ma-han (Hồi giáo).", "ba tôn giáo; A-gian-ta, Kha-giu-ra-hô, Ta-giơ Ma-han"),
        K("Nhận xét", "Văn hoá Ấn Độ thời phong kiến đạt nhiều thành tựu rực rỡ, được truyền bá ra bên ngoài, ảnh hưởng sâu rộng nhất đến khu vực Đông Nam Á.", "rực rỡ, truyền bá ra ngoài, Đông Nam Á"),
      ],
    },
    {
      ten: "Phần III · Câu 1 · Thành tựu văn hoá Đông Nam Á chịu ảnh hưởng của Ấn Độ",
      doan: [
        "Bài làm mẫu: Văn hoá Ấn Độ thời phong kiến ảnh hưởng đến Đông Nam Á ở nhiều lĩnh vực.",
      ],
      kn: [
        K("Chữ viết", "Nhiều dân tộc Đông Nam Á tạo ra chữ viết riêng trên cơ sở chữ Phạn của Ấn Độ: chữ Chăm cổ, chữ Khơ-me cổ, chữ Thái, chữ Lào.", "chữ Chăm cổ, chữ Khơ-me cổ"),
        K("Tôn giáo", "Phật giáo và Hin-đu giáo được truyền vào và trở thành tôn giáo lớn ở nhiều nước Đông Nam Á.", "Phật giáo, Hin-đu giáo"),
        K("Văn học", "Sử thi Riêm Kê của Cam-pu-chia và Ra-ma-kiên của Thái Lan phỏng theo sử thi Ra-ma-y-a-na của Ấn Độ.", "Riêm Kê, Ra-ma-kiên"),
        K("Kiến trúc, điêu khắc", "Thánh địa Mỹ Sơn (Việt Nam), Ăng-co Vát và Ăng-co Thom (Cam-pu-chia), đền Bô-rô-bu-đua (In-đô-nê-xi-a), Thạt Luổng (Lào).", "Mỹ Sơn, Ăng-co Vát, Bô-rô-bu-đua, Thạt Luổng"),
      ],
    },
    {
      ten: "Phần III · Câu 2 · Giới thiệu một thành tựu văn hoá em ấn tượng nhất",
      doan: [
        "Đoạn mẫu để Kim học theo ý, không cần thuộc từng chữ: Thành tựu văn hoá Ấn Độ thời phong kiến mà em ấn tượng nhất là lăng Ta-giơ Ma-han. Lăng được xây dựng vào thế kỉ XVII, dưới thời Vương triều Mô-gôn, do vua Sa Gia-han xây để tưởng nhớ người vợ đã mất. Công trình làm bằng đá cẩm thạch trắng, có mái vòm lớn ở giữa và bốn tháp cao ở bốn góc, mang đậm phong cách kiến trúc Hồi giáo. Lăng Ta-giơ Ma-han cho thấy tài năng và sự sáng tạo của người Ấn Độ, ngày nay là Di sản văn hoá thế giới và là biểu tượng của đất nước Ấn Độ.",
        "Khung viết dùng được cho mọi thành tựu: tên thành tựu → ra đời khi nào, thuộc vương triều nào → đặc điểm nổi bật → ý nghĩa, vì sao em ấn tượng.",
      ],
    },
  ];
  const SU_DOICHIEU = [
    ["Đầu thế kỉ IV", "Vương triều Gúp-ta thành lập"],
    ["Năm 1206", "Vương triều Hồi giáo Đê-li thành lập"],
    ["Đầu thế kỉ XVI", "Vương triều Mô-gôn thành lập"],
    ["Giữa thế kỉ XIX", "Ấn Độ bị thực dân Anh xâm lược"],
    ["A-cơ-ba", "Vua tiêu biểu của Vương triều Mô-gôn"],
    ["Ka-li-đa-sa", "Tác giả vở kịch Sơ-kun-tơ-la"],
  ];
  const SU_DOBAI = [
    DO("Kim đọc thuộc cột Vương triều Gúp-ta: thời gian, người lập, chính trị, kinh tế, xã hội.", "Đầu thế kỉ IV. San-đra Gúp-ta I. Thống nhất phần lớn bán đảo Ấn Độ vào đầu thế kỉ V. Kinh tế tiến bộ vượt bậc: công cụ sắt, thuỷ lợi, buôn bán với A-rập và Đông Nam Á. Đời sống ổn định, sung túc, được gọi là thời kì hoàng kim."),
    DO("Kim đọc thuộc cột Vương triều Đê-li.", "Năm 1206. Người Hồi giáo gốc Thổ Nhĩ Kỳ. Vua có quyền cao nhất, tướng lĩnh Hồi giáo cai quản các khu vực, xâm chiếm Nam Ấn. Trồng lúa, thủ công nghiệp và thương nghiệp phát triển, nhiều thành thị, hải cảng. Phân biệt sắc tộc, tôn giáo, mâu thuẫn gay gắt, nhiều cuộc đấu tranh."),
    DO("Kim đọc thuộc cột Vương triều Mô-gôn.", "Đầu thế kỉ XVI. Người Hồi giáo tự nhận dòng dõi Mông Cổ lật đổ Đê-li. Vua A-cơ-ba cải cách bộ máy nhà nước, chia 15 tỉnh, sửa luật. Đo lại ruộng đất, định lại thuế, thống nhất đo lường, trồng cây mới. Hoà hợp dân tộc, hạn chế phân biệt sắc tộc và tôn giáo; sau A-cơ-ba chia rẽ, khủng hoảng trở lại."),
    DO("Kim kể năm ý của bảng thành tựu văn hoá: tôn giáo, chữ viết, văn học, kiến trúc – điêu khắc, nhận xét.", "Tôn giáo: Hin-đu giáo, Phật giáo, Hồi giáo. Chữ viết: chữ Phạn hoàn chỉnh. Văn học: phong phú, Ka-li-đa-sa với vở kịch Sơ-kun-tơ-la. Kiến trúc, điêu khắc: ảnh hưởng của Phật giáo, Hin-đu giáo, Hồi giáo. Nhận xét: rực rỡ, truyền bá ra bên ngoài, nhất là Đông Nam Á."),
    DO("Kim kể tên các thành tựu văn hoá Đông Nam Á chịu ảnh hưởng của Ấn Độ (ít nhất một ví dụ cho mỗi lĩnh vực).", "Chữ viết: chữ Chăm cổ, chữ Khơ-me cổ. Tôn giáo: Phật giáo, Hin-đu giáo. Văn học: Riêm Kê, Ra-ma-kiên. Kiến trúc: Thánh địa Mỹ Sơn, Ăng-co Vát, Bô-rô-bu-đua, Thạt Luổng."),
  ];

  const SU_L1 = [
    TN("Gúp-ta", "Vương triều Gúp-ta được thành lập vào thời gian nào?", ["Đầu thế kỉ IV", "Đầu thế kỉ VI", "Năm 1206", "Đầu thế kỉ XVI"], "Đầu thế kỉ IV, San-đra Gúp-ta I lập ra Vương triều Gúp-ta."),
    TN("Gúp-ta", "Người lập ra Vương triều Gúp-ta là:", ["San-đra Gúp-ta I", "A-cơ-ba", "A-sô-ca", "Ba-bua"], "San-đra Gúp-ta I lên ngôi đầu thế kỉ IV. A-cơ-ba là vua của Vương triều Mô-gôn."),
    TN("Gúp-ta", "Tiến bộ nổi bật của nông nghiệp thời Gúp-ta là:", ["Công cụ bằng sắt được dùng rộng rãi, nhiều công trình thuỷ lợi được xây dựng", "Nhà nước đo đạc lại ruộng đất và định lại mức thuế", "Trồng thêm hồ tiêu, mía, chàm", "Nhiều hải cảng lớn ra đời"], "Công cụ sắt và thuỷ lợi là ý của thời Gúp-ta. Đo lại ruộng đất, trồng cây mới là thời Mô-gôn; hải cảng là thời Đê-li."),
    TN("Gúp-ta", "Vì sao thời Gúp-ta được gọi là thời kì hoàng kim của Ấn Độ?", ["Kinh tế có tiến bộ vượt bậc, đời sống nhân dân ổn định và sung túc hơn các thời trước", "Ấn Độ xâm chiếm được toàn bộ Đông Nam Á", "Hồi giáo trở thành tôn giáo lớn nhất", "Vua A-cơ-ba cải cách bộ máy nhà nước"], "Thời Gúp-ta đất nước thống nhất, kinh tế phát triển, đời sống ổn định, sung túc."),
    TN("Đê-li", "Vương triều Đê-li do ai lập nên?", ["Người Hồi giáo gốc Thổ Nhĩ Kỳ", "Người Hồi giáo tự nhận là dòng dõi Mông Cổ", "San-đra Gúp-ta I", "Thực dân Anh"], "Người Hồi giáo gốc Thổ Nhĩ Kỳ chiếm miền Bắc Ấn Độ, lập Vương triều Hồi giáo Đê-li năm 1206."),
    TN("Đê-li", "Đặc điểm nổi bật của xã hội Ấn Độ thời Đê-li là:", ["Có sự phân biệt sắc tộc, tôn giáo nên mâu thuẫn gay gắt, nhiều cuộc đấu tranh bùng nổ", "Đời sống nhân dân ổn định, sung túc, là thời kì hoàng kim", "Nhà nước xây dựng khối hoà hợp dân tộc", "Không còn mâu thuẫn xã hội"], "Người Hồi giáo được hưởng đặc quyền, mâu thuẫn sắc tộc và tôn giáo gay gắt."),
    TN("Mô-gôn", "Vương triều Mô-gôn được lập ra trong hoàn cảnh nào?", ["Đầu thế kỉ XVI, người Hồi giáo tự nhận là dòng dõi Mông Cổ lật đổ Vương triều Đê-li", "Đầu thế kỉ IV, San-đra Gúp-ta I thống nhất miền Bắc Ấn Độ", "Năm 1206, người Hồi giáo gốc Thổ Nhĩ Kỳ chiếm miền Bắc Ấn Độ", "Giữa thế kỉ XIX, thực dân Anh xâm lược Ấn Độ"], "Mô-gôn: đầu thế kỉ XVI, dòng dõi Mông Cổ, lật đổ Đê-li."),
    TN("Mô-gôn", "Chính sách xã hội của vua A-cơ-ba là:", ["Xây dựng khối hoà hợp dân tộc, hạn chế phân biệt sắc tộc và tôn giáo", "Dành mọi đặc quyền cho người Hồi giáo", "Cấm các hoạt động văn hoá, nghệ thuật", "Chia đất nước cho các tướng lĩnh cai quản"], "A-cơ-ba chủ trương hoà hợp dân tộc, hạn chế phân biệt, hạn chế sự bóc lột của quý tộc."),
    TN("Mô-gôn", "Dưới thời A-cơ-ba, Ấn Độ được chia thành:", ["15 tỉnh", "5 tỉnh", "50 tỉnh", "Không chia đơn vị hành chính"], "A-cơ-ba cải cách bộ máy nhà nước, chia đất nước thành 15 tỉnh."),
    TN("Văn học", "Vở kịch Sơ-kun-tơ-la là tác phẩm của:", ["Ka-li-đa-sa", "A-cơ-ba", "San-đra Gúp-ta I", "Sa Gia-han"], "Ka-li-đa-sa là tác giả nổi tiếng nhất của văn học Ấn Độ thời phong kiến."),
    TN("Kiến trúc", "Công trình nào là kiến trúc Hồi giáo tiêu biểu của Ấn Độ?", ["Lăng Ta-giơ Ma-han", "Chùa hang A-gian-ta", "Đền Kha-giu-ra-hô", "Đền Ăng-co Vát"], "Ta-giơ Ma-han là kiến trúc Hồi giáo. A-gian-ta là kiến trúc Phật giáo, Kha-giu-ra-hô là kiến trúc Hin-đu giáo, Ăng-co Vát ở Cam-pu-chia."),
    TN("Ảnh hưởng", "Công trình nào ở Đông Nam Á chịu ảnh hưởng của văn hoá Ấn Độ?", ["Đền Ăng-co Vát (Cam-pu-chia)", "Vạn Lý Trường Thành", "Kim tự tháp Kê-ốp", "Đấu trường Cô-li-dê"], "Ăng-co Vát là công trình Hin-đu giáo của Cam-pu-chia. Ba công trình còn lại không thuộc Đông Nam Á."),
  ];
  const SU_L2 = [
    DI("Đê-li", "Vương triều Hồi giáo Đê-li được thành lập vào năm nào? (ghi số)", ["1206"], "Năm 1206.", "Ví dụ: 1010"),
    DI("Mô-gôn", "Vị vua tiêu biểu, có nhiều đóng góp nhất của Vương triều Mô-gôn tên là gì?", ["A-cơ-ba", "a cơ ba", "acơba", "a co ba", "akbar"], "A-cơ-ba.", "Gõ tên vua"),
    Object.assign(DI("Mô-gôn", "Vương triều Mô-gôn được thành lập vào đầu thế kỉ nào? (ghi số La Mã hoặc số thường)", ["XVI", "16", "thế kỉ XVI", "thế kỉ 16", "đầu thế kỉ XVI", "đầu thế kỉ 16"], "Đầu thế kỉ XVI.", "Ví dụ: X"), { chua: false }),
    DI("Chữ viết", "Chữ viết đạt đến mức hoàn chỉnh, dùng để sáng tác văn học ở Ấn Độ là chữ gì?", ["Phạn", "phan", "sanskrit"], "Chữ Phạn.", "Gõ tên chữ viết"),
    DI("Tôn giáo", "Thời Gúp-ta, đạo Bà La Môn phát triển thành tôn giáo nào?", ["Hin-đu", "hin đu", "hindu", "hin du", "Ấn Độ giáo"], "Hin-đu giáo.", "Gõ tên tôn giáo"),
    DI("Văn học", "Tác giả vở kịch Sơ-kun-tơ-la là ai?", ["Ka-li-đa-sa", "ka li đa sa", "kalidasa", "ka li da sa"], "Ka-li-đa-sa.", "Gõ tên tác giả"),
    DI("Nhận xét", "Thành tựu văn hoá Ấn Độ ảnh hưởng sâu rộng nhất đến khu vực nào?", ["Đông Nam Á", "dong nam a", "ĐNA"], "Đông Nam Á.", "Gõ tên khu vực"),
    TN("Tôn giáo", "Tôn giáo nào trở thành tôn giáo lớn ở Ấn Độ từ thời Vương triều Đê-li?", ["Hồi giáo", "Phật giáo", "Hin-đu giáo", "Thiên Chúa giáo"], "Hồi giáo được du nhập và phát triển mạnh từ thời Đê-li."),
    TN("Gúp-ta", "Thời Gúp-ta, Ấn Độ đã có quan hệ thương mại với:", ["A-rập và nhiều nước Đông Nam Á", "Các nước Bắc Âu", "Châu Mỹ", "Châu Phi"], "Buôn bán trong nước được đẩy mạnh, có quan hệ thương mại với A-rập và Đông Nam Á."),
    TN("Đê-li", "Về chính trị, dưới thời Đê-li:", ["Vua có quyền cao nhất, các khu vực hành chính do tướng lĩnh Hồi giáo cai quản", "Vua A-cơ-ba chia đất nước thành 15 tỉnh", "Đất nước do San-đra Gúp-ta I thống nhất", "Không có vua đứng đầu"], "Đê-li: vua quyền cao nhất, tướng lĩnh Hồi giáo cai quản, xâm chiếm Nam Ấn."),
    TN("Mô-gôn", "Chính sách kinh tế của Vương triều Mô-gôn là:", ["Đo đạc lại ruộng đất, định lại mức thuế, thống nhất hệ thống đo lường", "Cấm buôn bán với nước ngoài", "Bỏ nghề trồng lúa", "Chỉ phát triển thủ công nghiệp"], "Ba việc cần nhớ: đo lại ruộng đất, định lại thuế, thống nhất đo lường."),
    TN("Mô-gôn", "Sau thời A-cơ-ba, tình hình Ấn Độ thế nào?", ["Tình trạng chia rẽ và khủng hoảng xuất hiện trở lại", "Đất nước bước vào thời kì hoàng kim", "Vương triều Đê-li được lập lại", "Ấn Độ thống nhất toàn bộ Đông Nam Á"], "Sau A-cơ-ba, chia rẽ và khủng hoảng trở lại; đến giữa thế kỉ XIX Ấn Độ bị thực dân Anh xâm lược."),
  ];
  const SU_L3 = [
    TN("Phiếu của thầy cô · câu 1", "Vương triều Gúp-ta được thành lập vào thời gian nào?", ["Đầu thế kỉ IV", "Đầu thế kỉ VI", "Đầu thế kỉ XII", "Đầu thế kỉ XVI"], "Đầu thế kỉ IV."),
    TN("Phiếu của thầy cô · câu 2", "Vương triều Hồi giáo Đê-li được thành lập vào năm:", ["1206", "320", "1526", "1857"], "Năm 1206."),
    TN("Phiếu của thầy cô · câu 3", "Vương triều nào được thành lập vào đầu thế kỉ XVI ở Ấn Độ?", ["Mô-gôn", "Gúp-ta", "Đê-li", "Hác-sa"], "Mô-gôn."),
    TN("Phiếu của thầy cô · câu 4", "Vị vua tiêu biểu có nhiều đóng góp đối với sự phát triển của Ấn Độ dưới thời Mô-gôn là:", ["A-cơ-ba", "San-đra Gúp-ta I", "A-sô-ca", "Ba-bua"], "A-cơ-ba."),
    TN("Phiếu của thầy cô · câu 5", "Dưới thời Gúp-ta, đạo Bà La Môn phát triển thành:", ["Hin-đu giáo", "Phật giáo", "Hồi giáo", "Thiên Chúa giáo"], "Hin-đu giáo."),
    TN("Phiếu của thầy cô · câu 6", "Chữ viết đạt đến mức hoàn chỉnh và được sử dụng rộng rãi trong sáng tác văn học Ấn Độ là:", ["Chữ Phạn", "Chữ Hán", "Chữ La-tinh", "Chữ A-rập"], "Chữ Phạn."),
    TN("Phiếu của thầy cô · câu 7", "Kiến trúc Ấn Độ thời phong kiến chịu ảnh hưởng sâu sắc của những tôn giáo nào?", ["Phật giáo, Hin-đu giáo và Hồi giáo", "Nho giáo, Đạo giáo và Phật giáo", "Thiên Chúa giáo, Hồi giáo và Nho giáo", "Phật giáo, Nho giáo và Đạo giáo"], "Phật giáo, Hin-đu giáo và Hồi giáo."),
    TN("Phiếu của thầy cô · câu 8", "Thành tựu văn hoá Ấn Độ có ảnh hưởng sâu rộng đến khu vực:", ["Đông Nam Á", "Bắc Âu", "Bắc Mỹ", "Nam Mỹ"], "Đông Nam Á."),
    DS("Đê-li", "Vương triều Đê-li do người Hồi giáo tự nhận là dòng dõi Mông Cổ lập ra.", false, "Đê-li do người Hồi giáo gốc Thổ Nhĩ Kỳ lập. Dòng dõi Mông Cổ là Vương triều Mô-gôn."),
    DS("Kiến trúc", "Đền Kha-giu-ra-hô là công trình kiến trúc Hin-đu giáo.", true, "Kha-giu-ra-hô: Hin-đu giáo. A-gian-ta: Phật giáo. Ta-giơ Ma-han: Hồi giáo."),
    TN("Thứ tự", "Thứ tự thành lập đúng của ba vương triều là:", ["Gúp-ta, Đê-li, Mô-gôn", "Đê-li, Gúp-ta, Mô-gôn", "Mô-gôn, Gúp-ta, Đê-li", "Gúp-ta, Mô-gôn, Đê-li"], "Thế kỉ IV, năm 1206, thế kỉ XVI."),
    TN("Ảnh hưởng", "Thánh địa Mỹ Sơn ở Việt Nam chịu ảnh hưởng của tôn giáo nào từ Ấn Độ?", ["Hin-đu giáo", "Hồi giáo", "Thiên Chúa giáo", "Nho giáo"], "Mỹ Sơn là quần thể đền tháp Hin-đu giáo của người Chăm."),
  ];

  /* ======================================================================
     ĐỊA LÍ · BÀI 6 (PHẦN 1), BÀI 7 (PHẦN 2: BẮC Á, ĐÔNG Á), BÀI 9 (PHẦN 1 + 2)
     ====================================================================== */
  const DIA_SGK = "Địa lí 7, Bài 6, Bài 7, Bài 9 · Phiếu ôn tập phân môn Địa lí của thầy cô";
  const DIA_MOTCAU = "Đây là đề cương chuẩn của phiếu ôn tập Địa lí, Kim cần HỌC THUỘC. Phiếu có ba phần: dân cư và tôn giáo châu Á, so sánh Bắc Á với Đông Á, tự nhiên châu Phi. Cách học: đọc to từng mục hai lần, che màn hình lại và tự nói các từ khoá, sau đó làm bài luyện. Đúng từ 12/15 câu trở lên mới tính là thuộc; chưa đạt thì đọc lại mục sai rồi bấm Luyện lại.";
  const DIA_PHAN = [
    {
      ten: "Phần 1 · Dân cư và tôn giáo châu Á (Bài 6)",
      kn: [
        K("1. Quy mô dân số", "Châu Á là châu lục đông dân nhất thế giới. Năm 2020, số dân châu Á đạt khoảng 4 641,1 triệu người, chiếm hơn 50% dân số thế giới.", "(1) 4 641,1 triệu người"),
        K("2. Cơ cấu dân số", "Châu Á có cơ cấu dân số trẻ, nhưng đang có xu hướng già hoá do tỉ lệ sinh giảm và tuổi thọ trung bình tăng.", "(2) trẻ · (3) già hoá"),
        K("3. Chủng tộc", "Dân cư châu Á thuộc nhiều chủng tộc khác nhau, chiếm tỉ lệ lớn nhất là chủng tộc Môn-gô-lô-it, tập trung chủ yếu ở Đông Á, Bắc Á và Đông Nam Á.", "(4) Môn-gô-lô-it"),
        K("4. Mật độ và phân bố", "Mật độ dân số trung bình của châu Á năm 2020 là 150 người/km², cao gấp 2,5 lần trung bình thế giới.", "(5) 150 người/km²"),
        K("5. Tôn giáo", "Châu Á là nơi ra đời của 4 tôn giáo lớn trên thế giới: Ấn Độ giáo và Phật giáo ra đời ở Ấn Độ, Ki-tô giáo ra đời ở Pa-le-xtin, Hồi giáo ra đời ở A-rập Xê-út.", "(6) 4 tôn giáo lớn · (7) Ấn Độ giáo · (8) Phật giáo · (9) Ki-tô giáo · (10) Hồi giáo"),
      ],
    },
    {
      ten: "Phần 2 · Khu vực Bắc Á (Bài 7)",
      kn: [
        K("Phạm vi", "Gồm toàn bộ vùng Xi-bia của Nga.", "toàn bộ vùng Xi-bia của Nga"),
        K("Địa hình", "Gồm ba bộ phận, kể từ tây sang đông: đồng bằng Tây Xi-bia, cao nguyên Trung Xi-bia, miền núi Đông Xi-bia.", "đồng bằng Tây Xi-bia, cao nguyên Trung Xi-bia, miền núi Đông Xi-bia"),
        K("Khoáng sản", "Tương đối phong phú, một số loại có trữ lượng lớn: dầu mỏ, than đá, kim cương, vàng, đồng, thiếc.", "dầu mỏ, than đá, kim cương, vàng, đồng, thiếc"),
        K("Khí hậu", "Lạnh giá, khắc nghiệt, mang tính chất lục địa sâu sắc.", "lạnh giá, khắc nghiệt, lục địa sâu sắc"),
        K("Sông ngòi", "Mạng lưới sông khá dày, có nhiều sông lớn: Ô-bi, I-ê-nít-xây, Lê-na. Các sông có nguồn thuỷ năng lớn.", "Ô-bi, I-ê-nít-xây, Lê-na; thuỷ năng lớn"),
        K("Cảnh quan thiên nhiên", "Chủ yếu là rừng lá kim (rừng tai-ga) với diện tích rộng; phía bắc là đài nguyên.", "rừng lá kim, đài nguyên"),
      ],
    },
    {
      ten: "Phần 2 · Khu vực Đông Á (Bài 7)",
      kn: [
        K("Diện tích", "Rộng khoảng 11,5 triệu km², gồm phần đất liền (chiếm 96% diện tích) và phần hải đảo.", "11,5 triệu km²; đất liền và hải đảo"),
        K("Địa hình", "Phần đất liền: phía tây có nhiều hệ thống núi và sơn nguyên cao, các bồn địa rộng; phía đông có núi trung bình, núi thấp và đồng bằng rộng. Phần hải đảo: phần lớn là đồi núi, thường có động đất, núi lửa, sóng thần.", "tây: núi, sơn nguyên cao, bồn địa · đông: núi thấp, đồng bằng rộng · hải đảo: đồi núi, động đất, núi lửa"),
        K("Khoáng sản", "Các khoáng sản chính: than, sắt, thiếc, đồng. Ngoài ra còn có dầu mỏ, man-gan.", "than, sắt, thiếc, đồng"),
        K("Khí hậu", "Phần hải đảo và phía đông đất liền có khí hậu gió mùa, một năm có hai mùa gió: mùa đông gió tây bắc, khô và lạnh; mùa hạ gió đông nam, nóng ẩm, mưa nhiều. Phía tây đất liền khô hạn quanh năm.", "gió mùa: đông khô lạnh, hạ nóng ẩm · phía tây khô hạn"),
        K("Sông ngòi", "Có một số sông lớn như Trường Giang, Hoàng Hà. Sông thường gây ngập lụt vào mùa mưa.", "Trường Giang, Hoàng Hà; lũ lụt mùa mưa"),
        K("Cảnh quan thiên nhiên", "Phía tây đất liền: thảo nguyên, bán hoang mạc, hoang mạc. Phía đông đất liền và hải đảo: rừng.", "tây: thảo nguyên, hoang mạc · đông và hải đảo: rừng"),
      ],
      hop: { nhan: "Mẹo phân biệt hai khu vực", chu: "Bắc Á là xứ lạnh: Xi-bia, lục địa sâu sắc, rừng lá kim, ba sông Ô-bi, I-ê-nít-xây, Lê-na. Đông Á là xứ gió mùa: có đất liền và hải đảo, phía tây khô, phía đông ẩm, hai sông Trường Giang và Hoàng Hà." },
    },
    {
      ten: "Phần 3 · Châu Phi: vị trí, hình dạng, kích thước, địa hình, khoáng sản, khí hậu (Bài 9)",
      kn: [
        K("1. Vị trí và kích thước", "Châu Phi có diện tích khoảng 30,3 triệu km², lớn thứ 3 thế giới, sau châu Á và châu Mỹ. Đường Xích đạo chạy qua gần chính giữa châu lục, chia châu Phi thành hai phần khá cân xứng.", "(1) 30,3 triệu km² · (2) Xích đạo"),
        K("2. Hình dạng bờ biển", "Châu Phi có dạng hình khối rõ rệt. Đường bờ biển ít bị chia cắt, có rất ít vịnh biển, bán đảo và đảo. Đảo lớn nhất là Ma-đa-ga-xca.", "(3) hình khối"),
        K("3. Địa hình đặc trưng", "Bề mặt địa hình khá đơn giản, toàn bộ châu lục được xem như một cao nguyên khổng lồ, độ cao trung bình 750 m, chủ yếu là các sơn nguyên xen bồn địa thấp. Rất ít núi cao và đồng bằng thấp. Đỉnh núi cao nhất là Ki-li-man-gia-rô (5 895 m).", "(4) cao nguyên khổng lồ · (5) Ki-li-man-gia-rô"),
        K("4. Tài nguyên khoáng sản", "Phong phú, trữ lượng lớn, phân bố chủ yếu ở phía bắc và phía nam châu Phi: dầu mỏ, khí tự nhiên, đồng, vàng, kim cương, sắt, u-ra-ni-um, phốt-phát.", "(6) dầu mỏ · (7) vàng"),
        K("5. Đặc điểm khí hậu", "Châu Phi là châu lục khô và nóng nhất thế giới do phần lớn lãnh thổ nằm trong vùng nội chí tuyến. Các đới khí hậu phân bố gần như đối xứng qua đường Xích đạo, gồm: xích đạo, cận xích đạo, nhiệt đới, cận nhiệt.", "(8) khô và nóng nhất · (9) đối xứng"),
      ],
    },
  ];
  const DIA_DOICHIEU = [
    ["4 641,1 triệu người", "Số dân châu Á năm 2020"],
    ["150 người/km²", "Mật độ dân số châu Á năm 2020"],
    ["11,5 triệu km²", "Diện tích khu vực Đông Á"],
    ["30,3 triệu km²", "Diện tích châu Phi"],
    ["750 m", "Độ cao trung bình của châu Phi"],
    ["5 895 m", "Đỉnh Ki-li-man-gia-rô, cao nhất châu Phi"],
  ];
  const DIA_DOBAI = [
    DO("Kim đọc thuộc năm ý về dân cư và tôn giáo châu Á, đủ 10 chỗ trống của phiếu.", "(1) 4 641,1 triệu người; (2) trẻ; (3) già hoá; (4) Môn-gô-lô-it; (5) 150 người/km²; (6) 4 tôn giáo lớn; (7) Ấn Độ giáo; (8) Phật giáo; (9) Ki-tô giáo; (10) Hồi giáo."),
    DO("Kim đọc thuộc cột Bắc Á: phạm vi, địa hình, khoáng sản, khí hậu, sông ngòi, cảnh quan.", "Toàn bộ vùng Xi-bia của Nga. Đồng bằng Tây Xi-bia, cao nguyên Trung Xi-bia, miền núi Đông Xi-bia. Dầu mỏ, than đá, kim cương, vàng, đồng, thiếc. Lạnh giá, khắc nghiệt, lục địa sâu sắc. Ô-bi, I-ê-nít-xây, Lê-na, thuỷ năng lớn. Rừng lá kim, đài nguyên."),
    DO("Kim đọc thuộc cột Đông Á: diện tích, địa hình, khoáng sản, khí hậu, sông ngòi, cảnh quan.", "11,5 triệu km², gồm đất liền và hải đảo. Phía tây núi, sơn nguyên cao, bồn địa; phía đông núi thấp, đồng bằng rộng; hải đảo đồi núi, hay có động đất, núi lửa. Than, sắt, thiếc, đồng. Gió mùa, phía tây khô hạn. Trường Giang, Hoàng Hà, hay lũ lụt mùa mưa. Phía tây thảo nguyên, hoang mạc; phía đông và hải đảo có rừng."),
    DO("Kim đọc thuộc năm ý về châu Phi, đủ 9 chỗ trống của phiếu.", "(1) 30,3 triệu km²; (2) Xích đạo; (3) hình khối; (4) cao nguyên khổng lồ; (5) Ki-li-man-gia-rô; (6) dầu mỏ; (7) vàng; (8) khô và nóng nhất; (9) đối xứng."),
  ];

  const DIA_L1 = [
    TN("Dân cư châu Á", "Năm 2020, số dân châu Á đạt khoảng:", ["4 641,1 triệu người", "1 641,1 triệu người", "30,3 triệu người", "7 800 triệu người"], "4 641,1 triệu người, chiếm hơn 50% dân số thế giới."),
    TN("Dân cư châu Á", "Cơ cấu dân số châu Á có đặc điểm:", ["Trẻ, nhưng đang có xu hướng già hoá", "Già, và đang trẻ hoá", "Rất già, tỉ lệ sinh tăng nhanh", "Không thay đổi"], "Cơ cấu dân số trẻ, đang già hoá do tỉ lệ sinh giảm và tuổi thọ trung bình tăng."),
    TN("Dân cư châu Á", "Chủng tộc chiếm tỉ lệ lớn nhất ở châu Á là:", ["Môn-gô-lô-it", "Ơ-rô-pê-ô-it", "Nê-grô-it", "Ô-xtra-lô-it"], "Môn-gô-lô-it, tập trung ở Đông Á, Bắc Á và Đông Nam Á."),
    TN("Dân cư châu Á", "Mật độ dân số trung bình của châu Á năm 2020 là:", ["150 người/km²", "15 người/km²", "50 người/km²", "750 người/km²"], "150 người/km², cao gấp 2,5 lần trung bình thế giới."),
    TN("Tôn giáo", "Hai tôn giáo ra đời ở Ấn Độ là:", ["Ấn Độ giáo và Phật giáo", "Ki-tô giáo và Hồi giáo", "Phật giáo và Hồi giáo", "Ấn Độ giáo và Ki-tô giáo"], "Ấn Độ giáo và Phật giáo ra đời ở Ấn Độ."),
    TN("Tôn giáo", "Ki-tô giáo ra đời ở:", ["Pa-le-xtin", "A-rập Xê-út", "Ấn Độ", "Trung Quốc"], "Ki-tô giáo ra đời ở Pa-le-xtin. Hồi giáo ra đời ở A-rập Xê-út."),
    TN("Bắc Á", "Khu vực Bắc Á gồm:", ["Toàn bộ vùng Xi-bia của Nga", "Trung Quốc, Nhật Bản và Hàn Quốc", "Các nước trên bán đảo A-ráp", "Mông Cổ và Trung Quốc"], "Bắc Á gồm toàn bộ vùng Xi-bia của Nga."),
    TN("Bắc Á", "Khí hậu Bắc Á có đặc điểm:", ["Lạnh giá, khắc nghiệt, mang tính chất lục địa sâu sắc", "Gió mùa, mùa hạ nóng ẩm", "Nóng và khô quanh năm", "Nóng ẩm, mưa nhiều quanh năm"], "Bắc Á lạnh giá, khắc nghiệt, lục địa sâu sắc."),
    TN("Bắc Á", "Ba sông lớn của Bắc Á là:", ["Ô-bi, I-ê-nít-xây, Lê-na", "Trường Giang, Hoàng Hà, A-mua", "Ấn, Hằng, Mê Công", "Nin, Công-gô, Ni-giê"], "Ô-bi, I-ê-nít-xây, Lê-na. Các sông này có nguồn thuỷ năng lớn."),
    TN("Đông Á", "Diện tích khu vực Đông Á khoảng:", ["11,5 triệu km²", "30,3 triệu km²", "4 triệu km²", "150 triệu km²"], "Đông Á rộng khoảng 11,5 triệu km², gồm đất liền và hải đảo."),
    TN("Đông Á", "Địa hình phía tây phần đất liền Đông Á là:", ["Nhiều hệ thống núi và sơn nguyên cao, các bồn địa rộng", "Núi thấp và đồng bằng rộng", "Toàn bộ là đồng bằng", "Đảo và quần đảo"], "Phía tây: núi, sơn nguyên cao, bồn địa. Phía đông: núi trung bình, núi thấp, đồng bằng rộng."),
    TN("Đông Á", "Phần hải đảo của Đông Á thường xảy ra:", ["Động đất, núi lửa, sóng thần", "Bão tuyết quanh năm", "Hạn hán quanh năm", "Bão cát"], "Hải đảo phần lớn là đồi núi, thường có động đất, núi lửa, sóng thần."),
    TN("Châu Phi", "Diện tích châu Phi khoảng 30,3 triệu km², lớn thứ mấy thế giới?", ["Thứ ba", "Thứ nhất", "Thứ hai", "Thứ tư"], "Châu Phi lớn thứ ba, sau châu Á và châu Mỹ."),
    TN("Châu Phi", "Đỉnh núi cao nhất châu Phi là:", ["Ki-li-man-gia-rô", "Ê-vơ-rét", "Phú Sĩ", "An-pơ"], "Ki-li-man-gia-rô cao 5 895 m."),
    TN("Châu Phi", "Về khí hậu, châu Phi là châu lục:", ["Khô và nóng nhất thế giới", "Lạnh nhất thế giới", "Mưa nhiều nhất thế giới", "Có khí hậu ôn hoà nhất thế giới"], "Khô và nóng nhất thế giới, do phần lớn lãnh thổ nằm trong vùng nội chí tuyến."),
  ];
  const DIA_L2 = [
    DI("Dân cư châu Á", "Năm 2020, số dân châu Á đạt khoảng bao nhiêu triệu người? (ghi số)", ["4 641,1", "4641,1", "4.641,1", "4641.1", "4 641.1"], "4 641,1 triệu người.", "Ví dụ: 1 234,5"),
    DI("Dân cư châu Á", "Châu Á có cơ cấu dân số trẻ nhưng đang có xu hướng gì?", ["già hoá", "già hóa", "gia hoa"], "Già hoá.", "Gõ từ khoá"),
    DI("Dân cư châu Á", "Chủng tộc chiếm tỉ lệ lớn nhất ở châu Á tên là gì?", ["Môn-gô-lô-it", "môn gô lô it", "môn gô lô ít", "mongoloit", "mon go lo it"], "Môn-gô-lô-it.", "Gõ tên chủng tộc"),
    DI("Dân cư châu Á", "Mật độ dân số trung bình của châu Á năm 2020 là bao nhiêu người/km²? (ghi số)", ["150"], "150 người/km².", "Ví dụ: 99"),
    DI("Tôn giáo", "Tôn giáo nào ra đời ở A-rập Xê-út?", ["Hồi giáo", "hoi giao", "đạo Hồi", "Islam"], "Hồi giáo.", "Gõ tên tôn giáo"),
    DI("Bắc Á", "Bắc Á gồm toàn bộ vùng nào của nước Nga?", ["Xi-bia", "xi bia", "xibia", "siberia"], "Vùng Xi-bia.", "Gõ tên vùng"),
    DI("Bắc Á", "Cảnh quan chủ yếu của Bắc Á là rừng gì?", ["lá kim", "la kim", "tai-ga", "tai ga", "taiga"], "Rừng lá kim.", "Gõ tên loại rừng"),
    DI("Đông Á", "Diện tích khu vực Đông Á khoảng bao nhiêu triệu km²? (ghi số)", ["11,5", "11.5"], "11,5 triệu km².", "Ví dụ: 9,6"),
    DI("Đông Á", "Hai sông lớn của Đông Á là Trường Giang và sông nào?", ["Hoàng Hà", "hoang ha"], "Hoàng Hà.", "Gõ tên sông"),
    DI("Châu Phi", "Diện tích châu Phi khoảng bao nhiêu triệu km²? (ghi số)", ["30,3", "30.3"], "30,3 triệu km².", "Ví dụ: 9,6"),
    DI("Châu Phi", "Đường nào chạy qua gần chính giữa châu Phi, chia châu lục thành hai phần khá cân xứng?", ["Xích đạo", "xich dao"], "Đường Xích đạo.", "Gõ tên đường"),
    DI("Châu Phi", "Đỉnh núi cao nhất châu Phi tên là gì?", ["Ki-li-man-gia-rô", "ki li man gia rô", "kilimangiaro", "kilimanjaro", "ki li man gia ro"], "Ki-li-man-gia-rô (5 895 m).", "Gõ tên núi"),
    DI("Châu Phi", "Các đới khí hậu châu Phi phân bố gần như thế nào qua đường Xích đạo?", ["đối xứng", "doi xung"], "Đối xứng qua đường Xích đạo.", "Gõ từ khoá"),
    TN("Bắc Á", "Khoáng sản nào KHÔNG được nêu trong các khoáng sản chính của Bắc Á?", ["Phốt-phát", "Dầu mỏ", "Kim cương", "Than đá"], "Bắc Á: dầu mỏ, than đá, kim cương, vàng, đồng, thiếc. Phốt-phát được nêu ở châu Phi."),
    TN("Châu Phi", "Khoáng sản châu Phi phân bố chủ yếu ở:", ["Phía bắc và phía nam châu Phi", "Dọc đường Xích đạo", "Phía đông châu Phi", "Trên đảo Ma-đa-ga-xca"], "Khoáng sản phong phú, trữ lượng lớn, tập trung ở phía bắc và phía nam."),
  ];
  const DIA_L3 = [
    DS("Dân cư châu Á", "Số dân châu Á chiếm hơn 50% dân số thế giới.", true, "Năm 2020 châu Á có 4 641,1 triệu người, hơn một nửa dân số thế giới."),
    TN("Dân cư châu Á", "Chủng tộc Môn-gô-lô-it tập trung chủ yếu ở:", ["Đông Á, Bắc Á và Đông Nam Á", "Tây Nam Á và Nam Á", "Trung Á và Tây Nam Á", "Chỉ ở Đông Nam Á"], "Theo phiếu của thầy cô: Đông Á, Bắc Á và Đông Nam Á."),
    TN("Dân cư châu Á", "Mật độ dân số châu Á năm 2020 cao gấp mấy lần trung bình thế giới?", ["2,5 lần", "1,5 lần", "5 lần", "10 lần"], "150 người/km², gấp 2,5 lần trung bình thế giới."),
    DI("Tôn giáo", "Châu Á là nơi ra đời của mấy tôn giáo lớn trên thế giới? (ghi số)", ["4", "bốn", "bon"], "4 tôn giáo lớn: Ấn Độ giáo, Phật giáo, Ki-tô giáo, Hồi giáo.", "Ví dụ: 2"),
    DS("Tôn giáo", "Phật giáo ra đời ở Pa-le-xtin.", false, "Phật giáo ra đời ở Ấn Độ. Tôn giáo ra đời ở Pa-le-xtin là Ki-tô giáo."),
    TN("Bắc Á", "Ba bộ phận địa hình của Bắc Á, kể từ tây sang đông, là:", ["Đồng bằng Tây Xi-bia, cao nguyên Trung Xi-bia, miền núi Đông Xi-bia", "Miền núi Tây Xi-bia, cao nguyên Trung Xi-bia, đồng bằng Đông Xi-bia", "Cao nguyên Tây Xi-bia, đồng bằng Trung Xi-bia, miền núi Đông Xi-bia", "Đồng bằng Tây Xi-bia, miền núi Trung Xi-bia, cao nguyên Đông Xi-bia"], "Tây: đồng bằng. Giữa: cao nguyên. Đông: miền núi."),
    DS("Bắc Á", "Sông ngòi Bắc Á thưa thớt, không có sông lớn.", false, "Mạng lưới sông Bắc Á khá dày, có các sông lớn Ô-bi, I-ê-nít-xây, Lê-na."),
    TN("Đông Á", "Phần đất liền chiếm bao nhiêu diện tích khu vực Đông Á?", ["Khoảng 96%", "Khoảng 50%", "Khoảng 10%", "Khoảng 75%"], "Đất liền chiếm 96% diện tích, còn lại là hải đảo."),
    TN("Đông Á", "Cảnh quan phía tây phần đất liền Đông Á là:", ["Thảo nguyên, bán hoang mạc và hoang mạc", "Rừng lá kim", "Rừng mưa nhiệt đới", "Đài nguyên"], "Phía tây khô hạn nên có thảo nguyên, bán hoang mạc, hoang mạc."),
    TN("Đông Á", "Khí hậu gió mùa ở Đông Á có đặc điểm:", ["Mùa đông khô và lạnh, mùa hạ nóng ẩm và mưa nhiều", "Mùa đông ấm và mưa nhiều, mùa hạ khô", "Nóng và khô quanh năm", "Lạnh giá quanh năm"], "Một năm có hai mùa gió: mùa đông khô lạnh, mùa hạ nóng ẩm."),
    DS("Đông Á", "Phần hải đảo của Đông Á chủ yếu là đồng bằng rộng.", false, "Hải đảo phần lớn là đồi núi. Đồng bằng rộng nằm ở phía đông phần đất liền."),
    TN("Châu Phi", "Đảo lớn nhất của châu Phi là:", ["Ma-đa-ga-xca", "Xu-ma-tra", "Hôn-su", "Grơn-len"], "Ma-đa-ga-xca."),
    DS("Châu Phi", "Đường bờ biển châu Phi bị chia cắt mạnh, có rất nhiều vịnh biển và bán đảo.", false, "Châu Phi có dạng hình khối, bờ biển ít bị chia cắt, rất ít vịnh biển, bán đảo và đảo."),
    DI("Châu Phi", "Độ cao trung bình của châu Phi là bao nhiêu mét? (ghi số)", ["750"], "750 m. Toàn bộ châu lục được xem như một cao nguyên khổng lồ.", "Ví dụ: 300"),
    TN("Châu Phi", "Các đới khí hậu của châu Phi gồm:", ["Xích đạo, cận xích đạo, nhiệt đới, cận nhiệt", "Xích đạo, nhiệt đới, ôn đới, hàn đới", "Nhiệt đới, ôn đới, cận cực", "Cận nhiệt, ôn đới, hàn đới"], "Bốn đới, phân bố gần như đối xứng qua đường Xích đạo."),
  ];

  /* ===== Dựng 6 bài: 3 ngày × (Sử, Địa) ===== */
  const NGAY = [
    { ngay: "2026-12-20", ma: "2012", luot: "Lượt 1 · nhận biết", su: SU_L1, dia: DIA_L1 },
    { ngay: "2026-12-21", ma: "2112", luot: "Lượt 2 · tự nhớ, gõ lại từ khoá", su: SU_L2, dia: DIA_L2 },
    { ngay: "2026-12-22", ma: "2212", luot: "Lượt 3 · đề thử trước ngày thi", su: SU_L3, dia: DIA_L3 },
  ];
  NGAY.forEach((n) => {
    window.KIM_GIANG["on-su-" + n.ma] = {
      mon: "sudia", ngay: n.ngay,
      tieuDe: `HỌC THUỘC Sử · ${n.luot} · Bài 5 Ấn Độ từ thế kỉ IV đến giữa thế kỉ XIX`,
      sgk: SU_SGK, motCau: SU_MOTCAU, phan: SU_PHAN, doiChieu: SU_DOICHIEU,
      meo: "Ba vương triều nhớ theo ba mốc IV – 1206 – XVI. Mỗi vương triều nhớ một hình ảnh: Gúp-ta là thời hoàng kim, Đê-li nhiều mâu thuẫn, Mô-gôn có vua A-cơ-ba hoà hợp dân tộc.",
      tuKiemTra: SU_DOBAI,
      luyen: { phut: 15, tieuDe: `Sử · ${n.luot} · 12 câu`, cau: n.su },
    };
    window.KIM_GIANG["on-dia-" + n.ma] = {
      mon: "sudia", ngay: n.ngay,
      tieuDe: `HỌC THUỘC Địa · ${n.luot} · Dân cư châu Á, Bắc Á và Đông Á, tự nhiên châu Phi`,
      sgk: DIA_SGK, motCau: DIA_MOTCAU, phan: DIA_PHAN, doiChieu: DIA_DOICHIEU,
      meo: "Các con số cần thuộc: 4 641,1 triệu người; 150 người/km²; 11,5 triệu km²; 30,3 triệu km²; 750 m; 5 895 m. Bắc Á lạnh và có rừng lá kim, Đông Á có gió mùa, châu Phi khô nóng.",
      tuKiemTra: DIA_DOBAI,
      luyen: { phut: 15, tieuDe: `Địa · ${n.luot} · 15 câu`, cau: n.dia },
    };
  });
})();

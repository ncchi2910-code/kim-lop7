/* MẸ GIẢNG TIẾNG ANH — tuần 12–17 (25/11 → 29/12/2026): học từ vựng và giải thích ngữ pháp Unit 5, Unit 6, ôn cuối kì I.
   Cùng khuôn KIM_GIANG: bài có `ngay` hiện ở trang chủ mục "Hôm nay mẹ giảng" và trong trang tuần; `luyen` là bài luyện có chấm.
   Bài từ vựng (mã anh-tv-…): mỗi bài khoảng 12 từ chia nhóm, có phiên âm, nghĩa, câu ví dụ; bài luyện bắt Kim GÕ lại từ (loai dien).
   Bài ngữ pháp (mã anh-np-…): giải thích vì sao dùng như vậy, bảng tóm tắt, bài luyện.
   Trong câu tn, đáp án đúng luôn đặt đầu (dung: 0) vì app tự đảo thứ tự khi hiện.
   Thêm vào index.html:  <script src="giang-anh-12-18.js"></script>  (sau giang-anh-on.js). */
(() => {
  window.KIM_GIANG = window.KIM_GIANG || {};
  const TN = (cd, q, a, gt) => ({ loai: "tn", cd, q, a, dung: 0, gt });
  const DI = (cd, q, dap, gt, goi) => ({ loai: "dien", cd, q, dap, gt, goi: goi || "Gõ bằng tiếng Anh" });
  /* một từ: [từ, phiên âm, nghĩa, câu ví dụ] */
  const tu = (w) => ({ ten: `${w[0]}  ${w[1]}`, de: w[2], vd: w[3] });
  const CACH_HOC = {
    ten: "Học một nhóm từ trong 10 phút như thế nào?",
    doan: ["Đọc lướt danh sách rồi gấp vở thì ngày mai quên gần hết. Từ chỉ ở lại khi Kim phải tự nhớ ra nó. Vì vậy mỗi nhóm từ làm đủ bốn bước dưới đây, và bài luyện bên dưới yêu cầu Kim gõ lại từng từ."],
    buoc: [
      { so: 1, ten: "Đọc to từng từ ba lần", de: "Nhìn phiên âm, đọc thành tiếng. Từ nào không chắc cách đọc thì bấm nghe trên từ điển.", vd: "pork, pork, pork." },
      { so: 2, ten: "Che cột tiếng Anh, nhìn nghĩa nói lại từ", de: "Dùng bàn tay hoặc tờ giấy che. Từ nào không nhớ thì đánh dấu sao.", vd: "thịt lợn → pork." },
      { so: 3, ten: "Viết ra giấy các từ có dấu sao", de: "Mỗi từ viết ba lần, vừa viết vừa đọc.", vd: "omelette, omelette, omelette." },
      { so: 4, ten: "Đặt một câu về chính mình", de: "Câu càng thật càng dễ nhớ.", vd: "I don't like eel." },
    ],
  };
  function baiTuVung(ma, ngay, tieuDe, sgk, motCau, nhom, meo, tuKiemTra, luyen) {
    const phan = nhom.map((n) => ({ ten: n.ten, doan: n.doan ? [n.doan] : [], kn: n.tu.map(tu), hop: n.hop })).concat([CACH_HOC]);
    const doiChieu = []; nhom.forEach((n) => n.tu.forEach((w) => doiChieu.push([w[2], w[0]])));
    window.KIM_GIANG[ma] = { mon: "anh", ngay, tieuDe, sgk, motCau, phan, doiChieu, meo, tuKiemTra, luyen };
  }

  /* ===== Thứ Tư 25/11 · Từ vựng Unit 5 (1): món ăn và nguyên liệu ===== */
  baiTuVung("anh-tv-1125", "2026-11-25",
    "Từ vựng Unit 5 · phần 1: gọi tên món ăn và nguyên liệu trong bếp nhà mình",
    "Tiếng Anh 7 Global Success, Unit 5 Getting started, A closer look 1 (tr. 50–52)",
    "Hôm nay học 12 từ, chia ba nhóm: thịt cá, món ăn, nguyên liệu. Unit 5 phân biệt dish (món ăn đã nấu xong) với ingredient (nguyên liệu để nấu). Nắm được hai chữ đó là làm được bài phân loại trong sách.",
    [
      { ten: "Nhóm 1 · Thịt, cá và đồ uống", tu: [
        ["pork", "/pɔːk/", "thịt lợn", "My mum often cooks pork with eggs."],
        ["beef", "/biːf/", "thịt bò", "Pho bo is made with beef."],
        ["eel", "/iːl/", "con lươn", "Eel soup is popular in Nghe An."],
        ["lemonade", "/ˌleməˈneɪd/", "nước chanh", "I'd like a glass of lemonade."],
      ] },
      { ten: "Nhóm 2 · Món ăn (dishes)", doan: "dish là món ăn đã nấu xong, bày ra đĩa. Số nhiều: dishes.", tu: [
        ["omelette", "/ˈɒmlət/", "trứng tráng", "I can make an omelette for breakfast."],
        ["spring rolls", "/ˌsprɪŋ ˈrəʊlz/", "nem rán, chả giò", "We eat spring rolls at Tet."],
        ["pancake", "/ˈpænkeɪk/", "bánh kếp", "Pancakes are good with honey."],
        ["noodles", "/ˈnuːdlz/", "mì, bún, phở (sợi)", "She has noodles for lunch."],
      ] },
      { ten: "Nhóm 3 · Nguyên liệu (ingredients)", doan: "ingredient là thứ cho vào để nấu thành món. Các từ dưới đây phần lớn là danh từ không đếm được, trừ onion.", tu: [
        ["flour", "/ˈflaʊə(r)/", "bột mì", "We need flour to make pancakes."],
        ["butter", "/ˈbʌtə(r)/", "bơ", "Put some butter in the pan."],
        ["pepper", "/ˈpepə(r)/", "hạt tiêu", "Add a little pepper to the soup."],
        ["onion", "/ˈʌnjən/", "củ hành tây", "Cut two onions into small pieces."],
      ], hop: { nhan: "Dễ nhầm", chu: "flour (bột mì) đọc giống hệt flower (bông hoa). pepper là hạt tiêu, còn paper là giấy." } },
    ],
    "Dish là thứ ăn được ngay; ingredient là thứ phải nấu. Omelette là dish, còn eggs, butter, pepper là ingredients của nó.",
    [
      { q: "Kể ba dishes và ba ingredients bằng tiếng Anh.", a: "Dishes: omelette, spring rolls, pancake. Ingredients: flour, butter, pepper (hoặc onion, eggs, salt)." },
      { q: "Thịt lợn, thịt bò, lươn tiếng Anh là gì?", a: "pork, beef, eel." },
      { q: "flour và flower khác nhau thế nào?", a: "Đọc giống nhau. flour là bột mì, flower là bông hoa." },
    ],
    { phut: 12, tieuDe: "Luyện 12 phút · Gõ lại 12 từ Unit 5", cau: [
      DI("Từ vựng Unit 5", "'thịt lợn' tiếng Anh là gì?", ["pork"], "pork /pɔːk/ = thịt lợn."),
      DI("Từ vựng Unit 5", "'thịt bò' tiếng Anh là gì?", ["beef"], "beef /biːf/ = thịt bò."),
      DI("Từ vựng Unit 5", "'trứng tráng' tiếng Anh là gì?", ["omelette", "omelet", "an omelette"], "omelette /ˈɒmlət/: hai chữ t, kết thúc bằng e."),
      DI("Từ vựng Unit 5", "'bột mì' tiếng Anh là gì?", ["flour"], "flour = bột mì. Đừng viết thành flower (bông hoa)."),
      DI("Từ vựng Unit 5", "'bơ' (để rán bánh) tiếng Anh là gì?", ["butter"], "butter /ˈbʌtə(r)/ = bơ."),
      DI("Từ vựng Unit 5", "'nem rán' tiếng Anh là gì? (hai từ)", ["spring rolls", "spring roll"], "spring rolls = nem rán, chả giò."),
      TN("Từ vựng Unit 5", "'eel' nghĩa là gì?", ["con lươn", "con cá chép", "con tôm", "con cua"], "eel /iːl/ = con lươn."),
      TN("Dishes và ingredients", "Từ nào là một ingredient (nguyên liệu)?", ["pepper", "omelette", "spring rolls", "pancake"], "pepper (hạt tiêu) là nguyên liệu; ba từ kia là món ăn."),
      DI("Từ vựng Unit 5", "Điền một từ: We need eggs, milk and ______ to make pancakes. (bột mì)", ["flour"], "Làm bánh kếp cần trứng, sữa và bột mì: flour."),
      DI("Từ vựng Unit 5", "Điền một từ: Cut two ______ into small pieces. (củ hành tây, số nhiều)", ["onions"], "onion đếm được; sau 'two' phải thêm s: onions."),
    ] });

  /* ===== Thứ Sáu 27/11 · Ngữ pháp Unit 5: some, a lot of, How much / How many ===== */
  window.KIM_GIANG["anh-np-1127"] = {
    mon: "anh", ngay: "2026-11-27",
    tieuDe: "Ngữ pháp Unit 5 · Vì sao hỏi How many eggs nhưng lại hỏi How much milk",
    sgk: "Tiếng Anh 7 Global Success, Unit 5 A closer look 2 (tr. 53–54)",
    motCau: "Tiếng Anh chia danh từ làm hai loại: loại đếm được từng cái (an egg, two eggs) và loại không đếm được từng cái (milk, rice, sugar). Chọn How many hay How much, thêm s hay không, dùng is hay are, tất cả đều phụ thuộc vào việc danh từ thuộc loại nào. Vậy việc đầu tiên khi gặp một câu là nhìn danh từ.",
    phan: [
      { ten: "Thế nào là danh từ đếm được và không đếm được?",
        doan: [
          "Quả trứng, quả táo, củ hành: Kim đếm được một quả, hai quả. Đó là danh từ đếm được, có dạng số ít (an egg) và số nhiều (eggs).",
          "Sữa, nước, gạo, đường, bơ: không ai nói 'một sữa, hai sữa'. Muốn đếm phải đếm qua vật đựng hoặc đơn vị: một chai sữa, một cân gạo. Đó là danh từ không đếm được: không thêm s, không dùng a/an, và động từ luôn chia số ít.",
        ],
        kn: [
          { ten: "Đếm được", de: "Có a/an và có số nhiều.", vd: "an apple – apples; an onion – onions; a pancake – pancakes." },
          { ten: "Không đếm được", de: "Không a/an, không s; đi với is.", vd: "milk, water, rice, sugar, salt, butter, flour, beef, pork, bread." },
          { ten: "Đếm qua đơn vị", de: "Đơn vị thì đếm được.", vd: "a bottle of water – two bottles of water; a kilo of beef." },
        ] },
      { ten: "Vì sao có hai cách hỏi 'bao nhiêu'?",
        doan: [
          "How many dùng để hỏi số lượng đếm được, nên đi với danh từ số nhiều: How many eggs do we need? Câu trả lời là một con số: Three.",
          "How much dùng để hỏi lượng của thứ không đếm được: How much milk do we need? Câu trả lời là một lượng kèm đơn vị: One litre. How much còn dùng để hỏi giá tiền, vì tiền (money) cũng không đếm được: How much is this cake?",
        ],
        hop: { nhan: "Mẹo kiểm tra", chu: "Nhìn danh từ ngay sau chỗ trống. Có s ở cuối (eggs, apples, bottles) thì How many. Không có s (milk, rice, sugar) thì How much." } },
      { ten: "some và a lot of / lots of dùng khi nào?",
        doan: [
          "some nghĩa là một ít, một vài. a lot of và lots of nghĩa là nhiều. Cả ba đều dùng được với cả hai loại danh từ, nên Kim không phải lo chọn sai loại. Chỉ cần nhớ: danh từ đếm được đứng sau chúng phải ở số nhiều.",
        ],
        kn: [
          { ten: "some", de: "Dùng trong câu khẳng định và trong lời mời, lời đề nghị.", vd: "There are some eggs. There is some milk. Would you like some tea?" },
          { ten: "a lot of / lots of", de: "Hai cách nói nghĩa như nhau. Nhớ chữ of.", vd: "She eats a lot of vegetables. There is lots of sugar in this cake." },
        ] },
    ],
    doiChieu: [
      ["How many + …?", "danh từ đếm được số nhiều: eggs, apples"],
      ["How much + …?", "danh từ không đếm được: milk, rice; hỏi giá"],
      ["some", "một ít, một vài; cả hai loại danh từ"],
      ["a lot of = lots of", "nhiều; cả hai loại danh từ"],
      ["There is + …", "danh từ số ít hoặc không đếm được"],
      ["There are + …", "danh từ số nhiều"],
    ],
    meo: "Nhìn danh từ trước, chọn từ sau. Có s thì many và are; không có s thì much và is.",
    tuKiemTra: [
      { q: "Vì sao nói 'How much rice' mà không nói 'How many rices'?", a: "Vì rice là danh từ không đếm được: không thêm s và phải hỏi bằng How much." },
      { q: "Sửa câu: There are some milk in the fridge.", a: "There is some milk in the fridge. milk không đếm được nên dùng is." },
      { q: "'bottles of water' đếm được hay không?", a: "Đếm được, vì ta đếm cái chai: How many bottles of water do you want?" },
    ],
    luyen: { phut: 15, tieuDe: "Luyện 15 phút · some, a lot of, How much, How many", cau: [
      TN("Danh từ đếm được", "Danh từ nào KHÔNG đếm được?", ["rice", "egg", "apple", "bottle"], "rice (gạo, cơm) không đếm được từng cái."),
      TN("Danh từ đếm được", "Danh từ nào đếm được?", ["onion", "sugar", "water", "butter"], "an onion, two onions: đếm được."),
      DI("How much / How many", "Điền much hoặc many: How ______ eggs are there in the fridge?", ["many"], "eggs có s, đếm được nên dùng many.", "much / many"),
      DI("How much / How many", "Điền much hoặc many: How ______ sugar do you put in your tea?", ["much"], "sugar không đếm được nên dùng much.", "much / many"),
      DI("How much / How many", "Điền much hoặc many: How ______ bottles of water do we need?", ["many"], "Danh từ được đếm ở đây là bottles (cái chai), có s nên dùng many.", "much / many"),
      DI("How much / How many", "Điền much hoặc many: How ______ is a kilo of beef? – 250,000 dong.", ["much"], "Hỏi giá tiền luôn dùng How much.", "much / many"),
      DI("is / are", "Điền is hoặc are: There ______ some butter on the table.", ["is"], "butter không đếm được nên động từ chia số ít.", "is / are"),
      DI("is / are", "Điền is hoặc are: There ______ a lot of apples in the basket.", ["are"], "apples là số nhiều nên dùng are.", "is / are"),
      TN("some / a lot of", "Chọn câu đúng:", ["My brother drinks lots of milk.", "My brother drinks lots milk.", "My brother drinks a lot milk.", "My brother drinks many milk."], "lots of / a lot of phải có of; many không đi với milk vì milk không đếm được."),
      TN("some / a lot of", "Would you like ______ lemonade?", ["some", "many", "a", "how much"], "Lời mời dùng some; lemonade không đếm được nên không dùng a hay many."),
    ] },
  };

  /* ===== Thứ Ba 01/12 · Từ vựng Unit 5 (2): đo lường, nấu phở, hỏi giá ===== */
  baiTuVung("anh-tv-1201", "2026-12-01",
    "Từ vựng Unit 5 · phần 2: đong đếm trong bếp và bài đọc về phở",
    "Tiếng Anh 7 Global Success, Unit 5 A closer look 1, Communication, Skills 1 (tr. 52–56)",
    "Hôm nay thêm 12 từ: các đơn vị đong đếm, và những từ cần để hiểu bài đọc về phở. Các đơn vị luôn đi theo mẫu a … of …: a bottle of water, a kilo of beef.",
    [
      { ten: "Nhóm 1 · Đơn vị đong đếm", doan: "Mẫu chung: a + đơn vị + of + thực phẩm. Thực phẩm phía sau không thêm s nếu là danh từ không đếm được.", tu: [
        ["teaspoon", "/ˈtiːspuːn/", "thìa cà phê", "Add a teaspoon of salt."],
        ["tablespoon", "/ˈteɪblspuːn/", "thìa canh", "Two tablespoons of sugar, please."],
        ["litre", "/ˈliːtə(r)/", "lít", "We need a litre of milk."],
        ["bottle", "/ˈbɒtl/", "cái chai", "A bottle of mineral water is 5,000 dong."],
      ], hop: { nhan: "Viết tắt hay gặp", chu: "tsp = teaspoon, tbsp = tablespoon, g = gram, kg = kilo, ml = millilitre, l = litre." } },
      { ten: "Nhóm 2 · Bài đọc về phở", tu: [
        ["broth", "/brɒθ/", "nước dùng", "The broth for pho is very tasty."],
        ["stew", "/stjuː/", "hầm, ninh", "They stew beef bones for a long time."],
        ["bone", "/bəʊn/", "xương", "The broth is made from bones."],
        ["slice", "/slaɪs/", "lát mỏng", "Put some slices of beef on the noodles."],
      ] },
      { ten: "Nhóm 3 · Nói về món ăn", tu: [
        ["dish", "/dɪʃ/", "món ăn", "Pho is my favourite dish."],
        ["ingredient", "/ɪnˈɡriːdiənt/", "nguyên liệu", "What are the ingredients of this dish?"],
        ["tasty", "/ˈteɪsti/", "ngon", "This soup is really tasty."],
        ["mineral water", "/ˈmɪnərəl wɔːtə(r)/", "nước khoáng", "Can I have a bottle of mineral water?"],
      ] },
    ],
    "Thìa nhỏ pha trà là teaspoon, thìa to ăn canh là tablespoon. Hỏi giá một thứ: How much is…? Hỏi giá nhiều thứ: How much are…?",
    [
      { q: "Nói bằng tiếng Anh: một thìa cà phê muối, một lít sữa, hai chai nước.", a: "a teaspoon of salt, a litre of milk, two bottles of water." },
      { q: "Nước dùng phở bò được làm thế nào? Trả lời bằng một câu tiếng Anh.", a: "People stew beef bones for a long time to make the broth." },
      { q: "Hỏi giá một chai nước khoáng bằng tiếng Anh.", a: "How much is a bottle of mineral water?" },
    ],
    { phut: 12, tieuDe: "Luyện 12 phút · Gõ lại từ vựng Unit 5 phần 2", cau: [
      DI("Đơn vị đo lường", "'thìa cà phê' tiếng Anh là gì? (một từ)", ["teaspoon", "tea spoon"], "teaspoon: thìa nhỏ dùng pha trà (tea)."),
      DI("Đơn vị đo lường", "'cái chai' tiếng Anh là gì?", ["bottle", "a bottle"], "bottle /ˈbɒtl/: hai chữ t."),
      DI("Từ vựng Unit 5", "'nước dùng' (của phở) tiếng Anh là gì?", ["broth"], "broth /brɒθ/ = nước dùng."),
      DI("Từ vựng Unit 5", "'xương' tiếng Anh là gì?", ["bone", "bones"], "bone /bəʊn/ = xương."),
      DI("Từ vựng Unit 5", "'nguyên liệu' tiếng Anh là gì?", ["ingredient", "ingredients"], "ingredient /ɪnˈɡriːdiənt/ = nguyên liệu."),
      DI("Từ vựng Unit 5", "'ngon' tiếng Anh là gì? (bắt đầu bằng t)", ["tasty"], "tasty = ngon, có vị ngon. Từ gốc: taste (vị)."),
      TN("Từ vựng Unit 5", "'stew' nghĩa là gì?", ["hầm, ninh", "rán", "luộc nhanh", "nướng"], "stew = nấu lâu trong nước, tức hầm hoặc ninh."),
      TN("Đơn vị đo lường", "Cụm nào hợp lí?", ["a litre of milk", "a litre of salt", "a teaspoon of beef", "a bottle of flour"], "Chất lỏng đo bằng lít; muối đo bằng thìa, thịt bò bằng cân, bột mì bằng gram hoặc cân."),
      DI("Hỏi giá", "Điền is hoặc are: How much ______ three bottles of lemonade?", ["are"], "three bottles là số nhiều nên dùng are.", "is / are"),
      DI("Từ vựng Unit 5", "Điền một từ: Put some ______ of beef on the noodles. (lát mỏng, số nhiều)", ["slices"], "a slice – some slices: lát mỏng."),
    ] });

  /* ===== Thứ Tư 09/12 · Từ vựng Unit 6 (1): trường học ===== */
  baiTuVung("anh-tv-1209", "2026-12-09",
    "Từ vựng Unit 6 · phần 1: giới thiệu trường mình bằng tiếng Anh",
    "Tiếng Anh 7 Global Success, Unit 6 Getting started, A closer look 1 (tr. 60–62)",
    "12 từ hôm nay đủ để Kim tả một ngôi trường: trong trường có những phòng gì, học sinh làm gì, muốn vào trường thì phải làm gì.",
    [
      { ten: "Nhóm 1 · Các nơi trong trường", doan: "Gọi chung là school facilities: cơ sở vật chất của trường.", tu: [
        ["facilities", "/fəˈsɪlətiz/", "cơ sở vật chất", "Our school has modern facilities."],
        ["laboratory", "/ləˈbɒrətri/", "phòng thí nghiệm", "We do experiments in the laboratory."],
        ["library", "/ˈlaɪbrəri/", "thư viện", "I borrow books from the school library."],
        ["playground", "/ˈpleɪɡraʊnd/", "sân chơi", "Students play in the playground at break time."],
        ["gym", "/dʒɪm/", "phòng thể chất", "We have PE lessons in the gym."],
      ], hop: { nhan: "Dễ nhầm", chu: "library là thư viện (mượn sách), bookshop mới là hiệu sách. laboratory thường nói tắt là lab." } },
      { ten: "Nhóm 2 · Thi cử và học sinh", tu: [
        ["entrance exam", "/ˈentrəns ɪɡˈzæm/", "kì thi đầu vào", "Students must pass an entrance exam."],
        ["gifted", "/ˈɡɪftɪd/", "có năng khiếu", "It is a school for gifted students."],
        ["midterm", "/ˌmɪdˈtɜːm/", "giữa kì", "We have a midterm test in November."],
        ["pass", "/pɑːs/", "thi đỗ, vượt qua", "She passed the exam last year."],
      ] },
      { ten: "Nhóm 3 · Hoạt động ở trường", tu: [
        ["outdoor activity", "/ˈaʊtdɔː(r) ækˈtɪvəti/", "hoạt động ngoài trời", "We love outdoor activities like camping."],
        ["project", "/ˈprɒdʒekt/", "dự án, bài tập lớn", "Our group is doing a project on recycling."],
        ["take part in", "/teɪk pɑːt ɪn/", "tham gia", "I take part in the English club."],
      ] },
    ],
    "Muốn nhớ tên phòng, Kim nghĩ đến việc làm ở đó: experiments → laboratory, books → library, PE → gym, play → playground.",
    [
      { q: "Trường của Kim có những facilities nào? Nói ba thứ bằng tiếng Anh.", a: "Ví dụ: a library, a computer room, a playground (hoặc a laboratory, a gym)." },
      { q: "'Học sinh phải đỗ kì thi đầu vào' nói thế nào?", a: "Students must pass an entrance exam." },
      { q: "library và laboratory khác nhau thế nào?", a: "library: thư viện, nơi đọc và mượn sách. laboratory: phòng thí nghiệm." },
    ],
    { phut: 12, tieuDe: "Luyện 12 phút · Gõ lại từ vựng Unit 6 phần 1", cau: [
      DI("Từ vựng Unit 6", "'thư viện' tiếng Anh là gì?", ["library", "a library", "school library"], "library /ˈlaɪbrəri/ = thư viện."),
      DI("Từ vựng Unit 6", "'phòng thí nghiệm' tiếng Anh là gì?", ["laboratory", "lab", "a laboratory"], "laboratory, nói tắt là lab."),
      DI("Từ vựng Unit 6", "'sân chơi' tiếng Anh là gì? (một từ)", ["playground", "play ground", "a playground"], "playground = play (chơi) + ground (sân, mặt đất)."),
      DI("Từ vựng Unit 6", "'kì thi đầu vào' tiếng Anh là gì? (hai từ)", ["entrance exam", "an entrance exam", "entrance examination"], "entrance = lối vào, sự vào; exam = kì thi."),
      DI("Từ vựng Unit 6", "'có năng khiếu' tiếng Anh là gì? (bắt đầu bằng g)", ["gifted"], "gifted students = học sinh năng khiếu. gift còn có nghĩa là món quà, năng khiếu trời cho."),
      DI("Từ vựng Unit 6", "'tham gia' tiếng Anh là gì? (ba từ, bắt đầu bằng take)", ["take part in"], "take part in + hoạt động: tham gia."),
      TN("Từ vựng Unit 6", "'facilities' nghĩa là gì?", ["cơ sở vật chất", "môn học", "đồng phục", "kì thi"], "school facilities: phòng học, thư viện, sân chơi, phòng máy…"),
      TN("Từ vựng Unit 6", "Học sinh học thể dục khi trời mưa ở đâu?", ["in the gym", "in the library", "in the laboratory", "in the canteen"], "gym = phòng thể chất."),
      DI("Từ vựng Unit 6", "Điền một từ: We have a ______ test in the middle of the term. (giữa kì)", ["midterm", "mid-term", "mid term"], "midterm = mid (giữa) + term (học kì)."),
      DI("Từ vựng Unit 6", "Điền một từ: Camping and hiking are ______ activities. (ngoài trời)", ["outdoor"], "outdoor activities = hoạt động ngoài trời; trái nghĩa là indoor."),
    ] });

  /* ===== Thứ Sáu 11/12 · Ngữ pháp Unit 6: at, in, on ===== */
  window.KIM_GIANG["anh-np-1211"] = {
    mon: "anh", ngay: "2026-12-11",
    tieuDe: "Ngữ pháp Unit 6 · Chọn at, in hay on bằng cách hỏi: thời gian này to hay nhỏ, nơi này là điểm, mặt phẳng hay bên trong",
    sgk: "Tiếng Anh 7 Global Success, Unit 6 A closer look 2 (tr. 63–64)",
    motCau: "Ba giới từ at, in, on dùng cho cả thời gian lẫn nơi chốn, nhưng không phải học thuộc từng trường hợp. Với thời gian, cứ hình dung một cái phễu: khoảng thời gian dài nhất dùng in, ngắn lại một ngày dùng on, nhỏ nhất là một thời điểm thì dùng at. Với nơi chốn: bên trong dùng in, trên bề mặt dùng on, tại một điểm dùng at.",
    phan: [
      { ten: "Vì sao in May nhưng on 5th May và at 7 o'clock?",
        doan: [
          "Tháng Năm là một khoảng dài ba mươi mốt ngày, sự việc nằm ở đâu đó bên trong khoảng ấy, nên dùng in. Tương tự với năm, mùa, buổi trong ngày: in 2026, in summer, in the morning.",
          "Ngày 5 tháng Năm là đúng một ngày trên tờ lịch, nên dùng on. Cứ là một ngày cụ thể thì on: on Monday, on 5th May, on my birthday, on Monday morning.",
          "7 giờ là một điểm trên mặt đồng hồ, nên dùng at: at 7 o'clock, at 6.30, at noon, at night.",
        ],
        buoc: [
          { so: 1, ten: "in + khoảng thời gian dài", de: "Tháng, năm, mùa, buổi.", vd: "in December, in 2027, in winter, in the afternoon." },
          { so: 2, ten: "on + một ngày", de: "Thứ, ngày tháng, ngày lễ có chữ Day.", vd: "on Friday, on 20th November, on Teachers' Day." },
          { so: 3, ten: "at + một thời điểm", de: "Giờ, và vài cụm cố định.", vd: "at 7 a.m., at noon, at night, at the weekend, at break time." },
        ],
        hop: { nhan: "Hai chỗ hay sai", chu: "in the morning nhưng on Monday morning (đã có thứ thì theo thứ). in the evening nhưng at night." } },
      { ten: "Với nơi chốn thì chọn thế nào?",
        doan: [
          "in: ở bên trong một không gian có bao quanh, hoặc trong một thành phố, đất nước. on: nằm trên một bề mặt. at: tại một địa điểm coi như một điểm trên bản đồ, nhất là nơi ta đến để làm việc gì đó.",
        ],
        kn: [
          { ten: "in", de: "Bên trong; thành phố, nước.", vd: "in the classroom, in the library, in my bag, in Ha Noi, in Viet Nam." },
          { ten: "on", de: "Trên bề mặt; tầng nhà.", vd: "on the wall, on the desk, on the board, on the second floor." },
          { ten: "at", de: "Tại một điểm, một nơi hoạt động.", vd: "at school, at home, at the bus stop, at the school gate." },
        ] },
    ],
    doiChieu: [
      ["in + thời gian", "tháng, năm, mùa, buổi: in May, in 2026, in the morning"],
      ["on + thời gian", "thứ, ngày: on Monday, on 5th May"],
      ["at + thời gian", "giờ, thời điểm: at 7 o'clock, at noon, at night"],
      ["in + nơi chốn", "bên trong, thành phố: in the classroom, in Hue"],
      ["on + nơi chốn", "trên bề mặt: on the wall, on the first floor"],
      ["at + nơi chốn", "tại một điểm: at school, at home"],
    ],
    meo: "Thời gian: dài dùng in, một ngày dùng on, một thời điểm dùng at. Nơi chốn: trong dùng in, trên mặt dùng on, tại điểm dùng at.",
    tuKiemTra: [
      { q: "Điền giới từ: ___ 2026, ___ Sunday, ___ 9.15, ___ the evening, ___ night.", a: "in 2026, on Sunday, at 9.15, in the evening, at night." },
      { q: "Vì sao nói 'on Friday afternoon' chứ không phải 'in Friday afternoon'?", a: "Vì đã có thứ (Friday), tức là một ngày cụ thể, nên dùng on." },
      { q: "Tấm bản đồ treo ở đâu: in the wall hay on the wall?", a: "on the wall, vì bản đồ nằm trên bề mặt tường." },
    ],
    luyen: { phut: 15, tieuDe: "Luyện 15 phút · at, in, on", cau: [
      DI("Giới từ thời gian", "Điền at, in hoặc on: School starts ______ 7 o'clock.", ["at"], "Giờ là một thời điểm nên dùng at.", "at / in / on"),
      DI("Giới từ thời gian", "Điền at, in hoặc on: We have a long holiday ______ summer.", ["in"], "Mùa là khoảng thời gian dài nên dùng in.", "at / in / on"),
      DI("Giới từ thời gian", "Điền at, in hoặc on: The school festival is ______ 26th March.", ["on"], "Một ngày cụ thể dùng on.", "at / in / on"),
      DI("Giới từ thời gian", "Điền at, in hoặc on: We visit our grandparents ______ Sunday morning.", ["on"], "Có thứ (Sunday) nên dùng on, dù có chữ morning.", "at / in / on"),
      DI("Giới từ thời gian", "Điền at, in hoặc on: Quoc Hoc – Hue was founded ______ 1896.", ["in"], "Năm dùng in.", "at / in / on"),
      DI("Giới từ thời gian", "Điền at, in hoặc on: It is very quiet here ______ night.", ["at"], "at night là cụm cố định.", "at / in / on"),
      DI("Giới từ nơi chốn", "Điền at, in hoặc on: There is a clock ______ the wall.", ["on"], "Đồng hồ treo trên bề mặt tường.", "at / in / on"),
      DI("Giới từ nơi chốn", "Điền at, in hoặc on: The students are ______ the classroom.", ["in"], "Ở bên trong phòng học.", "at / in / on"),
      DI("Giới từ nơi chốn", "Điền at, in hoặc on: My mum is ______ home now.", ["at"], "at home, at school: coi như một điểm.", "at / in / on"),
      TN("Giới từ nơi chốn", "Our classroom is ______ the second floor.", ["on", "in", "at", "to"], "Tầng nhà dùng on: on the second floor."),
    ] },
  };

  /* ===== Thứ Ba 15/12 · Từ vựng Unit 6 (2): bài đọc về một ngôi trường ===== */
  baiTuVung("anh-tv-1215", "2026-12-15",
    "Từ vựng Unit 6 · phần 2: đọc và viết về một ngôi trường nổi tiếng",
    "Tiếng Anh 7 Global Success, Unit 6 Communication, Skills 1, Skills 2 (tr. 64–67)",
    "Bài đọc trong sách kể về một ngôi trường lâu đời. Để hiểu bài và viết được đoạn văn về trường mình, Kim cần thêm 11 từ: nhóm tả lịch sử ngôi trường và nhóm tả trường hôm nay.",
    [
      { ten: "Nhóm 1 · Lịch sử ngôi trường", tu: [
        ["found", "/faʊnd/", "thành lập", "The school was founded in 1896."],
        ["well-known", "/ˌwel ˈnəʊn/", "nổi tiếng", "It is a well-known school in Hue."],
        ["royal", "/ˈrɔɪəl/", "thuộc hoàng gia", "The king lived in the royal palace."],
        ["celebrate", "/ˈselɪbreɪt/", "kỉ niệm, tổ chức", "We celebrate Teachers' Day on 20th November."],
      ], hop: { nhan: "Dễ nhầm", chu: "found (thành lập) là một động từ riêng, quá khứ là founded. Còn found trong 'I found my pen' là quá khứ của find (tìm thấy)." } },
      { ten: "Nhóm 2 · Ngôi trường hôm nay", tu: [
        ["modern", "/ˈmɒdn/", "hiện đại", "The school has modern computer rooms."],
        ["equipment", "/ɪˈkwɪpmənt/", "thiết bị", "The laboratory has new equipment."],
        ["talented", "/ˈtæləntɪd/", "tài năng", "Many talented students study here."],
        ["intelligent", "/ɪnˈtelɪdʒənt/", "thông minh", "She is an intelligent girl."],
      ] },
      { ten: "Nhóm 3 · Hoạt động", tu: [
        ["school trip", "/skuːl trɪp/", "chuyến đi dã ngoại của trường", "We go on a school trip every year."],
        ["experiment", "/ɪkˈsperɪmənt/", "thí nghiệm", "We do experiments in science lessons."],
        ["grow vegetables", "/ɡrəʊ ˈvedʒtəblz/", "trồng rau", "Students grow vegetables in the school garden."],
      ] },
    ],
    "equipment là danh từ không đếm được: không nói 'equipments', không nói 'an equipment'. well-known và famous nghĩa như nhau.",
    [
      { q: "Nói bằng tiếng Anh: Trường tôi được thành lập năm 1990.", a: "My school was founded in 1990." },
      { q: "well-known đồng nghĩa với từ nào Kim đã biết?", a: "famous." },
      { q: "Viết hai câu về hoạt động Kim thích ở trường.", a: "Ví dụ: I like doing experiments in the laboratory. We go on a school trip every year." },
    ],
    { phut: 12, tieuDe: "Luyện 12 phút · Gõ lại từ vựng Unit 6 phần 2", cau: [
      DI("Từ vựng Unit 6", "'nổi tiếng' tiếng Anh là gì? (bắt đầu bằng w, có gạch nối)", ["well-known", "well known", "wellknown"], "well-known = famous = nổi tiếng."),
      DI("Từ vựng Unit 6", "'hiện đại' tiếng Anh là gì?", ["modern"], "modern /ˈmɒdn/ = hiện đại."),
      DI("Từ vựng Unit 6", "'thiết bị' tiếng Anh là gì?", ["equipment"], "equipment không đếm được, không thêm s."),
      DI("Từ vựng Unit 6", "'thí nghiệm' tiếng Anh là gì?", ["experiment", "an experiment", "experiments"], "do an experiment = làm thí nghiệm."),
      DI("Từ vựng Unit 6", "'thông minh' tiếng Anh là gì? (bắt đầu bằng i)", ["intelligent"], "intelligent /ɪnˈtelɪdʒənt/ = thông minh."),
      DI("Từ vựng Unit 6", "Điền một từ: The school was ______ in 1896. (được thành lập)", ["founded"], "found (thành lập) – founded."),
      TN("Từ vựng Unit 6", "'celebrate' nghĩa là gì?", ["kỉ niệm, tổ chức", "thi đỗ", "xây dựng", "tham quan"], "celebrate Teachers' Day = tổ chức kỉ niệm ngày Nhà giáo."),
      TN("Từ vựng Unit 6", "'royal families' là:", ["các gia đình hoàng gia", "các gia đình nông dân", "các gia đình giàu có", "các gia đình giáo viên"], "royal = thuộc về vua, hoàng gia."),
      TN("Từ vựng Unit 6", "Câu nào đúng?", ["The lab has a lot of new equipment.", "The lab has a lot of new equipments.", "The lab has an equipment.", "The lab has many equipment."], "equipment không đếm được: không s, không an, không many."),
      DI("Từ vựng Unit 6", "Điền một từ: Students ______ vegetables in the school garden. (trồng)", ["grow"], "grow vegetables = trồng rau."),
    ] });

  /* ===== Thứ Tư 23/12 · Ôn ngữ pháp Unit 4: so sánh ===== */
  window.KIM_GIANG["anh-np-1223"] = {
    mon: "anh", ngay: "2026-12-23",
    tieuDe: "Ôn ngữ pháp Unit 4 · Bốn cách nói hai thứ giống hay khác nhau",
    sgk: "Tiếng Anh 7 Global Success, Unit 4 A closer look 2 (tr. 43) và Review 2 (tr. 70)",
    motCau: "Khi so hai thứ, tiếng Anh có bốn mẫu câu ở Unit 4. Mỗi mẫu đi với một từ nối riêng và không đổi cho nhau được: like, the same as, different from, as … as. Lỗi mất điểm thường là dùng nhầm từ nối, ví dụ viết 'different with' hay 'the same like'.",
    phan: [
      { ten: "Nói hai thứ giống nhau",
        doan: ["Có ba cách, mạnh dần. like: trông giống, na ná. as … as: bằng nhau về một tính chất. the same as: giống hệt."],
        kn: [
          { ten: "like + danh từ", de: "Giống như.", vd: "This guitar looks like mine. She sings like a singer." },
          { ten: "as + tính từ + as", de: "Bằng nhau về tính chất đó. Tính từ giữ nguyên, không thêm -er, không thêm more.", vd: "This painting is as expensive as that one." },
          { ten: "the same as", de: "Giống hệt.", vd: "My answer is the same as yours." },
        ] },
      { ten: "Nói hai thứ khác nhau",
        doan: ["different from: khác với. not as … as: không bằng, tức là kém hơn về tính chất đó."],
        kn: [
          { ten: "different from", de: "Luôn là from.", vd: "City life is different from country life." },
          { ten: "not as + tính từ + as", de: "Người hay vật đứng trước kém hơn.", vd: "Nam is not as tall as Minh. (Nam thấp hơn Minh.)" },
        ],
        hop: { nhan: "Bài viết lại câu", chu: "Minh is taller than Nam. → Nam is not as tall as Minh. Đổi chỗ hai người, bỏ -er và than, thêm not as … as." } },
    ],
    doiChieu: [
      ["like + danh từ", "giống như"],
      ["as + tính từ + as", "bằng"],
      ["not as + tính từ + as", "không bằng"],
      ["the same as", "giống hệt"],
      ["different from", "khác với"],
    ],
    meo: "same đi với as, different đi với from. Giữa as … as là tính từ nguyên dạng.",
    tuKiemTra: [
      { q: "Sửa câu: My bag is different with your bag.", a: "My bag is different from your bag." },
      { q: "Viết lại bằng not as … as: A film ticket is cheaper than a concert ticket.", a: "A concert ticket is not as cheap as a film ticket." },
      { q: "Vì sao 'as taller as' sai?", a: "Giữa as … as phải là tính từ nguyên dạng: as tall as." },
    ],
    luyen: { phut: 12, tieuDe: "Luyện 12 phút · like, the same as, different from, as … as", cau: [
      DI("So sánh like/as/different", "Điền một từ: Your schoolbag is the same ______ mine.", ["as"], "the same as.", "as / from / like"),
      DI("So sánh like/as/different", "Điền một từ: Classical music is different ______ pop music.", ["from"], "different from.", "as / from / like"),
      DI("So sánh like/as/different", "Điền một từ: This photo is as beautiful ______ a painting.", ["as"], "as + tính từ + as.", "as / from / like"),
      DI("So sánh like/as/different", "Điền một từ: The boy sings ______ a professional singer. (giống như)", ["like"], "like + danh từ: giống như.", "as / from / like"),
      TN("So sánh like/as/different", "Chọn câu đúng:", ["My sister is as tall as me.", "My sister is as taller as me.", "My sister is as tall than me.", "My sister is same tall as me."], "as + tính từ nguyên dạng + as."),
      TN("So sánh like/as/different", "'Nam is not as tall as Minh' nghĩa là:", ["Nam thấp hơn Minh", "Nam cao hơn Minh", "Nam cao bằng Minh", "Nam và Minh đều thấp"], "not as … as = không bằng, tức là kém hơn."),
      TN("So sánh like/as/different", "Viết lại: 'Minh is taller than Nam.'", ["Nam is not as tall as Minh.", "Minh is not as tall as Nam.", "Nam is as tall as Minh.", "Nam is different as Minh."], "Đổi chỗ hai người và dùng not as … as."),
      TN("So sánh like/as/different", "Her taste in music is quite ______ mine. She likes rock, and I like folk songs.", ["different from", "the same as", "as same as", "like"], "Hai người thích hai loại nhạc khác nhau: different from."),
    ] },
  };

  /* ===== Thứ Ba 29/12 · Ôn cuối kì: hiện tại đơn và quá khứ đơn ===== */
  window.KIM_GIANG["anh-np-1229"] = {
    mon: "anh", ngay: "2026-12-29",
    tieuDe: "Ôn cuối kì · Hiện tại đơn và quá khứ đơn: nhìn từ chỉ thời gian trước, chia động từ sau",
    sgk: "Tiếng Anh 7 Global Success, Unit 1 và Unit 3 (A closer look 2) và đề cương của trường",
    motCau: "Học kì I có hai thì. Hiện tại đơn nói việc lặp đi lặp lại, thói quen, sự thật. Quá khứ đơn nói việc đã xong ở một lúc trong quá khứ. Trong câu gần như luôn có một từ chỉ thời gian báo cho Kim biết dùng thì nào; tìm ra từ đó là xong một nửa.",
    phan: [
      { ten: "Vì sao 'he plays' có s mà 'they play' thì không?",
        doan: [
          "Ở thì hiện tại đơn, khi chủ ngữ là một người hay một vật không phải người nói và người nghe (he, she, it, my mum, Nam), động từ thêm s hoặc es. Với I, you, we, they thì động từ giữ nguyên.",
          "Câu phủ định và câu hỏi mượn trợ động từ do hoặc does. Khi đã có does thì chữ s chuyển sang does, động từ chính trở về nguyên dạng: She doesn't like, không viết She doesn't likes.",
        ],
        kn: [
          { ten: "Dấu hiệu", de: "always, usually, often, sometimes, never, every day, on Sundays.", vd: "My dad goes jogging every morning." },
          { ten: "Thêm es", de: "Động từ tận cùng o, s, x, ch, sh.", vd: "go – goes, watch – watches, wash – washes. Riêng have – has." },
          { ten: "Phủ định và câu hỏi", de: "don't / doesn't + động từ nguyên dạng; Do / Does + chủ ngữ + động từ nguyên dạng?", vd: "He doesn't play chess. Does she collect stamps?" },
        ] },
      { ten: "Quá khứ đơn khác ở đâu?",
        doan: [
          "Việc đã xảy ra và đã xong: động từ thêm ed (play – played, donate – donated) hoặc đổi hẳn dạng nếu là động từ bất quy tắc (go – went, buy – bought). Thì này không phân biệt chủ ngữ: I went, she went, they went.",
          "Phủ định và câu hỏi mượn did. Đã có did thì động từ chính trở về nguyên dạng: We didn't go, Did you see?",
        ],
        kn: [
          { ten: "Dấu hiệu", de: "yesterday, last week, last summer, two days ago, in 2020.", vd: "We planted trees last Sunday." },
          { ten: "12 động từ bất quy tắc cần thuộc", de: "go – went, do – did, have – had, make – made, see – saw, buy – bought.", vd: "eat – ate, give – gave, take – took, come – came, teach – taught, grow – grew." },
        ],
        hop: { nhan: "Sở thích + V-ing", chu: "Sau like, love, enjoy, hate, động từ thêm ing dù câu ở thì nào: She enjoys making models. I liked collecting stamps when I was small." } },
    ],
    doiChieu: [
      ["every day, usually, often", "hiện tại đơn: he plays / they play"],
      ["yesterday, last…, …ago", "quá khứ đơn: played, went"],
      ["doesn't / does + …", "động từ nguyên dạng"],
      ["didn't / did + …", "động từ nguyên dạng"],
      ["like, enjoy, love, hate + …", "V-ing"],
    ],
    meo: "Ba bước: gạch chân từ chỉ thời gian, xác định thì, rồi mới nhìn chủ ngữ để chia. Thấy does hoặc did thì động từ chính để nguyên.",
    tuKiemTra: [
      { q: "Sửa câu: She doesn't likes fast food.", a: "She doesn't like fast food. Đã có doesn't thì động từ để nguyên." },
      { q: "Sửa câu: Did you went to the book fair yesterday?", a: "Did you go to the book fair yesterday? Đã có did thì động từ để nguyên." },
      { q: "Quá khứ của teach, buy, grow?", a: "taught, bought, grew." },
    ],
    luyen: { phut: 15, tieuDe: "Luyện 15 phút · Chia động từ hai thì", cau: [
      DI("Hiện tại đơn", "Chia động từ (watch): My brother ______ cartoons every evening.", ["watches"], "every evening → hiện tại đơn; chủ ngữ số ít, watch tận cùng ch nên thêm es.", "Gõ dạng đúng của động từ"),
      DI("Hiện tại đơn", "Chia động từ (not/like): She ______ fast food. (viết dạng rút gọn)", ["doesn't like", "does not like", "doesnt like"], "Chủ ngữ she: doesn't + động từ nguyên dạng.", "Gõ dạng đúng của động từ"),
      DI("Quá khứ đơn", "Chia động từ (donate): Last month our class ______ 50 books to the library.", ["donated"], "Last month → quá khứ đơn; donate thêm d.", "Gõ dạng đúng của động từ"),
      DI("Quá khứ đơn", "Chia động từ (go): We ______ to Hue two years ago.", ["went"], "two years ago → quá khứ đơn; go – went.", "Gõ dạng đúng của động từ"),
      DI("Quá khứ đơn", "Chia động từ (buy): Mum ______ a lot of vegetables yesterday.", ["bought"], "yesterday → quá khứ đơn; buy – bought.", "Gõ dạng đúng của động từ"),
      DI("Quá khứ đơn", "Chia động từ (not/see): I ______ you at the school festival last Saturday. (viết dạng rút gọn)", ["didn't see", "did not see", "didnt see"], "Phủ định quá khứ đơn: didn't + động từ nguyên dạng.", "Gõ dạng đúng của động từ"),
      DI("V-ing sau động từ sở thích", "Chia động từ (collect): My dad enjoys ______ old coins.", ["collecting"], "enjoy + V-ing.", "Gõ dạng đúng của động từ"),
      TN("Hiện tại đơn", "______ your sister play the piano?", ["Does", "Do", "Is", "Did"], "Hiện tại đơn, chủ ngữ your sister (số ít) nên dùng Does."),
      TN("Quá khứ đơn", "______ they plant trees in the school garden last week?", ["Did", "Do", "Does", "Were"], "last week → quá khứ đơn, câu hỏi dùng Did."),
      TN("Hiện tại đơn", "Câu nào đúng?", ["He has breakfast at 6.30 every day.", "He have breakfast at 6.30 every day.", "He haves breakfast at 6.30 every day.", "He having breakfast at 6.30 every day."], "have đi với he/she/it đổi thành has."),
    ] },
  };
})();

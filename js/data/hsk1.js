export const HSK1_DATA = {
  id: "hsk1",
  title: "HSK 1",
  description: "Giao tiếp sơ cấp (100 từ · 10 bài · 20 điểm ngữ pháp): chào hỏi, gia đình, số đếm, thời gian, ăn uống.",
  lessons: [
    {
      id: "hsk1-l1",
      title: "Bài 1: Chào hỏi & Làm quen",
      subtitle: "Đại từ nhân xưng và các câu chào thông dụng",
      words: [
        { id: "hsk1-1", hanzi: "你好", pinyin: "nǐ hǎo", meaning: "Xin chào", example: { hanzi: "你好，很高兴认识你。", pinyin: "Nǐ hǎo, hěn gāoxìng rènshi nǐ.", vi: "Xin chào, rất vui được làm quen với bạn." } },
        { id: "hsk1-2", hanzi: "谢谢", pinyin: "xièxie", meaning: "Cảm ơn", example: { hanzi: "谢谢你的帮助。", pinyin: "Xièxie nǐ de bāngzhù.", vi: "Cảm ơn sự giúp đỡ của bạn." } },
        { id: "hsk1-3", hanzi: "不客气", pinyin: "bú kèqi", meaning: "Đừng khách sáo / Không có gì", example: { hanzi: "不客气，这是我应该做的。", pinyin: "Bú kèqi, zhè shì wǒ yīnggāi zuò de.", vi: "Đừng khách sáo, đây là việc tôi nên làm." } },
        { id: "hsk1-4", hanzi: "再见", pinyin: "zàijiàn", meaning: "Tạm biệt", example: { hanzi: "明天见，再见！", pinyin: "Míngtiān jiàn, zàijiàn!", vi: "Ngày mai gặp lại, tạm biệt!" } },
        { id: "hsk1-5", hanzi: "老师", pinyin: "lǎoshī", meaning: "Giáo viên / Thầy cô", example: { hanzi: "王老师，您好！", pinyin: "Wáng lǎoshī, nín hǎo!", vi: "Chào thầy/cô Vương ạ!" } },
        { id: "hsk1-6", hanzi: "学生", pinyin: "xuésheng", meaning: "Học sinh / Sinh viên", example: { hanzi: "我是大学学生。", pinyin: "Wǒ shì dàxué xuésheng.", vi: "Tôi là sinh viên đại học." } },
        { id: "hsk1-7", hanzi: "我", pinyin: "wǒ", meaning: "Tôi / Mình", example: { hanzi: "我叫大卫。", pinyin: "Wǒ jiào Dàwèi.", vi: "Tôi tên là David." } },
        { id: "hsk1-8", hanzi: "你", pinyin: "nǐ", meaning: "Bạn / Cậu", example: { hanzi: "你叫什么名字？", pinyin: "Nǐ jiào shénme míngzi?", vi: "Bạn tên là gì?" } },
        { id: "hsk1-9", hanzi: "他", pinyin: "tā", meaning: "Anh ấy / Ông ấy", example: { hanzi: "他是我的好朋友。", pinyin: "Tā shì wǒ de hǎo péngyou.", vi: "Anh ấy là bạn thân của tôi." } },
        { id: "hsk1-10", hanzi: "她", pinyin: "tā", meaning: "Cô ấy / Chị ấy", example: { hanzi: "她是中国老师。", pinyin: "Tā shì Zhōngguó lǎoshī.", vi: "Cô ấy là giáo viên Trung Quốc." } }
      ],
      grammar: [
        {
          title: "Câu với động từ 是 (shì - là)",
          pattern: "Chủ ngữ + 是 + Danh từ / Cụm danh từ",
          explanation: "Dùng để giới thiệu nghề nghiệp, quốc tịch hoặc danh tính. Phủ định dùng 不是 (bú shì).",
          examples: [
            { hanzi: "我是学生。", pinyin: "Wǒ shì xuésheng.", vi: "Tôi là học sinh." },
            { hanzi: "她不是老师。", pinyin: "Tā bú shì lǎoshī.", vi: "Cô ấy không phải giáo viên." }
          ]
        },
        {
          title: "Câu hỏi với đại từ nghi vấn 什么 (shénme - cái gì)",
          pattern: "Chủ ngữ + Động từ + 什么 (+ Danh từ)?",
          explanation: "Đặt 什么 vào đúng vị trí của phần thông tin cần hỏi, không đảo ngữ lên đầu câu.",
          examples: [
            { hanzi: "你叫什么名字？", pinyin: "Nǐ jiào shénme míngzi?", vi: "Bạn tên là gì?" },
            { hanzi: "这是什么书？", pinyin: "Zhè shì shénme shū?", vi: "Đây là sách gì?" }
          ]
        }
      ],
      sentences: [
        { tokens: ["我", "是", "学生"], pinyin: "Wǒ shì xuésheng.", meaning: "Tôi là học sinh." },
        { tokens: ["谢谢", "王", "老师"], pinyin: "Xièxie Wáng lǎoshī.", meaning: "Cảm ơn thầy/cô Vương." }
      ]
    },
    {
      id: "hsk1-l2",
      title: "Bài 2: Gia đình & Bạn bè",
      subtitle: "Các thành viên trong gia đình và đại từ sở hữu",
      words: [
        { id: "hsk1-11", hanzi: "爸爸", pinyin: "bàba", meaning: "Bố / Cha", example: { hanzi: "我爸爸是医生。", pinyin: "Wǒ bàba shì yīshēng.", vi: "Bố tôi là bác sĩ." } },
        { id: "hsk1-12", hanzi: "妈妈", pinyin: "māma", meaning: "Mẹ", example: { hanzi: "妈妈在家做饭。", pinyin: "Māma zài jiā zuò fàn.", vi: "Mẹ đang nấu cơm ở nhà." } },
        { id: "hsk1-13", hanzi: "朋友", pinyin: "péngyou", meaning: "Bạn bè", example: { hanzi: "他是我的好朋友。", pinyin: "Tā shì wǒ de hǎo péngyou.", vi: "Anh ấy là bạn thân của tôi." } },
        { id: "hsk1-14", hanzi: "家", pinyin: "jiā", meaning: "Nhà / Gia đình", example: { hanzi: "我家有四口人。", pinyin: "Wǒ jiā yǒu sì kǒu rén.", vi: "Gia đình tôi có bốn người." } },
        { id: "hsk1-15", hanzi: "儿子", pinyin: "érzi", meaning: "Con trai", example: { hanzi: "他的儿子今年五岁。", pinyin: "Tā de érzi jīnnián wǔ suì.", vi: "Con trai anh ấy năm nay 5 tuổi." } },
        { id: "hsk1-16", hanzi: "女儿", pinyin: "nǚ'ér", meaning: "Con gái", example: { hanzi: "我的女儿很喜欢看书。", pinyin: "Wǒ de nǚ'ér hěn xǐhuan kàn shū.", vi: "Con gái tôi rất thích đọc sách." } },
        { id: "hsk1-17", hanzi: "同学", pinyin: "tóngxué", meaning: "Bạn cùng lớp", example: { hanzi: "我们都是同班同学。", pinyin: "Wǒmen dōu shì tóngbān tóngxué.", vi: "Chúng tôi đều là bạn cùng lớp." } },
        { id: "hsk1-18", hanzi: "人", pinyin: "rén", meaning: "Người", example: { hanzi: "这里有很多人。", pinyin: "Zhèlǐ yǒu hěn duō rén.", vi: "Ở đây có rất nhiều người." } },
        { id: "hsk1-19", hanzi: "名字", pinyin: "míngzi", meaning: "Tên", example: { hanzi: "你的名字很好听。", pinyin: "Nǐ de míngzi hěn hǎotīng.", vi: "Tên của bạn nghe rất hay." } },
        { id: "hsk1-20", hanzi: "我们", pinyin: "wǒmen", meaning: "Chúng tôi / Chúng ta", example: { hanzi: "我们一起去学校吧。", pinyin: "Wǒmen yìqǐ qù xuéxiào ba.", vi: "Chúng ta cùng đi đến trường nhé." } }
      ],
      grammar: [
        {
          title: "Trợ từ kết cấu 的 (de - của)",
          pattern: "Định ngữ + 的 + Danh từ",
          explanation: "Biểu thị quan hệ sở hữu hoặc miêu tả. Với người thân trong gia đình, có thể lược bỏ 的 (ví dụ: 我爸爸).",
          examples: [
            { hanzi: "这是我的书。", pinyin: "Zhè shì wǒ de shū.", vi: "Đây là sách của tôi." },
            { hanzi: "她是我妈妈。", pinyin: "Tā shì wǒ māma.", vi: "Bà ấy là mẹ tôi." }
          ]
        },
        {
          title: "Động từ 有 (yǒu - có) & 没有 (méiyǒu - không có)",
          pattern: "Chủ ngữ + 有 / 没有 + Tân ngữ",
          explanation: "Dùng để nói sở hữu hoặc số lượng thành viên. Lưu ý phủ định của 有 luôn là 没有, không dùng 不有.",
          examples: [
            { hanzi: "我家有四口人。", pinyin: "Wǒ jiā yǒu sì kǒu rén.", vi: "Nhà tôi có bốn người." },
            { hanzi: "我没有弟弟。", pinyin: "Wǒ méiyǒu dìdi.", vi: "Tôi không có em trai." }
          ]
        }
      ],
      sentences: [
        { tokens: ["我", "爸爸", "是", "医生"], pinyin: "Wǒ bàba shì yīshēng.", meaning: "Bố tôi là bác sĩ." },
        { tokens: ["他", "是", "我", "的", "好", "朋友"], pinyin: "Tā shì wǒ de hǎo péngyou.", meaning: "Anh ấy là bạn thân của tôi." }
      ]
    },
    {
      id: "hsk1-l3",
      title: "Bài 3: Số đếm & Tuổi tác",
      subtitle: "Các con số cơ bản từ 1 đến 10 và cách hỏi tuổi",
      words: [
        { id: "hsk1-21", hanzi: "一", pinyin: "yī", meaning: "Một (1)", example: { hanzi: "我买了一本书。", pinyin: "Wǒ mǎi le yì běn shū.", vi: "Tôi đã mua một quyển sách." } },
        { id: "hsk1-22", hanzi: "二", pinyin: "èr", meaning: "Hai (2)", example: { hanzi: "二楼有教室。", pinyin: "Èr lóu yǒu jiàoshì.", vi: "Tầng hai có phòng học." } },
        { id: "hsk1-23", hanzi: "三", pinyin: "sān", meaning: "Ba (3)", example: { hanzi: "桌上有三个杯子。", pinyin: "Zhuō shàng yǒu sān gè bēizi.", vi: "Trên bàn có ba cái cốc." } },
        { id: "hsk1-24", hanzi: "四", pinyin: "sì", meaning: "Bốn (4)", example: { hanzi: "现在四点半。", pinyin: "Xiànzài sì diǎn bàn.", vi: "Bây giờ là bốn giờ rưỡi." } },
        { id: "hsk1-25", hanzi: "五", pinyin: "wǔ", meaning: "Năm (5)", example: { hanzi: "我每天学习五个小时。", pinyin: "Wǒ měitiān xuéxí wǔ gè xiǎoshí.", vi: "Tôi học năm tiếng mỗi ngày." } },
        { id: "hsk1-26", hanzi: "六", pinyin: "liù", meaning: "Sáu (6)", example: { hanzi: "六月天气很热。", pinyin: "Liù yuè tiānqì hěn rè.", vi: "Tháng sáu thời tiết rất nóng." } },
        { id: "hsk1-27", hanzi: "七", pinyin: "qī", meaning: "Bảy (7)", example: { hanzi: "一星期有七天。", pinyin: "Yì xīngqī yǒu qī tiān.", vi: "Một tuần có bảy ngày." } },
        { id: "hsk1-28", hanzi: "八", pinyin: "bā", meaning: "Tám (8)", example: { hanzi: "我早上八点起床。", pinyin: "Wǒ zǎoshang bā diǎn qǐchuáng.", vi: "Tôi dậy lúc tám giờ sáng." } },
        { id: "hsk1-29", hanzi: "九", pinyin: "jiǔ", meaning: "Chín (9)", example: { hanzi: "他今年九岁了。", pinyin: "Tā jīnnián jiǔ suì le.", vi: "Năm nay cậu bé chín tuổi rồi." } },
        { id: "hsk1-30", hanzi: "十", pinyin: "shí", meaning: "Mười (10)", example: { hanzi: "我有十块钱。", pinyin: "Wǒ yǒu shí kuài qián.", vi: "Tôi có mười tệ." } }
      ],
      grammar: [
        {
          title: "Cách dùng lượng từ 个 (gè)",
          pattern: "Số từ + 个 + Danh từ",
          explanation: "Trong tiếng Trung, giữa số từ và danh từ bắt buộc phải có lượng từ. 个 là lượng từ phổ biến nhất cho người và đồ vật.",
          examples: [
            { hanzi: "三个朋友", pinyin: "sān gè péngyou", vi: "ba người bạn" },
            { hanzi: "五个苹果", pinyin: "wǔ gè píngguǒ", vi: "năm quả táo" }
          ]
        },
        {
          title: "Hỏi tuổi với 几岁 (jǐ suì) & 多大 (duō dà)",
          pattern: "Chủ ngữ + 今年 + 几岁 / 多大?",
          explanation: "几岁 thường dùng để hỏi trẻ em (dưới 10 tuổi); 多大 dùng cho thanh niên hoặc người lớn.",
          examples: [
            { hanzi: "你女儿几岁了？", pinyin: "Nǐ nǚ'ér jǐ suì le?", vi: "Con gái bạn mấy tuổi rồi?" },
            { hanzi: "你今年多大？", pinyin: "Nǐ jīnnián duō dà?", vi: "Năm nay bạn bao nhiêu tuổi?" }
          ]
        }
      ],
      sentences: [
        { tokens: ["他", "今年", "九", "岁", "了"], pinyin: "Tā jīnnián jiǔ suì le.", meaning: "Năm nay cậu ấy chín tuổi rồi." },
        { tokens: ["桌子上", "有", "三", "个", "杯子"], pinyin: "Zhuōzi shàng yǒu sān gè bēizi.", meaning: "Trên bàn có ba cái cốc." }
      ]
    },
    {
      id: "hsk1-l4",
      title: "Bài 4: Thời gian & Lịch trình",
      subtitle: "Hỏi ngày tháng, thứ trong tuần và giờ giấc",
      words: [
        { id: "hsk1-31", hanzi: "今天", pinyin: "jīntiān", meaning: "Hôm nay", example: { hanzi: "今天星期三。", pinyin: "Jīntiān xīngqīsān.", vi: "Hôm nay là thứ Tư." } },
        { id: "hsk1-32", hanzi: "明天", pinyin: "míngtiān", meaning: "Ngày mai", example: { hanzi: "明天我去看电影。", pinyin: "Míngtiān wǒ qù kàn diànyǐng.", vi: "Ngày mai tôi đi xem phim." } },
        { id: "hsk1-33", hanzi: "昨天", pinyin: "zuótiān", meaning: "Hôm qua", example: { hanzi: "昨天北京下雨了。", pinyin: "Zuótiān Běijīng xiàyǔ le.", vi: "Hôm qua Bắc Kinh đã mưa." } },
        { id: "hsk1-34", hanzi: "现在", pinyin: "xiànzài", meaning: "Bây giờ", example: { hanzi: "现在几点了？", pinyin: "Xiànzài jǐ diǎn le?", vi: "Bây giờ là mấy giờ rồi?" } },
        { id: "hsk1-35", hanzi: "点", pinyin: "diǎn", meaning: "Giờ", example: { hanzi: "我们九点上课。", pinyin: "Wǒmen jiǔ diǎn shàngkè.", vi: "Chúng tôi vào học lúc 9 giờ." } },
        { id: "hsk1-36", hanzi: "分钟", pinyin: "fēnzhōng", meaning: "Phút", example: { hanzi: "请等我十分钟。", pinyin: "Qǐng děng wǒ shí fēnzhōng.", vi: "Xin đợi tôi mười phút." } },
        { id: "hsk1-37", hanzi: "年", pinyin: "nián", meaning: "Năm", example: { hanzi: "今年是二零二六年。", pinyin: "Jīnnián shì èr líng èr liù nián.", vi: "Năm nay là năm 2026." } },
        { id: "hsk1-38", hanzi: "月", pinyin: "yuè", meaning: "Tháng", example: { hanzi: "十月我很忙。", pinyin: "Shí yuè wǒ hěn máng.", vi: "Tháng mười tôi rất bận." } },
        { id: "hsk1-39", hanzi: "星期", pinyin: "xīngqī", meaning: "Tuần / Thứ", example: { hanzi: "这个星期天我休息。", pinyin: "Zhège xīngqītiān wǒ xiūxi.", vi: "Chủ nhật tuần này tôi nghỉ ngơi." } },
        { id: "hsk1-40", hanzi: "上午", pinyin: "shàngwǔ", meaning: "Buổi sáng", example: { hanzi: "上午我在图书馆学习。", pinyin: "Shàngwǔ wǒ zài túshūguǎn xuéxí.", vi: "Buổi sáng tôi học ở thư viện." } }
      ],
      grammar: [
        {
          title: "Trật tự thời gian trong tiếng Trung",
          pattern: "Năm + 月 (Tháng) + 号/日 (Ngày) + 星期 (Thứ)",
          explanation: "Tiếng Trung luôn sắp xếp đơn vị thời gian từ lớn đến nhỏ, ngược với tiếng Việt.",
          examples: [
            { hanzi: "2026年5月1号", pinyin: "2026 nián 5 yuè 1 hào", vi: "Ngày 1 tháng 5 năm 2026" },
            { hanzi: "今天星期几？", pinyin: "Jīntiān xīngqī jǐ?", vi: "Hôm nay là thứ mấy?" }
          ]
        },
        {
          title: "Vị trí của trạng ngữ thời gian",
          pattern: "Chủ ngữ + Thời gian + Động từ / Thời gian + Chủ ngữ + Động từ",
          explanation: "Từ chỉ thời gian đứng trước động từ (hoặc đứng đầu câu), không đặt ở cuối câu như tiếng Việt.",
          examples: [
            { hanzi: "我明天去北京。", pinyin: "Wǒ míngtiān qù Běijīng.", vi: "Ngày mai tôi đi Bắc Kinh." },
            { hanzi: "上午我在家。", pinyin: "Shàngwǔ wǒ zài jiā.", vi: "Buổi sáng tôi ở nhà." }
          ]
        }
      ],
      sentences: [
        { tokens: ["现在", "几", "点", "了"], pinyin: "Xiànzài jǐ diǎn le?", meaning: "Bây giờ là mấy giờ rồi?" },
        { tokens: ["明天", "我", "去", "看", "电影"], pinyin: "Míngtiān wǒ qù kàn diànyǐng.", meaning: "Ngày mai tôi đi xem phim." }
      ]
    },
    {
      id: "hsk1-l5",
      title: "Bài 5: Ăn uống & Đồ uống",
      subtitle: "Gọi món, đồ ăn, trái cây và đồ uống hằng ngày",
      words: [
        { id: "hsk1-41", hanzi: "水", pinyin: "shuǐ", meaning: "Nước", example: { hanzi: "请给我一杯水。", pinyin: "Qǐng gěi wǒ yì bēi shuǐ.", vi: "Làm ơn cho tôi một cốc nước." } },
        { id: "hsk1-42", hanzi: "茶", pinyin: "chá", meaning: "Trà", example: { hanzi: "爷爷喜欢喝中国茶。", pinyin: "Yéye xǐhuan hē Zhōngguó chá.", vi: "Ông nội thích uống trà Trung Quốc." } },
        { id: "hsk1-43", hanzi: "米饭", pinyin: "mǐfàn", meaning: "Cơm", example: { hanzi: "中午我想吃米饭。", pinyin: "Zhōngwǔ wǒ xiǎng chī mǐfàn.", vi: "Buổi trưa tôi muốn ăn cơm." } },
        { id: "hsk1-44", hanzi: "菜", pinyin: "cài", meaning: "Món ăn / Rau", example: { hanzi: "妈妈做的菜很好吃。", pinyin: "Māma zuò de cài hěn hǎochī.", vi: "Món ăn mẹ nấu rất ngon." } },
        { id: "hsk1-45", hanzi: "苹果", pinyin: "píngguǒ", meaning: "Quả táo", example: { hanzi: "我每天吃一个苹果。", pinyin: "Wǒ měitiān chī yí gè píngguǒ.", vi: "Mỗi ngày tôi ăn một quả táo." } },
        { id: "hsk1-46", hanzi: "水果", pinyin: "shuǐguǒ", meaning: "Trái cây / Hoa quả", example: { hanzi: "桌子上有很多水果。", pinyin: "Zhuōzi shàng yǒu hěn duō shuǐguǒ.", vi: "Trên bàn có rất nhiều hoa quả." } },
        { id: "hsk1-47", hanzi: "吃", pinyin: "chī", meaning: "Ăn", example: { hanzi: "你想吃什么？", pinyin: "Nǐ xiǎng chī shénme?", vi: "Bạn muốn ăn gì?" } },
        { id: "hsk1-48", hanzi: "喝", pinyin: "hē", meaning: "Uống", example: { hanzi: "我不喝咖啡，我喝茶。", pinyin: "Wǒ bù hē kāfēi, wǒ hē chá.", vi: "Tôi không uống cà phê, tôi uống trà." } },
        { id: "hsk1-49", hanzi: "杯子", pinyin: "bēizi", meaning: "Cái cốc / Ly", example: { hanzi: "这个杯子是我的。", pinyin: "Zhège bēizi shì wǒ de.", vi: "Cái cốc này là của tôi." } },
        { id: "hsk1-50", hanzi: "饭馆", pinyin: "fànguǎn", meaning: "Quán ăn / Nhà hàng", example: { hanzi: "我们去那家饭馆吃饭吧。", pinyin: "Wǒmen qù nà jiā fànguǎn chīfàn ba.", vi: "Chúng ta đến quán ăn kia ăn cơm nhé." } }
      ],
      grammar: [
        {
          title: "Động từ năng nguyện 想 (xiǎng - muốn)",
          pattern: "Chủ ngữ + 想 + Động từ + Tân ngữ",
          explanation: "Diễn tả mong muốn, dự định làm gì đó một cách lịch sự.",
          examples: [
            { hanzi: "我想喝茶。", pinyin: "Wǒ xiǎng hē chá.", vi: "Tôi muốn uống trà." },
            { hanzi: "他不想吃米饭。", pinyin: "Tā bù xiǎng chī mǐfàn.", vi: "Anh ấy không muốn ăn cơm." }
          ]
        },
        {
          title: "Câu cầu khiến nhẹ với 请 (qǐng - xin mời)",
          pattern: "请 + Động từ ...",
          explanation: "Đứng đầu câu để biểu thị sự lịch sự khi nhờ vả hoặc mời ai đó.",
          examples: [
            { hanzi: "请喝茶！", pinyin: "Qǐng hē chá!", vi: "Mời uống trà ạ!" },
            { hanzi: "请坐。", pinyin: "Qǐng zuò.", vi: "Xin mời ngồi." }
          ]
        }
      ],
      sentences: [
        { tokens: ["我", "想", "喝", "中国", "茶"], pinyin: "Wǒ xiǎng hē Zhōngguó chá.", meaning: "Tôi muốn uống trà Trung Quốc." },
        { tokens: ["请", "给", "我", "一", "杯", "水"], pinyin: "Qǐng gěi wǒ yì bēi shuǐ.", meaning: "Làm ơn cho tôi một cốc nước." }
      ]
    },
    {
      id: "hsk1-l6",
      title: "Bài 6: Mua sắm & Tiền bạc",
      subtitle: "Hỏi giá tiền, mua đồ và đơn vị tiền tệ",
      words: [
        { id: "hsk1-51", hanzi: "买", pinyin: "mǎi", meaning: "Mua", example: { hanzi: "我想买一件衣服。", pinyin: "Wǒ xiǎng mǎi yí jiàn yīfu.", vi: "Tôi muốn mua một bộ quần áo." } },
        { id: "hsk1-52", hanzi: "钱", pinyin: "qián", meaning: "Tiền", example: { hanzi: "这本书多少钱？", pinyin: "Zhè běn shū duōshao qián?", vi: "Quyển sách này bao nhiêu tiền?" } },
        { id: "hsk1-53", hanzi: "块", pinyin: "kuài", meaning: "Đồng / Tệ (khẩu ngữ)", example: { hanzi: "这个苹果五块钱。", pinyin: "Zhège píngguǒ wǔ kuài qián.", vi: "Quả táo này năm tệ." } },
        { id: "hsk1-54", hanzi: "多少", pinyin: "duōshao", meaning: "Bao nhiêu", example: { hanzi: "你们学校有多少学生？", pinyin: "Nǐmen xuéxiào yǒu duōshao xuésheng?", vi: "Trường các bạn có bao nhiêu học sinh?" } },
        { id: "hsk1-55", hanzi: "衣服", pinyin: "yīfu", meaning: "Quần áo", example: { hanzi: "这件衣服很漂亮。", pinyin: "Zhè jiàn yīfu hěn piàoliang.", vi: "Bộ quần áo này rất đẹp." } },
        { id: "hsk1-56", hanzi: "东西", pinyin: "dōngxi", meaning: "Đồ đạc / Thứ", example: { hanzi: "我在商店买了很多东西。", pinyin: "Wǒ zài shāngdiàn mǎi le hěn duō dōngxi.", vi: "Tôi đã mua rất nhiều đồ ở cửa hàng." } },
        { id: "hsk1-57", hanzi: "商店", pinyin: "shāngdiàn", meaning: "Cửa hàng", example: { hanzi: "前面有一个小商店。", pinyin: "Qiánmiàn yǒu yí gè xiǎo shāngdiàn.", vi: "Phía trước có một cửa hàng nhỏ." } },
        { id: "hsk1-58", hanzi: "大", pinyin: "dà", meaning: "To / Lớn", example: { hanzi: "这个房间很大。", pinyin: "Zhège fángjiān hěn dà.", vi: "Căn phòng này rất lớn." } },
        { id: "hsk1-59", hanzi: "小", pinyin: "xiǎo", meaning: "Nhỏ / Bé", example: { hanzi: "这只小猫很可爱。", pinyin: "Zhè zhī xiǎo māo hěn kě'ài.", vi: "Chú mèo nhỏ này rất đáng yêu." } },
        { id: "hsk1-60", hanzi: "太", pinyin: "tài", meaning: "Quá / Lắm", example: { hanzi: "这件衣服太贵了！", pinyin: "Zhè jiàn yīfu tài guì le!", vi: "Bộ quần áo này đắt quá rồi!" } }
      ],
      grammar: [
        {
          title: "Cấu trúc cảm thán 太...了 (tài...le - quá...rồi)",
          pattern: "太 + Tính từ + 了",
          explanation: "Dùng để nhấn mạnh mức độ cao của tính chất hoặc cảm xúc.",
          examples: [
            { hanzi: "太好了！", pinyin: "Tài hǎo le!", vi: "Tuyệt quá rồi!" },
            { hanzi: "这个太贵了。", pinyin: "Zhège tài guì le.", vi: "Cái này đắt quá." }
          ]
        },
        {
          title: "Phân biệt 几 (jǐ) và 多少 (duōshao)",
          pattern: "几 + Lượng từ + Danh từ / 多少 + (Lượng từ) + Danh từ",
          explanation: "几 thường hỏi số lượng ít (dưới 10) và bắt buộc có lượng từ. 多少 hỏi số lượng bất kỳ, có thể lược bỏ lượng từ.",
          examples: [
            { hanzi: "你有几本书？", pinyin: "Nǐ yǒu jǐ běn shū?", vi: "Bạn có mấy quyển sách?" },
            { hanzi: "这个多少钱？", pinyin: "Zhège duōshao qián?", vi: "Cái này bao nhiêu tiền?" }
          ]
        }
      ],
      sentences: [
        { tokens: ["这", "本", "书", "多少", "钱"], pinyin: "Zhè běn shū duōshao qián?", meaning: "Quyển sách này bao nhiêu tiền?" },
        { tokens: ["这", "件", "衣服", "太", "漂亮", "了"], pinyin: "Zhè jiàn yīfu tài piàoliang le.", meaning: "Bộ quần áo này đẹp quá rồi." }
      ]
    },
    {
      id: "hsk1-l7",
      title: "Bài 7: Địa điểm & Phương hướng",
      subtitle: "Hỏi đường, vị trí và các địa điểm quen thuộc",
      words: [
        { id: "hsk1-61", hanzi: "在", pinyin: "zài", meaning: "Ở / Tại", example: { hanzi: "我在北京学习汉语。", pinyin: "Wǒ zài Běijīng xuéxí Hànyǔ.", vi: "Tôi học tiếng Hán ở Bắc Kinh." } },
        { id: "hsk1-62", hanzi: "哪儿", pinyin: "nǎr", meaning: "Ở đâu", example: { hanzi: "请问，洗手间在哪儿？", pinyin: "Qǐngwèn, xǐshǒujiān zài nǎr?", vi: "Xin hỏi, nhà vệ sinh ở đâu ạ?" } },
        { id: "hsk1-63", hanzi: "这儿", pinyin: "zhèr", meaning: "Ở đây", example: { hanzi: "请坐在这儿吧。", pinyin: "Qǐng zuò zài zhèr ba.", vi: "Xin mời ngồi ở đây nhé." } },
        { id: "hsk1-64", hanzi: "那儿", pinyin: "nàr", meaning: "Ở kia", example: { hanzi: "我的车在那儿。", pinyin: "Wǒ de chē zài nàr.", vi: "Xe của tôi ở đằng kia." } },
        { id: "hsk1-65", hanzi: "前面", pinyin: "qiánmiàn", meaning: "Phía trước", example: { hanzi: "学校在医院前面。", pinyin: "Xuéxiào zài yīyuàn qiánmiàn.", vi: "Trường học ở phía trước bệnh viện." } },
        { id: "hsk1-66", hanzi: "后面", pinyin: "hòumiàn", meaning: "Phía sau", example: { hanzi: "小狗在桌子后面。", pinyin: "Xiǎo gǒu zài zhuōzi hòumiàn.", vi: "Chú chó con ở phía sau cái bàn." } },
        { id: "hsk1-67", hanzi: "里面", pinyin: "lǐmiàn", meaning: "Bên trong", example: { hanzi: "书包里面有两本书。", pinyin: "Shūbāo lǐmiàn yǒu liǎng běn shū.", vi: "Bên trong cặp sách có hai quyển sách." } },
        { id: "hsk1-68", hanzi: "学校", pinyin: "xuéxiào", meaning: "Trường học", example: { hanzi: "我们学校很大。", pinyin: "Wǒmen xuéxiào hěn dà.", vi: "Trường học của chúng tôi rất lớn." } },
        { id: "hsk1-69", hanzi: "医院", pinyin: "yīyuàn", meaning: "Bệnh viện", example: { hanzi: "他在医院工作。", pinyin: "Tā zài yīyuàn gōngzuò.", vi: "Anh ấy làm việc ở bệnh viện." } },
        { id: "hsk1-70", hanzi: "中国", pinyin: "Zhōngguó", meaning: "Trung Quốc", example: { hanzi: "我很想去中国旅游。", pinyin: "Wǒ hěn xiǎng qù Zhōngguó lǚyóu.", vi: "Tôi rất muốn đi du lịch Trung Quốc." } }
      ],
      grammar: [
        {
          title: "Giới từ/Động từ 在 (zài) chỉ vị trí",
          pattern: "Chủ ngữ + 在 + Địa điểm (+ Động từ)",
          explanation: "Khi làm động từ chính: 'ở đâu'. Khi làm giới từ: đứng trước động từ chính để chỉ nơi hành động diễn ra.",
          examples: [
            { hanzi: "他在学校。", pinyin: "Tā zài xuéxiào.", vi: "Anh ấy ở trường học." },
            { hanzi: "我在家看书。", pinyin: "Wǒ zài jiā kàn shū.", vi: "Tôi đọc sách ở nhà." }
          ]
        },
        {
          title: "Phương vị từ (前面, 后面, 里面)",
          pattern: "Danh từ + Phương vị từ",
          explanation: "Phương vị từ đặt sau danh từ địa điểm để xác định vị trí cụ thể.",
          examples: [
            { hanzi: "商店在学校前面。", pinyin: "Shāngdiàn zài xuéxiào qiánmiàn.", vi: "Cửa hàng ở phía trước trường học." },
            { hanzi: "杯子在桌子上面。", pinyin: "Bēizi zài zhuōzi shàngmiàn.", vi: "Cái cốc ở trên bàn." }
          ]
        }
      ],
      sentences: [
        { tokens: ["我", "在", "学校", "学习", "汉语"], pinyin: "Wǒ zài xuéxiào xuéxí Hànyǔ.", meaning: "Tôi học tiếng Hán ở trường." },
        { tokens: ["医院", "在", "学校", "前面"], pinyin: "Yīyuàn zài xuéxiào qiánmiàn.", meaning: "Bệnh viện ở phía trước trường học." }
      ]
    },
    {
      id: "hsk1-l8",
      title: "Bài 8: Đi lại & Phương tiện",
      subtitle: "Các động từ di chuyển và phương tiện giao thông",
      words: [
        { id: "hsk1-71", hanzi: "去", pinyin: "qù", meaning: "Đi", example: { hanzi: "我明天去上海。", pinyin: "Wǒ míngtiān qù Shànghǎi.", vi: "Ngày mai tôi đi Thượng Hải." } },
        { id: "hsk1-72", hanzi: "来", pinyin: "lái", meaning: "Đến / Tới", example: { hanzi: "欢迎你来我家玩。", pinyin: "Huānyíng nǐ lái wǒ jiā wán.", vi: "Chào mừng bạn đến nhà tôi chơi." } },
        { id: "hsk1-73", hanzi: "回", pinyin: "huí", meaning: "Về / Quay lại", example: { hanzi: "我下午五点回家。", pinyin: "Wǒ xiàwǔ wǔ diǎn huí jiā.", vi: "Tôi về nhà lúc 5 giờ chiều." } },
        { id: "hsk1-74", hanzi: "坐", pinyin: "zuò", meaning: "Ngồi / Đi (phương tiện)", example: { hanzi: "我坐公共汽车去学校。", pinyin: "Wǒ zuò gōnggòng qìchē qù xuéxiào.", vi: "Tôi đi xe buýt đến trường." } },
        { id: "hsk1-75", hanzi: "出租车", pinyin: "chūzūchē", meaning: "Xe taxi", example: { hanzi: "我们坐出租车去机场吧。", pinyin: "Wǒmen zuò chūzūchē qù jīchǎng ba.", vi: "Chúng ta đi taxi ra sân bay nhé." } },
        { id: "hsk1-76", hanzi: "飞机", pinyin: "fēijī", meaning: "Máy bay", example: { hanzi: "他坐飞机去北京。", pinyin: "Tā zuò fēijī qù Běijīng.", vi: "Anh ấy đi máy bay đến Bắc Kinh." } },
        { id: "hsk1-77", hanzi: "火车站", pinyin: "huǒchēzhàn", meaning: "Ga tàu hỏa", example: { hanzi: "火车站离这儿不远。", pinyin: "Huǒchēzhàn lí zhèr bù yuǎn.", vi: "Ga tàu hỏa cách đây không xa." } },
        { id: "hsk1-78", hanzi: "开", pinyin: "kāi", meaning: "Lái (xe) / Mở", example: { hanzi: "爸爸会开车。", pinyin: "Bàba huì kāi chē.", vi: "Bố biết lái xe ô tô." } },
        { id: "hsk1-79", hanzi: "住", pinyin: "zhù", meaning: "Sống / Ở", example: { hanzi: "我住在河内。", pinyin: "Wǒ zhù zài Hénèi.", vi: "Tôi sống ở Hà Nội." } },
        { id: "hsk1-80", hanzi: "北京", pinyin: "Běijīng", meaning: "Bắc Kinh", example: { hanzi: "北京是中国的首都。", pinyin: "Běijīng shì Zhōngguó de shǒudū.", vi: "Bắc Kinh là thủ đô của Trung Quốc." } }
      ],
      grammar: [
        {
          title: "Câu liên động với 坐 (zuò - đi bằng phương tiện)",
          pattern: "Chủ ngữ + 坐 + Phương tiện + 去/来 + Địa điểm",
          explanation: "Diễn tả việc sử dụng phương tiện giao thông để di chuyển tới đâu đó.",
          examples: [
            { hanzi: "我坐飞机去中国。", pinyin: "Wǒ zuò fēijī qù Zhōngguó.", vi: "Tôi đi máy bay sang Trung Quốc." },
            { hanzi: "她坐出租车回家。", pinyin: "Tā zuò chūzūchē huí jiā.", vi: "Cô ấy đi taxi về nhà." }
          ]
        },
        {
          title: "Động từ năng nguyện 会 (huì - biết làm gì qua học tập)",
          pattern: "Chủ ngữ + 会 + Động từ",
          explanation: "Chỉ kỹ năng đạt được nhờ học tập hoặc rèn luyện.",
          examples: [
            { hanzi: "我会说汉语。", pinyin: "Wǒ huì shuō Hànyǔ.", vi: "Tôi biết nói tiếng Hán." },
            { hanzi: "他不会开车。", pinyin: "Tā bú huì kāi chē.", vi: "Anh ấy không biết lái xe." }
          ]
        }
      ],
      sentences: [
        { tokens: ["我", "坐", "飞机", "去", "北京"], pinyin: "Wǒ zuò fēijī qù Běijīng.", meaning: "Tôi đi máy bay đến Bắc Kinh." },
        { tokens: ["我", "下午", "五", "点", "回", "家"], pinyin: "Wǒ xiàwǔ wǔ diǎn huí jiā.", meaning: "Tôi về nhà lúc năm giờ chiều." }
      ]
    },
    {
      id: "hsk1-l9",
      title: "Bài 9: Hoạt động & Học tập",
      subtitle: "Các động từ sinh hoạt, học tiếng Trung và giải trí",
      words: [
        { id: "hsk1-81", hanzi: "学习", pinyin: "xuéxí", meaning: "Học tập", example: { hanzi: "我每天学习汉语。", pinyin: "Wǒ měitiān xuéxí Hànyǔ.", vi: "Tôi học tiếng Hán mỗi ngày." } },
        { id: "hsk1-82", hanzi: "汉语", pinyin: "Hànyǔ", meaning: "Tiếng Hán / Tiếng Trung", example: { hanzi: "汉语很有意思。", pinyin: "Hànyǔ hěn yǒu yìsi.", vi: "Tiếng Hán rất thú vị." } },
        { id: "hsk1-83", hanzi: "书", pinyin: "shū", meaning: "Sách", example: { hanzi: "我喜欢看中文书。", pinyin: "Wǒ xǐhuan kàn Zhōngwén shū.", vi: "Tôi thích đọc sách tiếng Trung." } },
        { id: "hsk1-84", hanzi: "看", pinyin: "kàn", meaning: "Xem / Nhìn / Đọc", example: { hanzi: "晚上我在家看电视。", pinyin: "Wǎnshang wǒ zài jiā kàn diànshì.", vi: "Buổi tối tôi xem tivi ở nhà." } },
        { id: "hsk1-85", hanzi: "听", pinyin: "tīng", meaning: "Nghe", example: { hanzi: "我喜欢听音乐。", pinyin: "Wǒ xǐhuan tīng yīnyuè.", vi: "Tôi thích nghe nhạc." } },
        { id: "hsk1-86", hanzi: "说", pinyin: "shuō", meaning: "Nói", example: { hanzi: "请再说一遍。", pinyin: "Qǐng zài shuō yí biàn.", vi: "Xin hãy nói lại một lần nữa." } },
        { id: "hsk1-87", hanzi: "写", pinyin: "xiě", meaning: "Viết", example: { hanzi: "你会写汉字吗？", pinyin: "Nǐ huì xiě Hànzì ma?", vi: "Bạn biết viết chữ Hán không?" } },
        { id: "hsk1-88", hanzi: "读", pinyin: "dú", meaning: "Đọc thành tiếng", example: { hanzi: "请跟我读这个词。", pinyin: "Qǐng gēn wǒ dú zhège cí.", vi: "Hãy đọc từ này theo tôi." } },
        { id: "hsk1-89", hanzi: "工作", pinyin: "gōngzuò", meaning: "Làm việc / Công việc", example: { hanzi: "他在一家公司工作。", pinyin: "Tā zài yì jiā gōngsī gōngzuò.", vi: "Anh ấy làm việc ở một công ty." } },
        { id: "hsk1-90", hanzi: "电脑", pinyin: "diànnǎo", meaning: "Máy tính", example: { hanzi: "我用电脑写作业。", pinyin: "Wǒ yòng diànnǎo xiě zuòyè.", vi: "Tôi dùng máy tính làm bài tập." } }
      ],
      grammar: [
        {
          title: "Câu hỏi nghi vấn với 吗 (ma)",
          pattern: "Câu trần thuật + 吗?",
          explanation: "Đặt trợ từ 吗 ở cuối câu trần thuật để tạo thành câu hỏi Có/Không.",
          examples: [
            { hanzi: "你学习汉语吗？", pinyin: "Nǐ xuéxí Hànyǔ ma?", vi: "Bạn có học tiếng Hán không?" },
            { hanzi: "你会写汉字吗？", pinyin: "Nǐ huì xiě Hànzì ma?", vi: "Bạn biết viết chữ Hán không?" }
          ]
        },
        {
          title: "Phó từ chỉ mức độ 很 (hěn - rất)",
          pattern: "Chủ ngữ + 很 + Tính từ",
          explanation: "Khi tính từ làm vị ngữ, thường có 很 đứng trước (nhiều khi chỉ mang tính nối câu chứ không nhấn mạnh 'rất').",
          examples: [
            { hanzi: "汉字很难。", pinyin: "Hànzì hěn nán.", vi: "Chữ Hán khó." },
            { hanzi: "她很高兴。", pinyin: "Tā hěn gāoxìng.", vi: "Cô ấy rất vui." }
          ]
        }
      ],
      sentences: [
        { tokens: ["你", "会", "写", "汉字", "吗"], pinyin: "Nǐ huì xiě Hànzì ma?", meaning: "Bạn biết viết chữ Hán không?" },
        { tokens: ["我", "喜欢", "听", "音乐"], pinyin: "Wǒ xǐhuan tīng yīnyuè.", meaning: "Tôi thích nghe nhạc." }
      ]
    },
    {
      id: "hsk1-l10",
      title: "Bài 10: Thời tiết & Cảm xúc",
      subtitle: "Miêu tả thời tiết, sở thích và trạng thái cơ bản",
      words: [
        { id: "hsk1-91", hanzi: "天气", pinyin: "tiānqì", meaning: "Thời tiết", example: { hanzi: "今天天气很好。", pinyin: "Jīntiān tiānqì hěn hǎo.", vi: "Hôm nay thời tiết rất đẹp." } },
        { id: "hsk1-92", hanzi: "热", pinyin: "rè", meaning: "Nóng", example: { hanzi: "今天太热了。", pinyin: "Jīntiān tài rè le.", vi: "Hôm nay nóng quá rồi." } },
        { id: "hsk1-93", hanzi: "冷", pinyin: "lěng", meaning: "Lạnh", example: { hanzi: "冬天很冷。", pinyin: "Dōngtiān hěn lěng.", vi: "Mùa đông rất lạnh." } },
        { id: "hsk1-94", hanzi: "下雨", pinyin: "xiàyǔ", meaning: "Mưa / Trời mưa", example: { hanzi: "外面在下雨。", pinyin: "Wàimiàn zài xiàyǔ.", vi: "Bên ngoài trời đang mưa." } },
        { id: "hsk1-95", hanzi: "高兴", pinyin: "gāoxìng", meaning: "Vui vẻ", example: { hanzi: "认识你我很高兴。", pinyin: "Rènshi nǐ wǒ hěn gāoxìng.", vi: "Làm quen với bạn tôi rất vui." } },
        { id: "hsk1-96", hanzi: "喜欢", pinyin: "xǐhuan", meaning: "Thích", example: { hanzi: "我非常喜欢学中文。", pinyin: "Wǒ fēicháng xǐhuan xué Zhōngwén.", vi: "Tôi vô cùng thích học tiếng Trung." } },
        { id: "hsk1-97", hanzi: "漂亮", pinyin: "piàoliang", meaning: "Xinh đẹp", example: { hanzi: "这朵花很漂亮。", pinyin: "Zhè duǒ huā hěn piàoliang.", vi: "Bông hoa này rất đẹp." } },
        { id: "hsk1-98", hanzi: "好", pinyin: "hǎo", meaning: "Tốt / Khỏe / Hay", example: { hanzi: "你的汉语很好。", pinyin: "Nǐ de Hànyǔ hěn hǎo.", vi: "Tiếng Hán của bạn rất tốt." } },
        { id: "hsk1-99", hanzi: "爱", pinyin: "ài", meaning: "Yêu / Thích", example: { hanzi: "我爱我的家人。", pinyin: "Wǒ ài wǒ de jiārén.", vi: "Tôi yêu gia đình của mình." } },
        { id: "hsk1-100", hanzi: "睡觉", pinyin: "shuìjiào", meaning: "Ngủ", example: { hanzi: "晚上十点我睡觉。", pinyin: "Wǎnshang shí diǎn wǒ shuìjiào.", vi: "Buổi tối 10 giờ tôi đi ngủ." } }
      ],
      grammar: [
        {
          title: "Trợ từ động thái 了 (le) ở cuối câu",
          pattern: "Câu trần thuật + 了",
          explanation: "Biểu thị sự việc đã xảy ra hoặc trạng thái có sự thay đổi mới.",
          examples: [
            { hanzi: "下雨了。", pinyin: "Xiàyǔ le.", vi: "Trời mưa rồi." },
            { hanzi: "今天不冷了。", pinyin: "Jīntiān bù lěng le.", vi: "Hôm nay hết lạnh rồi." }
          ]
        },
        {
          title: "Phó từ 在 (zài) diễn tả hành động đang diễn ra",
          pattern: "Chủ ngữ + 在 + Động từ",
          explanation: "Tương đương với 'đang...' trong tiếng Việt.",
          examples: [
            { hanzi: "外面在下雨。", pinyin: "Wàimiàn zài xiàyǔ.", vi: "Bên ngoài trời đang mưa." },
            { hanzi: "他在睡觉。", pinyin: "Tā zài shuìjiào.", vi: "Cậu ấy đang ngủ." }
          ]
        }
      ],
      sentences: [
        { tokens: ["今天", "天气", "很", "好"], pinyin: "Jīntiān tiānqì hěn hǎo.", meaning: "Hôm nay thời tiết rất đẹp." },
        { tokens: ["认识", "你", "我", "很", "高兴"], pinyin: "Rènshi nǐ wǒ hěn gāoxìng.", meaning: "Làm quen với bạn tôi rất vui." }
      ]
    }
  ]
};

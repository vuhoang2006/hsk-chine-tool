export const HSK2_DATA = {
  id: "hsk2",
  title: "HSK 2",
  description: "Giao tiếp sinh hoạt (100 từ · 10 bài · 20 điểm ngữ pháp): sinh hoạt hằng ngày, sở thích, du lịch, sức khỏe.",
  lessons: [
    {
      id: "hsk2-l1",
      title: "Bài 1: Thời gian & Lịch hẹn",
      subtitle: "Sắp xếp thời gian, hẹn gặp và thói quen hằng ngày",
      words: [
        { id: "hsk2-1", hanzi: "早上", pinyin: "zǎoshang", meaning: "Buổi sáng", example: { hanzi: "我每天早上七点起床。", pinyin: "Wǒ měitiān zǎoshang qī diǎn qǐchuáng.", vi: "Tôi dậy lúc 7 giờ sáng mỗi ngày." } },
        { id: "hsk2-2", hanzi: "起床", pinyin: "qǐchuáng", meaning: "Thức dậy / Rời giường", example: { hanzi: "周末我八点才起床。", pinyin: "Zhōumò wǒ bā diǎn cái qǐchuáng.", vi: "Cuối tuần tôi 8 giờ mới thức dậy." } },
        { id: "hsk2-3", hanzi: "准备", pinyin: "zhǔnbèi", meaning: "Chuẩn bị", example: { hanzi: "我在准备明天的考试。", pinyin: "Wǒ zài zhǔnbèi míngtiān de kǎoshì.", vi: "Tôi đang chuẩn bị cho kỳ thi ngày mai." } },
        { id: "hsk2-4", hanzi: "时间", pinyin: "shíjiān", meaning: "Thời gian", example: { hanzi: "你明天有时间吗？", pinyin: "Nǐ míngtiān yǒu shíjiān ma?", vi: "Ngày mai bạn có thời gian không?" } },
        { id: "hsk2-5", hanzi: "小时", pinyin: "xiǎoshí", meaning: "Tiếng đồng hồ / Giờ", example: { hanzi: "坐飞机需要两个小时。", pinyin: "Zuò fēijī xūyào liǎng gè xiǎoshí.", vi: "Đi máy bay cần hai tiếng đồng hồ." } },
        { id: "hsk2-6", hanzi: "每天", pinyin: "měitiān", meaning: "Mỗi ngày", example: { hanzi: "我每天都练习说汉语。", pinyin: "Wǒ měitiān dōu liànxí shuō Hànyǔ.", vi: "Mỗi ngày tôi đều luyện nói tiếng Hán." } },
        { id: "hsk2-7", hanzi: "已经", pinyin: "yǐjīng", meaning: "Đã / Rồi", example: { hanzi: "他已经回家了。", pinyin: "Tā yǐjīng huí jiā le.", vi: "Anh ấy đã về nhà rồi." } },
        { id: "hsk2-8", hanzi: "正在", pinyin: "zhèngzài", meaning: "Đang", example: { hanzi: "老师正在讲课呢。", pinyin: "Lǎoshī zhèngzài jiǎngkè ne.", vi: "Giáo viên đang giảng bài đấy." } },
        { id: "hsk2-9", hanzi: "等", pinyin: "děng", meaning: "Đợi / Chờ", example: { hanzi: "请等一下，我马上就来。", pinyin: "Qǐng děng yíxià, wǒ mǎshàng jiù lái.", vi: "Xin đợi một chút, tôi tới ngay đây." } },
        { id: "hsk2-10", hanzi: "一起", pinyin: "yìqǐ", meaning: "Cùng nhau", example: { hanzi: "我们一起去吃午饭吧。", pinyin: "Wǒmen yìqǐ qù chī wǔfàn ba.", vi: "Chúng ta cùng đi ăn trưa nhé." } }
      ],
      grammar: [
        {
          title: "Cấu trúc đang diễn ra 正在...呢 (zhèngzài...ne)",
          pattern: "Chủ ngữ + 正在 / 在 + Động từ + (Tân ngữ) + 呢",
          explanation: "Nhấn mạnh hành động đang xảy ra tại thời điểm nói.",
          examples: [
            { hanzi: "我正在看书呢。", pinyin: "Wǒ zhèngzài kàn shū ne.", vi: "Tôi đang đọc sách đây." },
            { hanzi: "外面正在下雨呢。", pinyin: "Wàimiàn zhèngzài xiàyǔ ne.", vi: "Bên ngoài trời đang mưa đấy." }
          ]
        },
        {
          title: "Phó từ 已经 (yǐjīng - đã)",
          pattern: "Chủ ngữ + 已经 + Động từ / Tính từ + 了",
          explanation: "Thường đi kèm với 了 ở cuối câu để biểu thị hành động đã hoàn thành.",
          examples: [
            { hanzi: "我已经吃早饭了。", pinyin: "Wǒ yǐjīng chī zǎofàn le.", vi: "Tôi đã ăn sáng rồi." },
            { hanzi: "现在已经十点了。", pinyin: "Xiànzài yǐjīng shí diǎn le.", vi: "Bây giờ đã 10 giờ rồi." }
          ]
        }
      ],
      sentences: [
        { tokens: ["我", "每天", "早上", "七点", "起床"], pinyin: "Wǒ měitiān zǎoshang qī diǎn qǐchuáng.", meaning: "Tôi dậy lúc 7 giờ sáng mỗi ngày." },
        { tokens: ["我们", "一起", "去", "吃", "午饭", "吧"], pinyin: "Wǒmen yìqǐ qù chī wǔfàn ba.", meaning: "Chúng ta cùng đi ăn trưa nhé." }
      ]
    },
    {
      id: "hsk2-l2",
      title: "Bài 2: Thể thao & Sức khỏe",
      subtitle: "Rèn luyện thân thể, khám bệnh và chăm sóc sức khỏe",
      words: [
        { id: "hsk2-11", hanzi: "运动", pinyin: "yùndòng", meaning: "Vận động / Thể thao", example: { hanzi: "每天运动对身体很好。", pinyin: "Měitiān yùndòng duì shēntǐ hěn hǎo.", vi: "Vận động mỗi ngày rất tốt cho sức khỏe." } },
        { id: "hsk2-12", hanzi: "跑步", pinyin: "pǎobù", meaning: "Chạy bộ", example: { hanzi: "爸爸喜欢早上跑步。", pinyin: "Bàba xǐhuan zǎoshang pǎobù.", vi: "Bố thích chạy bộ vào buổi sáng." } },
        { id: "hsk2-13", hanzi: "游泳", pinyin: "yóuyǒng", meaning: "Bơi lội", example: { hanzi: "夏天我常去游泳。", pinyin: "Xiàtiān wǒ cháng qù yóuyǒng.", vi: "Mùa hè tôi thường đi bơi." } },
        { id: "hsk2-14", hanzi: "踢足球", pinyin: "tī zúqiú", meaning: "Đá bóng", example: { hanzi: "男生们很喜欢踢足球。", pinyin: "Nánshēngmen hěn xǐhuan tī zúqiú.", vi: "Các bạn nam rất thích đá bóng." } },
        { id: "hsk2-15", hanzi: "打篮球", pinyin: "dǎ lánqiú", meaning: "Chơi bóng rổ", example: { hanzi: "下课后我们去打篮球。", pinyin: "Xiàkè hòu wǒmen qù dǎ lánqiú.", vi: "Sau giờ học chúng tôi đi chơi bóng rổ." } },
        { id: "hsk2-16", hanzi: "身体", pinyin: "shēntǐ", meaning: "Cơ thể / Sức khỏe", example: { hanzi: "祝你身体健康！", pinyin: "Zhù nǐ shēntǐ jiànkāng!", vi: "Chúc bạn sức khỏe dồi dào!" } },
        { id: "hsk2-17", hanzi: "生病", pinyin: "shēngbìng", meaning: "Bị ốm / Bệnh", example: { hanzi: "他昨天生病了，没来上课。", pinyin: "Tā zuótiān shēngbìng le, méi lái shàngkè.", vi: "Hôm qua cậu ấy bị ốm nên không đi học." } },
        { id: "hsk2-18", hanzi: "药", pinyin: "yào", meaning: "Thuốc", example: { hanzi: "医生让我按时吃药。", pinyin: "Yīshēng ràng wǒ ànshí chī yào.", vi: "Bác sĩ bảo tôi uống thuốc đúng giờ." } },
        { id: "hsk2-19", hanzi: "休息", pinyin: "xiūxi", meaning: "Nghỉ ngơi", example: { hanzi: "你太累了，好好休息吧。", pinyin: "Nǐ tài lèi le, hǎohāo xiūxi ba.", vi: "Bạn mệt quá rồi, nghỉ ngơi cho tốt nhé." } },
        { id: "hsk2-20", hanzi: "累", pinyin: "lèi", meaning: "Mệt mỏi", example: { hanzi: "工作一天，我觉得很累。", pinyin: "Gōngzuò yì tiān, wǒ juéde hěn lèi.", vi: "Làm việc cả ngày, tôi cảm thấy rất mệt." } }
      ],
      grammar: [
        {
          title: "Cấu trúc 对...很好 / 对...有帮助",
          pattern: "A + 对 + B + 很好 / 有帮助",
          explanation: "Diễn tả tác động tốt của sự việc A đối với đối tượng B.",
          examples: [
            { hanzi: "喝茶对身体很好。", pinyin: "Hē chá duì shēntǐ hěn hǎo.", vi: "Uống trà rất tốt cho sức khỏe." },
            { hanzi: "多听录音对学习有帮助。", pinyin: "Duō tīng lùyīn duì xuéxí yǒu bāngzhù.", vi: "Nghe ghi âm nhiều có ích cho việc học." }
          ]
        },
        {
          title: "Phủ định quá khứ với 没 / 没有",
          pattern: "Chủ ngữ + 没(有) + Động từ",
          explanation: "Khi nói hành động đã KHÔNG xảy ra trong quá khứ, dùng 没 hoặc 没有 (không dùng 不 và không thêm 了).",
          examples: [
            { hanzi: "他昨天没来上课。", pinyin: "Tā zuótiān méi lái shàngkè.", vi: "Hôm qua cậu ấy không đến lớp." },
            { hanzi: "我还没吃药。", pinyin: "Wǒ hái méi chī yào.", vi: "Tôi vẫn chưa uống thuốc." }
          ]
        }
      ],
      sentences: [
        { tokens: ["每天", "运动", "对", "身体", "很", "好"], pinyin: "Měitiān yùndòng duì shēntǐ hěn hǎo.", meaning: "Vận động mỗi ngày rất tốt cho sức khỏe." },
        { tokens: ["他", "昨天", "生病", "了"], pinyin: "Tā zuótiān shēngbìng le.", meaning: "Hôm qua cậu ấy bị ốm rồi." }
      ]
    },
    {
      id: "hsk2-l3",
      title: "Bài 3: Du lịch & Giao thông",
      subtitle: "Hỏi khoảng cách, chỉ đường và đặt vé du lịch",
      words: [
        { id: "hsk2-21", hanzi: "旅游", pinyin: "lǚyóu", meaning: "Du lịch", example: { hanzi: "今年夏天我想去云南旅游。", pinyin: "Jīnnián xiàtiān wǒ xiǎng qù Yúnnán lǚyóu.", vi: "Mùa hè này tôi muốn đi du lịch Vân Nam." } },
        { id: "hsk2-22", hanzi: "机场", pinyin: "jīchǎng", meaning: "Sân bay", example: { hanzi: "我去机场接朋友。", pinyin: "Wǒ qù jīchǎng jiē péngyou.", vi: "Tôi ra sân bay đón bạn." } },
        { id: "hsk2-23", hanzi: "公共汽车", pinyin: "gōnggòng qìchē", meaning: "Xe buýt", example: { hanzi: "坐公共汽车去很方便。", pinyin: "Zuò gōnggòng qìchē qù hěn fāngbiàn.", vi: "Đi bằng xe buýt rất tiện lợi." } },
        { id: "hsk2-24", hanzi: "路", pinyin: "lù", meaning: "Đường / Con đường", example: { hanzi: "这条路很宽。", pinyin: "Zhè tiáo lù hěn kuān.", vi: "Con đường này rất rộng." } },
        { id: "hsk2-25", hanzi: "离", pinyin: "lí", meaning: "Cách (khoảng cách)", example: { hanzi: "我家离公司很近。", pinyin: "Wǒ jiā lí gōngsī hěn jìn.", vi: "Nhà tôi cách công ty rất gần." } },
        { id: "hsk2-26", hanzi: "远", pinyin: "yuǎn", meaning: "Xa", example: { hanzi: "机场离市中心有点儿远。", pinyin: "Jīchǎng lí shìzhōngxīn yǒudiǎnr yuǎn.", vi: "Sân bay cách trung tâm thành phố hơi xa." } },
        { id: "hsk2-27", hanzi: "近", pinyin: "jìn", meaning: "Gần", example: { hanzi: "学校离地铁站很近。", pinyin: "Xuéxiào lí dìtiězhàn hěn jìn.", vi: "Trường học ở rất gần ga tàu điện ngầm." } },
        { id: "hsk2-28", hanzi: "票", pinyin: "piào", meaning: "Vé", example: { hanzi: "我已经买好火车票了。", pinyin: "Wǒ yǐjīng mǎihǎo huǒchēpiào le.", vi: "Tôi đã mua xong vé tàu rồi." } },
        { id: "hsk2-29", hanzi: "左边", pinyin: "zuǒbian", meaning: "Bên trái", example: { hanzi: "银行在超市左边。", pinyin: "Yínháng zài chāoshì zuǒbian.", vi: "Ngân hàng ở bên trái siêu thị." } },
        { id: "hsk2-30", hanzi: "右边", pinyin: "yòubian", meaning: "Bên phải", example: { hanzi: "我的右边坐着新同学。", pinyin: "Wǒ de yòubian zuòzhe xīn tóngxué.", vi: "Bên phải tôi có bạn học mới đang ngồi." } }
      ],
      grammar: [
        {
          title: "Cấu trúc biểu thị khoảng cách với 离 (lí)",
          pattern: "Địa điểm A + 离 + Địa điểm B + 很近 / 很远 / Số lượng",
          explanation: "Dùng để nói khoảng cách giữa hai địa điểm A và B.",
          examples: [
            { hanzi: "我家离学校很近。", pinyin: "Wǒ jiā lí xuéxiào hěn jìn.", vi: "Nhà tôi cách trường rất gần." },
            { hanzi: "这里离机场远吗？", pinyin: "Zhèlǐ lí jīchǎng yuǎn ma?", vi: "Ở đây cách sân bay có xa không?" }
          ]
        },
        {
          title: "Động từ + 着 (zhe) chỉ trạng thái duy trì",
          pattern: "Địa điểm + Động từ + 着 + Danh từ",
          explanation: "Diễn tả trạng thái tồn tại hoặc tiếp diễn tĩnh tại một vị trí.",
          examples: [
            { hanzi: "门开着呢。", pinyin: "Mén kāizhe ne.", vi: "Cửa đang mở đấy." },
            { hanzi: "桌上放着一本书。", pinyin: "Zhuō shàng fàngzhe yì běn shū.", vi: "Trên bàn đang đặt một quyển sách." }
          ]
        }
      ],
      sentences: [
        { tokens: ["我", "家", "离", "公司", "很", "近"], pinyin: "Wǒ jiā lí gōngsī hěn jìn.", meaning: "Nhà tôi cách công ty rất gần." },
        { tokens: ["银行", "在", "超市", "左边"], pinyin: "Yínháng zài chāoshì zuǒbian.", meaning: "Ngân hàng ở bên trái siêu thị." }
      ]
    },
    {
      id: "hsk2-l4",
      title: "Bài 4: Mua sắm & So sánh",
      subtitle: "Màu sắc, giá cả và cấu trúc so sánh hơn",
      words: [
        { id: "hsk2-31", hanzi: "便宜", pinyin: "piányi", meaning: "Rẻ", example: { hanzi: "这家店的水果很便宜。", pinyin: "Zhè jiā diàn de shuǐguǒ hěn piányi.", vi: "Hoa quả ở cửa hàng này rất rẻ." } },
        { id: "hsk2-32", hanzi: "贵", pinyin: "guì", meaning: "Đắt", example: { hanzi: "这双鞋有点儿贵。", pinyin: "Zhè shuāng xié yǒudiǎnr guì.", vi: "Đôi giày này hơi đắt một chút." } },
        { id: "hsk2-33", hanzi: "颜色", pinyin: "yánsè", meaning: "Màu sắc", example: { hanzi: "你喜欢什么颜色？", pinyin: "Nǐ xǐhuan shénme yánsè?", vi: "Bạn thích màu gì?" } },
        { id: "hsk2-34", hanzi: "红", pinyin: "hóng", meaning: "Đỏ", example: { hanzi: "她穿了一件红衣服。", pinyin: "Tā chuān le yí jiàn hóng yīfu.", vi: "Cô ấy mặc một chiếc áo màu đỏ." } },
        { id: "hsk2-35", hanzi: "黑", pinyin: "hēi", meaning: "Đen", example: { hanzi: "我有一只黑猫。", pinyin: "Wǒ yǒu yì zhī hēi māo.", vi: "Tôi có một con mèo đen." } },
        { id: "hsk2-36", hanzi: "白", pinyin: "bái", meaning: "Trắng", example: { hanzi: "天上的云很白。", pinyin: "Tiānshàng de yún hěn bái.", vi: "Mây trên trời rất trắng." } },
        { id: "hsk2-37", hanzi: "穿", pinyin: "chuān", meaning: "Mặc / Đi (giày)", example: { hanzi: "今天很冷，多穿点儿衣服。", pinyin: "Jīntiān hěn lěng, duō chuān diǎnr yīfu.", vi: "Hôm nay rất lạnh, mặc thêm chút quần áo vào." } },
        { id: "hsk2-38", hanzi: "比", pinyin: "bǐ", meaning: "So với / Hơn", example: { hanzi: "今天比昨天冷得多。", pinyin: "Jīntiān bǐ zuótiān lěng de duō.", vi: "Hôm nay lạnh hơn hôm qua nhiều." } },
        { id: "hsk2-39", hanzi: "卖", pinyin: "mài", meaning: "Bán", example: { hanzi: "这个商店卖很多纪念品。", pinyin: "Zhège shāngdiàn mài hěn duō jìniànpǐn.", vi: "Cửa hàng này bán rất nhiều đồ lưu niệm." } },
        { id: "hsk2-40", hanzi: "件", pinyin: "jiàn", meaning: "Chiếc / Cái (áo, việc)", example: { hanzi: "我想试一下这件衬衫。", pinyin: "Wǒ xiǎng shì yíxià zhè jiàn chènshān.", vi: "Tôi muốn thử chiếc áo sơ mi này một chút." } }
      ],
      grammar: [
        {
          title: "Câu so sánh hơn với 比 (bǐ)",
          pattern: "A + 比 + B + Tính từ (+ 一点儿 / 得多)",
          explanation: "Không dùng 很 trước tính từ trong câu có 比. Có thể thêm 一点儿 (hơn một chút) hoặc 得多 (hơn nhiều) ở sau tính từ.",
          examples: [
            { hanzi: "苹果比西瓜便宜。", pinyin: "Píngguǒ bǐ xīguā piányi.", vi: "Táo rẻ hơn dưa hấu." },
            { hanzi: "他比我高一点儿。", pinyin: "Tā bǐ wǒ gāo yìdiǎnr.", vi: "Anh ấy cao hơn tôi một chút." }
          ]
        },
        {
          title: "Phó từ 有点儿 (yǒudiǎnr - hơi)",
          pattern: "Chủ ngữ + 有点儿 + Tính từ",
          explanation: "Thường dùng để phàn nàn hoặc nhận xét tính chất không như ý (hơi đắt, hơi mệt, hơi xa).",
          examples: [
            { hanzi: "这件衣服有点儿贵。", pinyin: "Zhè jiàn yīfu yǒudiǎnr guì.", vi: "Bộ quần áo này hơi đắt." },
            { hanzi: "我今天有点儿累。", pinyin: "Wǒ jīntiān yǒudiǎnr lèi.", vi: "Hôm nay tôi hơi mệt." }
          ]
        }
      ],
      sentences: [
        { tokens: ["今天", "比", "昨天", "冷", "得多"], pinyin: "Jīntiān bǐ zuótiān lěng de duō.", meaning: "Hôm nay lạnh hơn hôm qua nhiều." },
        { tokens: ["你", "喜欢", "什么", "颜色"], pinyin: "Nǐ xǐhuan shénme yánsè?", meaning: "Bạn thích màu gì?" }
      ]
    },
    {
      id: "hsk2-l5",
      title: "Bài 5: Gia đình & Quan hệ",
      subtitle: "Anh chị em, vợ chồng và miêu tả người thân",
      words: [
        { id: "hsk2-41", hanzi: "哥哥", pinyin: "gēge", meaning: "Anh trai", example: { hanzi: "我哥哥是一名工程师。", pinyin: "Wǒ gēge shì yì míng gōngchéngshī.", vi: "Anh trai tôi là một kỹ sư." } },
        { id: "hsk2-42", hanzi: "姐姐", pinyin: "jiějie", meaning: "Chị gái", example: { hanzi: "姐姐下个月结婚。", pinyin: "Jiějie xià gè yuè jiéhūn.", vi: "Chị gái tháng sau kết hôn." } },
        { id: "hsk2-43", hanzi: "弟弟", pinyin: "dìdi", meaning: "Em trai", example: { hanzi: "弟弟今年上小学。", pinyin: "Dìdi jīnnián shàng xiǎoxué.", vi: "Em trai năm nay học tiểu học." } },
        { id: "hsk2-44", hanzi: "妹妹", pinyin: "mèimei", meaning: "Em gái", example: { hanzi: "我妹妹很喜欢画画。", pinyin: "Wǒ mèimei hěn xǐhuan huàhuà.", vi: "Em gái tôi rất thích vẽ tranh." } },
        { id: "hsk2-45", hanzi: "丈夫", pinyin: "zhàngfu", meaning: "Chồng", example: { hanzi: "她的丈夫很体贴。", pinyin: "Tā de zhàngfu hěn tǐtiē.", vi: "Chồng của cô ấy rất chu đáo." } },
        { id: "hsk2-46", hanzi: "妻子", pinyin: "qīzi", meaning: "Vợ", example: { hanzi: "他每天给妻子做早饭。", pinyin: "Tā měitiān gěi qīzi zuò zǎofàn.", vi: "Anh ấy mỗi ngày làm bữa sáng cho vợ." } },
        { id: "hsk2-47", hanzi: "孩子", pinyin: "háizi", meaning: "Trẻ em / Con cái", example: { hanzi: "孩子们在公园玩。", pinyin: "Háizimen zài gōngyuán wán.", vi: "Bọn trẻ đang chơi ở công viên." } },
        { id: "hsk2-48", hanzi: "高", pinyin: "gāo", meaning: "Cao", example: { hanzi: "我哥哥比我高。", pinyin: "Wǒ gēge bǐ wǒ gāo.", vi: "Anh trai tôi cao hơn tôi." } },
        { id: "hsk2-49", hanzi: "长", pinyin: "cháng", meaning: "Dài", example: { hanzi: "妹妹的头发很长。", pinyin: "Mèimei de tóufa hěn cháng.", vi: "Tóc của em gái rất dài." } },
        { id: "hsk2-50", hanzi: "眼睛", pinyin: "yǎnjing", meaning: "Đôi mắt", example: { hanzi: "她的眼睛大大的，很漂亮。", pinyin: "Tā de yǎnjing dàdà de, hěn piàoliang.", vi: "Đôi mắt của cô ấy to tròn, rất đẹp." } }
      ],
      grammar: [
        {
          title: "Hậu tố số nhiều 们 (men)",
          pattern: "Đại từ / Danh từ chỉ người + 们",
          explanation: "Dùng cho người để chỉ số nhiều (你们, 同学们, 孩子们). Không dùng 们 khi đã có số lượng cụ thể phía trước.",
          examples: [
            { hanzi: "孩子们很高兴。", pinyin: "Háizimen hěn gāoxìng.", vi: "Bọn trẻ rất vui." },
            { hanzi: "同学们都在教室。", pinyin: "Tóngxuémen dōu zài jiàoshì.", vi: "Các bạn học đều đang ở phòng học." }
          ]
        },
        {
          title: "Tính từ lặp lại AA的",
          pattern: "Tính từ đơn âm tiết lặp lại + 的",
          explanation: "Làm tăng sắc thái miêu tả sinh động, dễ thương (ví dụ: 大大的, 长长的, 高高的).",
          examples: [
            { hanzi: "他的眼睛大大的。", pinyin: "Tā de yǎnjing dàdà de.", vi: "Đôi mắt cậu ấy to tròn." },
            { hanzi: "她有长长的头发。", pinyin: "Tā yǒu chángcháng de tóufa.", vi: "Cô ấy có mái tóc dài." }
          ]
        }
      ],
      sentences: [
        { tokens: ["我", "哥哥", "比", "我", "高"], pinyin: "Wǒ gēge bǐ wǒ gāo.", meaning: "Anh trai tôi cao hơn tôi." },
        { tokens: ["孩子们", "在", "公园", "玩"], pinyin: "Háizimen zài gōngyuán wán.", meaning: "Bọn trẻ đang chơi ở công viên." }
      ]
    },
    {
      id: "hsk2-l6",
      title: "Bài 6: Học tập & Thi cử",
      subtitle: "Việc học ở trường, hỏi bài và kết quả thi",
      words: [
        { id: "hsk2-51", hanzi: "问题", pinyin: "wèntí", meaning: "Câu hỏi / Vấn đề", example: { hanzi: "请问，我可以问一个问题吗？", pinyin: "Qǐngwèn, wǒ kěyǐ wèn yí gè wèntí ma?", vi: "Xin hỏi, tôi có thể hỏi một câu được không?" } },
        { id: "hsk2-52", hanzi: "回答", pinyin: "huídá", meaning: "Trả lời", example: { hanzi: "请大家回答这个问题。", pinyin: "Qǐng dàjiā huídá zhège wèntí.", vi: "Mời mọi người trả lời câu hỏi này." } },
        { id: "hsk2-53", hanzi: "考试", pinyin: "kǎoshì", meaning: "Thi cử / Kỳ thi", example: { hanzi: "下星期我们有汉语考试。", pinyin: "Xià xīngqī wǒmen yǒu Hànyǔ kǎoshì.", vi: "Tuần sau chúng tôi có kỳ thi tiếng Hán." } },
        { id: "hsk2-54", hanzi: "懂", pinyin: "dǒng", meaning: "Hiểu", example: { hanzi: "老师说的话我都听懂了。", pinyin: "Lǎoshī shuō de huà wǒ dōu tīngdǒng le.", vi: "Những lời thầy nói tôi đều nghe hiểu rồi." } },
        { id: "hsk2-55", hanzi: "知道", pinyin: "zhīdào", meaning: "Biết", example: { hanzi: "你知道他的电话号码吗？", pinyin: "Nǐ zhīdào tā de diànhuà hàomǎ ma?", vi: "Bạn có biết số điện thoại của anh ấy không?" } },
        { id: "hsk2-56", hanzi: "意思", pinyin: "yìsi", meaning: "Ý nghĩa", example: { hanzi: "这个词是什么意思？", pinyin: "Zhège cí shì shénme yìsi?", vi: "Từ này có nghĩa là gì?" } },
        { id: "hsk2-57", hanzi: "帮助", pinyin: "bāngzhù", meaning: "Giúp đỡ", example: { hanzi: "谢谢你一直帮助我。", pinyin: "Xièxie nǐ yìzhí bāngzhù wǒ.", vi: "Cảm ơn bạn đã luôn giúp đỡ tôi." } },
        { id: "hsk2-58", hanzi: "教室", pinyin: "jiàoshì", meaning: "Phòng học", example: { hanzi: "我们在三号教室上课。", pinyin: "Wǒmen zài sān hào jiàoshì shàngkè.", vi: "Chúng tôi học ở phòng học số 3." } },
        { id: "hsk2-59", hanzi: "题", pinyin: "tí", meaning: "Đề bài / Câu hỏi", example: { hanzi: "这道题不太难。", pinyin: "Zhè dào tí bú tài nán.", vi: "Câu hỏi này không khó lắm." } },
        { id: "hsk2-60", hanzi: "错", pinyin: "cuò", meaning: "Sai / Nhầm", example: { hanzi: "对不起，我写错了。", pinyin: "Duìbuqǐ, wǒ xiěcuò le.", vi: "Xin lỗi, tôi viết nhầm rồi." } }
      ],
      grammar: [
        {
          title: "Bổ ngữ kết quả (听懂, 看懂, 写错)",
          pattern: "Động từ + 懂 / 错 / 完 / 好",
          explanation: "Đặt ngay sau động từ chính để biểu thị kết quả của hành động (nghe hiểu, viết nhầm, làm xong).",
          examples: [
            { hanzi: "我听懂了。", pinyin: "Wǒ tīngdǒng le.", vi: "Tôi nghe hiểu rồi." },
            { hanzi: "这道题我做错了。", pinyin: "Zhè dào tí wǒ zuòcuò le.", vi: "Câu này tôi làm sai rồi." }
          ]
        },
        {
          title: "Phó từ 都 (dōu - đều)",
          pattern: "Chủ ngữ số nhiều + 都 + Động từ / Tính từ",
          explanation: "Đứng trước động từ hoặc tính từ để bao quát toàn bộ đối tượng được nhắc đến phía trước.",
          examples: [
            { hanzi: "我们都是学生。", pinyin: "Wǒmen dōu shì xuésheng.", vi: "Chúng tôi đều là học sinh." },
            { hanzi: "这些题我都懂了。", pinyin: "Zhèxiē tí wǒ dōu dǒng le.", vi: "Những câu này tôi đều hiểu rồi." }
          ]
        }
      ],
      sentences: [
        { tokens: ["这个", "词", "是", "什么", "意思"], pinyin: "Zhège cí shì shénme yìsi?", meaning: "Từ này có nghĩa là gì?" },
        { tokens: ["老师", "说", "的", "话", "我", "听懂", "了"], pinyin: "Lǎoshī shuō de huà wǒ tīngdǒng le.", meaning: "Lời thầy nói tôi nghe hiểu rồi." }
      ]
    },
    {
      id: "hsk2-l7",
      title: "Bài 7: Ăn uống & Nhà hàng",
      subtitle: "Hương vị món ăn, đồ uống và gọi món",
      words: [
        { id: "hsk2-61", hanzi: "好吃", pinyin: "hǎochī", meaning: "Ngon (đồ ăn)", example: { hanzi: "北京烤鸭非常好吃。", pinyin: "Běijīng kǎoyā fēicháng hǎochī.", vi: "Vịt quay Bắc Kinh cực kỳ ngon." } },
        { id: "hsk2-62", hanzi: "面条", pinyin: "miàntiáo", meaning: "Mì sợi", example: { hanzi: "早上我喜欢吃一碗面条。", pinyin: "Zǎoshang wǒ xǐhuan chī yì wǎn miàntiáo.", vi: "Buổi sáng tôi thích ăn một bát mì." } },
        { id: "hsk2-63", hanzi: "鸡蛋", pinyin: "jīdàn", meaning: "Trứng gà", example: { hanzi: "早饭我吃了一个鸡蛋。", pinyin: "Zǎofàn wǒ chī le yí gè jīdàn.", vi: "Bữa sáng tôi ăn một quả trứng gà." } },
        { id: "hsk2-64", hanzi: "牛奶", pinyin: "niúnǎi", meaning: "Sữa bò", example: { hanzi: "睡前喝一杯牛奶很好。", pinyin: "Shuì qián hē yì bēi niúnǎi hěn hǎo.", vi: "Trước khi ngủ uống một ly sữa rất tốt." } },
        { id: "hsk2-65", hanzi: "咖啡", pinyin: "kāfēi", meaning: "Cà phê", example: { hanzi: "下午我常喝一杯咖啡。", pinyin: "Xiàwǔ wǒ cháng hē yì bēi kāfēi.", vi: "Buổi chiều tôi thường uống một ly cà phê." } },
        { id: "hsk2-66", hanzi: "西瓜", pinyin: "xīguā", meaning: "Dưa hấu", example: { hanzi: "冰西瓜又甜又解渴。", pinyin: "Bīng xīguā yòu tián yòu jiěkě.", vi: "Dưa hấu lạnh vừa ngọt vừa giải khát." } },
        { id: "hsk2-67", hanzi: "鱼", pinyin: "yú", meaning: "Cá", example: { hanzi: "这道鱼做得很香。", pinyin: "Zhè dào yú zuò de hěn xiāng.", vi: "Món cá này làm rất thơm." } },
        { id: "hsk2-68", hanzi: "羊肉", pinyin: "yángròu", meaning: "Thịt cừu", example: { hanzi: "冬天吃羊肉很暖和。", pinyin: "Dōngtiān chī yángròu hěn nuǎnhuo.", vi: "Mùa đông ăn thịt cừu rất ấm áp." } },
        { id: "hsk2-69", hanzi: "服务员", pinyin: "fúwùyuán", meaning: "Nhân viên phục vụ", example: { hanzi: "服务员，请拿一下菜单。", pinyin: "Fúwùyuán, qǐng ná yíxià càidān.", vi: "Phục vụ ơi, vui lòng mang giúp thực đơn." } },
        { id: "hsk2-70", hanzi: "给", pinyin: "gěi", meaning: "Cho / Đưa cho", example: { hanzi: "妈妈给我买了一双鞋。", pinyin: "Māma gěi wǒ mǎi le yì shuāng xié.", vi: "Mẹ mua cho tôi một đôi giày." } }
      ],
      grammar: [
        {
          title: "Giới từ 给 (gěi - làm cho ai)",
          pattern: "Chủ ngữ + 给 + Đối tượng + Động từ + Tân ngữ",
          explanation: "Chỉ hành động được thực hiện vì hoặc hướng tới đối tượng nào đó.",
          examples: [
            { hanzi: "我给你做饭。", pinyin: "Wǒ gěi nǐ zuò fàn.", vi: "Tôi nấu cơm cho bạn." },
            { hanzi: "请给我一杯咖啡。", pinyin: "Qǐng gěi wǒ yì bēi kāfēi.", vi: "Làm ơn cho tôi một ly cà phê." }
          ]
        },
        {
          title: "Động từ + 一下 (yíxià - một chút)",
          pattern: "Chủ ngữ + Động từ + 一下 (+ Tân ngữ)",
          explanation: "Làm giọng điệu nhẹ nhàng, tự nhiên hơn, biểu thị hành động diễn ra nhanh.",
          examples: [
            { hanzi: "我看一下。", pinyin: "Wǒ kàn yíxià.", vi: "Tôi xem một chút." },
            { hanzi: "请等一下。", pinyin: "Qǐng děng yíxià.", vi: "Xin đợi một lát." }
          ]
        }
      ],
      sentences: [
        { tokens: ["服务员", "请", "给", "我", "一杯", "咖啡"], pinyin: "Fúwùyuán, qǐng gěi wǒ yì bēi kāfēi.", meaning: "Phục vụ ơi, cho tôi một ly cà phê." },
        { tokens: ["妈妈", "给", "我", "做", "面条"], pinyin: "Māma gěi wǒ zuò miàntiáo.", meaning: "Mẹ nấu mì cho tôi." }
      ]
    },
    {
      id: "hsk2-l8",
      title: "Bài 8: Công việc & Sinh hoạt",
      subtitle: "Hoạt động nơi công sở và giao tiếp điện thoại",
      words: [
        { id: "hsk2-71", hanzi: "公司", pinyin: "gōngsī", meaning: "Công ty", example: { hanzi: "他在一家大公司上班。", pinyin: "Tā zài yì jiā dà gōngsī shàngbān.", vi: "Anh ấy đi làm ở một công ty lớn." } },
        { id: "hsk2-72", hanzi: "上班", pinyin: "shàngbān", meaning: "Đi làm", example: { hanzi: "我每天早上八点上班。", pinyin: "Wǒ měitiān zǎoshang bā diǎn shàngbān.", vi: "Mỗi ngày tôi đi làm lúc 8 giờ sáng." } },
        { id: "hsk2-73", hanzi: "手机", pinyin: "shǒujī", meaning: "Điện thoại di động", example: { hanzi: "我的手机没电了。", pinyin: "Wǒ de shǒujī méi diàn le.", vi: "Điện thoại của tôi hết pin rồi." } },
        { id: "hsk2-74", hanzi: "打电话", pinyin: "dǎ diànhuà", meaning: "Gọi điện thoại", example: { hanzi: "晚上我给你打电话。", pinyin: "Wǎnshang wǒ gěi nǐ dǎ diànhuà.", vi: "Buổi tối tôi gọi điện cho bạn." } },
        { id: "hsk2-75", hanzi: "事情", pinyin: "shìqing", meaning: "Sự việc / Chuyện", example: { hanzi: "今天我有很多事情要做。", pinyin: "Jīntiān wǒ yǒu hěn duō shìqing yào zuò.", vi: "Hôm nay tôi có rất nhiều việc phải làm." } },
        { id: "hsk2-76", hanzi: "忙", pinyin: "máng", meaning: "Bận rộn", example: { hanzi: "最近工作太忙了。", pinyin: "Zuìjìn gōngzuò tài máng le.", vi: "Dạo này công việc bận quá." } },
        { id: "hsk2-77", hanzi: "找", pinyin: "zhǎo", meaning: "Tìm kiếm", example: { hanzi: "请问，您找哪位？", pinyin: "Qǐngwèn, nín zhǎo nǎ wèi?", vi: "Xin hỏi, ngài tìm ai ạ?" } },
        { id: "hsk2-78", hanzi: "告诉", pinyin: "gàosu", meaning: "Nói cho / Báo cho", example: { hanzi: "请告诉我你的地址。", pinyin: "Qǐng gàosu wǒ nǐ de dìzhǐ.", vi: "Hãy nói cho tôi địa chỉ của bạn." } },
        { id: "hsk2-79", hanzi: "洗", pinyin: "xǐ", meaning: "Rửa / Giặt", example: { hanzi: "吃饭前要洗手。", pinyin: "Chīfàn qián yào xǐ shǒu.", vi: "Trước khi ăn cơm phải rửa tay." } },
        { id: "hsk2-80", hanzi: "睡觉", pinyin: "shuìjiào", meaning: "Đi ngủ", example: { hanzi: "昨晚我十一点才睡觉。", pinyin: "Zuówǎn wǒ shíyī diǎn cái shuìjiào.", vi: "Tối qua 11 giờ tôi mới đi ngủ." } }
      ],
      grammar: [
        {
          title: "Phó từ 就 (jiù) và 才 (cái) với thời gian",
          pattern: "Thời gian + 就 / 才 + Động từ",
          explanation: "就 biểu thị hành động diễn ra sớm/nhanh so với dự kiến; 才 biểu thị hành động diễn ra muộn/chậm.",
          examples: [
            { hanzi: "他七点就上班了。", pinyin: "Tā qī diǎn jiù shàngbān le.", vi: "7 giờ anh ấy đã đi làm rồi (sớm)." },
            { hanzi: "他九点才来。", pinyin: "Tā jiǔ diǎn cái lái.", vi: "9 giờ anh ấy mới đến (muộn)." }
          ]
        },
        {
          title: "Câu kiêm ngữ với 让 (ràng - bảo/nhờ/khiến)",
          pattern: "A + 让 + B + Động từ",
          explanation: "Chủ ngữ A yêu cầu, cho phép hoặc khiến đối tượng B làm gì.",
          examples: [
            { hanzi: "老师让我们多练习。", pinyin: "Lǎoshī ràng wǒmen duō liànxí.", vi: "Thầy giáo bảo chúng tôi luyện tập nhiều." },
            { hanzi: "这件事让我很高兴。", pinyin: "Zhè jiàn shì ràng wǒ hěn gāoxìng.", vi: "Chuyện này làm tôi rất vui." }
          ]
        }
      ],
      sentences: [
        { tokens: ["晚上", "我", "给", "你", "打电话"], pinyin: "Wǎnshang wǒ gěi nǐ dǎ diànhuà.", meaning: "Buổi tối tôi gọi điện cho bạn." },
        { tokens: ["吃饭", "前", "要", "洗手"], pinyin: "Chīfàn qián yào xǐ shǒu.", meaning: "Trước khi ăn cơm phải rửa tay." }
      ]
    },
    {
      id: "hsk2-l9",
      title: "Bài 9: Giải trí & Sở thích",
      subtitle: "Âm nhạc, ca hát, nhảy múa và các hoạt động vui chơi",
      words: [
        { id: "hsk2-81", hanzi: "唱歌", pinyin: "chànggē", meaning: "Hát", example: { hanzi: "她唱歌非常好听。", pinyin: "Tā chànggē fēicháng hǎotīng.", vi: "Cô ấy hát cực kỳ hay." } },
        { id: "hsk2-82", hanzi: "跳舞", pinyin: "tiàowǔ", meaning: "Nhảy múa", example: { hanzi: "妹妹正在学跳舞。", pinyin: "Mèimei zhèngzài xué tiàowǔ.", vi: "Em gái đang học nhảy múa." } },
        { id: "hsk2-83", hanzi: "玩", pinyin: "wán", meaning: "Chơi", example: { hanzi: "周末我们去爬山玩儿。", pinyin: "Zhōumò wǒmen qù páshān wánr.", vi: "Cuối tuần chúng tôi đi leo núi chơi." } },
        { id: "hsk2-84", hanzi: "笑", pinyin: "xiào", meaning: "Cười", example: { hanzi: "听了这个故事，大家都笑了。", pinyin: "Tīng le zhège gùshi, dàjiā dōu xiào le.", vi: "Nghe câu chuyện này, mọi người đều cười." } },
        { id: "hsk2-85", hanzi: "高兴", pinyin: "gāoxìng", meaning: "Vui mừng", example: { hanzi: "今天见到你真高兴。", pinyin: "Jīntiān jiàndào nǐ zhēn gāoxìng.", vi: "Hôm nay gặp bạn thật vui." } },
        { id: "hsk2-86", hanzi: "希望", pinyin: "xīwàng", meaning: "Hy vọng", example: { hanzi: "我希望明年能去中国。", pinyin: "Wǒ xīwàng míngnián néng qù Zhōngguó.", vi: "Tôi hy vọng năm sau có thể đi Trung Quốc." } },
        { id: "hsk2-87", hanzi: "欢迎", pinyin: "huānyíng", meaning: "Hoan nghênh / Chào đón", example: { hanzi: "欢迎大家来我们学校！", pinyin: "Huānyíng dàjiā lái wǒmen xuéxiào!", vi: "Chào mừng mọi người đến trường chúng tôi!" } },
        { id: "hsk2-88", hanzi: "介绍", pinyin: "jièshào", meaning: "Giới thiệu", example: { hanzi: "请让我介绍一下我的朋友。", pinyin: "Qǐng ràng wǒ jièshào yíxià wǒ de péngyou.", vi: "Xin hãy để tôi giới thiệu bạn của tôi." } },
        { id: "hsk2-89", hanzi: "快", pinyin: "kuài", meaning: "Nhanh / Sắp", example: { hanzi: "时间过得真快！", pinyin: "Shíjiān guò de zhēn kuài!", vi: "Thời gian trôi thật nhanh!" } },
        { id: "hsk2-90", hanzi: "慢", pinyin: "màn", meaning: "Chậm", example: { hanzi: "请说慢一点儿，我听不太懂。", pinyin: "Qǐng shuō màn yìdiǎnr, wǒ tīng bú tài dǒng.", vi: "Xin hãy nói chậm một chút, tôi nghe chưa rõ lắm." } }
      ],
      grammar: [
        {
          title: "Bổ ngữ trạng thái với 得 (de)",
          pattern: "Động từ + 得 + (Phó từ) + Tính từ",
          explanation: "Dùng để đánh giá hoặc miêu tả mức độ, trạng thái của hành động.",
          examples: [
            { hanzi: "她唱得很好听。", pinyin: "Tā chàng de hěn hǎotīng.", vi: "Cô ấy hát rất hay." },
            { hanzi: "时间过得真快！", pinyin: "Shíjiān guò de zhēn kuài!", vi: "Thời gian trôi nhanh thật!" }
          ]
        },
        {
          title: "Cấu trúc Sắp xảy ra 要...了 (yào...le)",
          pattern: "(Chủ ngữ) + 快要 / 要 + Động từ + 了",
          explanation: "Diễn tả sự việc sắp sửa xảy ra trong thời gian rất gần.",
          examples: [
            { hanzi: "火车要开了。", pinyin: "Huǒchē yào kāi le.", vi: "Tàu sắp chạy rồi." },
            { hanzi: "快要下雨了。", pinyin: "Kuàiyào xiàyǔ le.", vi: "Sắp mưa rồi." }
          ]
        }
      ],
      sentences: [
        { tokens: ["她", "唱歌", "非常", "好听"], pinyin: "Tā chànggē fēicháng hǎotīng.", meaning: "Cô ấy hát cực kỳ hay." },
        { tokens: ["时间", "过", "得", "真", "快"], pinyin: "Shíjiān guò de zhēn kuài!", meaning: "Thời gian trôi thật nhanh!" }
      ]
    },
    {
      id: "hsk2-l10",
      title: "Bài 10: Thiên nhiên & Thời tiết",
      subtitle: "Mùa trong năm, hiện tượng thời tiết và phong cảnh",
      words: [
        { id: "hsk2-91", hanzi: "阴", pinyin: "yīn", meaning: "Âm u / Nhiều mây", example: { hanzi: "今天是阴天，有点儿凉快。", pinyin: "Jīntiān shì yīntiān, yǒudiǎnr liángkuai.", vi: "Hôm nay trời âm u, hơi mát mẻ." } },
        { id: "hsk2-92", hanzi: "晴", pinyin: "qíng", meaning: "Trời nắng / Quang đãng", example: { hanzi: "明天天气会转晴。", pinyin: "Míngtiān tiānqì huì zhuǎn qíng.", vi: "Ngày mai thời tiết sẽ chuyển nắng." } },
        { id: "hsk2-93", hanzi: "下雪", pinyin: "xiàxuě", meaning: "Tuyết rơi", example: { hanzi: "北京冬天经常下雪。", pinyin: "Běijīng dōngtiān jīngcháng xiàxuě.", vi: "Mùa đông Bắc Kinh thường có tuyết rơi." } },
        { id: "hsk2-94", hanzi: "刮风", pinyin: "guāfēng", meaning: "Thổi gió / Có gió", example: { hanzi: "外面刮风了，关上窗户吧。", pinyin: "Wàimiàn guāfēng le, guānshàng chuānghu ba.", vi: "Bên ngoài có gió rồi, đóng cửa sổ lại đi." } },
        { id: "hsk2-95", hanzi: "春天", pinyin: "chūntiān", meaning: "Mùa xuân", example: { hanzi: "春天花都开了，很美。", pinyin: "Chūntiān huā dōu kāi le, hěn měi.", vi: "Mùa xuân hoa đều nở rồi, rất đẹp." } },
        { id: "hsk2-96", hanzi: "夏天", pinyin: "xiàtiān", meaning: "Mùa hè", example: { hanzi: "夏天天气很热，适合去海边。", pinyin: "Xiàtiān tiānqì hěn rè, shìhé qù hǎibiān.", vi: "Mùa hè thời tiết rất nóng, thích hợp đi biển." } },
        { id: "hsk2-97", hanzi: "秋天", pinyin: "qiūtiān", meaning: "Mùa thu", example: { hanzi: "秋天的风很舒服。", pinyin: "Qiūtiān de fēng hěn shūfu.", vi: "Gió mùa thu rất dễ chịu." } },
        { id: "hsk2-98", hanzi: "冬天", pinyin: "dōngtiān", meaning: "Mùa đông", example: { hanzi: "我不喜欢太冷的冬天。", pinyin: "Wǒ bù xǐhuan tài lěng de dōngtiān.", vi: "Tôi không thích mùa đông quá lạnh." } },
        { id: "hsk2-99", hanzi: "非常", pinyin: "fēicháng", meaning: "Vô cùng / Rất", example: { hanzi: "我对中国文化非常感兴趣。", pinyin: "Wǒ duì Zhōngguó wénhuà fēicháng gǎn xìngqù.", vi: "Tôi vô cùng hứng thú với văn hóa Trung Quốc." } },
        { id: "hsk2-100", hanzi: "因为", pinyin: "yīnwèi", meaning: "Bởi vì", example: { hanzi: "因为下雨，所以我们没去公园。", pinyin: "Yīnwèi xiàyǔ, suǒyǐ wǒmen méi qù gōngyuán.", vi: "Bởi vì trời mưa nên chúng tôi không đi công viên." } }
      ],
      grammar: [
        {
          title: "Liên từ nhân quả 因为...所以... (yīnwèi...suǒyǐ...)",
          pattern: "因为 + Nguyên nhân, 所以 + Kết quả",
          explanation: "Diễn tả quan hệ nguyên nhân - kết quả ('Bởi vì... cho nên...'). Có thể dùng cả cặp hoặc lược bớt một vế.",
          examples: [
            { hanzi: "因为下雨，所以我没去。", pinyin: "Yīnwèi xiàyǔ, suǒyǐ wǒ méi qù.", vi: "Vì trời mưa nên tôi đã không đi." },
            { hanzi: "因为她很努力，所以成绩很好。", pinyin: "Yīnwèi tā hěn nǔlì, suǒyǐ chéngjì hěn hǎo.", vi: "Vì cô ấy rất chăm chỉ nên thành tích rất tốt." }
          ]
        },
        {
          title: "Cấu trúc 虽然...但是... (suīrán...dànshì...)",
          pattern: "虽然 + Mệnh đề 1, 但是 + Mệnh đề 2",
          explanation: "Diễn tả quan hệ nhượng bộ - tương phản ('Tuy... nhưng...'). Lưu ý trong tiếng Trung thường dùng trọn cặp.",
          examples: [
            { hanzi: "虽然今天很冷，但是天气很晴朗。", pinyin: "Suīrán jīntiān hěn lěng, dànshì tiānqì hěn qínglǎng.", vi: "Tuy hôm nay rất lạnh nhưng trời rất quang đãng." },
            { hanzi: "虽然很难，但是我喜欢学。", pinyin: "Suīrán hěn nán, dànshì wǒ xǐhuan xué.", vi: "Tuy khó nhưng tôi thích học." }
          ]
        }
      ],
      sentences: [
        { tokens: ["因为", "下雨", "所以", "我们", "没", "去"], pinyin: "Yīnwèi xiàyǔ, suǒyǐ wǒmen méi qù.", meaning: "Bởi vì trời mưa nên chúng tôi không đi." },
        { tokens: ["北京", "冬天", "经常", "下雪"], pinyin: "Běijīng dōngtiān jīngcháng xiàxuě.", meaning: "Mùa đông Bắc Kinh thường có tuyết rơi." }
      ]
    }
  ]
};

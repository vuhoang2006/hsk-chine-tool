export const HSK3_DATA = {
  id: "hsk3",
  title: "HSK 3",
  description: "Trung cấp nền tảng (100 từ · 10 bài · 20 điểm ngữ pháp): công việc, học tập, thói quen, giao tiếp mở rộng.",
  lessons: [
    {
      id: "hsk3-l1",
      title: "Bài 1: Kế hoạch cuối tuần",
      subtitle: "Dự định, kế hoạch cá nhân và lựa chọn hoạt động",
      words: [
        { id: "hsk3-1", hanzi: "周末", pinyin: "zhōumò", meaning: "Cuối tuần", example: { hanzi: "这个周末你有什么打算？", pinyin: "Zhège zhōumò nǐ yǒu shénme dǎsuàn?", vi: "Cuối tuần này bạn có dự định gì không?" } },
        { id: "hsk3-2", hanzi: "打算", pinyin: "dǎsuàn", meaning: "Dự định / Tính toán", example: { hanzi: "我打算下个月去上海出差。", pinyin: "Wǒ dǎsuàn xià gè yuè qù Shànghǎi chūchāi.", vi: "Tôi dự định tháng sau đi Thượng Hải công tác." } },
        { id: "hsk3-3", hanzi: "决定", pinyin: "juédìng", meaning: "Quyết định", example: { hanzi: "她决定明年去留学。", pinyin: "Tā juédìng míngnián qù liúxué.", vi: "Cô ấy quyết định năm sau đi du học." } },
        { id: "hsk3-4", hanzi: "安排", pinyin: "ānpái", meaning: "Sắp xếp / Bố trí", example: { hanzi: "这次旅行安排得非常合理。", pinyin: "Zhè cì lǚxíng ānpái de fēicháng hélǐ.", vi: "Chuyến du lịch lần này được sắp xếp rất hợp lý." } },
        { id: "hsk3-5", hanzi: "参加", pinyin: "cānjiā", meaning: "Tham gia", example: { hanzi: "我想参加学校的汉语比赛。", pinyin: "Wǒ xiǎng cānjiā xuéxiào de Hànyǔ bǐsài.", vi: "Tôi muốn tham gia cuộc thi tiếng Hán của trường." } },
        { id: "hsk3-6", hanzi: "会议", pinyin: "huìyì", meaning: "Cuộc họp / Hội nghị", example: { hanzi: "下午两点有一个重要会议。", pinyin: "Xiàwǔ liǎng diǎn yǒu yí gè zhòngyào huìyì.", vi: "2 giờ chiều có một cuộc họp quan trọng." } },
        { id: "hsk3-7", hanzi: "复习", pinyin: "fùxí", meaning: "Ôn tập", example: { hanzi: "考前要认真复习功课。", pinyin: "Kǎo qián yào rènzhēn fùxí gōngkè.", vi: "Trước khi thi phải ôn tập bài vở nghiêm túc." } },
        { id: "hsk3-8", hanzi: "作业", pinyin: "zuòyè", meaning: "Bài tập về nhà", example: { hanzi: "我已经做完作业了。", pinyin: "Wǒ yǐjīng zuòwán zuòyè le.", vi: "Tôi đã làm xong bài tập về nhà rồi." } },
        { id: "hsk3-9", hanzi: "机会", pinyin: "jīhuì", meaning: "Cơ hội", example: { hanzi: "这是一个很好的学习机会。", pinyin: "Zhè shì yí gè hěn hǎo de xuéxí jīhuì.", vi: "Đây là một cơ hội học tập rất tốt." } },
        { id: "hsk3-10", hanzi: "选择", pinyin: "xuǎnzé", meaning: "Lựa chọn", example: { hanzi: "你可以自己选择喜欢的专业。", pinyin: "Nǐ kěyǐ zìjǐ xuǎnzé xǐhuan de zhuānyè.", vi: "Bạn có thể tự chọn chuyên ngành mình thích." } }
      ],
      grammar: [
        {
          title: "Phân biệt 打算 (dǎsuàn) và 决定 (juédìng)",
          pattern: "Chủ ngữ + 打算 / 决定 + Động từ",
          explanation: "打算 mang nghĩa dự định (có thể thay đổi); 决定 là quyết định dứt khoát (còn có thể làm danh từ).",
          examples: [
            { hanzi: "我打算去北京。", pinyin: "Wǒ dǎsuàn qù Běijīng.", vi: "Tôi dự định đi Bắc Kinh." },
            { hanzi: "这是一个重要的决定。", pinyin: "Zhè shì yí gè zhòngyào de juédìng.", vi: "Đây là một quyết định quan trọng." }
          ]
        },
        {
          title: "Bổ ngữ xu hướng đơn giản (来 / 去)",
          pattern: "Động từ + (Tân ngữ) + 来 / 去",
          explanation: "来 chỉ hướng tiến lại gần người nói; 去 chỉ hướng đi ra xa người nói.",
          examples: [
            { hanzi: "请进来坐吧。", pinyin: "Qǐng jìnlái zuò ba.", vi: "Mời vào trong ngồi nhé." },
            { hanzi: "他已经回去了。", pinyin: "Tā yǐjīng huíqù le.", vi: "Anh ấy đã quay về rồi." }
          ]
        }
      ],
      sentences: [
        { tokens: ["这个", "周末", "你", "有", "什么", "打算"], pinyin: "Zhège zhōumò nǐ yǒu shénme dǎsuàn?", meaning: "Cuối tuần này bạn có dự định gì không?" },
        { tokens: ["我", "已经", "做完", "作业", "了"], pinyin: "Wǒ yǐjīng zuòwán zuòyè le.", meaning: "Tôi đã làm xong bài tập rồi." }
      ]
    },
    {
      id: "hsk3-l2",
      title: "Bài 2: Học tập & Kỹ năng",
      subtitle: "Phương pháp học ngoại ngữ, đọc hiểu và rèn luyện",
      words: [
        { id: "hsk3-11", hanzi: "提高", pinyin: "tígāo", meaning: "Nâng cao / Cải thiện", example: { hanzi: "多练习能提高口语水平。", pinyin: "Duō liànxí néng tígāo kǒuyǔ shuǐpíng.", vi: "Luyện tập nhiều có thể nâng cao trình độ khẩu ngữ." } },
        { id: "hsk3-12", hanzi: "水平", pinyin: "shuǐpíng", meaning: "Trình độ / Mức độ", example: { hanzi: "他的汉语水平很高。", pinyin: "Tā de Hànyǔ shuǐpíng hěn gāo.", vi: "Trình độ tiếng Hán của anh ấy rất cao." } },
        { id: "hsk3-13", hanzi: "练习", pinyin: "liànxí", meaning: "Luyện tập / Bài tập", example: { hanzi: "每天坚持练习听力很重要。", pinyin: "Měitiān jiānchí liànxí tīnglì hěn zhòngyào.", vi: "Kiên trì luyện nghe mỗi ngày rất quan trọng." } },
        { id: "hsk3-14", hanzi: "认真", pinyin: "rènzhēn", meaning: "Nghiêm túc / Chăm chỉ", example: { hanzi: "她工作一向非常认真。", pinyin: "Tā gōngzuò yíxiàng fēicháng rènzhēn.", vi: "Cô ấy làm việc luôn vô cùng nghiêm túc." } },
        { id: "hsk3-15", hanzi: "明白", pinyin: "míngbai", meaning: "Hiểu rõ", example: { hanzi: "你明白我的意思了吗？", pinyin: "Nǐ míngbai wǒ de yìsi le ma?", vi: "Bạn đã hiểu ý của tôi chưa?" } },
        { id: "hsk3-16", hanzi: "记住", pinyin: "jìzhù", meaning: "Ghi nhớ", example: { hanzi: "我终于记住这个生词了。", pinyin: "Wǒ zhōngyú jìzhù zhège shēngcí le.", vi: "Cuối cùng tôi cũng nhớ được từ mới này rồi." } },
        { id: "hsk3-17", hanzi: "忘记", pinyin: "wàngjì", meaning: "Quên", example: { hanzi: "别忘记带护照和身份证。", pinyin: "Bié wàngjì dài hùzhào hé shēnfènzhèng.", vi: "Đừng quên mang hộ chiếu và căn cước nhé." } },
        { id: "hsk3-18", hanzi: "简单", pinyin: "jiǎndān", meaning: "Đơn giản", example: { hanzi: "这个语法其实很简单。", pinyin: "Zhège yǔfǎ qíshí hěn jiǎndān.", vi: "Ngữ pháp này thực ra rất đơn giản." } },
        { id: "hsk3-19", hanzi: "重要", pinyin: "zhòngyào", meaning: "Quan trọng", example: { hanzi: "学好发音非常重要。", pinyin: "Xuéhǎo fāyīn fēicháng zhòngyào.", vi: "Học tốt phát âm vô cùng quan trọng." } },
        { id: "hsk3-20", hanzi: "成绩", pinyin: "chéngjì", meaning: "Thành tích / Điểm số", example: { hanzi: "这次考试他取得了好成绩。", pinyin: "Zhè cì kǎoshì tā qǔdé le hǎo chéngjì.", vi: "Kỳ thi lần này cậu ấy đạt được thành tích tốt." } }
      ],
      grammar: [
        {
          title: "Câu cầu khiến phủ định với 别 (bié - đừng)",
          pattern: "别 + Động từ (+ 了)",
          explanation: "Dùng để khuyên ngăn hoặc yêu cầu ai đó đừng làm gì.",
          examples: [
            { hanzi: "别忘记带伞。", pinyin: "Bié wàngjì dài sǎn.", vi: "Đừng quên mang ô." },
            { hanzi: "别说话了，上课了。", pinyin: "Bié shuōhuà le, shàngkè le.", vi: "Đừng nói chuyện nữa, vào học rồi." }
          ]
        },
        {
          title: "Bổ ngữ kết quả 住 (zhù - giữ chặt / cố định)",
          pattern: "Động từ + 住",
          explanation: "Biểu thị động tác làm cho đối tượng cố định hoặc lưu giữ lại (记住 nhớ kỹ, 拿住 cầm chắc, 站住 đứng lại).",
          examples: [
            { hanzi: "我记住他的名字了。", pinyin: "Wǒ jìzhù tā de míngzi le.", vi: "Tôi nhớ kỹ tên anh ấy rồi." },
            { hanzi: "请拿住这个杯子。", pinyin: "Qǐng názhù zhège bēizi.", vi: "Xin hãy cầm chắc cái cốc này." }
          ]
        }
      ],
      sentences: [
        { tokens: ["别", "忘记", "带", "护照"], pinyin: "Bié wàngjì dài hùzhào.", meaning: "Đừng quên mang hộ chiếu." },
        { tokens: ["多", "练习", "能", "提高", "水平"], pinyin: "Duō liànxí néng tígāo shuǐpíng.", meaning: "Luyện tập nhiều có thể nâng cao trình độ." }
      ]
    },
    {
      id: "hsk3-l3",
      title: "Bài 3: Nhà cửa & Môi trường sống",
      subtitle: "Miêu tả căn phòng, đồ đạc và không gian xung quanh",
      words: [
        { id: "hsk3-21", hanzi: "环境", pinyin: "huánjìng", meaning: "Môi trường", example: { hanzi: "这里的居住环境很安静。", pinyin: "Zhèlǐ de jūzhù huánjìng hěn ānjìng.", vi: "Môi trường sống ở đây rất yên tĩnh." } },
        { id: "hsk3-22", hanzi: "干净", pinyin: "gānjìng", meaning: "Sạch sẽ", example: { hanzi: "房间打扫得很干净。", pinyin: "Fángjiān dǎsǎo de hěn gānjìng.", vi: "Căn phòng được dọn dẹp rất sạch sẽ." } },
        { id: "hsk3-23", hanzi: "安静", pinyin: "ānjìng", meaning: "Yên tĩnh", example: { hanzi: "图书馆里非常安静。", pinyin: "Túshūguǎn lǐ fēicháng ānjìng.", vi: "Trong thư viện vô cùng yên tĩnh." } },
        { id: "hsk3-24", hanzi: "厨房", pinyin: "chúfáng", meaning: "Nhà bếp", example: { hanzi: "妈妈正在厨房里做菜。", pinyin: "Māma zhèngzài chúfáng lǐ zuò cài.", vi: "Mẹ đang nấu ăn trong bếp." } },
        { id: "hsk3-25", hanzi: "冰箱", pinyin: "bīngxiāng", meaning: "Tủ lạnh", example: { hanzi: "冰箱里还有新鲜水果。", pinyin: "Bīngxiāng lǐ hái yǒu xīnxiān shuǐguǒ.", vi: "Trong tủ lạnh vẫn còn hoa quả tươi." } },
        { id: "hsk3-26", hanzi: "空调", pinyin: "kōngtiáo", meaning: "Điều hòa", example: { hanzi: "太热了，请把空调打开。", pinyin: "Tài rè le, qǐng bǎ kōngtiáo dǎkāi.", vi: "Nóng quá rồi, làm ơn bật điều hòa lên." } },
        { id: "hsk3-27", hanzi: "打扫", pinyin: "dǎsǎo", meaning: "Quét dọn / Dọn dẹp", example: { hanzi: "周末我常打扫房间。", pinyin: "Zhōumò wǒ cháng dǎsǎo fángjiān.", vi: "Cuối tuần tôi thường dọn dẹp phòng." } },
        { id: "hsk3-28", hanzi: "方便", pinyin: "fāngbiàn", meaning: "Thuận tiện / Tiện lợi", example: { hanzi: "住在这儿买东西很方便。", pinyin: "Zhù zài zhèr mǎi dōngxi hěn fāngbiàn.", vi: "Sống ở đây mua đồ rất tiện lợi." } },
        { id: "hsk3-29", hanzi: "附近", pinyin: "fùjìn", meaning: "Gần đây / Lân cận", example: { hanzi: "学校附近有一家书店。", pinyin: "Xuéxiào fùjìn yǒu yì jiā shūdiàn.", vi: "Gần trường học có một hiệu sách." } },
        { id: "hsk3-30", hanzi: "楼", pinyin: "lóu", meaning: "Tầng / Tòa nhà", example: { hanzi: "我的办公室在五楼。", pinyin: "Wǒ de bàngōngshì zài wǔ lóu.", vi: "Văn phòng của tôi ở tầng năm." } }
      ],
      grammar: [
        {
          title: "Câu chữ 把 (bǎ) cơ bản",
          pattern: "Chủ ngữ + 把 + Tân ngữ + Động từ + Thành phần khác",
          explanation: "Dùng để nhấn mạnh sự tác động, xử lý lên một đối tượng xác định làm thay đổi vị trí hoặc trạng thái của nó.",
          examples: [
            { hanzi: "请把空调打开。", pinyin: "Qǐng bǎ kōngtiáo dǎkāi.", vi: "Làm ơn bật điều hòa lên." },
            { hanzi: "我把房间打扫干净了。", pinyin: "Wǒ bǎ fángjiān dǎsǎo gānjìng le.", vi: "Tôi đã dọn phòng sạch sẽ rồi." }
          ]
        },
        {
          title: "Cấu trúc tồn tại với 有 (yǒu)",
          pattern: "Địa điểm + 有 + Số lượng + Danh từ",
          explanation: "Diễn tả tại một địa điểm có sự vật/người nào đó tồn tại.",
          examples: [
            { hanzi: "冰箱里有很多菜。", pinyin: "Bīngxiāng lǐ yǒu hěn duō cài.", vi: "Trong tủ lạnh có rất nhiều thức ăn." },
            { hanzi: "附近有一个公园。", pinyin: "Fùjìn yǒu yí gè gōngyuán.", vi: "Gần đây có một công viên." }
          ]
        }
      ],
      sentences: [
        { tokens: ["请", "把", "空调", "打开"], pinyin: "Qǐng bǎ kōngtiáo dǎkāi.", meaning: "Làm ơn bật điều hòa lên." },
        { tokens: ["房间", "打扫", "得", "很", "干净"], pinyin: "Fángjiān dǎsǎo de hěn gānjìng.", meaning: "Căn phòng được dọn rất sạch sẽ." }
      ]
    },
    {
      id: "hsk3-l4",
      title: "Bài 4: Thói quen & Sức khỏe",
      subtitle: "Chế độ ăn uống, tập luyện và lời khuyên sức khỏe",
      words: [
        { id: "hsk3-31", hanzi: "健康", pinyin: "jiànkāng", meaning: "Khỏe mạnh / Sức khỏe", example: { hanzi: "保持健康的生活习惯很重要。", pinyin: "Bǎochí jiànkāng de shēnghuó xíguàn hěn zhòngyào.", vi: "Giữ thói quen sống lành mạnh rất quan trọng." } },
        { id: "hsk3-32", hanzi: "习惯", pinyin: "xíguàn", meaning: "Thói quen / Quen với", example: { hanzi: "我已经习惯早睡早起了。", pinyin: "Wǒ yǐjīng xíguàn zǎoshuì zǎoqǐ le.", vi: "Tôi đã quen với việc ngủ sớm dậy sớm rồi." } },
        { id: "hsk3-33", hanzi: "锻炼", pinyin: "duànliàn", meaning: "Rèn luyện / Tập thể dục", example: { hanzi: "爷爷每天早上都去公园锻炼。", pinyin: "Yéye měitiān zǎoshang dōu qù gōngyuán duànliàn.", vi: "Ông nội mỗi sáng đều ra công viên tập thể dục." } },
        { id: "hsk3-34", hanzi: "发烧", pinyin: "fāshāo", meaning: "Bị sốt", example: { hanzi: "孩子发烧了，得去医院看看。", pinyin: "Háizi fāshāo le, děi qù yīyuàn kànkan.", vi: "Đứa trẻ bị sốt rồi, phải đi bệnh viện khám thôi." } },
        { id: "hsk3-35", hanzi: "感冒", pinyin: "gǎnmào", meaning: "Bị cảm", example: { hanzi: "天气变化大，小心感冒。", pinyin: "Tiānqì biànhuà dà, xiǎoxīn gǎnmào.", vi: "Thời tiết thay đổi lớn, cẩn thận bị cảm." } },
        { id: "hsk3-36", hanzi: "注意", pinyin: "zhùyì", meaning: "Chú ý", example: { hanzi: "过马路时要注意安全。", pinyin: "Guò mǎlù shí yào zhùyì ānquán.", vi: "Khi qua đường phải chú ý an toàn." } },
        { id: "hsk3-37", hanzi: "照顾", pinyin: "zhàogù", meaning: "Chăm sóc", example: { hanzi: "姐姐在家照顾生病的奶奶。", pinyin: "Jiějie zài jiā zhàogù shēngbìng de nǎinai.", vi: "Chị gái ở nhà chăm sóc bà nội bị ốm." } },
        { id: "hsk3-38", hanzi: "胖", pinyin: "pàng", meaning: "Béo / Mập", example: { hanzi: "最近吃太多甜食，我长胖了。", pinyin: "Zuìjìn chī tài duō tiánshí, wǒ zhǎngpàng le.", vi: "Dạo này ăn nhiều đồ ngọt quá, tôi tăng cân rồi." } },
        { id: "hsk3-39", hanzi: "瘦", pinyin: "shòu", meaning: "Gầy / Ốm", example: { hanzi: "他病了一场，整个人瘦了很多。", pinyin: "Tā bìng le yì chǎng, zhěnggè rén shòu le hěn duō.", vi: "Anh ấy ốm một trận, cả người gầy đi rất nhiều." } },
        { id: "hsk3-40", hanzi: "头疼", pinyin: "tóuténg", meaning: "Đau đầu", example: { hanzi: "昨晚没睡好，今天有点儿头疼。", pinyin: "Zuówǎn méi shuìhǎo, jīntiān yǒudiǎnr tóuténg.", vi: "Tối qua ngủ không ngon, hôm nay hơi đau đầu." } }
      ],
      grammar: [
        {
          title: "Cấu trúc 越来越... (yuèláiyuè - càng ngày càng)",
          pattern: "Chủ ngữ + 越来越 + Tính từ / Động từ tâm lý",
          explanation: "Diễn tả mức độ thay đổi tăng tiến theo thời gian.",
          examples: [
            { hanzi: "天气越来越冷了。", pinyin: "Tiānqì yuèláiyuè lěng le.", vi: "Thời tiết càng ngày càng lạnh rồi." },
            { hanzi: "她的汉语越说越好。", pinyin: "Tā de Hànyǔ yuè shuō yuè hǎo.", vi: "Tiếng Hán của cô ấy càng nói càng hay." }
          ]
        },
        {
          title: "Trợ từ 过 (guò) chỉ kinh nghiệm quá khứ",
          pattern: "Chủ ngữ + Động từ + 过 + Tân ngữ",
          explanation: "Biểu thị ai đó đã từng trải qua việc gì trong quá khứ (phủ định dùng 没...过).",
          examples: [
            { hanzi: "我去过北京。", pinyin: "Wǒ qù guò Běijīng.", vi: "Tôi đã từng đi Bắc Kinh." },
            { hanzi: "我没吃过这种菜。", pinyin: "Wǒ méi chī guò zhè zhǒng cài.", vi: "Tôi chưa từng ăn món này." }
          ]
        }
      ],
      sentences: [
        { tokens: ["我", "已经", "习惯", "早睡", "早起", "了"], pinyin: "Wǒ yǐjīng xíguàn zǎoshuì zǎoqǐ le.", meaning: "Tôi đã quen ngủ sớm dậy sớm rồi." },
        { tokens: ["过", "马路", "时", "要", "注意", "安全"], pinyin: "Guò mǎlù shí yào zhùyì ānquán.", meaning: "Khi qua đường phải chú ý an toàn." }
      ]
    },
    {
      id: "hsk3-l5",
      title: "Bài 5: Công việc & Văn phòng",
      subtitle: "Họp hành, đồng nghiệp và xử lý công việc",
      words: [
        { id: "hsk3-41", hanzi: "同事", pinyin: "tóngshì", meaning: "Đồng nghiệp", example: { hanzi: "我的同事们都非常友好。", pinyin: "Wǒ de tóngshìmen dōu fēicháng yǒuhǎo.", vi: "Các đồng nghiệp của tôi đều rất thân thiện." } },
        { id: "hsk3-42", hanzi: "经理", pinyin: "jīnglǐ", meaning: "Giám đốc / Quản lý", example: { hanzi: "经理正在办公室开会。", pinyin: "Jīnglǐ zhèngzài bàngōngshì kāihuì.", vi: "Giám đốc đang họp trong văn phòng." } },
        { id: "hsk3-43", hanzi: "办公室", pinyin: "bàngōngshì", meaning: "Văn phòng", example: { hanzi: "请把文件送到办公室。", pinyin: "Qǐng bǎ wénjiàn sòngdào bàngōngshì.", vi: "Vui lòng gửi tài liệu đến văn phòng." } },
        { id: "hsk3-44", hanzi: "电子邮件", pinyin: "diànzǐ yóujiàn", meaning: "Email / Thư điện tử", example: { hanzi: "我已经给你发了一封电子邮件。", pinyin: "Wǒ yǐjīng gěi nǐ fā le yì fēng diànzǐ yóujiàn.", vi: "Tôi đã gửi cho bạn một bức email rồi." } },
        { id: "hsk3-45", hanzi: "解决", pinyin: "jiějué", meaning: "Giải quyết", example: { hanzi: "我们一起想办法解决这个问题。", pinyin: "Wǒmen yìqǐ xiǎng bànfǎ jiějué zhège wèntí.", vi: "Chúng ta cùng nghĩ cách giải quyết vấn đề này." } },
        { id: "hsk3-46", hanzi: "办法", pinyin: "bànfǎ", meaning: "Cách / Biện pháp", example: { hanzi: "你有什么好办法吗？", pinyin: "Nǐ yǒu shénme hǎo bànfǎ ma?", vi: "Bạn có cách nào hay không?" } },
        { id: "hsk3-47", hanzi: "完成", pinyin: "wánchéng", meaning: "Hoàn thành", example: { hanzi: "我们要按时完成任务。", pinyin: "Wǒmen yào ànshí wánchéng rènwu.", vi: "Chúng ta phải hoàn thành nhiệm vụ đúng hạn." } },
        { id: "hsk3-48", hanzi: "努力", pinyin: "nǔlì", meaning: "Nỗ lực / Chăm chỉ", example: { hanzi: "只要努力，就一定会进步。", pinyin: "Zhǐyào nǔlì, jiù yídìng huì jìnbù.", vi: "Chỉ cần nỗ lực thì nhất định sẽ tiến bộ." } },
        { id: "hsk3-49", hanzi: "认真", pinyin: "rènzhēn", meaning: "Cẩn thận / Nghiêm túc", example: { hanzi: "请你再认真检查一遍。", pinyin: "Qǐng nǐ zài rènzhēn jiǎnchá yí biàn.", vi: "Xin bạn hãy kiểm tra kỹ lại một lượt nữa." } },
        { id: "hsk3-50", hanzi: "检查", pinyin: "jiǎnchá", meaning: "Kiểm tra", example: { hanzi: "交卷前别忘了检查姓名。", pinyin: "Jiāojuàn qián bié wàng le jiǎnchá xìngmíng.", vi: "Trước khi nộp bài đừng quên kiểm tra họ tên." } }
      ],
      grammar: [
        {
          title: "Cấu trúc điều kiện 只要...就... (zhǐyào...jiù...)",
          pattern: "只要 + Điều kiện, 就 + Kết quả",
          explanation: "Biểu thị điều kiện cần: 'Chỉ cần... thì sẽ...'.",
          examples: [
            { hanzi: "只要努力，就会成功。", pinyin: "Zhǐyào nǔlì, jiù huì chénggōng.", vi: "Chỉ cần nỗ lực thì sẽ thành công." },
            { hanzi: "只要你愿意，我就帮你。", pinyin: "Zhǐyào nǐ yuànyì, wǒ jiù bāng nǐ.", vi: "Chỉ cần bạn muốn, tôi sẽ giúp bạn." }
          ]
        },
        {
          title: "Câu bị động với 被 (bèi)",
          pattern: "Đối tượng + 被 + (Tác nhân) + Động từ + Thành phần khác",
          explanation: "Diễn tả chủ ngữ chịu tác động từ bên ngoài (tương đương câu bị động 'bị/được').",
          examples: [
            { hanzi: "文件被经理拿走了。", pinyin: "Wénjiàn bèi jīnglǐ názǒu le.", vi: "Tài liệu bị giám đốc mang đi rồi." },
            { hanzi: "问题被解决了。", pinyin: "Wèntí bèi jiějué le.", vi: "Vấn đề đã được giải quyết rồi." }
          ]
        }
      ],
      sentences: [
        { tokens: ["我们", "要", "按时", "完成", "任务"], pinyin: "Wǒmen yào ànshí wánchéng rènwu.", meaning: "Chúng ta phải hoàn thành nhiệm vụ đúng hạn." },
        { tokens: ["只要", "努力", "就", "一定", "会", "进步"], pinyin: "Zhǐyào nǔlì, jiù yídìng huì jìnbù.", meaning: "Chỉ cần nỗ lực thì nhất định sẽ tiến bộ." }
      ]
    },
    {
      id: "hsk3-l6",
      title: "Bài 6: Giao thông & Du lịch",
      subtitle: "Hành lý, đặt phòng, bản đồ và trải nghiệm du lịch",
      words: [
        { id: "hsk3-51", hanzi: "行李箱", pinyin: "xínglixiāng", meaning: "Va-li hành lý", example: { hanzi: "请把行李箱放在车后备箱里。", pinyin: "Qǐng bǎ xínglixiāng fàng zài chē hòubèixiāng lǐ.", vi: "Xin hãy đặt va-li vào cốp sau xe." } },
        { id: "hsk3-52", hanzi: "护照", pinyin: "hùzhào", meaning: "Hộ chiếu", example: { hanzi: "出国旅游一定要带好护照。", pinyin: "Chūguó lǚyóu yídìng yào dài hǎo hùzhào.", vi: "Đi du lịch nước ngoài nhất định phải mang kỹ hộ chiếu." } },
        { id: "hsk3-53", hanzi: "地图", pinyin: "dìtú", meaning: "Bản đồ", example: { hanzi: "我用手机地图查一下路线。", pinyin: "Wǒ yòng shǒujī dìtú chá yíxià lùxiàn.", vi: "Tôi dùng bản đồ trên điện thoại tra đường một chút." } },
        { id: "hsk3-54", hanzi: "地铁", pinyin: "dìtiě", meaning: "Tàu điện ngầm", example: { hanzi: "坐地铁既快又不会堵车。", pinyin: "Zuò dìtiě jì kuài yòu bú huì dǔchē.", vi: "Đi tàu điện ngầm vừa nhanh lại không bị tắc đường." } },
        { id: "hsk3-55", hanzi: "宾馆", pinyin: "bīnguǎn", meaning: "Khách sạn", example: { hanzi: "我们预订了一家靠近海边的宾馆。", pinyin: "Wǒmen yùdìng le yì jiā kàojìn hǎibiān de bīnguǎn.", vi: "Chúng tôi đã đặt một khách sạn gần bờ biển." } },
        { id: "hsk3-56", hanzi: "照相机", pinyin: "zhàoxiàngjī", meaning: "Máy ảnh", example: { hanzi: "我用照相机拍了很多风景照。", pinyin: "Wǒ yòng zhàoxiàngjī pāi le hěn duō fēngjǐngzhào.", vi: "Tôi dùng máy ảnh chụp rất nhiều ảnh phong cảnh." } },
        { id: "hsk3-57", hanzi: "迟到", pinyin: "chídào", meaning: "Đến muộn", example: { hanzi: "路上堵车，所以我迟到了。", pinyin: "Lùshang dǔchē, suǒyǐ wǒ chídào le.", vi: "Trên đường tắc xe nên tôi đã đến muộn." } },
        { id: "hsk3-58", hanzi: "换", pinyin: "huàn", meaning: "Đổi / Thay", example: { hanzi: "我要去银行换一些人民币。", pinyin: "Wǒ yào qù yínháng huàn yìxiē Rénmínbì.", vi: "Tôi phải ra ngân hàng đổi một ít Nhân dân tệ." } },
        { id: "hsk3-59", hanzi: "一直", pinyin: "yìzhí", meaning: "Đi thẳng / Luôn luôn", example: { hanzi: "往前一直走就是地铁站。", pinyin: "Wǎng qián yìzhí zǒu jiù shì dìtiězhàn.", vi: "Đi thẳng về phía trước chính là ga tàu điện ngầm." } },
        { id: "hsk3-60", hanzi: "经过", pinyin: "jīngguò", meaning: "Đi qua / Trải qua", example: { hanzi: "我每天上班都经过这家咖啡店。", pinyin: "Wǒ měitiān shàngbān dōu jīngguò zhè jiā kāfēidiàn.", vi: "Mỗi ngày đi làm tôi đều đi ngang qua quán cà phê này." } }
      ],
      grammar: [
        {
          title: "Cấu trúc song song 既...又... (jì...yòu...)",
          pattern: "既 + Tính từ/Động từ 1 + 又 + Tính từ/Động từ 2",
          explanation: "Diễn tả hai đặc điểm hoặc trạng thái cùng tồn tại ('Vừa... lại vừa...').",
          examples: [
            { hanzi: "坐地铁既快又方便。", pinyin: "Zuò dìtiě jì kuài yòu fāngbiàn.", vi: "Đi tàu điện ngầm vừa nhanh vừa tiện." },
            { hanzi: "她既聪明又努力。", pinyin: "Tā jì cōngming yòu nǔlì.", vi: "Cô ấy vừa thông minh vừa chăm chỉ." }
          ]
        },
        {
          title: "Giới từ 往 (wǎng - hướng về phía)",
          pattern: "往 + Phương hướng + Động từ",
          explanation: "Chỉ hướng di chuyển của hành động (往前走 đi thẳng, 往左拐 rẽ trái).",
          examples: [
            { hanzi: "往前一直走。", pinyin: "Wǎng qián yìzhí zǒu.", vi: "Đi thẳng về phía trước." },
            { hanzi: "到路口往右拐。", pinyin: "Dào lùkǒu wǎng yòu guǎi.", vi: "Đến ngã tư rẽ phải." }
          ]
        }
      ],
      sentences: [
        { tokens: ["坐", "地铁", "既", "快", "又", "方便"], pinyin: "Zuò dìtiě jì kuài yòu fāngbiàn.", meaning: "Đi tàu điện ngầm vừa nhanh vừa tiện." },
        { tokens: ["往", "前", "一直", "走", "就是", "地铁站"], pinyin: "Wǎng qián yìzhí zǒu jiù shì dìtiězhàn.", meaning: "Đi thẳng về phía trước chính là ga tàu điện ngầm." }
      ]
    },
    {
      id: "hsk3-l7",
      title: "Bài 7: Mua sắm & Tiêu dùng",
      subtitle: "Thanh toán, chất lượng sản phẩm và chọn đồ",
      words: [
        { id: "hsk3-61", hanzi: "超市", pinyin: "chāoshì", meaning: "Siêu thị", example: { hanzi: "下班后我去超市买菜。", pinyin: "Xiàbān hòu wǒ qù chāoshì mǎi cài.", vi: "Tan làm tôi đi siêu thị mua thức ăn." } },
        { id: "hsk3-62", hanzi: "信用卡", pinyin: "xìnyòngkǎ", meaning: "Thẻ tín dụng", example: { hanzi: "这里可以刷信用卡吗？", pinyin: "Zhèlǐ kěyǐ shuā xìnyòngkǎ ma?", vi: "Ở đây có quẹt thẻ tín dụng được không?" } },
        { id: "hsk3-63", hanzi: "银行", pinyin: "yínháng", meaning: "Ngân hàng", example: { hanzi: "银行下午五点关门。", pinyin: "Yínháng xiàwǔ wǔ diǎn guānmén.", vi: "Ngân hàng đóng cửa lúc 5 giờ chiều." } },
        { id: "hsk3-64", hanzi: "鞋", pinyin: "xié", meaning: "Giày dép", example: { hanzi: "这双运动鞋穿起来很舒服。", pinyin: "Zhè shuāng yùndòngxié chuān qǐlái hěn shūfu.", vi: "Đôi giày thể thao này đi vào rất êm chân." } },
        { id: "hsk3-65", hanzi: "帽子", pinyin: "màozi", meaning: "Mũ / Nón", example: { hanzi: "太阳很大，戴上帽子吧。", pinyin: "Tàiyáng hěn dà, dàishàng màozi ba.", vi: "Nắng to lắm, đội mũ vào đi." } },
        { id: "hsk3-66", hanzi: "裙子", pinyin: "qúnzi", meaning: "Váy", example: { hanzi: "这条裙子很适合你。", pinyin: "Zhè tiáo qúnzi hěn shìhé nǐ.", vi: "Chiếc váy này rất hợp với bạn." } },
        { id: "hsk3-67", hanzi: "合适", pinyin: "héshì", meaning: "Phù hợp / Vừa vặn", example: { hanzi: "这双鞋的大小正合适。", pinyin: "Zhè shuāng xié de dàxiǎo zhèng héshì.", vi: "Kích cỡ đôi giày này vừa vặn luôn." } },
        { id: "hsk3-68", hanzi: "舒服", pinyin: "shūfu", meaning: "Thoải mái / Dễ chịu", example: { hanzi: "坐在沙发上很舒服。", pinyin: "Zuò zài shāfā shàng hěn shūfu.", vi: "Ngồi trên ghế sô-pha rất thoải mái." } },
        { id: "hsk3-69", hanzi: "便宜", pinyin: "piányi", meaning: "Rẻ / Phải chăng", example: { hanzi: "网上买东西比实体店便宜。", pinyin: "Wǎngshàng mǎi dōngxi bǐ shítǐdiàn piányi.", vi: "Mua đồ trên mạng rẻ hơn cửa hàng." } },
        { id: "hsk3-70", hanzi: "需要", pinyin: "xūyào", meaning: "Cần / Cần thiết", example: { hanzi: "您需要购物袋吗？", pinyin: "Nín xūyào gòuwùdài ma?", vi: "Quý khách có cần túi đựng đồ không?" } }
      ],
      grammar: [
        {
          title: "Bổ ngữ khả năng (Động từ + 得/不 + Kết quả)",
          pattern: "Động từ + 得 + Bổ ngữ (có thể) / Động từ + 不 + Bổ ngữ (không thể)",
          explanation: "Diễn tả có khả năng thực hiện được kết quả của hành động hay không (买得到 mua được, 吃不完 ăn không hết).",
          examples: [
            { hanzi: "这里买得到这种茶。", pinyin: "Zhèlǐ mǎi de dào zhè zhǒng chá.", vi: "Ở đây mua được loại trà này." },
            { hanzi: "这么多菜，我吃不完。", pinyin: "Zhème duō cài, wǒ chī bù wán.", vi: "Nhiều thức ăn thế này, tôi ăn không hết." }
          ]
        },
        {
          title: "Cấu trúc 跟...一样 (gēn...yíyàng - giống như)",
          pattern: "A + 跟 + B + 一样 (+ Tính từ)",
          explanation: "Dùng để so sánh sự tương đồng giữa A và B. Phủ định dùng 不一样.",
          examples: [
            { hanzi: "这件衣服跟那件一样贵。", pinyin: "Zhè jiàn yīfu gēn nà jiàn yíyàng guì.", vi: "Chiếc áo này đắt ngang chiếc kia." },
            { hanzi: "我的想法跟你不一样。", pinyin: "Wǒ de xiǎngfǎ gēn nǐ bù yíyàng.", vi: "Suy nghĩ của tôi không giống bạn." }
          ]
        }
      ],
      sentences: [
        { tokens: ["这", "双", "鞋", "穿", "起来", "很", "舒服"], pinyin: "Zhè shuāng xié chuān qǐlái hěn shūfu.", meaning: "Đôi giày này đi vào rất thoải mái." },
        { tokens: ["您", "需要", "购物袋", "吗"], pinyin: "Nín xūyào gòuwùdài ma?", meaning: "Quý khách có cần túi đựng đồ không?" }
      ]
    },
    {
      id: "hsk3-l8",
      title: "Bài 8: Giao tiếp & Cảm xúc",
      subtitle: "Diễn đạt tâm trạng, thái độ và mối quan hệ xã hội",
      words: [
        { id: "hsk3-71", hanzi: "关心", pinyin: "guānxīn", meaning: "Quan tâm", example: { hanzi: "父母非常关心我的学习。", pinyin: "Fùmǔ fēicháng guānxīn wǒ de xuéxí.", vi: "Bố mẹ vô cùng quan tâm đến việc học của tôi." } },
        { id: "hsk3-72", hanzi: "担心", pinyin: "dānxīn", meaning: "Lo lắng", example: { hanzi: "别担心，一切都会好起来的。", pinyin: "Bié dānxīn, yíqiè dōu huì hǎo qǐlái de.", vi: "Đừng lo lắng, mọi chuyện rồi sẽ ổn thôi." } },
        { id: "hsk3-73", hanzi: "生气", pinyin: "shēngqì", meaning: "Tức giận", example: { hanzi: "别为这点小事生气。", pinyin: "Bié wèi zhè diǎn xiǎoshì shēngqì.", vi: "Đừng vì chút chuyện nhỏ này mà tức giận." } },
        { id: "hsk3-74", hanzi: "害怕", pinyin: "hàipà", meaning: "Sợ hãi", example: { hanzi: "小妹妹很害怕黑夜。", pinyin: "Xiǎo mèimei hěn hàipà hēiyè.", vi: "Em gái nhỏ rất sợ ban đêm." } },
        { id: "hsk3-75", hanzi: "难过", pinyin: "nánguò", meaning: "Buồn bã", example: { hanzi: "听到这个消息，她很难过。", pinyin: "Tīngdào zhège xiāoxi, tā hěn nánguò.", vi: "Nghe tin này, cô ấy rất buồn." } },
        { id: "hsk3-76", hanzi: "满意", pinyin: "mǎnyì", meaning: "Hài lòng", example: { hanzi: "顾客对我们的服务很满意。", pinyin: "Gùkè duì wǒmen de fúwù hěn mǎnyì.", vi: "Khách hàng rất hài lòng với dịch vụ của chúng tôi." } },
        { id: "hsk3-77", hanzi: "热情", pinyin: "rèqíng", meaning: "Nhiệt tình", example: { hanzi: "这里的人非常热情好客。", pinyin: "Zhèlǐ de rén fēicháng rèqíng hàokè.", vi: "Người dân ở đây vô cùng nhiệt tình hiếu khách." } },
        { id: "hsk3-78", hanzi: "相信", pinyin: "xiāngxìn", meaning: "Tin tưởng", example: { hanzi: "我相信你一定能做到。", pinyin: "Wǒ xiāngxìn nǐ yídìng néng zuòdào.", vi: "Tôi tin bạn nhất định làm được." } },
        { id: "hsk3-79", hanzi: "同意", pinyin: "tóngyì", meaning: "Đồng ý", example: { hanzi: "大家都同意这个计划。", pinyin: "Dàjiā dōu tóngyì zhège jìhuà.", vi: "Mọi người đều đồng ý với kế hoạch này." } },
        { id: "hsk3-80", hanzi: "感谢", pinyin: "gǎnxiè", meaning: "Cảm ơn / Biết ơn", example: { hanzi: "非常感谢您的支持！", pinyin: "Fēicháng gǎnxiè nín de zhīchí!", vi: "Vô cùng cảm ơn sự ủng hộ của ngài!" } }
      ],
      grammar: [
        {
          title: "Cấu trúc 对...满意 / 对...感兴趣",
          pattern: "Chủ ngữ + 对 + Đối tượng + 很满意 / 感兴趣",
          explanation: "Giới từ 对 dẫn ra đối tượng mà cảm xúc hoặc thái độ hướng tới.",
          examples: [
            { hanzi: "我对结果很满意。", pinyin: "Wǒ duì jiéguǒ hěn mǎnyì.", vi: "Tôi rất hài lòng với kết quả." },
            { hanzi: "他对历史很感兴趣。", pinyin: "Tā duì lìshǐ hěn gǎn xìngqù.", vi: "Cậu ấy rất hứng thú với lịch sử." }
          ]
        },
        {
          title: "Động từ + 起来 (qǐlái) chỉ sự bắt đầu/xu hướng tốt lên",
          pattern: "Động từ / Tính từ + 起来",
          explanation: "Biểu thị trạng thái bắt đầu phát triển hoặc đánh giá khi thử làm gì (好起来 tốt lên, 笑起来 bật cười).",
          examples: [
            { hanzi: "一切都会好起来的。", pinyin: "Yíqiè dōu huì hǎo qǐlái de.", vi: "Mọi thứ rồi sẽ tốt lên thôi." },
            { hanzi: "听起来不错。", pinyin: "Tīng qǐlái búcuò.", vi: "Nghe có vẻ ổn đấy." }
          ]
        }
      ],
      sentences: [
        { tokens: ["我", "相信", "你", "一定", "能", "做到"], pinyin: "Wǒ xiāngxìn nǐ yídìng néng zuòdào.", meaning: "Tôi tin bạn nhất định làm được." },
        { tokens: ["大家", "都", "同意", "这个", "计划"], pinyin: "Dàjiā dōu tóngyì zhège jìhuà.", meaning: "Mọi người đều đồng ý với kế hoạch này." }
      ]
    },
    {
      id: "hsk3-l9",
      title: "Bài 9: Văn hóa & Giải trí",
      subtitle: "Âm nhạc, phim ảnh, lễ hội và thói quen giải trí",
      words: [
        { id: "hsk3-81", hanzi: "文化", pinyin: "wénhuà", meaning: "Văn hóa", example: { hanzi: "我很喜欢了解中国传统文化。", pinyin: "Wǒ hěn xǐhuan liǎojiě Zhōngguó chuántǒng wénhuà.", vi: "Tôi rất thích tìm hiểu văn hóa truyền thống Trung Quốc." } },
        { id: "hsk3-82", hanzi: "故事", pinyin: "gùshi", meaning: "Câu chuyện", example: { hanzi: "爷爷经常给我讲有趣的故事。", pinyin: "Yéye jīngcháng gěi wǒ jiǎng yǒuqù de gùshi.", vi: "Ông nội thường kể cho tôi nghe những câu chuyện thú vị." } },
        { id: "hsk3-83", hanzi: "音乐", pinyin: "yīnyuè", meaning: "Âm nhạc", example: { hanzi: "听音乐能让人放松心情。", pinyin: "Tīng yīnyuè néng ràng rén fàngsōng xīnqíng.", vi: "Nghe nhạc giúp con người thư giãn tinh thần." } },
        { id: "hsk3-84", hanzi: "电影", pinyin: "diànyǐng", meaning: "Phim điện ảnh", example: { hanzi: "这部电影的剧情很感人。", pinyin: "Zhè bù diànyǐng de jùqíng hěn gǎnrén.", vi: "Cốt truyện của bộ phim này rất cảm động." } },
        { id: "hsk3-85", hanzi: "比赛", pinyin: "bǐsài", meaning: "Thi đấu / Cuộc thi", example: { hanzi: "今晚有一场精彩的足球比赛。", pinyin: "Jīnwǎn yǒu yì chǎng jīngcǎi de zúqiú bǐsài.", vi: "Tối nay có một trận bóng đá đặc sắc." } },
        { id: "hsk3-86", hanzi: "礼物", pinyin: "lǐwù", meaning: "Quà tặng", example: { hanzi: "这是我送给你的生日礼物。", pinyin: "Zhè shì wǒ sònggěi nǐ de shēngrì lǐwù.", vi: "Đây là quà sinh nhật tôi tặng bạn." } },
        { id: "hsk3-87", hanzi: "历史", pinyin: "lìshǐ", meaning: "Lịch sử", example: { hanzi: "这座城市有着悠久的历史。", pinyin: "Zhè zuò chéngshì yǒuzhe yōujiǔ de lìshǐ.", vi: "Thành phố này có lịch sử lâu đời." } },
        { id: "hsk3-88", hanzi: "新闻", pinyin: "xīnwén", meaning: "Tin tức", example: { hanzi: "爸爸每天早上都看新闻。", pinyin: "Bàba měitiān zǎoshang dōu kàn xīnwén.", vi: "Bố mỗi sáng đều xem tin tức." } },
        { id: "hsk3-89", hanzi: "节目", pinyin: "jiémù", meaning: "Chương trình (TV/văn nghệ)", example: { hanzi: "你最喜欢哪个电视节目？", pinyin: "Nǐ zuì xǐhuan nǎge diànshì jiémù?", vi: "Bạn thích chương trình truyền hình nào nhất?" } },
        { id: "hsk3-90", hanzi: "照片", pinyin: "zhàopiàn", meaning: "Bức ảnh", example: { hanzi: "这张照片拍得真自然。", pinyin: "Zhè zhāng zhàopiàn pāi de zhēn zìrán.", vi: "Bức ảnh này chụp tự nhiên thật." } }
      ],
      grammar: [
        {
          title: "Cấu trúc 一边...一边... (yìbiān...yìbiān...)",
          pattern: "Chủ ngữ + 一边 + Động từ 1 + 一边 + Động từ 2",
          explanation: "Diễn tả hai hành động diễn ra đồng thời ('Vừa... vừa...').",
          examples: [
            { hanzi: "我喜欢一边喝茶一边看书。", pinyin: "Wǒ xǐhuan yìbiān hē chá yìbiān kàn shū.", vi: "Tôi thích vừa uống trà vừa đọc sách." },
            { hanzi: "他一边走路一边听音乐。", pinyin: "Tā yìbiān zǒulù yìbiān tīng yīnyuè.", vi: "Cậu ấy vừa đi bộ vừa nghe nhạc." }
          ]
        },
        {
          title: "Phó từ 总是 (zǒngshì - luôn luôn)",
          pattern: "Chủ ngữ + 总是 + Động từ / Tính từ",
          explanation: "Biểu thị hành động hoặc trạng thái lặp đi lặp lại thường xuyên.",
          examples: [
            { hanzi: "他总是很早就到教室。", pinyin: "Tā zǒngshì hěn zǎo jiù dào jiàoshì.", vi: "Cậu ấy luôn đến lớp rất sớm." },
            { hanzi: "爷爷总是给我讲故事。", pinyin: "Yéye zǒngshì gěi wǒ jiǎng gùshi.", vi: "Ông nội luôn kể chuyện cho tôi nghe." }
          ]
        }
      ],
      sentences: [
        { tokens: ["我", "喜欢", "一边", "喝茶", "一边", "看书"], pinyin: "Wǒ xǐhuan yìbiān hē chá yìbiān kàn shū.", meaning: "Tôi thích vừa uống trà vừa đọc sách." },
        { tokens: ["这", "是", "我", "送给", "你", "的", "礼物"], pinyin: "Zhè shì wǒ sònggěi nǐ de lǐwù.", meaning: "Đây là món quà tôi tặng bạn." }
      ]
    },
    {
      id: "hsk3-l10",
      title: "Bài 10: Thời gian & Sự thay đổi",
      subtitle: "Quá khứ, hiện tại, sự thay đổi và mục tiêu tương lai",
      words: [
        { id: "hsk3-91", hanzi: "变化", pinyin: "biànhuà", meaning: "Thay đổi / Biến hóa", example: { hanzi: "这几年家乡的变化真大。", pinyin: "Zhè jǐ nián jiāxiāng de biànhuà zhēn dà.", vi: "Mấy năm nay quê hương thay đổi lớn thật." } },
        { id: "hsk3-92", hanzi: "终于", pinyin: "zhōngyú", meaning: "Cuối cùng", example: { hanzi: "经过努力，他终于成功了。", pinyin: "Jīngguò nǔlì, tā zhōngyú chénggōng le.", vi: "Sau nhiều nỗ lực, cuối cùng anh ấy đã thành công." } },
        { id: "hsk3-93", hanzi: "突然", pinyin: "tūrán", meaning: "Đột nhiên / Bỗng nhiên", example: { hanzi: "天突然下起了大雨。", pinyin: "Tiān tūrán xià qǐ le dàyǔ.", vi: "Trời bỗng nhiên đổ mưa lớn." } },
        { id: "hsk3-94", hanzi: "以前", pinyin: "yǐqián", meaning: "Trước đây", example: { hanzi: "以前我不会说汉语，现在会了。", pinyin: "Yǐqián wǒ bú huì shuō Hànyǔ, xiànzài huì le.", vi: "Trước đây tôi không biết nói tiếng Hán, giờ biết rồi." } },
        { id: "hsk3-95", hanzi: "以后", pinyin: "yǐhòu", meaning: "Sau này / Sau khi", example: { hanzi: "毕业以后我想当一名翻译。", pinyin: "Bìyè yǐhòu wǒ xiǎng dāng yì míng fānyì.", vi: "Sau khi tốt nghiệp tôi muốn làm phiên dịch viên." } },
        { id: "hsk3-96", hanzi: "几乎", pinyin: "jīhū", meaning: "Hầu như / Gần như", example: { hanzi: "他几乎每天都去图书馆。", pinyin: "Tā jīhū měitiān dōu qù túshūguǎn.", vi: "Cậu ấy hầu như ngày nào cũng đến thư viện." } },
        { id: "hsk3-97", hanzi: "必须", pinyin: "bìxū", meaning: "Phải / Bắt buộc", example: { hanzi: "我们必须遵守交通规则。", pinyin: "Wǒmen bìxū zūnshǒu jiāotōng guīzé.", vi: "Chúng ta bắt buộc phải tuân thủ luật giao thông." } },
        { id: "hsk3-98", hanzi: "其实", pinyin: "qíshí", meaning: "Thực ra", example: { hanzi: "其实这件事并没有那么难。", pinyin: "Qíshí zhè jiàn shì bìng méiyǒu nàme nán.", vi: "Thực ra chuyện này không hề khó đến thế." } },
        { id: "hsk3-99", hanzi: "刚才", pinyin: "gāngcái", meaning: "Vừa nãy / Lúc nãy", example: { hanzi: "刚才谁给你打电话了？", pinyin: "Gāngcái shéi gěi nǐ dǎ diànhuà le?", vi: "Vừa nãy ai gọi điện cho bạn thế?" } },
        { id: "hsk3-100", hanzi: "一定", pinyin: "yídìng", meaning: "Nhất định / Chắc chắn", example: { hanzi: "明天我一定会准时参加。", pinyin: "Míngtiān wǒ yídìng huì zhǔnshí cānjiā.", vi: "Ngày mai tôi nhất định sẽ tham gia đúng giờ." } }
      ],
      grammar: [
        {
          title: "Phân biệt 刚才 (gāngcái) và 刚 (gāng)",
          pattern: "刚才 (Danh từ thời gian) vs 刚 (Phó từ trước động từ)",
          explanation: "刚才 đứng đầu câu hoặc trước chủ ngữ; 刚 là phó từ chỉ đứng ngay trước động từ (他刚走).",
          examples: [
            { hanzi: "刚才他来过。", pinyin: "Gāngcái tā lái guò.", vi: "Vừa nãy anh ấy có tới." },
            { hanzi: "他刚离开办公室。", pinyin: "Tā gāng líkāi bàngōngshì.", vi: "Anh ấy vừa mới rời văn phòng." }
          ]
        },
        {
          title: "Cấu trúc 除了...以外，还/都...",
          pattern: "除了 + A + 以外，B + 还 / 都 + ...",
          explanation: "除了...以外，还... nghĩa là 'Ngoài A ra, còn...'; 除了...以外，都... nghĩa là 'Trừ A ra, tất cả đều...'.",
          examples: [
            { hanzi: "除了汉语以外，我还学英语。", pinyin: "Chúle Hànyǔ yǐwài, wǒ hái xué Yīngyǔ.", vi: "Ngoài tiếng Hán ra, tôi còn học tiếng Anh." },
            { hanzi: "除了他以外，大家都来了。", pinyin: "Chúle tā yǐwài, dàjiā dōu lái le.", vi: "Trừ cậu ấy ra, mọi người đều đến rồi." }
          ]
        }
      ],
      sentences: [
        { tokens: ["毕业", "以后", "我", "想", "当", "翻译"], pinyin: "Bìyè yǐhòu wǒ xiǎng dāng fānyì.", meaning: "Sau khi tốt nghiệp tôi muốn làm phiên dịch." },
        { tokens: ["刚才", "谁", "给", "你", "打电话", "了"], pinyin: "Gāngcái shéi gěi nǐ dǎ diànhuà le?", meaning: "Vừa nãy ai gọi điện cho bạn thế?" }
      ]
    }
  ]
};

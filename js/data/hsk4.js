export const HSK4_DATA = {
  id: "hsk4",
  title: "HSK 4",
  description: "Trung cao cấp (100 từ · 10 bài · 20 điểm ngữ pháp): xã hội, nghề nghiệp, tâm lý, kinh tế, môi trường.",
  lessons: [
    {
      id: "hsk4-l1",
      title: "Bài 1: Nghề nghiệp & Phỏng vấn",
      subtitle: "Tuyển dụng, năng lực chuyên môn và định hướng nghề nghiệp",
      words: [
        { id: "hsk4-1", hanzi: "经验", pinyin: "jīngyàn", meaning: "Kinh nghiệm", example: { hanzi: "他在这个行业有五年工作经验。", pinyin: "Tā zài zhège hángyè yǒu wǔ nián gōngzuò jīngyàn.", vi: "Anh ấy có năm năm kinh nghiệm làm việc trong ngành này." } },
        { id: "hsk4-2", hanzi: "能力", pinyin: "nénglì", meaning: "Năng lực / Khả năng", example: { hanzi: "我们需要提高解决问题的能力。", pinyin: "Wǒmen xūyào tígāo jiějué wèntí de nénglì.", vi: "Chúng ta cần nâng cao năng lực giải quyết vấn đề." } },
        { id: "hsk4-3", hanzi: "专业", pinyin: "zhuānyè", meaning: "Chuyên ngành / Chuyên nghiệp", example: { hanzi: "他在大学学习计算机专业。", pinyin: "Tā zài dàxué xuéxí jìsuànjī zhuānyè.", vi: "Anh ấy học chuyên ngành máy tính ở đại học." } },
        { id: "hsk4-4", hanzi: "负责", pinyin: "fùzé", meaning: "Phụ trách / Có trách nhiệm", example: { hanzi: "小王主要负责市场推广工作。", pinyin: "Xiǎo Wáng zhǔyào fùzé shìchǎng tuīguǎng gōngzuò.", vi: "Tiểu Vương chủ yếu phụ trách công việc tiếp thị." } },
        { id: "hsk4-5", hanzi: "面试", pinyin: "miànshì", meaning: "Phỏng vấn", example: { hanzi: "明天上午我有一个面试。", pinyin: "Míngtiān shàngwǔ wǒ yǒu yí gè miànshì.", vi: "Sáng mai tôi có một buổi phỏng vấn." } },
        { id: "hsk4-6", hanzi: "招聘", pinyin: "zhāopìn", meaning: "Tuyển dụng", example: { hanzi: "这家公司正在招聘翻译。", pinyin: "Zhè jiā gōngsī zhèngzài zhāopìn fānyì.", vi: "Công ty này đang tuyển dụng phiên dịch viên." } },
        { id: "hsk4-7", hanzi: "收入", pinyin: "shōurù", meaning: "Thu nhập", example: { hanzi: "这份工作的收入很稳定。", pinyin: "Zhè fèn gōngzuò de shōurù hěn wěndìng.", vi: "Thu nhập của công việc này rất ổn định." } },
        { id: "hsk4-8", hanzi: "积累", pinyin: "jīlěi", meaning: "Tích lũy", example: { hanzi: "年轻人应该多积累实践经验。", pinyin: "Niánqīngrén yīnggāi duō jīlěi shíjiàn jīngyàn.", vi: "Người trẻ nên tích lũy nhiều kinh nghiệm thực tế." } },
        { id: "hsk4-9", hanzi: "竞争", pinyin: "jìngzhēng", meaning: "Cạnh tranh", example: { hanzi: "现在的就业竞争越来越激烈。", pinyin: "Xiànzài de jiùyè jìngzhēng yuèláiyuè jīliè.", vi: "Cạnh tranh việc làm hiện nay càng ngày càng khốc liệt." } },
        { id: "hsk4-10", hanzi: "成功", pinyin: "chénggōng", meaning: "Thành công", example: { hanzi: "坚持不懈才能取得成功。", pinyin: "Jiānchí búxiè cáinéng qǔdé chénggōng.", vi: "Kiên trì không ngừng mới có thể đạt được thành công." } }
      ],
      grammar: [
        {
          title: "Cấu trúc 不仅...而且... (bùjǐn...érqiě...)",
          pattern: "不仅 + Mệnh đề 1，而且 + Mệnh đề 2",
          explanation: "Diễn tả quan hệ tăng tiến: 'Không những... mà còn...'.",
          examples: [
            { hanzi: "他不仅专业知识丰富，而且很有经验。", pinyin: "Tā bùjǐn zhuānyè zhīshi fēngfù, érqiě hěn yǒu jīngyàn.", vi: "Anh ấy không những kiến thức chuyên môn phong phú mà còn rất có kinh nghiệm." },
            { hanzi: "这份工作不仅收入高，而且很稳定。", pinyin: "Zhè fèn gōngzuò bùjǐn shōurù gāo, érqiě hěn wěndìng.", vi: "Công việc này không những thu nhập cao mà còn rất ổn định." }
          ]
        },
        {
          title: "Cấu trúc 只有...才... (zhǐyǒu...cái...)",
          pattern: "只有 + Điều kiện duy nhất, 才 + Kết quả",
          explanation: "Diễn tả điều kiện tất yếu: 'Chỉ có... thì mới...'.",
          examples: [
            { hanzi: "只有努力学习，才能提高能力。", pinyin: "Zhǐyǒu nǔlì xuéxí, cáinéng tígāo nénglì.", vi: "Chỉ có chăm chỉ học tập mới có thể nâng cao năng lực." },
            { hanzi: "只有积累经验，才能做好工作。", pinyin: "Zhǐyǒu jīlěi jīngyàn, cáinéng zuòhǎo gōngzuò.", vi: "Chỉ có tích lũy kinh nghiệm mới làm tốt công việc." }
          ]
        }
      ],
      sentences: [
        { tokens: ["他", "有", "五年", "工作", "经验"], pinyin: "Tā yǒu wǔ nián gōngzuò jīngyàn.", meaning: "Anh ấy có năm năm kinh nghiệm làm việc." },
        { tokens: ["只有", "坚持", "才能", "取得", "成功"], pinyin: "Zhǐyǒu jiānchí cáinéng qǔdé chénggōng.", meaning: "Chỉ có kiên trì mới có thể đạt được thành công." }
      ]
    },
    {
      id: "hsk4-l2",
      title: "Bài 2: Giao tiếp & Xã hội",
      subtitle: "Cách ứng xử, thuyết phục và xây dựng lòng tin",
      words: [
        { id: "hsk4-11", hanzi: "印象", pinyin: "yìnxiàng", meaning: "Ấn tượng", example: { hanzi: "他给我留下了深刻的印象。", pinyin: "Tā gěi wǒ liúxià le shēnkè de yìnxiàng.", vi: "Anh ấy đã để lại cho tôi ấn tượng sâu sắc." } },
        { id: "hsk4-12", hanzi: "诚实", pinyin: "chéngshí", meaning: "Thành thật / Trung thực", example: { hanzi: "做人最重要的是诚实守信。", pinyin: "Zuòrén zuì zhòngyào de shì chéngshí shǒuxìn.", vi: "Làm người quan trọng nhất là trung thực và giữ chữ tín." } },
        { id: "hsk4-13", hanzi: "尊重", pinyin: "zūnzhòng", meaning: "Tôn trọng", example: { hanzi: "我们应该尊重别人的意见。", pinyin: "Wǒmen yīnggāi zūnzhòng biérén de yìjiàn.", vi: "Chúng ta nên tôn trọng ý kiến của người khác." } },
        { id: "hsk4-14", hanzi: "理解", pinyin: "lǐjiě", meaning: "Thấu hiểu / Hiểu", example: { hanzi: "感谢你的理解与支持。", pinyin: "Gǎnxiè nǐ de lǐjiě yǔ zhīchí.", vi: "Cảm ơn sự thấu hiểu và ủng hộ của bạn." } },
        { id: "hsk4-15", hanzi: "沟通", pinyin: "gōutōng", meaning: "Giao tiếp / Trao đổi", example: { hanzi: "多沟通可以减少误会。", pinyin: "Duō gōutōng kěyǐ jiǎnshǎo wùhuì.", vi: "Giao tiếp nhiều có thể giảm bớt hiểu lầm." } },
        { id: "hsk4-16", hanzi: "误会", pinyin: "wùhuì", meaning: "Hiểu lầm", example: { hanzi: "这件事完全是一个误会。", pinyin: "Zhè jiàn shì wánquán shì yí gè wùhuì.", vi: "Chuyện này hoàn toàn là một sự hiểu lầm." } },
        { id: "hsk4-17", hanzi: "鼓励", pinyin: "gǔlì", meaning: "Khích lệ / Động viên", example: { hanzi: "老师的鼓励给了我很大信心。", pinyin: "Lǎoshī de gǔlì gěi le wǒ hěn dà xìnxīn.", vi: "Sự động viên của thầy cô đã cho tôi rất nhiều tự tin." } },
        { id: "hsk4-18", hanzi: "耐心", pinyin: "nàixīn", meaning: "Kiên nhẫn", example: { hanzi: "教育孩子需要足够的耐心。", pinyin: "Jiàoyù háizi xūyào zúgòu de nàixīn.", vi: "Giáo dục trẻ nhỏ cần sự kiên nhẫn đầy đủ." } },
        { id: "hsk4-19", hanzi: "礼貌", pinyin: "lǐmào", meaning: "Lịch sự / Lễ phép", example: { hanzi: "说话有礼貌是基本的素质。", pinyin: "Shuōhuà yǒu lǐmào shì jīběn de sùzhì.", vi: "Nói chuyện lịch sự là tố chất cơ bản." } },
        { id: "hsk4-20", hanzi: "联系", pinyin: "liánxì", meaning: "Liên hệ / Liên lạc", example: { hanzi: "有事请随时跟我联系。", pinyin: "Yǒu shì qǐng suíshí gēn wǒ liánxì.", vi: "Có việc gì xin hãy liên hệ với tôi bất cứ lúc nào." } }
      ],
      grammar: [
        {
          title: "Cấu trúc 即使...也... (jíshǐ...yě...)",
          pattern: "即使 + Giả thiết, Chủ ngữ + 也 + Kết quả",
          explanation: "Diễn tả giả thiết nhượng bộ: 'Cho dù... thì cũng...'.",
          examples: [
            { hanzi: "即使有误会，我们也要好好沟通。", pinyin: "Jíshǐ yǒu wùhuì, wǒmen yě yào hǎohāo gōutōng.", vi: "Cho dù có hiểu lầm, chúng ta cũng phải trao đổi tử tế." },
            { hanzi: "即使再忙，我也每天联系家人。", pinyin: "Jíshǐ zài máng, wǒ yě měitiān liánxì jiārén.", vi: "Cho dù bận đến mấy, tôi cũng liên lạc với gia đình mỗi ngày." }
          ]
        },
        {
          title: "Giới từ 按照 (ànzhào - theo / căn cứ vào)",
          pattern: "按照 + Tiêu chuẩn / Kế hoạch / Yêu cầu + Động từ",
          explanation: "Chỉ hành động được thực hiện dựa theo một quy định, kế hoạch hay ý kiến nào đó.",
          examples: [
            { hanzi: "请按照规定办事。", pinyin: "Qǐng ànzhào guīdìng bànshì.", vi: "Xin hãy làm việc theo quy định." },
            { hanzi: "我们按照计划完成了任务。", pinyin: "Wǒmen ànzhào jìhuà wánchéng le rènwu.", vi: "Chúng tôi đã hoàn thành nhiệm vụ theo kế hoạch." }
          ]
        }
      ],
      sentences: [
        { tokens: ["多", "沟通", "可以", "减少", "误会"], pinyin: "Duō gōutōng kěyǐ jiǎnshǎo wùhuì.", meaning: "Giao tiếp nhiều có thể giảm bớt hiểu lầm." },
        { tokens: ["我们", "应该", "尊重", "别人", "的", "意见"], pinyin: "Wǒmen yīnggāi zūnzhòng biérén de yìjiàn.", meaning: "Chúng ta nên tôn trọng ý kiến của người khác." }
      ]
    },
    {
      id: "hsk4-l3",
      title: "Bài 3: Kinh tế & Tiêu dùng",
      subtitle: "Giá cả, tiết kiệm, chất lượng và mua sắm thông minh",
      words: [
        { id: "hsk4-21", hanzi: "经济", pinyin: "jīngjì", meaning: "Kinh tế", example: { hanzi: "近年来当地经济发展很快。", pinyin: "Jìnniánlái dāngdì jīngjì fāzhǎn hěn kuài.", vi: "Những năm gần đây kinh tế địa phương phát triển rất nhanh." } },
        { id: "hsk4-22", hanzi: "价格", pinyin: "jiàgé", meaning: "Giá cả", example: { hanzi: "这款手机的价格非常合理。", pinyin: "Zhè kuǎn shǒujī de jiàgé fēicháng hélǐ.", vi: "Giá cả của mẫu điện thoại này rất hợp lý." } },
        { id: "hsk4-23", hanzi: "质量", pinyin: "zhìliàng", meaning: "Chất lượng", example: { hanzi: "买东西不仅看价格，还要看质量。", pinyin: "Mǎi dōngxi bùjǐn kàn jiàgé, hái yào kàn zhìliàng.", vi: "Mua đồ không chỉ xem giá mà còn phải xem chất lượng." } },
        { id: "hsk4-24", hanzi: "打折", pinyin: "dǎzhé", meaning: "Giảm giá / Chiết khấu", example: { hanzi: "这家商场周末全场打折。", pinyin: "Zhè jiā shāngchǎng zhōumò quánchǎng dǎzhé.", vi: "Trung tâm thương mại này cuối tuần giảm giá toàn bộ." } },
        { id: "hsk4-25", hanzi: "节约", pinyin: "jiéyuē", meaning: "Tiết kiệm", example: { hanzi: "我们应该养成节约用水的好习惯。", pinyin: "Wǒmen yīnggāi yǎngchéng jiéyuē yòng shuǐ de hǎo xíguàn.", vi: "Chúng ta nên hình thành thói quen tốt tiết kiệm nước." } },
        { id: "hsk4-26", hanzi: "浪费", pinyin: "làngfèi", meaning: "Lãng phí", example: { hanzi: "浪费食物是非常不好的行为。", pinyin: "Làngfèi shíwù shì fēicháng bù hǎo de xíngwéi.", vi: "Lãng phí thức ăn là hành vi rất không tốt." } },
        { id: "hsk4-27", hanzi: "免费", pinyin: "miǎnfèi", meaning: "Miễn phí", example: { hanzi: "这家博物馆对学生免费开放。", pinyin: "Zhè jiā bówùguǎn duì xuésheng miǎnfèi kāifàng.", vi: "Bảo tàng này mở cửa miễn phí cho học sinh." } },
        { id: "hsk4-28", hanzi: "广告", pinyin: "guǎnggào", meaning: "Quảng cáo", example: { hanzi: "不能完全相信电视上的广告。", pinyin: "Bù néng wánquán xiāngxìn diànshì shàng de guǎnggào.", vi: "Không thể tin hoàn toàn vào quảng cáo trên tivi." } },
        { id: "hsk4-29", hanzi: "顾客", pinyin: "gùkè", meaning: "Khách hàng", example: { hanzi: "商店总是把顾客放在第一位。", pinyin: "Shāngdiàn zǒngshì bǎ gùkè fàng zài dì-yī wèi.", vi: "Cửa hàng luôn đặt khách hàng lên hàng đầu." } },
        { id: "hsk4-30", hanzi: "购物", pinyin: "gòuwù", meaning: "Mua sắm", example: { hanzi: "现在网上购物越来越普及了。", pinyin: "Xiànzài wǎngshàng gòuwù yuèláiyuè pǔjí le.", vi: "Hiện nay mua sắm trực tuyến ngày càng phổ biến." } }
      ],
      grammar: [
        {
          title: "Cấu trúc 无论...都... (wúlùn...dōu...)",
          pattern: "无论 + Từ nghi vấn / Lựa chọn A还是B，都 + Kết quả",
          explanation: "Diễn tả kết quả không đổi trong mọi trường hợp ('Bất kể... đều...').",
          examples: [
            { hanzi: "无论价格高低，质量最重要。", pinyin: "Wúlùn jiàgé gāo dī, zhìliàng zuì zhòngyào.", vi: "Bất kể giá cao hay thấp, chất lượng là quan trọng nhất." },
            { hanzi: "无论去哪儿，我都带着它。", pinyin: "Wúlùn qù nǎr, wǒ dōu dàizhe tā.", vi: "Dù đi đâu tôi cũng mang theo nó." }
          ]
        },
        {
          title: "Cấu trúc 把...放在第一位",
          pattern: "Chủ ngữ + 把 + Đối tượng + 放在第一位",
          explanation: "Cụm cố định mang nghĩa 'đặt cái gì lên vị trí hàng đầu'.",
          examples: [
            { hanzi: "我们要把安全放在第一位。", pinyin: "Wǒmen yào bǎ ānquán fàng zài dì-yī wèi.", vi: "Chúng ta phải đặt an toàn lên hàng đầu." },
            { hanzi: "商家应该把质量放在第一位。", pinyin: "Shāngjiā yīnggāi bǎ zhìliàng fàng zài dì-yī wèi.", vi: "Người bán hàng nên đặt chất lượng lên hàng đầu." }
          ]
        }
      ],
      sentences: [
        { tokens: ["买", "东西", "要", "看", "质量"], pinyin: "Mǎi dōngxi yào kàn zhìliàng.", meaning: "Mua đồ phải xem chất lượng." },
        { tokens: ["我们", "应该", "节约", "用水"], pinyin: "Wǒmen yīnggāi jiéyuē yòng shuǐ.", meaning: "Chúng ta nên tiết kiệm nước." }
      ]
    },
    {
      id: "hsk4-l4",
      title: "Bài 4: Môi trường & Thiên nhiên",
      subtitle: "Bảo vệ môi trường, ô nhiễm và biến đổi khí hậu",
      words: [
        { id: "hsk4-31", hanzi: "保护", pinyin: "bǎohù", meaning: "Bảo vệ", example: { hanzi: "保护环境是每个人的责任。", pinyin: "Bǎohù huánjìng shì měi gè rén de zérèn.", vi: "Bảo vệ môi trường là trách nhiệm của mỗi người." } },
        { id: "hsk4-32", hanzi: "污染", pinyin: "wūrǎn", meaning: "Ô nhiễm", example: { hanzi: "汽车尾气会造成空气污染。", pinyin: "Qìchē wěiqì huì zàochéng kōngqì wūrǎn.", vi: "Khí thải ô tô sẽ gây ra ô nhiễm không khí." } },
        { id: "hsk4-33", hanzi: "垃圾", pinyin: "lājī", meaning: "Rác thải", example: { hanzi: "请把垃圾扔进垃圾桶里。", pinyin: "Qǐng bǎ lājī rēngjìn lājītǒng lǐ.", vi: "Xin hãy vứt rác vào trong thùng rác." } },
        { id: "hsk4-34", hanzi: "空气", pinyin: "kōngqì", meaning: "Không khí", example: { hanzi: "雨后的空气特别清新。", pinyin: "Yǔ hòu de kōngqì tèbié qīngxīn.", vi: "Không khí sau cơn mưa đặc biệt trong lành." } },
        { id: "hsk4-35", hanzi: "森林", pinyin: "sēnlín", meaning: "Rừng rậm", example: { hanzi: "森林被称为地球的肺。", pinyin: "Sēnlín bèi chēngwéi dìqiú de fèi.", vi: "Rừng được gọi là lá phổi của Trái Đất." } },
        { id: "hsk4-36", hanzi: "地球", pinyin: "dìqiú", meaning: "Trái Đất", example: { hanzi: "我们只有一个地球，要好好爱护它。", pinyin: "Wǒmen zhǐ yǒu yí gè dìqiú, yào hǎohāo àihù tā.", vi: "Chúng ta chỉ có một Trái Đất, phải nâng niu bảo vệ nó." } },
        { id: "hsk4-37", hanzi: "气候", pinyin: "qìhòu", meaning: "Khí hậu", example: { hanzi: "全球气候变暖引起了很多问题。", pinyin: "Quánqiú qìhòu biànnuǎn yǐnqǐ le hěn duō wèntí.", vi: "Biến đổi khí hậu toàn cầu đã gây ra nhiều vấn đề." } },
        { id: "hsk4-38", hanzi: "减少", pinyin: "jiǎnshǎo", meaning: "Giảm bớt", example: { hanzi: "我们要尽量减少使用塑料袋。", pinyin: "Wǒmen yào jǐnliàng jiǎnshǎo shǐyòng sùliàodài.", vi: "Chúng ta cần cố gắng giảm bớt sử dụng túi ni-lông." } },
        { id: "hsk4-39", hanzi: "植物", pinyin: "zhíwù", meaning: "Thực vật / Cây cối", example: { hanzi: "阳台上的植物长得很好。", pinyin: "Yángtái shàng de zhíwù zhǎng de hěn hǎo.", vi: "Cây cối trên ban công phát triển rất tốt." } },
        { id: "hsk4-40", hanzi: "责任", pinyin: "zérèn", meaning: "Trách nhiệm", example: { hanzi: "每个人都有保护自然的责任。", pinyin: "Měi gè rén dōu yǒu bǎohù zìrán de zérèn.", vi: "Mỗi người đều có trách nhiệm bảo vệ thiên nhiên." } }
      ],
      grammar: [
        {
          title: "Cấu trúc bị động trang trọng 被...称为... / 由...",
          pattern: "A + 被 + 称为 / 当作 + B",
          explanation: "Thường dùng trong văn viết hoặc giới thiệu kiến thức ('A được gọi là / được xem là B').",
          examples: [
            { hanzi: "熊猫被视为国宝。", pinyin: "Xióngmāo bèi shìwéi guóbǎo.", vi: "Gấu trúc được xem là quốc bảo." },
            { hanzi: "森林被称为地球的肺。", pinyin: "Sēnlín bèi chēngwéi dìqiú de fèi.", vi: "Rừng được gọi là lá phổi của Trái Đất." }
          ]
        },
        {
          title: "Phó từ 尽量 (jǐnliàng - cố gắng hết sức)",
          pattern: "Chủ ngữ + 尽量 + Động từ",
          explanation: "Khuyên nhủ hoặc thể hiện nỗ lực đạt mức tối đa trong khả năng cho phép.",
          examples: [
            { hanzi: "请尽量早点儿来。", pinyin: "Qǐng jǐnliàng zǎodiǎnr lái.", vi: "Xin hãy cố gắng đến sớm một chút." },
            { hanzi: "我们要尽量减少浪费。", pinyin: "Wǒmen yào jǐnliàng jiǎnshǎo làngfèi.", vi: "Chúng ta phải cố gắng giảm thiểu lãng phí." }
          ]
        }
      ],
      sentences: [
        { tokens: ["保护", "环境", "是", "每个人", "的", "责任"], pinyin: "Bǎohù huánjìng shì měi gè rén de zérèn.", meaning: "Bảo vệ môi trường là trách nhiệm của mỗi người." },
        { tokens: ["请", "把", "垃圾", "扔进", "垃圾桶"], pinyin: "Qǐng bǎ lājī rēngjìn lājītǒng.", meaning: "Xin hãy vứt rác vào thùng rác." }
      ]
    },
    {
      id: "hsk4-l5",
      title: "Bài 5: Công nghệ & Đời sống số",
      subtitle: "Internet, mạng xã hội và tiện ích hiện đại",
      words: [
        { id: "hsk4-41", hanzi: "网络", pinyin: "wǎngluò", meaning: "Mạng Internet", example: { hanzi: "网络改变了我们的生活方式。", pinyin: "Wǎngluò gǎibiàn le wǒmen de shēnghuó fāngshì.", vi: "Internet đã thay đổi phương thức sống của chúng ta." } },
        { id: "hsk4-42", hanzi: "信息", pinyin: "xìnxī", meaning: "Thông tin", example: { hanzi: "在网上查找信息非常快捷。", pinyin: "Zài wǎngshàng cházhǎo xìnxī fēicháng kuàijié.", vi: "Tìm kiếm thông tin trên mạng vô cùng nhanh chóng." } },
        { id: "hsk4-43", hanzi: "技术", pinyin: "jìshù", meaning: "Kỹ thuật / Công nghệ", example: { hanzi: "现代科学技术发展得非常迅速。", pinyin: "Xiàndài kēxué jìshù fāzhǎn de fēicháng xùnsù.", vi: "Khoa học kỹ thuật hiện đại phát triển vô cùng nhanh chóng." } },
        { id: "hsk4-44", hanzi: "下载", pinyin: "xiàzài", meaning: "Tải xuống (Download)", example: { hanzi: "你可以从官网下载这个软件。", pinyin: "Nǐ kěyǐ cóng guānwǎng xiàzài zhège ruǎnjiàn.", vi: "Bạn có thể tải phần mềm này từ trang web chính thức." } },
        { id: "hsk4-45", hanzi: "密码", pinyin: "mìmǎ", meaning: "Mật khẩu", example: { hanzi: "请妥善保管好自己的密码。", pinyin: "Qǐng tuǒshàn bǎoguǎn hǎo zìjǐ de mìmǎ.", vi: "Xin hãy bảo quản cẩn thận mật khẩu của bản thân." } },
        { id: "hsk4-46", hanzi: "软件", pinyin: "ruǎnjiàn", meaning: "Phần mềm", example: { hanzi: "这款学习软件非常实用。", pinyin: "Zhè kuǎn xuéxí ruǎnjiàn fēicháng shíyòng.", vi: "Phần mềm học tập này vô cùng thiết thực." } },
        { id: "hsk4-47", hanzi: "方便", pinyin: "fāngbiàn", meaning: "Tiện lợi", example: { hanzi: "手机支付让生活变得更加方便。", pinyin: "Shǒujī zhīfù ràng shēnghuó biànde gèngjiā fāngbiàn.", vi: "Thanh toán qua điện thoại giúp cuộc sống trở nên tiện lợi hơn." } },
        { id: "hsk4-48", hanzi: "速度", pinyin: "sùdù", meaning: "Tốc độ", example: { hanzi: "这里的网络速度非常快。", pinyin: "Zhèlǐ de wǎngluò sùdù fēicháng kuài.", vi: "Tốc độ mạng ở đây rất nhanh." } },
        { id: "hsk4-49", hanzi: "安全", pinyin: "ānquán", meaning: "An toàn", example: { hanzi: "上网时要注意保护个人隐私安全。", pinyin: "Shàngwǎng shí yào zhùyì bǎohù gèrén yǐnsī ānquán.", vi: "Khi lên mạng phải chú ý bảo vệ an toàn thông tin cá nhân." } },
        { id: "hsk4-50", hanzi: "改变", pinyin: "gǎibiàn", meaning: "Thay đổi", example: { hanzi: "人工智能正在改变很多行业。", pinyin: "Réngōng zhìnéng zhèngzài gǎibiàn hěn duō hángyè.", vi: "Trí tuệ nhân tạo đang thay đổi rất nhiều ngành nghề." } }
      ],
      grammar: [
        {
          title: "Cấu trúc 随着... (suízhe - cùng với / theo sự...)",
          pattern: "随着 + Cụm danh từ (sự phát triển/thay đổi), Mệnh đề kết quả",
          explanation: "Diễn tả một sự biến đổi kéo theo một hệ quả tương ứng theo thời gian.",
          examples: [
            { hanzi: "随着技术的发展，生活越来越方便。", pinyin: "Suízhe jìshù de fāzhǎn, shēnghuó yuèláiyuè fāngbiàn.", vi: "Cùng với sự phát triển của công nghệ, cuộc sống ngày càng tiện lợi." },
            { hanzi: "随着年龄的增长，他更成熟了。", pinyin: "Suízhe niánlíng de zēngzhǎng, tā gèng chéngshú le.", vi: "Theo tuổi tác tăng lên, anh ấy trưởng thành hơn rồi." }
          ]
        },
        {
          title: "Động từ + 变得 (biànde - trở nên)",
          pattern: "Chủ ngữ + 变得 + (Phó từ) + Tính từ",
          explanation: "Diễn tả sự chuyển biến về trạng thái hoặc tính chất.",
          examples: [
            { hanzi: "天气变得越来越暖和了。", pinyin: "Tiānqì biànde yuèláiyuè nuǎnhuo le.", vi: "Thời tiết trở nên ngày càng ấm áp rồi." },
            { hanzi: "沟通变得更加容易了。", pinyin: "Gōutōng biànde gèngjiā róngyì le.", vi: "Việc giao tiếp trở nên dễ dàng hơn rồi." }
          ]
        }
      ],
      sentences: [
        { tokens: ["网络", "改变", "了", "我们", "的", "生活"], pinyin: "Wǎngluò gǎibiàn le wǒmen de shēnghuó.", meaning: "Internet đã thay đổi cuộc sống của chúng ta." },
        { tokens: ["请", "保管", "好", "自己", "的", "密码"], pinyin: "Qǐng bǎoguǎn hǎo zìjǐ de mìmǎ.", meaning: "Xin hãy giữ cẩn thận mật khẩu của mình." }
      ]
    },
    {
      id: "hsk4-l6",
      title: "Bài 6: Tâm lý & Cảm xúc",
      subtitle: "Áp lực, tự tin, cảm động và cân bằng cảm xúc",
      words: [
        { id: "hsk4-51", hanzi: "压力", pinyin: "yālì", meaning: "Áp lực", example: { hanzi: "面对工作压力，我们要学会调节。", pinyin: "Miànduì gōngzuò yālì, wǒmen yào xuéhuì tiáojié.", vi: "Đối mặt với áp lực công việc, chúng ta phải học cách điều chỉnh." } },
        { id: "hsk4-52", hanzi: "信心", pinyin: "xìnxīn", meaning: "Niềm tin / Sự tự tin", example: { hanzi: "我对这次比赛充满了信心。", pinyin: "Wǒ duì zhè cì bǐsài chōngmǎn le xìnxīn.", vi: "Tôi tràn đầy tự tin đối với cuộc thi lần này." } },
        { id: "hsk4-53", hanzi: "紧张", pinyin: "jǐnzhāng", meaning: "Căng thẳng / Hồi hộp", example: { hanzi: "上台演讲前，我有点儿紧张。", pinyin: "Shàngtái yǎnjiǎng qián, wǒ yǒudiǎnr jǐnzhāng.", vi: "Trước khi lên sân khấu diễn thuyết, tôi hơi hồi hộp." } },
        { id: "hsk4-54", hanzi: "放松", pinyin: "fàngsōng", meaning: "Thư giãn / Thả lỏng", example: { hanzi: "深呼吸可以帮助你放松下来。", pinyin: "Shēn hūxī kěyǐ bāngzhù nǐ fàngsōng xiàlái.", vi: "Hít thở sâu có thể giúp bạn thư giãn lại." } },
        { id: "hsk4-55", hanzi: "感动", pinyin: "gǎndòng", meaning: "Cảm động", example: { hanzi: "这个真实的故事让我非常感动。", pinyin: "Zhège zhēnshí de gùshi ràng wǒ fēicháng gǎndòng.", vi: "Câu chuyện có thật này khiến tôi vô cùng cảm động." } },
        { id: "hsk4-56", hanzi: "后悔", pinyin: "hòuhuǐ", meaning: "Hối hận", example: { hanzi: "做了决定就不要轻易后悔。", pinyin: "Zuò le juédìng jiù búyào qīngyì hòuhuǐ.", vi: "Đã quyết định rồi thì đừng dễ dàng hối hận." } },
        { id: "hsk4-57", hanzi: "骄傲", pinyin: "jiāo'ào", meaning: "Tự hào / Kiêu ngạo", example: { hanzi: "父母为我的进步感到骄傲。", pinyin: "Fùmǔ wèi wǒ de jìnbù gǎndào jiāo'ào.", vi: "Bố mẹ cảm thấy tự hào vì sự tiến bộ của tôi." } },
        { id: "hsk4-58", hanzi: "寂寞", pinyin: "jìmò", meaning: "Cô đơn", example: { hanzi: "刚到国外留学时，他常感到寂寞。", pinyin: "Gāng dào guówài liúxué shí, tā cháng gǎndào jìmò.", vi: "Lúc mới đi du học nước ngoài, cậu ấy thường thấy cô đơn." } },
        { id: "hsk4-59", hanzi: "愉快", pinyin: "yúkuài", meaning: "Vui vẻ / Thoải mái", example: { hanzi: "祝大家周末愉快！", pinyin: "Zhù dàjiā zhōumò yúkuài!", vi: "Chúc mọi người cuối tuần vui vẻ!" } },
        { id: "hsk4-60", hanzi: "勇敢", pinyin: "yǒnggǎn", meaning: "Dũng cảm", example: { hanzi: "我们要勇敢地面对困难。", pinyin: "Wǒmen yào yǒnggǎn de miànduì kùnnan.", vi: "Chúng ta phải dũng cảm đối mặt với khó khăn." } }
      ],
      grammar: [
        {
          title: "Cấu trúc 为...感到... (wèi...gǎndào...)",
          pattern: "Chủ ngữ + 为 + Đối tượng/Sự việc + 感到 + Tính từ tâm lý",
          explanation: "Diễn tả cảm xúc nảy sinh vì ai đó hoặc điều gì đó ('Cảm thấy... vì...').",
          examples: [
            { hanzi: "我为你感到骄傲。", pinyin: "Wǒ wèi nǐ gǎndào jiāo'ào.", vi: "Tôi cảm thấy tự hào về bạn." },
            { hanzi: "大家为他的成功感到高兴。", pinyin: "Dàjiā wèi tā de chénggōng gǎndào gāoxìng.", vi: "Mọi người thấy vui mừng cho thành công của anh ấy." }
          ]
        },
        {
          title: "Trợ từ kết cấu 地 (de) nối trạng ngữ",
          pattern: "Tính từ / Phó từ + 地 + Động từ",
          explanation: "Đứng giữa tính từ miêu tả cách thức và động từ chính.",
          examples: [
            { hanzi: "他勇敢地站了起来。", pinyin: "Tā yǒnggǎn de zhàn le qǐlái.", vi: "Cậu ấy dũng cảm đứng dậy." },
            { hanzi: "她高兴地笑了。", pinyin: "Tā gāoxìng de xiào le.", vi: "Cô ấy vui vẻ mỉm cười." }
          ]
        }
      ],
      sentences: [
        { tokens: ["我们", "要", "勇敢", "地", "面对", "困难"], pinyin: "Wǒmen yào yǒnggǎn de miànduì kùnnan.", meaning: "Chúng ta phải dũng cảm đối mặt với khó khăn." },
        { tokens: ["我", "对", "这次", "比赛", "充满", "信心"], pinyin: "Wǒ duì zhè cì bǐsài chōngmǎn xìnxīn.", meaning: "Tôi tràn đầy tự tin với cuộc thi lần này." }
      ]
    },
    {
      id: "hsk4-l7",
      title: "Bài 7: Giáo dục & Tri thức",
      subtitle: "Phương pháp học tập, đọc sách và phát triển bản thân",
      words: [
        { id: "hsk4-61", hanzi: "知识", pinyin: "zhīshi", meaning: "Kiến thức / Tri thức", example: { hanzi: "阅读能丰富我们的知识。", pinyin: "Yuèdú néng fēngfù wǒmen de zhīshi.", vi: "Đọc sách có thể làm phong phú kiến thức của chúng ta." } },
        { id: "hsk4-62", hanzi: "阅读", pinyin: "yuèdú", meaning: "Đọc hiểu / Đọc sách", example: { hanzi: "每天坚持阅读半小时很有益。", pinyin: "Měitiān jiānchí yuèdú bàn xiǎoshí hěn yǒuyì.", vi: "Mỗi ngày kiên trì đọc sách nửa tiếng rất có ích." } },
        { id: "hsk4-63", hanzi: "教授", pinyin: "jiàoshòu", meaning: "Giáo sư", example: { hanzi: "李教授明天将做一场学术讲座。", pinyin: "Lǐ jiàoshòu míngtiān jiāng zuò yì chǎng xuéshù jiǎngzuò.", vi: "Giáo sư Lý ngày mai sẽ có một buổi tọa đàm học thuật." } },
        { id: "hsk4-64", hanzi: "毕业", pinyin: "bìyè", meaning: "Tốt nghiệp", example: { hanzi: "他去年从清华大学毕业。", pinyin: "Tā qùnián cóng Qīnghuá Dàxué bìyè.", vi: "Anh ấy tốt nghiệp Đại học Thanh Hoa vào năm ngoái." } },
        { id: "hsk4-65", hanzi: "奖学金", pinyin: "jiǎngxuéjīn", meaning: "Học bổng", example: { hanzi: "她因为成绩优秀获得了奖学金。", pinyin: "Tā yīnwèi chéngjì yōuxiù huòdé le jiǎngxuéjīn.", vi: "Cô ấy đạt được học bổng nhờ thành tích xuất sắc." } },
        { id: "hsk4-66", hanzi: "翻译", pinyin: "fānyì", meaning: "Phiên dịch / Dịch thuật", example: { hanzi: "把这篇文章翻译成中文并不容易。", pinyin: "Bǎ zhè piān wénzhāng fānyì chéng Zhōngwén bìng bù róngyì.", vi: "Dịch bài viết này sang tiếng Trung không hề dễ dàng." } },
        { id: "hsk4-67", hanzi: "总结", pinyin: "zǒngjié", meaning: "Tổng kết / Tóm tắt", example: { hanzi: "每次考试后我都会总结经验。", pinyin: "Měi cì kǎoshì hòu wǒ dōu huì zǒngjié jīngyàn.", vi: "Sau mỗi kỳ thi tôi đều tổng kết kinh nghiệm." } },
        { id: "hsk4-68", hanzi: "丰富", pinyin: "fēngfù", meaning: "Phong phú / Làm giàu", example: { hanzi: "旅行能丰富一个人的人生阅历。", pinyin: "Lǚxíng néng fēngfù yí gè rén de rénshēng yuèlì.", vi: "Du lịch có thể làm phong phú trải nghiệm cuộc sống của một người." } },
        { id: "hsk4-69", hanzi: "重点", pinyin: "zhòngdiǎn", meaning: "Trọng điểm / Điểm chính", example: { hanzi: "复习时要抓住课本的重点。", pinyin: "Fùxí shí yào zhuāzhù kèběn de zhòngdiǎn.", vi: "Khi ôn tập phải nắm vững trọng tâm của sách giáo khoa." } },
        { id: "hsk4-70", hanzi: "坚持", pinyin: "jiānchí", meaning: "Kiên trì", example: { hanzi: "学语言最重要的是每天坚持。", pinyin: "Xué yǔyán zuì zhòngyào de shì měitiān jiānchí.", vi: "Học ngoại ngữ quan trọng nhất là kiên trì mỗi ngày." } }
      ],
      grammar: [
        {
          title: "Cấu trúc 把 A 翻译成 B / 把 A 变成 B",
          pattern: "Chủ ngữ + 把 + A + Động từ + 成 + B",
          explanation: "Bổ ngữ kết quả 成 biểu thị sự chuyển đổi từ dạng A sang dạng B.",
          examples: [
            { hanzi: "请把这句话翻译成越南语。", pinyin: "Qǐng bǎ zhè jù huà fānyì chéng Yuènányǔ.", vi: "Xin hãy dịch câu này sang tiếng Việt." },
            { hanzi: "他把爱好变成了工作。", pinyin: "Tā bǎ àihào biànchéng le gōngzuò.", vi: "Anh ấy đã biến sở thích thành công việc." }
          ]
        },
        {
          title: "Phó từ nhấn mạnh phủ định 并不 / 并不是",
          pattern: "Chủ ngữ + 并不 + Tính từ / Động từ",
          explanation: "Dùng để phản bác một suy nghĩ hoặc nhận định trước đó ('Không hề...', 'Không hẳn là...').",
          examples: [
            { hanzi: "汉语语法并不难。", pinyin: "Hànyǔ yǔfǎ bìng bù nán.", vi: "Ngữ pháp tiếng Hán không hề khó." },
            { hanzi: "这并不是他的错。", pinyin: "Zhè bìng bú shì tā de cuò.", vi: "Đây không phải là lỗi của anh ấy." }
          ]
        }
      ],
      sentences: [
        { tokens: ["阅读", "能", "丰富", "我们", "的", "知识"], pinyin: "Yuèdú néng fēngfù wǒmen de zhīshi.", meaning: "Đọc sách có thể làm phong phú kiến thức của chúng ta." },
        { tokens: ["学", "语言", "要", "每天", "坚持"], pinyin: "Xué yǔyán yào měitiān jiānchí.", meaning: "Học ngoại ngữ phải kiên trì mỗi ngày." }
      ]
    },
    {
      id: "hsk4-l8",
      title: "Bài 8: Sức khỏe & Lối sống",
      subtitle: "Chế độ dinh dưỡng, nghỉ ngơi và thói quen lành mạnh",
      words: [
        { id: "hsk4-71", hanzi: "营养", pinyin: "yíngyǎng", meaning: "Dinh dưỡng", example: { hanzi: "早餐要吃得有营养一些。", pinyin: "Zǎocān yào chī de yǒu yíngyǎng yìxiē.", vi: "Bữa sáng phải ăn đủ dinh dưỡng một chút." } },
        { id: "hsk4-72", hanzi: "抽烟", pinyin: "chōuyān", meaning: "Hút thuốc lá", example: { hanzi: "公共场所禁止抽烟。", pinyin: "Gōnggòng chǎngsuǒ jìnzhǐ chōuyān.", vi: "Nơi công cộng nghiêm cấm hút thuốc lá." } },
        { id: "hsk4-73", hanzi: "减肥", pinyin: "jiǎnféi", meaning: "Giảm cân", example: { hanzi: "她通过跑步和饮食控制来减肥。", pinyin: "Tā tōngguò pǎobù hé yǐnshí kòngzhì lái jiǎnféi.", vi: "Cô ấy giảm cân thông qua chạy bộ và kiểm soát ăn uống." } },
        { id: "hsk4-74", hanzi: "睡眠", pinyin: "shuìmián", meaning: "Giấc ngủ", example: { hanzi: "充足的睡眠让人精力充沛。", pinyin: "Chōngzú de shuìmián ràng rén jīnglì chōngpèi.", vi: "Giấc ngủ đầy đủ giúp con người tràn đầy năng lượng." } },
        { id: "hsk4-75", hanzi: "散步", pinyin: "sànbù", meaning: "Đi dạo / Tản bộ", example: { hanzi: "晚饭后散步有助于消化。", pinyin: "Wǎnfàn hòu sànbù yǒuzhùyú xiāohuà.", vi: "Đi dạo sau bữa tối có ích cho tiêu hóa." } },
        { id: "hsk4-76", hanzi: "养成", pinyin: "yǎngchéng", meaning: "Hình thành (thói quen)", example: { hanzi: "从小要养成爱读书的习惯。", pinyin: "Cóngxiǎo yào yǎngchéng ài dúshū de xíguàn.", vi: "Từ nhỏ phải hình thành thói quen thích đọc sách." } },
        { id: "hsk4-77", hanzi: "禁止", pinyin: "jìnzhǐ", meaning: "Cấm / Nghiêm cấm", example: { hanzi: "博物馆内禁止拍照。", pinyin: "Bówùguǎn nèi jìnzhǐ pāizhào.", vi: "Trong bảo tàng nghiêm cấm chụp ảnh." } },
        { id: "hsk4-78", hanzi: "规律", pinyin: "guīlǜ", meaning: "Quy luật / Điều độ", example: { hanzi: "作息规律对健康非常关键。", pinyin: "Zuòxī guīlǜ duì jiànkāng fēicháng guānjiàn.", vi: "Sinh hoạt điều độ rất then chốt đối với sức khỏe." } },
        { id: "hsk4-79", hanzi: "精神", pinyin: "jīngshen", meaning: "Tinh thần / Tỉnh táo", example: { hanzi: "睡了一觉，他看起来很有精神。", pinyin: "Shuì le yí jiào, tā kàn qǐlái hěn yǒu jīngshen.", vi: "Ngủ một giấc xong, trông anh ấy rất tỉnh táo." } },
        { id: "hsk4-80", hanzi: "危险", pinyin: "wēixiǎn", meaning: "Nguy hiểm", example: { hanzi: "疲劳驾驶是一件非常危险的事。", pinyin: "Píláo jiàshǐ shì yí jiàn fēicháng wēixiǎn de shì.", vi: "Lái xe khi mệt mỏi là một việc vô cùng nguy hiểm." } }
      ],
      grammar: [
        {
          title: "Giới từ 通过 (tōngguò - thông qua / bằng cách)",
          pattern: "通过 + Phương thức / Nỗ lực, Chủ ngữ + Kết quả",
          explanation: "Chỉ phương tiện, cách thức hoặc quá trình để đạt được mục tiêu nào đó.",
          examples: [
            { hanzi: "通过练习，我的听力提高了。", pinyin: "Tōngguò liànxí, wǒ de tīnglì tígāo le.", vi: "Thông qua luyện tập, khả năng nghe của tôi đã nâng cao." },
            { hanzi: "他通过运动保持健康。", pinyin: "Tā tōngguò yùndòng bǎochí jiànkāng.", vi: "Anh ấy giữ gìn sức khỏe thông qua vận động." }
          ]
        },
        {
          title: "Cấu trúc 有助于 (yǒuzhùyú - có ích cho)",
          pattern: "A + 有助于 + B",
          explanation: "Cấu trúc văn viết trang trọng, nghĩa tương đương 对...有帮助.",
          examples: [
            { hanzi: "散步有助于睡眠。", pinyin: "Sànbù yǒuzhùyú shuìmián.", vi: "Đi dạo có ích cho giấc ngủ." },
            { hanzi: "多喝水有助于身体健康。", pinyin: "Duō hē shuǐ yǒuzhùyú shēntǐ jiànkāng.", vi: "Uống nhiều nước có lợi cho sức khỏe." }
          ]
        }
      ],
      sentences: [
        { tokens: ["公共", "场所", "禁止", "抽烟"], pinyin: "Gōnggòng chǎngsuǒ jìnzhǐ chōuyān.", meaning: "Nơi công cộng nghiêm cấm hút thuốc." },
        { tokens: ["晚饭", "后", "散步", "有助于", "健康"], pinyin: "Wǎnfàn hòu sànbù yǒuzhùyú jiànkāng.", meaning: "Đi dạo sau bữa tối có ích cho sức khỏe." }
      ]
    },
    {
      id: "hsk4-l9",
      title: "Bài 9: Du lịch & Khám phá",
      subtitle: "Phong cảnh nổi tiếng, văn hóa địa phương và trải nghiệm",
      words: [
        { id: "hsk4-81", hanzi: "风景", pinyin: "fēngjǐng", meaning: "Phong cảnh", example: { hanzi: "桂林的山水风景美极了。", pinyin: "Guìlín de shānshuǐ fēngjǐng měi jí le.", vi: "Phong cảnh sơn thủy Quế Lâm đẹp tuyệt vời." } },
        { id: "hsk4-82", hanzi: "导游", pinyin: "dǎoyóu", meaning: "Hướng dẫn viên du lịch", example: { hanzi: "导游详细介绍了当地的历史。", pinyin: "Dǎoyóu xiángxì jièshào le dāngdì de lìshǐ.", vi: "Hướng dẫn viên đã giới thiệu chi tiết lịch sử địa phương." } },
        { id: "hsk4-83", hanzi: "长城", pinyin: "Chángchéng", meaning: "Vạn Lý Trường Thành", example: { hanzi: "不到长城非好汉。", pinyin: "Bú dào Chángchéng fēi hǎohàn.", vi: "Chưa đến Trường Thành chưa phải hảo hán." } },
        { id: "hsk4-84", hanzi: "首都", pinyin: "shǒudū", meaning: "Thủ đô", example: { hanzi: "河内是越南的首都。", pinyin: "Hénèi shì Yuènán de shǒudū.", vi: "Hà Nội là thủ đô của Việt Nam." } },
        { id: "hsk4-85", hanzi: "热闹", pinyin: "rènao", meaning: "Náo nhiệt / Đông vui", example: { hanzi: "春节期间的大街非常热闹。", pinyin: "Chūnjié qījiān de dàjiē fēicháng rènao.", vi: "Đường phố dịp Tết Nguyên Đán vô cùng náo nhiệt." } },
        { id: "hsk4-86", hanzi: "吸引", pinyin: "xīyǐn", meaning: "Thu hút / Hấp dẫn", example: { hanzi: "这座古镇吸引了大批游客。", pinyin: "Zhè zuò gǔzhèn xīyǐn le dàpī yóukè.", vi: "Cổ trấn này đã thu hút một lượng lớn du khách." } },
        { id: "hsk4-87", hanzi: "出发", pinyin: "chūfā", meaning: "Xuất phát / Khởi hành", example: { hanzi: "我们明天早上六点准时出发。", pinyin: "Wǒmen míngtiān zǎoshang liù diǎn zhǔnshí chūfā.", vi: "Sáng mai 6 giờ chúng tôi xuất phát đúng giờ." } },
        { id: "hsk4-88", hanzi: "体验", pinyin: "tǐyàn", meaning: "Trải nghiệm", example: { hanzi: "我想体验一下当地的传统美食。", pinyin: "Wǒ xiǎng tǐyàn yíxià dāngdì de chuántǒng měishí.", vi: "Tôi muốn trải nghiệm ẩm thực truyền thống địa phương." } },
        { id: "hsk4-89", hanzi: "特色", pinyin: "tèsè", meaning: "Đặc sắc / Nét đặc trưng", example: { hanzi: "每个城市都有自己的文化特色。", pinyin: "Měi gè chéngshì dōu yǒu zìjǐ de wénhuà tèsè.", vi: "Mỗi thành phố đều có nét đặc sắc văn hóa riêng." } },
        { id: "hsk4-90", hanzi: "纪念品", pinyin: "jìniànpǐn", meaning: "Đồ lưu niệm", example: { hanzi: "我在景区买了一些小纪念品。", pinyin: "Wǒ zài jǐngqū mǎi le yìxiē xiǎo jìniànpǐn.", vi: "Tôi đã mua một ít đồ lưu niệm nhỏ ở khu du lịch." } }
      ],
      grammar: [
        {
          title: "Bổ ngữ mức độ ...极了 (jí le - cực kỳ)",
          pattern: "Tính từ / Động từ tâm lý + 极了",
          explanation: "Đặt sau tính từ để biểu thị mức độ cao nhất, tương đương 'vô cùng / tuyệt vời'.",
          examples: [
            { hanzi: "这里的风景美极了！", pinyin: "Zhèlǐ de fēngjǐng měi jí le!", vi: "Phong cảnh ở đây đẹp cực kỳ!" },
            { hanzi: "听到这个消息，我高兴极了。", pinyin: "Tīngdào zhège xiāoxi, wǒ gāoxìng jí le.", vi: "Nghe tin này, tôi vui vô cùng." }
          ]
        },
        {
          title: "Cấu trúc 一...就... (yī...jiù... - hễ/vừa... là...)",
          pattern: "Chủ ngữ + 一 + Động từ 1, (Chủ ngữ) + 就 + Động từ 2",
          explanation: "Diễn tả hai hành động nối tiếp nhau sát sao, hoặc điều kiện tự nhiên xảy ra.",
          examples: [
            { hanzi: "我一放假就去旅游。", pinyin: "Wǒ yí fàngjià jiù qù lǚyóu.", vi: "Tôi hễ được nghỉ là đi du lịch ngay." },
            { hanzi: "他一到北京就去了长城。", pinyin: "Tā yí dào Běijīng jiù qù le Chángchéng.", vi: "Anh ấy vừa đến Bắc Kinh là đi Trường Thành ngay." }
          ]
        }
      ],
      sentences: [
        { tokens: ["这里", "的", "风景", "美", "极", "了"], pinyin: "Zhèlǐ de fēngjǐng měi jí le.", meaning: "Phong cảnh ở đây đẹp cực kỳ." },
        { tokens: ["我们", "明天", "早上", "准时", "出发"], pinyin: "Wǒmen míngtiān zǎoshang zhǔnshí chūfā.", meaning: "Sáng mai chúng tôi xuất phát đúng giờ." }
      ]
    },
    {
      id: "hsk4-l10",
      title: "Bài 10: Quan điểm & Tương lai",
      subtitle: "Trình bày ý kiến, đánh giá vấn đề và kế hoạch dài hạn",
      words: [
        { id: "hsk4-91", hanzi: "看法", pinyin: "kànfǎ", meaning: "Quan điểm / Cách nhìn", example: { hanzi: "对于这件事，你有什么看法？", pinyin: "Duìyú zhè jiàn shì, nǐ yǒu shénme kànfǎ?", vi: "Đối với chuyện này, bạn có quan điểm gì?" } },
        { id: "hsk4-92", hanzi: "支持", pinyin: "zhīchí", meaning: "Ủng hộ", example: { hanzi: "家人都非常支持我的决定。", pinyin: "Jiārén dōu fēicháng zhīchí wǒ de juédìng.", vi: "Người nhà đều vô cùng ủng hộ quyết định của tôi." } },
        { id: "hsk4-93", hanzi: "反对", pinyin: "fǎnduì", meaning: "Phản đối", example: { hanzi: "没有人反对这个方案。", pinyin: "Méiyǒu rén fǎnduì zhège fāng'àn.", vi: "Không có ai phản đối phương án này." } },
        { id: "hsk4-94", hanzi: "证明", pinyin: "zhèngmíng", meaning: "Chứng minh", example: { hanzi: "事实证明他的判断是正确的。", pinyin: "Shìshí zhèngmíng tā de pànduàn shì zhèngquè de.", vi: "Thực tế chứng minh phán đoán của anh ấy là đúng." } },
        { id: "hsk4-95", hanzi: "价值", pinyin: "jiàzhí", meaning: "Giá trị", example: { hanzi: "这本书具有很高的参考价值。", pinyin: "Zhè běn shū jùyǒu hěn gāo de cānkǎo jiàzhí.", vi: "Quyển sách này có giá trị tham khảo rất cao." } },
        { id: "hsk4-96", hanzi: "理想", pinyin: "lǐxiǎng", meaning: "Lý tưởng / Ước mơ", example: { hanzi: "每个人都有自己的理想和目标。", pinyin: "Měi gè rén dōu yǒu zìjǐ de lǐxiǎng hé mùbiāo.", vi: "Mỗi người đều có lý tưởng và mục tiêu của riêng mình." } },
        { id: "hsk4-97", hanzi: "实现", pinyin: "shíxiàn", meaning: "Thực hiện / Hiện thực hóa", example: { hanzi: "只要坚持，梦想终会实现。", pinyin: "Zhǐyào jiānchí, mèngxiǎng zhōng huì shíxiàn.", vi: "Chỉ cần kiên trì, ước mơ cuối cùng sẽ thành hiện thực." } },
        { id: "hsk4-98", hanzi: "结果", pinyin: "jiéguǒ", meaning: "Kết quả", example: { hanzi: "无论结果如何，我都不会放弃。", pinyin: "Wúlùn jiéguǒ rúhé, wǒ dōu bú huì fàngqì.", vi: "Bất kể kết quả thế nào, tôi cũng sẽ không từ bỏ." } },
        { id: "hsk4-99", hanzi: "值得", pinyin: "zhídé", meaning: "Đáng / Xứng đáng", example: { hanzi: "这部纪录片非常值得一看。", pinyin: "Zhè bù jìlùpiàn fēicháng zhídé yí kàn.", vi: "Bộ phim tài liệu này rất đáng để xem." } },
        { id: "hsk4-100", hanzi: "未来", pinyin: "wèilái", meaning: "Tương lai", example: { hanzi: "我对自己的未来充满期待。", pinyin: "Wǒ duì zìjǐ de wèilái chōngmǎn qīdài.", vi: "Tôi tràn đầy kỳ vọng vào tương lai của bản thân." } }
      ],
      grammar: [
        {
          title: "Cấu trúc 对于...来说 (duìyú...láishuō - đối với... mà nói)",
          pattern: "对于 + Đối tượng + 来说，Mệnh đề đánh giá",
          explanation: "Dùng để nêu góc nhìn hoặc lập trường từ phía một đối tượng cụ thể.",
          examples: [
            { hanzi: "对我来说，健康是最重要的。", pinyin: "Duì wǒ láishuō, jiànkāng shì zuì zhòngyào de.", vi: "Đối với tôi mà nói, sức khỏe là quan trọng nhất." },
            { hanzi: "对于年轻人来说，这是一个好机会。", pinyin: "Duìyú niánqīngrén láishuō, zhè shì yí gè hǎo jīhuì.", vi: "Đối với người trẻ mà nói, đây là một cơ hội tốt." }
          ]
        },
        {
          title: "Tính từ/Động từ 值得 (zhídé - đáng làm gì)",
          pattern: "Chủ ngữ + 值得 + Động từ / Cụm danh từ",
          explanation: "Đánh giá một sự việc có giá trị, xứng đáng để thực hiện.",
          examples: [
            { hanzi: "这本书值得看。", pinyin: "Zhè běn shū zhídé kàn.", vi: "Quyển sách này đáng đọc." },
            { hanzi: "他的精神值得我们学习。", pinyin: "Tā de jīngshén zhídé wǒmen xuéxí.", vi: "Tinh thần của anh ấy đáng để chúng ta học tập." }
          ]
        }
      ],
      sentences: [
        { tokens: ["只要", "坚持", "梦想", "终会", "实现"], pinyin: "Zhǐyào jiānchí, mèngxiǎng zhōng huì shíxiàn.", meaning: "Chỉ cần kiên trì, ước mơ cuối cùng sẽ thành hiện thực." },
        { tokens: ["这", "本", "书", "非常", "值得", "一看"], pinyin: "Zhè běn shū fēicháng zhídé yí kàn.", meaning: "Quyển sách này rất đáng để xem." }
      ]
    }
  ]
};

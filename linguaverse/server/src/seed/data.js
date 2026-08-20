// 语界 LinguaVerse —— 内容种子数据（英语 / 日语 / 韩语，CEFR A1–C1）

export const LANGS = [
  { code: 'en', name: '英语', native: 'English', flag: 'EN', hue: 14, learners: 128400 },
  { code: 'ja', name: '日语', native: '日本語', flag: 'JA', hue: 348, learners: 86400 },
  { code: 'ko', name: '韩语', native: '한국어', flag: 'KO', hue: 262, learners: 57200 },
];

export const LEVELS = ['A1', 'A2', 'B1', 'B2', 'C1'];

const LEVEL_INFO = {
  A1: { title: '入门', desc: '掌握基础发音、高频词汇与生存表达' },
  A2: { title: '基础', desc: '应对日常场景，理解简单对话与短文' },
  B1: { title: '进阶', desc: '就熟悉话题表达观点，读懂大众媒体' },
  B2: { title: '高阶', desc: '流利讨论抽象话题，理解长篇论证' },
  C1: { title: '精通', desc: '贴近母语者的表达力与语感' },
};

export const COURSE_META = {
  en: {
    A1: '英语启程 · 生存表达', A2: '英语进阶 · 日常场景', B1: '英语自立 · 观点表达',
    B2: '英语精锐 · 深度论述', C1: '英语通达 · 母语质感',
  },
  ja: {
    A1: '日语入门 · 五十音与寒暄', A2: '日语基础 · 日常会话', B1: '日语进阶 · N3 实战',
    B2: '日语高阶 · N2 攻坚', C1: '日语精通 · N1 与敬语艺术',
  },
  ko: {
    A1: '韩语入门 · 发音与问候', A2: '韩语基础 · 生活韩语', B1: '韩语进阶 · TOPIK 3',
    B2: '韩语高阶 · TOPIK 4–5', C1: '韩语精通 · TOPIK 6',
  },
};

export const LESSON_TEMPLATES = [
  { title: '高频词汇 · 循环记忆', type: 'vocabulary', xp: 25 },
  { title: '核心语法 · 即学即练', type: 'grammar', xp: 30 },
  { title: '情景听力 · 磨耳朵', type: 'listening', xp: 30 },
  { title: '开口跟读 · 语音语调', type: 'speaking', xp: 30 },
];

// ---------- 词库 [term, reading, meaning, example, example_tr] ----------
export const WORDS = {
  en: {
    A1: [
      ['hello', '/həˈloʊ/', '你好；问候', 'Hello, my name is Anna.', '你好，我叫安娜。'],
      ['water', '/ˈwɔːtər/', '水', 'Can I have a glass of water?', '我可以要一杯水吗？'],
      ['friend', '/frend/', '朋友', 'Tom is my best friend.', '汤姆是我最好的朋友。'],
      ['family', '/ˈfæməli/', '家庭；家人', 'My family has four people.', '我家有四口人。'],
      ['book', '/bʊk/', '书', 'This book is very interesting.', '这本书很有趣。'],
      ['eat', '/iːt/', '吃', 'I eat breakfast at seven.', '我七点吃早餐。'],
      ['school', '/skuːl/', '学校', 'The school is near my home.', '学校在我家附近。'],
      ['today', '/təˈdeɪ/', '今天', 'Today is a sunny day.', '今天是晴天。'],
      ['happy', '/ˈhæpi/', '快乐的', 'I am happy to see you.', '见到你我很开心。'],
      ['thanks', '/θæŋks/', '感谢', 'Thanks for your help!', '谢谢你的帮助！'],
    ],
    A2: [
      ['journey', '/ˈdʒɜːrni/', '旅行；旅程', 'The journey takes about two hours.', '这段旅程大约需要两小时。'],
      ['weather', '/ˈweðər/', '天气', 'The weather is getting warmer.', '天气正在变暖。'],
      ['borrow', '/ˈbɑːroʊ/', '借入', 'May I borrow your pen?', '我可以借你的笔吗？'],
      ['decide', '/dɪˈsaɪd/', '决定', 'We decided to stay home.', '我们决定待在家里。'],
      ['future', '/ˈfjuːtʃər/', '未来', 'She dreams about the future.', '她梦想着未来。'],
      ['library', '/ˈlaɪbreri/', '图书馆', 'I study in the library after class.', '课后我在图书馆学习。'],
      ['message', '/ˈmesɪdʒ/', '消息', 'I sent you a message this morning.', '我今天早上给你发了消息。'],
      ['invite', '/ɪnˈvaɪt/', '邀请', 'They invited us to the party.', '他们邀请我们参加聚会。'],
      ['improve', '/ɪmˈpruːv/', '改进；提高', 'My English is improving quickly.', '我的英语提高得很快。'],
      ['market', '/ˈmɑːrkɪt/', '市场', 'We buy fresh fruit at the market.', '我们在市场买新鲜水果。'],
    ],
    B1: [
      ['achieve', '/əˈtʃiːv/', '实现；达到', 'She achieved her goal of running a marathon.', '她实现了跑马拉松的目标。'],
      ['advantage', '/ədˈvæntɪdʒ/', '优势', 'Speaking two languages is a big advantage.', '会说两种语言是很大的优势。'],
      ['curious', '/ˈkjʊriəs/', '好奇的', 'Children are curious about everything.', '孩子们对一切都很好奇。'],
      ['consider', '/kənˈsɪdər/', '考虑', 'Please consider my suggestion.', '请考虑我的建议。'],
      ['efficiency', '/ɪˈfɪʃənsi/', '效率', 'The new system improved our efficiency.', '新系统提高了我们的效率。'],
      ['opportunity', '/ˌɑːpərˈtuːnəti/', '机会', 'This job is a great opportunity for me.', '这份工作对我来说是个好机会。'],
      ['particular', '/pərˈtɪkjələr/', '特别的；特定的', 'Is there a particular reason you asked?', '你问这个问题有特别的原因吗？'],
      ['resource', '/ˈriːsɔːrs/', '资源', 'Time is our most valuable resource.', '时间是我们最宝贵的资源。'],
      ['confident', '/ˈkɑːnfɪdənt/', '自信的', 'I feel confident about the exam.', '我对考试很有信心。'],
      ['schedule', '/ˈskedʒuːl/', '日程；安排', 'My schedule is full this week.', '我这周的日程排满了。'],
    ],
    B2: [
      ['comprehensive', '/ˌkɑːmprɪˈhensɪv/', '全面的', 'The report gives a comprehensive overview.', '这份报告提供了全面的概述。'],
      ['dilemma', '/dɪˈlemə/', '困境；两难', 'She faced a dilemma between career and family.', '她面临事业与家庭的两难选择。'],
      ['feasible', '/ˈfiːzəbl/', '可行的', 'Is this plan feasible within our budget?', '这个计划在预算内可行吗？'],
      ['inherent', '/ɪnˈhɪrənt/', '固有的', 'Risk is inherent in every investment.', '每项投资都有固有的风险。'],
      ['mitigate', '/ˈmɪtɪɡeɪt/', '缓解；减轻', 'We planted trees to mitigate air pollution.', '我们植树以减轻空气污染。'],
      ['nuance', '/ˈnuːɑːns/', '细微差别', 'A good translator catches every nuance.', '好的译者能捕捉每一处细微差别。'],
      ['prevail', '/prɪˈveɪl/', '盛行；获胜', 'Common sense should prevail in the end.', '常识最终应占上风。'],
      ['scrutinize', '/ˈskruːtənaɪz/', '仔细审查', 'The committee scrutinized every detail.', '委员会仔细审查了每个细节。'],
      ['viable', '/ˈvaɪəbl/', '可行的', 'Solar energy is a viable alternative.', '太阳能是一种可行的替代方案。'],
      ['emerge', '/ɪˈmɜːrdʒ/', '出现；浮现', 'New industries will emerge in the next decade.', '未来十年将出现新的产业。'],
    ],
    C1: [
      ['alleviate', '/əˈliːvieɪt/', '减轻；缓解', 'The medicine alleviated her pain quickly.', '药物很快减轻了她的疼痛。'],
      ['meticulous', '/məˈtɪkjələs/', '一丝不苟的', 'He is meticulous about every detail.', '他对每个细节都一丝不苟。'],
      ['paradox', '/ˈpærədɑːks/', '悖论', "It's a paradox that busier people find more time.", '越忙的人越有时间，这是个悖论。'],
      ['perseverance', '/ˌpɜːrsəˈvɪrəns/', '毅力', 'Success comes from perseverance, not luck.', '成功来自毅力，而非运气。'],
      ['profound', '/prəˈfaʊnd/', '深刻的；深远的', 'The book had a profound effect on me.', '这本书对我影响深远。'],
      ['superfluous', '/suːˈpɜːrfluəs/', '多余的', 'Cut any superfluous words from your essay.', '删掉文章里多余的词。'],
      ['unprecedented', '/ʌnˈpresɪdentɪd/', '前所未有的', 'The pandemic brought unprecedented challenges.', '疫情带来了前所未有的挑战。'],
      ['articulate', '/ɑːrˈtɪkjuleɪt/', '清晰表达', 'She articulated her ideas with clarity.', '她清晰地表达了自己的想法。'],
      ['culmination', '/ˌkʌlmɪˈneɪʃn/', '巅峰；顶点', "The festival is the culmination of a year's work.", '这个节日是一年工作的顶点。'],
      ['ambiguous', '/æmˈbɪɡjuəs/', '模棱两可的', 'His answer was deliberately ambiguous.', '他的回答故意含糊其辞。'],
    ],
  },
  ja: {
    A1: [
      ['こんにちは', 'こんにちは', '你好（白天问候）', 'こんにちは、田中さん。', '你好，田中先生。'],
      ['ありがとう', 'ありがとう', '谢谢', '手伝ってくれてありがとう。', '谢谢你帮我。'],
      ['水', 'みず', '水', '水をください。', '请给我水。'],
      ['友達', 'ともだち', '朋友', '彼は私の友達です。', '他是我的朋友。'],
      ['家', 'いえ', '家', '家に猫がいます。', '我家有只猫。'],
      ['本', 'ほん', '书', 'この本は面白いです。', '这本书很有趣。'],
      ['食べる', 'たべる', '吃', '朝ごはんを食べます。', '我吃早餐。'],
      ['学校', 'がっこう', '学校', '学校は駅の近くです。', '学校在车站附近。'],
      ['今日', 'きょう', '今天', '今日はいい天気ですね。', '今天天气真好。'],
      ['嬉しい', 'うれしい', '开心的', 'プレゼントをもらって嬉しいです。', '收到礼物我很开心。'],
    ],
    A2: [
      ['旅行', 'りょこう', '旅行', '来月、京都へ旅行します。', '下个月我去京都旅行。'],
      ['天気', 'てんき', '天气', '明日の天気はどうですか。', '明天天气怎么样？'],
      ['借りる', 'かりる', '借', '図書館で本を借ります。', '我在图书馆借书。'],
      ['決める', 'きめる', '决定', '進路を決めました。', '我决定了未来的方向。'],
      ['未来', 'みらい', '未来', '未来に期待しています。', '我对未来充满期待。'],
      ['図書館', 'としょかん', '图书馆', '放課後、図書館で勉強します。', '放学后我在图书馆学习。'],
      ['伝える', 'つたえる', '传达', '気持ちを言葉で伝える。', '用语言传达心情。'],
      ['経験', 'けいけん', '经验', '海外で働いた経験があります。', '我有在海外工作的经验。'],
      ['簡単', 'かんたん', '简单', 'この問題は簡単です。', '这道题很简单。'],
      ['準備', 'じゅんび', '准备', '試験の準備をしています。', '我正在准备考试。'],
    ],
    B1: [
      ['達成', 'たっせい', '达成', '目標を達成した。', '我达成了目标。'],
      ['好奇心', 'こうきしん', '好奇心', '好奇心が学習の原動力だ。', '好奇心是学习的原动力。'],
      ['効率', 'こうりつ', '效率', '効率よく勉強する方法を考える。', '思考高效学习的方法。'],
      ['機会', 'きかい', '机会', '発表する機会を得た。', '我获得了发表的机会。'],
      ['成功', 'せいこう', '成功', '努力の末に成功した。', '经过努力终于成功了。'],
      ['変化', 'へんか', '变化', '町の変化に驚いた。', '城市的变化让我惊讶。'],
      ['実は', 'じつは', '其实', '実は、私も初めてです。', '其实我也是第一次。'],
      ['特に', 'とくに', '特别是', '夏は特に暑い。', '夏天特别热。'],
      ['続ける', 'つづける', '持续', '毎日勉強を続けている。', '我每天坚持学习。'],
      ['確かめる', 'たしかめる', '确认', '答えをもう一度確かめる。', '再确认一遍答案。'],
    ],
    B2: [
      ['矛盾', 'むじゅん', '矛盾', '彼の発言は矛盾している。', '他的发言自相矛盾。'],
      ['慎重', 'しんちょう', '慎重', '慎重に検討する必要がある。', '有必要慎重研究。'],
      ['潜在', 'せんざい', '潜在', '潜在能力を引き出す。', '激发潜能。'],
      ['曖昧', 'あいまい', '暧昧', '曖昧な返事は信用できない。', '含糊的回答不可信。'],
      ['蓄積', 'ちくせき', '积累', '知識は日々の蓄積だ。', '知识来自日积月累。'],
      ['検討', 'けんとう', '研究；探讨', '次回の会議で検討しましょう。', '下次会议再讨论吧。'],
      ['行き詰まる', 'いきづまる', '停滞不前', '交渉は行き詰まった。', '谈判陷入僵局。'],
      ['目立つ', 'めだつ', '显眼', '彼の才能は群れの中で目立つ。', '他的才华在人群中很显眼。'],
      ['余裕', 'よゆう', '余地；从容', '時間に余裕を持って行動する。', '行动时留出充裕时间。'],
      ['配慮', 'はいりょ', '关怀；考虑', '相手の気持ちに配慮する。', '体谅对方的心情。'],
    ],
    C1: [
      ['切磋琢磨', 'せったたくま', '切磋琢磨', '仲間と切磋琢磨したい。', '我想和伙伴们切磋琢磨。'],
      ['心得る', 'こころえる', '领会；掌握', 'マナーを心得ている。', '他懂得礼仪规矩。'],
      ['齟齬', 'そご', '龃龉；分歧', '双方の認識に齟齬が生じた。', '双方的认识产生了分歧。'],
      ['綱渡り', 'つなわたり', '如履薄冰', 'この計画は綱渡りだ。', '这个计划风险很大。'],
      ['板につく', 'いたにつく', '得心应手', '仕事がやっと板についた。', '工作终于得心应手了。'],
      ['慇懃無礼', 'いんぎんぶれい', '过分客套而失礼', '慇懃無礼な態度に腹が立った。', '他过分客套的态度令人恼火。'],
      ['一目瞭然', 'いちもくりょうぜん', '一目了然', 'グラフなら一目瞭然だ。', '用图表看就一目了然。'],
      ['気の置けない', 'きのおけない', '无拘无束', '彼とは気の置けない間柄だ。', '和他相处毫无拘束。'],
      ['案外', 'あんがい', '意外', '案外簡単に解けた。', '没想到轻易就解开了。'],
      ['潔い', 'いさぎよい', '干脆；果断', '潔く謝った。', '他干脆地道歉了。'],
    ],
  },
  ko: {
    A1: [
      ['안녕하세요', 'annyeonghaseyo', '你好', '안녕하세요, 만나서 반갑습니다.', '你好，很高兴见到你。'],
      ['감사합니다', 'gamsahamnida', '谢谢', '도와주셔서 감사합니다.', '谢谢您的帮助。'],
      ['물', 'mul', '水', '물 한 잔 주세요.', '请给我一杯水。'],
      ['친구', 'chingu', '朋友', '그는 제 친구입니다.', '他是我的朋友。'],
      ['집', 'jip', '家', '집에 고양이가 있어요.', '我家有只猫。'],
      ['책', 'chaek', '书', '이 책은 재미있어요.', '这本书很有趣。'],
      ['먹다', 'meokda', '吃', '아침을 먹어요.', '我吃早餐。'],
      ['학교', 'hakgyo', '学校', '학교는 집에서 가까워요.', '学校离家很近。'],
      ['오늘', 'oneul', '今天', '오늘 날씨가 좋아요.', '今天天气很好。'],
      ['기쁘다', 'gippeuda', '开心', '선물을 받아서 기뻐요.', '收到礼物我很开心。'],
    ],
    A2: [
      ['여행', 'yeohaeng', '旅行', '다음 달에 제주도로 여행 가요.', '下个月我去济州岛旅行。'],
      ['날씨', 'nalssi', '天气', '내일 날씨가 어떨까요?', '明天天气会怎么样？'],
      ['빌리다', 'billida', '借', '도서관에서 책을 빌려요.', '我在图书馆借书。'],
      ['정하다', 'jeonghada', '决定', '진로를 정했어요.', '我决定了未来的方向。'],
      ['미래', 'mirae', '未来', '미래에 기대가 큽니다.', '我对未来充满期待。'],
      ['도서관', 'doseogwan', '图书馆', '방과 후에 도서관에서 공부해요.', '放学后我在图书馆学习。'],
      ['전하다', 'jeonhada', '传达', '마음을 말로 전해요.', '用语言传达心意。'],
      ['경험', 'gyeongheom', '经验', '해외에서 일한 경험이 있어요.', '我有在海外工作的经验。'],
      ['쉽다', 'swipda', '容易', '이 문제는 쉬워요.', '这道题很简单。'],
      ['준비', 'junbi', '准备', '시험 준비를 하고 있어요.', '我正在准备考试。'],
    ],
    B1: [
      ['달성', 'dalseong', '达成', '목표를 달성했어요.', '我达成了目标。'],
      ['호기심', 'hogisim', '好奇心', '호기심이 학습의 원동력이에요.', '好奇心是学习的原动力。'],
      ['효율', 'hyoyul', '效率', '효율적으로 공부하는 방법을 생각해요.', '思考高效学习的方法。'],
      ['기회', 'gihoe', '机会', '발표할 기회를 얻었어요.', '我获得了发表的机会。'],
      ['성공', 'seonggong', '成功', '노력 끝에 성공했어요.', '经过努力终于成功了。'],
      ['변화', 'byeonhwa', '变化', '도시의 변화에 놀랐어요.', '城市的变化让我惊讶。'],
      ['사실', 'sasil', '其实', '사실 저도 처음이에요.', '其实我也是第一次。'],
      ['특히', 'teukhi', '特别是', '여름은 특히 더워요.', '夏天特别热。'],
      ['계속하다', 'gyesokhada', '持续', '매일 공부를 계속하고 있어요.', '我每天坚持学习。'],
      ['확인하다', 'hwaginhada', '确认', '답을 다시 확인해요.', '再确认一遍答案。'],
    ],
    B2: [
      ['모순', 'mosun', '矛盾', '그의 발언은 모순돼요.', '他的发言自相矛盾。'],
      ['신중', 'sinjung', '慎重', '신중하게 검토할 필요가 있어요.', '有必要慎重研究。'],
      ['잠재력', 'jamjaeryeok', '潜力', '잠재력을 끌어내요.', '激发潜力。'],
      ['애매모호', 'aemaemoho', '模棱两可', '애매모호한 대답은 믿을 수 없어요.', '含糊的回答不可信。'],
      ['축적', 'chukjeok', '积累', '지식은 매일의 축적이에요.', '知识来自日积月累。'],
      ['검토', 'geomto', '研究；探讨', '다음 회의에서 검토합시다.', '下次会议再讨论吧。'],
      ['막히다', 'makida', '受阻；停滞', '협상이 막혔어요.', '谈判陷入僵局。'],
      ['눈에 띄다', 'nune ttida', '显眼', '그의 재능은 눈에 띄어요.', '他的才华很显眼。'],
      ['여유', 'yeoyu', '余裕；从容', '시간에 여유를 두고 움직여요.', '行动时留出充裕时间。'],
      ['배려', 'baeryeo', '关怀；体谅', '상대의 마음을 배려해요.', '体谅对方的心情。'],
    ],
    C1: [
      ['갈고닦다', 'galgodakda', '磨练', '동료들과 갈고닦고 싶어요.', '我想和同事们互相磨练。'],
      ['고집', 'gojip', '固执', '고집을 버리면 길이 보여요.', '放下固执就能看到出路。'],
      ['미덕', 'mideok', '美德', '겸손은 미덕이에요.', '谦逊是美德。'],
      ['아련하다', 'allyeonhada', '依稀；朦胧', '어릴 적 추억이 아련해요.', '童年的回忆变得依稀朦胧。'],
      ['갈등', 'galdeng', '纠葛；矛盾', '마음속 갈등이 커져요.', '内心的矛盾越来越大。'],
      ['두루두루', 'duruduru', '处处；方方面面', '두루두루 살피는 습관이 있어요.', '他有处处留心的习惯。'],
      ['겉보기', 'geotbogi', '表面看来', '겉보기엔 쉬워 보여요.', '表面看起来容易。'],
      ['어쩔 수 없이', 'eojjeol su eopsi', '不得已', '어쩔 수 없이 포기했어요.', '我不得已放弃了。'],
      ['다듬다', 'dadeumda', '修整；打磨', '문장을 다듬고 있어요.', '我正在润色句子。'],
      ['외람되다', 'oeramdoeda', '冒昧', '외람된 말씀이지만 여쭤봐도 될까요?', '冒昧地问一句可以吗？'],
    ],
  },
};

// ---------- 语法练习 [question, options[], answerIndex, explanation] ----------
export const GRAMMAR = {
  en: {
    A1: [
      ['She ___ a student.', ['am', 'is', 'are', 'be'], 1, '主语 She 是第三人称单数，be 动词用 is。'],
      ['There ___ two apples on the table.', ['is', 'are', 'am', 'be'], 1, 'apples 是复数，There be 句型谓语用 are。'],
      ['I ___ to school every day.', ['go', 'goes', 'going', 'gone'], 0, '主语是 I，一般现在时动词用原形 go。'],
    ],
    A2: [
      ['I have lived here ___ 2015.', ['for', 'since', 'from', 'at'], 1, '现在完成时中 since + 时间点，for + 时间段。'],
      ['She is interested ___ learning Japanese.', ['at', 'on', 'in', 'for'], 2, 'be interested in 为固定搭配，意为「对……感兴趣」。'],
      ['If it rains tomorrow, we ___ at home.', ['stay', 'will stay', 'stayed', 'staying'], 1, '「主将从现」：if 从句用一般现在时，主句用 will + 动词原形。'],
    ],
    B1: [
      ['The book ___ by millions of people since 1990.', ['has read', 'has been read', 'was read', 'is reading'], 1, 'since 1990 表持续至今，用现在完成时的被动语态 has been read。'],
      ['I wish I ___ more time to travel.', ['have', 'had', 'will have', 'having'], 1, 'wish 后的宾语从句用过去式，表示与现在事实相反的愿望。'],
      ['Not only the students but also the teacher ___ excited.', ['was', 'were', 'are', 'have been'], 0, 'not only...but also... 遵循就近一致原则，谓语与 the teacher 一致，用单数。'],
    ],
    B2: [
      ['Had I known earlier, I ___ you immediately.', ['would call', 'would have called', 'called', 'had called'], 1, '对过去的虚拟：条件句 Had I known (= If I had known)，主句用 would have + 过去分词。'],
      ['The proposal needs ___ before Friday.', ['to review', 'reviewing', 'review', 'reviewed'], 1, 'need + 动名词表被动含义，need reviewing = need to be reviewed。'],
      ['Rarely ___ such a talented musician.', ['I have seen', 'have I seen', 'I saw', 'did I saw'], 1, '否定副词 Rarely 位于句首时，句子需部分倒装。'],
    ],
    C1: [
      ['___ the heavy rain, the concert went ahead as planned.', ['Despite', 'Although', 'However', 'Nevertheless'], 0, 'Despite + 名词短语表让步；Although 接从句。'],
      ['So convincing ___ that everyone believed him instantly.', ['his argument was', 'was his argument', 'his argument were', 'were his argument'], 1, 'So + 形容词置于句首引起倒装，主语 his argument 为单数，谓语 was 前置。'],
      ["It's high time we ___ a decision.", ['make', 'made', 'will make', 'making'], 1, "It's high time 后接虚拟语气，谓语动词用过去式。"],
    ],
  },
  ja: {
    A1: [
      ['私は学生___。', ['だ', 'です', 'ます', 'ました'], 1, '名词做谓语的礼貌体是「名词です」。'],
      ['これ___ペンです。', ['は', 'が', 'を', 'に'], 0, '「は」提示主题，这是基本句型「これは～です」。'],
      ['毎朝、パンを___。', ['食べます', '食べました', '食べません', '食べて'], 0, '「毎朝」表示习惯性动作，用现在时肯定形「食べます」。'],
    ],
    A2: [
      ['昨日、映画を___。', ['見ます', '見ました', '見ません', '見て'], 1, '「昨日」是过去的时间，动词用过去式「見ました」。'],
      ['教室に人が___。', ['います', 'あります', 'です', 'します'], 0, '有生命的人的存在用「います」，无生命物体用「あります」。'],
      ['日本語が少し___。', ['話せます', '話します', '話しました', '話しません'], 0, '「話せます」是可能形，表示「会说」；表达能力用可能形。'],
    ],
    B1: [
      ['雨が___、試合は行われます。', ['降っても', '降ったら', '降れば', '降って'], 0, '「ても」表示逆接假定「即使……也」，符合「即使下雨比赛也照常进行」。'],
      ['先生に本を___。', ['借りました', '貸しました', '借りて', '貸して'], 0, '「借りる」是「借入」，从老师那里借书说「先生に本を借りました」。'],
      ['急いで___、間に合わなかった。', ['走ったら', '走っても', '走れば', '走って'], 1, '「ても」表示逆接，即使跑着去也没赶上。'],
    ],
    B2: [
      ['この問題は簡単___、解けませんでした。', ['なのに', 'みたい', 'らしく', 'そうで'], 0, '「のに」表示逆接，带有意外、惋惜的语气。'],
      ['明日までにレポートを提出する___。', ['ことになっている', 'ことにしている', 'ようにしている', 'ことにした'], 0, '「ことになっている」表示按规定、安排「应该」做某事。'],
      ['彼は来る___言っていたのに、来なかった。', ['はず', 'べき', 'わけ', 'もの'], 0, '「はず」表示有依据的确定推断，「他说了要来的（却没来）」。'],
    ],
    C1: [
      ['せっかくの機会だから、___。', ['活用しない手はない', '活用する手はない', '活用しない手もない', '活用しないわけだ'], 0, '「～ない手はない」是惯用句，意为「没有不……的道理」，即应该充分利用。'],
      ['彼の努力は評価___。', ['されるべきだ', 'されるはずだ', 'するまい', 'しがちだ'], 0, '「べきだ」表示义务上的应当，「应该得到评价」。'],
      ['値段は高い___、品質は最高だ。', ['ものの', 'もので', 'ものを', 'ものだ'], 0, '「ものの」表示「虽然……但是」的让步关系。'],
    ],
  },
  ko: {
    A1: [
      ['저는 학생___.', ['이에요', '있어요', '해요', '가요'], 0, '名词谓语句「是学生」，名词收尾用「이에요」。'],
      ['이것은 책___.', ['이에요', '이고', '이랑', '이서'], 0, '「这是书」，名词 + 이에요 构成陈述句。'],
      ['저는 아침을 ___.', ['먹어요', '먹었어요', '안 먹어요', '먹고'], 0, '表示现在的习惯动作，用现在时「먹어요」。'],
    ],
    A2: [
      ['저는 2015년부터 여기 ___.', ['살았어요', '살아요', '살 거예요', '살았었어요'], 1, '「～부터」从过去持续到现在，用现在时「살아요」表示持续状态。'],
      ['한국어를 배우는 ___ 재미있어요.', ['것이', '줄이', '수가', '데가'], 0, '「-는 것」将动词名词化，「学韩语这件事很有趣」。'],
      ['비가 오면 집에 ___.', ['있을 거예요', '있었어요', '있어요', '있었을 거예요'], 0, '「-면」条件句，主句用将来时「-(으)ㄹ 거예요」。'],
    ],
    B1: [
      ['이 책은 1990년부터 많은 사람들에게 ___.', ['읽혔어요', '읽었어요', '읽혀 있어요', '읽히고 있어요'], 0, '「읽다」的被动形「읽히다」，书「被阅读」用被动语态。'],
      ['시간이 더 ___ 좋겠어요.', ['있으면', '있어도', '있는데', '있어서'], 0, '「-(으)면 좋겠다」表示愿望「要是……就好了」。'],
      ['그는 열심히 공부해서 시험에 ___.', ['합격했어요', '합격하겠어요', '합격할 거예요', '합격하고 있어요'], 0, '「-아서」表示原因导致的结果，用过去时陈述已完成的事实。'],
    ],
    B2: [
      ['그 문제는 ___ 생각해 볼 필요가 있어요.', ['신중하게', '신중하고', '신중해서', '신중한데'], 0, '副词「신중하게」修饰动词「생각하다」。'],
      ['그의 말은 ___ 모순이에요.', ['스스로', '서로', '자꾸', '이미'], 0, '「스스로（自己）모순」指自相矛盾。'],
      ['일찍 알았다면 그렇게 하지 ___.', ['않았을 거예요', '않았어요', '않을 거예요', '않아요'], 0, '对过去的假设：「-았/었더라면 … -았/었을 거예요」。'],
    ],
    C1: [
      ['___ 말씀이지만, 성함이 어떻게 되세요?', ['외람된', '대단한', '부당한', '지당한'], 0, '「외람되다（冒昧）」是正式谦辞，用于恭敬地提出请求或问题。'],
      ['그의 겸손은 칭찬할 만한 ___.', ['미덕이다', '미덕을', '미덕이', '미덕하다'], 0, '「-할 만한 + 名词」表示「值得……的」，此处作谓语用体词谓语形。'],
      ['겉보기엔 쉬워 보여도 실제로는 ___.', ['그렇지 않아요', '그래요', '그렇다고 해요', '그런가 봐요'], 0, '「-아/어 보여도」表示让步「看起来……但实际上并非如此」。'],
    ],
  },
};

// ---------- 听力练习 {title, script, questions:[{q, options, answer}]} ----------
export const LISTENING = {
  en: {
    A1: [
      {
        title: 'At the Café',
        script: 'Good morning! Welcome to Sunny Café. What would you like? I would like a coffee and a piece of bread, please. Sure. Anything else? No, thank you. That is all.',
        questions: [
          { q: 'Where are the speakers?', options: ['At a school', 'At a café', 'At a library', 'At a park'], answer: 1 },
          { q: 'What does the customer order?', options: ['Tea and bread', 'Coffee and bread', 'Coffee and cake', 'Juice and bread'], answer: 1 },
        ],
      },
      {
        title: 'My Day',
        script: "Hi, I'm Mike. I get up at seven every day. I go to school by bus. After school, I play football with my friends. I go to bed at ten.",
        questions: [
          { q: 'How does Mike go to school?', options: ['By bus', 'By bike', 'By car', 'On foot'], answer: 0 },
          { q: 'What does Mike do after school?', options: ['He reads books', 'He plays football', 'He watches TV', 'He sleeps'], answer: 1 },
        ],
      },
    ],
    A2: [
      {
        title: 'Weekend Plans',
        script: "Hey Lisa, do you have any plans for the weekend? Yes, I'm going to visit my grandmother on Saturday. That sounds nice. What about Sunday? I'll probably stay home and study for the English test.",
        questions: [
          { q: 'What will Lisa do on Saturday?', options: ['Study for a test', 'Visit her grandmother', 'Go shopping', 'Meet friends'], answer: 1 },
          { q: 'Why will Lisa stay home on Sunday?', options: ['She is tired', 'She will study for a test', 'She is sick', 'She will clean the house'], answer: 1 },
        ],
      },
      {
        title: 'At the Airport',
        script: 'Good afternoon. May I see your ticket and passport, please? Here you are. Thank you. You are flying to London at five thirty. Please go to Gate twelve. Boarding starts at four fifty.',
        questions: [
          { q: 'Where is the passenger going?', options: ['Paris', 'London', 'New York', 'Tokyo'], answer: 1 },
          { q: 'When does boarding start?', options: ['4:30', '4:50', '5:00', '5:30'], answer: 1 },
        ],
      },
    ],
    B1: [
      {
        title: 'A New Job',
        script: "So, tell me about your new job. It's great! I work as a designer in a small studio. The team is friendly, and I can learn a lot. The only problem is that it takes me an hour to get there by train.",
        questions: [
          { q: "What is the speaker's job?", options: ['A designer', 'A teacher', 'A driver', 'A manager'], answer: 0 },
          { q: 'What is the problem with the new job?', options: ['Low salary', 'Long commute', 'Strict boss', 'Boring work'], answer: 1 },
        ],
      },
      {
        title: 'Booking a Trip',
        script: "I'd like to book a trip to Kyoto in April. Good choice! April is cherry blossom season. Would you prefer a hotel near the station or in the old town? Near the station, please. It's more convenient for day trips.",
        questions: [
          { q: 'When is the trip?', options: ['In March', 'In April', 'In May', 'In June'], answer: 1 },
          { q: 'Why does the customer choose a hotel near the station?', options: ["It's cheaper", "It's quieter", "It's convenient for day trips", "It's newer"], answer: 2 },
        ],
      },
    ],
    B2: [
      {
        title: 'The Presentation',
        script: "Good morning, everyone. Today I'd like to talk about remote work. Our survey shows that sixty-eight percent of employees feel more productive at home. However, some managers worry about teamwork. We suggest a hybrid model — two days in the office and three days at home.",
        questions: [
          { q: 'What percentage of employees feel more productive at home?', options: ['58%', '68%', '78%', '86%'], answer: 1 },
          { q: 'What solution does the speaker suggest?', options: ['Fully remote work', 'Fully office work', 'A hybrid model', 'Longer working hours'], answer: 2 },
        ],
      },
      {
        title: 'Lost Luggage',
        script: "Excuse me, my suitcase didn't arrive on the flight from Paris. I'm sorry to hear that. Could you show me your baggage claim ticket, please? Here it is. We'll search for it and deliver it to your hotel by tomorrow evening at the latest.",
        questions: [
          { q: 'What is the problem?', options: ['A delayed flight', 'Missing luggage', 'A wrong ticket', 'A cancelled hotel'], answer: 1 },
          { q: 'When will the suitcase be delivered?', options: ['This evening', 'Tomorrow morning', 'By tomorrow evening', 'In two days'], answer: 2 },
        ],
      },
    ],
    C1: [
      {
        title: 'The Lecture',
        script: 'Let me begin with a paradox: the more information we have, the less clearly we seem to think. Recent research suggests that constant exposure to fragmented information may undermine our capacity for deep, sustained attention. If we wish to cultivate genuine insight, we must deliberately carve out time for uninterrupted reflection.',
        questions: [
          { q: 'What paradox does the speaker mention?', options: ['Less information, clearer thinking', 'More information, less clear thinking', 'Fast reading improves attention', 'Technology always helps learning'], answer: 1 },
          { q: 'What does the speaker recommend?', options: ['Reading faster', 'Multitasking', 'Uninterrupted reflection', 'Collecting more data'], answer: 2 },
        ],
      },
      {
        title: 'The Debate',
        script: 'My opponent claims the policy is unprecedented in scale. Yet history offers numerous precedents, from the New Deal to the post-war reconstruction. What distinguishes our era is not the magnitude of the challenge, but the unprecedented speed at which decisions must now be made.',
        questions: [
          { q: 'What does the speaker argue about the policy?', options: ['It is truly unprecedented', 'It has historical precedents', 'It is too small in scale', 'It was made too slowly'], answer: 1 },
          { q: 'What is unique about our era?', options: ['The scale of the challenge', 'The speed of decision-making', 'The lack of history', 'The reconstruction effort'], answer: 1 },
        ],
      },
    ],
  },
  ja: {
    A1: [
      {
        title: 'はじめまして',
        script: 'はじめまして。田中です。どうぞよろしくお願いします。私はアンナです。アンナさんは学生ですか。はい、そうです。',
        questions: [
          { q: 'アンナさんは学生ですか。', options: ['はい、そうです', 'いいえ、違います', 'わかりません', '学生じゃありません'], answer: 0 },
          { q: '田中さんは何と言いましたか。', options: ['おはようございます', 'はじめまして', 'さようなら', 'ありがとう'], answer: 1 },
        ],
      },
      {
        title: '学校の一日',
        script: '私は毎朝七時に起きます。八時に学校へ行きます。昼ごはんは学校で食べます。五時に家へ帰ります。',
        questions: [
          { q: '何時に起きますか。', options: ['六時', '七時', '八時', '五時'], answer: 1 },
          { q: '昼ごはんはどこで食べますか。', options: ['家で', '学校で', 'レストランで', '公園で'], answer: 1 },
        ],
      },
    ],
    A2: [
      {
        title: '週末の予定',
        script: '週末は何をしますか。土曜日は友達と映画を見ます。日曜日はうちでゆっくり休みます。',
        questions: [
          { q: '土曜日に何をしますか。', options: ['映画を見ます', '買い物します', '勉強します', 'うちで休みます'], answer: 0 },
          { q: '日曜日はどうしますか。', options: ['映画を見ます', 'うちで休みます', '旅行します', '働きます'], answer: 1 },
        ],
      },
      {
        title: 'レストランで',
        script: 'すみません、注文をお願いします。何になさいますか。ラーメンとお茶をお願いします。かしこまりました。',
        questions: [
          { q: '何を注文しましたか。', options: ['ラーメンとお茶', 'ラーメンとコーヒー', 'ご飯とお茶', 'パンとお茶'], answer: 0 },
          { q: '注文を取ったのはだれですか。', options: ['客', '店の人', '友達', '運転手'], answer: 1 },
        ],
      },
    ],
    B1: [
      {
        title: '面接',
        script: '将来の目標は何ですか。私は通訳になりたいです。そのために毎日二時間、中国語と英語を勉強しています。頑張ってください。',
        questions: [
          { q: 'この人は何になりたいですか。', options: ['通訳', '先生', '医者', 'エンジニア'], answer: 0 },
          { q: '毎日何時間勉強していますか。', options: ['一時間', '二時間', '三時間', '三十分'], answer: 1 },
        ],
      },
      {
        title: '道を聞く',
        script: 'すみません、駅はどこですか。この道をまっすぐ行って、二つ目の角を右に曲がってください。ありがとうございます。',
        questions: [
          { q: 'まずどうしますか。', options: ['まっすぐ行きます', '右に曲がります', '左に曲がります', 'わたります'], answer: 0 },
          { q: 'どこで曲がりますか。', options: ['一つ目の角', '二つ目の角', '三つ目の角', '駅の前'], answer: 1 },
        ],
      },
    ],
    B2: [
      {
        title: '会議で',
        script: '新製品の発売についてですが、来月の十日でよろしいでしょうか。少し難しいですね。準備に余裕を持たせたいので、二十日を提案します。では、二十日にしましょう。',
        questions: [
          { q: '最初の提案は何日でしたか。', options: ['十日', '十五日', '二十日', '二十五日'], answer: 0 },
          { q: '最終的に発売はいつですか。', options: ['十日', '二十日', '来週', '今月末'], answer: 1 },
        ],
      },
      {
        title: '悩みの相談',
        script: '最近、勉強が行き詰まってしまって。一息入れて、計画を見直してみたらどうでしょう。そうですね。焦らず続けることが大事ですね。',
        questions: [
          { q: '相談者の悩みは何ですか。', options: ['仕事が忙しい', '勉強が行き詰まった', '体調が悪い', '友達とのけんか'], answer: 1 },
          { q: 'アドバイスは何ですか。', options: ['休んで計画を見直す', 'もっと頑張る', 'やめる', '転職する'], answer: 0 },
        ],
      },
    ],
    C1: [
      {
        title: '講演',
        script: '学習における「綱渡り」という言葉があります。失敗の恐れと向き合いながらこそ、人は大きく成長するものです。安全な道だけを選んでいては、真の実力は身につきません。',
        questions: [
          { q: '講演者の主張は何ですか。', options: ['安全な道を選ぶべきだ', '失敗と向き合うことで成長する', '実力は必要ない', '綱渡りは危険だ'], answer: 1 },
          { q: '「真の実力」をつけるにはどうするべきですか。', options: ['失敗を恐れず挑戦する', '楽な道を選ぶ', '人と比べる', '十分休む'], answer: 0 },
        ],
      },
      {
        title: '討論',
        script: '相手の主張には齟齬があります。データを見れば一目瞭然ですが、賛成者は少数にとどまっています。それでも、議論を尽くす価値はあるはずです。',
        questions: [
          { q: '話し手は相手の主張をどう思っていますか。', options: ['正しいと思う', '矛盾があると思う', '面白いと思う', '賛成している'], answer: 1 },
          { q: '賛成者はどうですか。', options: ['多数いる', '少数にとどまっている', 'いない', '半分いる'], answer: 1 },
        ],
      },
    ],
  },
  ko: {
    A1: [
      {
        title: '처음 뵙겠습니다',
        script: '안녕하세요. 처음 뵙겠습니다. 저는 김민수입니다. 만나서 반갑습니다.',
        questions: [
          { q: '두 사람은 무슨 인사를 했어요?', options: ['안녕히 가세요', '처음 뵙겠습니다', '감사합니다', '죄송합니다'], answer: 1 },
          { q: '이름이 뭐예요?', options: ['김민수', '이민수', '박민수', '최민수'], answer: 0 },
        ],
      },
      {
        title: '하루 일과',
        script: '저는 매일 아침 일곱 시에 일어나요. 여덟 시에 학교에 가요. 점심은 학교에서 먹어요. 다섯 시에 집에 와요.',
        questions: [
          { q: '몇 시에 일어나요?', options: ['여섯 시', '일곱 시', '여덟 시', '다섯 시'], answer: 1 },
          { q: '점심은 어디서 먹어요?', options: ['집에서', '학교에서', '식당에서', '회사에서'], answer: 1 },
        ],
      },
    ],
    A2: [
      {
        title: '주말 계획',
        script: '주말에 뭐 해요? 토요일에 친구랑 영화를 봐요. 일요일에는 집에서 쉬어요.',
        questions: [
          { q: '토요일에 뭐 해요?', options: ['영화를 봐요', '쇼핑해요', '공부해요', '집에서 쉬어요'], answer: 0 },
          { q: '일요일에는 뭐 해요?', options: ['영화를 봐요', '집에서 쉬어요', '여행 가요', '일해요'], answer: 1 },
        ],
      },
      {
        title: '식당에서',
        script: '주문하시겠어요? 김치찌개하고 물 주세요. 네, 알겠습니다.',
        questions: [
          { q: '무엇을 주문했어요?', options: ['김치찌개랑 물', '비빔밥이랑 물', '김치찌개랑 콜라', '라면이랑 물'], answer: 0 },
          { q: '주문을 받은 사람은 누구예요?', options: ['손님', '직원', '친구', '요리사'], answer: 1 },
        ],
      },
    ],
    B1: [
      {
        title: '면접',
        script: '장래 목표가 뭐예요? 통역사가 되고 싶어요. 그래서 매일 두 시간씩 중국어와 영어를 공부해요. 열심히 하세요.',
        questions: [
          { q: '이 사람은 뭐가 되고 싶어요?', options: ['통역사', '선생님', '의사', '엔지니어'], answer: 0 },
          { q: '매일 몇 시간 공부해요?', options: ['한 시간', '두 시간', '세 시간', '삼십 분'], answer: 1 },
        ],
      },
      {
        title: '길 묻기',
        script: '실례합니다. 역이 어디예요? 이 길로 쭉 가서 두 번째 골목에서 오른쪽으로 가세요. 감사합니다.',
        questions: [
          { q: '먼저 어떻게 가요?', options: ['쭉 가요', '오른쪽으로 가요', '왼쪽으로 가요', '건너가요'], answer: 0 },
          { q: '어디서 오른쪽으로 가요?', options: ['첫 번째 골목', '두 번째 골목', '세 번째 골목', '역 앞'], answer: 1 },
        ],
      },
    ],
    B2: [
      {
        title: '회의에서',
        script: '신제품 출시는 다음 달 십 일이면 될까요? 조금 어렵네요. 준비에 여유를 두고 싶으니 이십 일을 제안합니다. 그럼, 이십 일로 합시다.',
        questions: [
          { q: '처음 제안은 며칠이었어요?', options: ['십 일', '십오 일', '이십 일', '이십오 일'], answer: 0 },
          { q: '결국 출시는 언제예요?', options: ['십 일', '이십 일', '다음 주', '이번 주'], answer: 1 },
        ],
      },
      {
        title: '고민 상담',
        script: '요즘 공부가 막혀서요. 잠깐 쉬면서 계획을 다시 세워 보는 건 어때요? 그러네요. 조급해하지 않고 계속하는 게 중요하죠.',
        questions: [
          { q: '상담자의 고민은 뭐예요?', options: ['일이 바빠요', '공부가 막혔어요', '몸이 안 좋아요', '친구랑 싸웠어요'], answer: 1 },
          { q: '조언은 뭐예요?', options: ['쉬면서 계획을 다시 세우다', '더 열심히 하다', '그만두다', '이직하다'], answer: 0 },
        ],
      },
    ],
    C1: [
      {
        title: '강연',
        script: "배움에 있어 '외길 걷기'보다 때로는 갈등을 겪는 것이 성장의 밑거름이 됩니다. 안전한 길만 택해서는 참된 실력을 갈고닦을 수 없습니다.",
        questions: [
          { q: '강연자의 주장은 무엇입니까?', options: ['안전한 길을 택해야 한다', '갈등을 겪으며 성장한다', '실력은 필요 없다', '외길이 최고다'], answer: 1 },
          { q: '참된 실력을 갖추려면 어떻게 해야 합니까?', options: ['도전을 두려워하지 않다', '쉬운 길을 택하다', '남과 비교하다', '충분히 쉬다'], answer: 0 },
        ],
      },
      {
        title: '토론',
        script: '상대 주장에는 모순이 있습니다. 자료를 보면 눈에 띄지만, 찬성자는 소수에 그치고 있습니다. 그래도 토론을 다 할 가치가 있습니다.',
        questions: [
          { q: '화자는 상대 주장을 어떻게 생각해요?', options: ['옳다고 생각한다', '모순이 있다고 생각한다', '재미있다고 생각한다', '찬성한다'], answer: 1 },
          { q: '찬성자는 어떻습니까?', options: ['많다', '소수에 그친다', '없다', '반반이다'], answer: 1 },
        ],
      },
    ],
  },
};

// ---------- 口语跟读 [sentence, reading, meaning, tip] ----------
export const SPEAKING = {
  en: {
    A1: [
      ['Hello, nice to meet you.', '', '你好，很高兴认识你。', '注意 meet you 的连读 /miːtʃuː/。'],
      ["My name is Anna. I'm from China.", '', '我叫安娜，来自中国。', 'name is 可连读为 /neɪmɪz/，保持句子节奏平稳。'],
      ['Thank you very much for your help.', '', '非常感谢你的帮助。', '重音落在 thank 和 help 上，其余轻读。'],
    ],
    A2: [
      ['Could you tell me where the station is?', '', '请问车站在哪里？', '疑问句语调在句尾上扬，where 引导的从句读降调。'],
      ["I'd like to book a table for two.", '', '我想预订一张两人桌。', "I'd like to 快速连读，突出 book 和 two。"],
      ['What do you usually do on weekends?', '', '你周末通常做什么？', 'usually /ˈjuːʒuəli/ 注意三个音节的均匀。'],
    ],
    B1: [
      ["I've been learning English for about three years.", '', '我学英语差不多三年了。', '现在完成进行时的节奏：重音在 learning 和 three years。'],
      ['In my opinion, learning a language opens new doors.', '', '在我看来，学语言能打开新世界的大门。', 'In my opinion 后稍作停顿，再抛出观点。'],
      ['Could you speak a little more slowly, please?', '', '请您说慢一点好吗？', '礼貌请求的语调要平缓，slowly 可稍作强调。'],
    ],
    B2: [
      ['If I had more time, I would definitely travel abroad.', '', '如果我有更多时间，我一定会去国外旅行。', '虚拟语气重读 would definitely，语气笃定。'],
      ["It really depends on how much effort you put in.", '', '这真的取决于你投入多少努力。', 'depends on 连读，重音落在 depends 和 effort。'],
      ["There's a significant difference between the two options.", '', '这两个选项之间有显著差异。', 'significant /sɪɡˈnɪfɪkənt/ 四个音节，重音在第二拍。'],
    ],
    C1: [
      ["Had it not been for your support, I wouldn't have come this far.", '', '若非你的支持，我不会走到今天。', '倒装虚拟句一气呵成，重音在 support 和 this far。'],
      ['What strikes me most is the sheer pace of change.', '', '最令我震撼的是变化之快。', 'strikes 和 sheer 需要强调，句尾降调收束。'],
      ['To be perfectly honest, I have mixed feelings about it.', '', '说实在的，我对此心情复杂。', '插入语 To be perfectly honest 语速可稍快带过。'],
    ],
  },
  ja: {
    A1: [
      ['はじめまして。よろしくお願いします。', 'はじめまして。よろしくおねがいします。', '初次见面，请多关照。', '「よろしくお願いします」是万能寒暄语，微微鞠躬说更自然。'],
      ['すみません、これはいくらですか。', 'すみません、これはいくらですか。', '请问，这个多少钱？', '「いくら」的「ら」可以拖长一点表示疑问。'],
      ['毎日、日本語を勉強しています。', 'まいにち、にほんごをべんきょうしています。', '我每天都在学习日语。', '「べんきょう」各音节等长，不要读成汉语的四声。'],
    ],
    A2: [
      ['週末は友達と映画を見に行きます。', 'しゅうまつはともだちとえいがをみにいきます。', '周末我和朋友去看电影。', '「見に行きます」读作「みにいきます」，注意に和い的连读。'],
      ['駅までの行き方を教えてください。', 'えきまでのいきかたをおしえてください。', '请告诉我去车站怎么走。', '「教えてください」语尾上扬一点更显礼貌。'],
      ['日本の文化にも興味があります。', 'にほんのぶんかにもきょうみがあります。', '我对日本文化也感兴趣。', '「興味（きょうみ）」重音在「きょ」上。'],
    ],
    B1: [
      ['将来は通訳になりたいと思っています。', 'しょうらいはつうやくになりたいとおもっています。', '我将来想成为口译员。', '「なりたい」的愿望语气要读出来，句尾沉稳收束。'],
      ['少しずつ日本語が上手になってきています。', 'すこしずつにほんごがじょうずになってきています。', '我的日语在一点点进步。', '「ずつ」要读得轻，体现「一点一点」的节奏感。'],
      ['日本語のニュースを聞いても、だいたいわかります。', 'にほんごのニュースをきいても、だいたいわかります。', '听日语新闻也大体能懂。', '「聞いても」的ても读降调，表示让步。'],
    ],
    B2: [
      ['この問題については、改めて検討すべきだと思います。', 'このもんだいについては、あらためてけんとうすべきだとおもいます。', '关于这个问题，我认为应该重新讨论。', '「改めて（あらためて）」是商务高频词，语速放缓显郑重。'],
      ['実は、その点については少し懸念があります。', 'じつは、そのてんについてはすこかけねんがあります。', '其实，对那一点我有些顾虑。', '「実は」之后稍作停顿，再说出顾虑，更符合表达习惯。'],
      ['ご迷惑をおかけして、誠に申し訳ございません。', 'ごめいわくをおかけて、まことにもうしわけございません。', '给您添麻烦了，实在非常抱歉。', '道歉句整体语调下沉，「誠に」加重体现诚意。'],
    ],
    C1: [
      ['それを踏まえた上で、改めて提案させていただきます。', 'それをふまえたうえで、あらめてていあんさせていただきます。', '在此基础上，请允许我再次提出方案。', '「踏まえた上で」是郑重的商务接续，注意节奏连贯。'],
      ['念には念を入れて、慎重に進めてまいります。', 'ねんにはねんをいれて、しんちょうにすすめてまいります。', '我们会倍加小心、慎重推进。', '「まいります」是谦让语，句尾要收得干净利落。'],
      ['ご多忙のところ恐れ入りますが、何卒ご検討のほどよろしくお願いいたします。', 'ごたぼうのところおそれいりますが、なんぞくごけんとうのほどよろしくおねがいいたします。', '百忙之中打扰您了，恳请您予以考虑。', '长句按「恐れ入りますが」「何卒」分节，保持沉稳的敬语节奏。'],
    ],
  },
  ko: {
    A1: [
      ['안녕하세요. 만나서 반가워요.', 'annyeonghaseyo. mannaseo bangawoyo.', '你好，很高兴见到你。', '首句的 세요 要轻柔收尾，句尾 반가워요 上扬显得亲切。'],
      ['이것은 얼마예요?', 'igeoseun eolmayeyo?', '这个多少钱？', '疑问句尾语调略上扬，얼마 重读。'],
      ['저는 매일 한국어를 공부해요.', 'jeoneun maeil hangugeoreul gongbuhaeyo.', '我每天学韩语。', '注意 는/를 的助词要轻读，不要吞掉。'],
    ],
    A2: [
      ['주말에 친구랑 영화 보러 갈 거예요.', 'jumare chingurang yeonghwa boreo gal geoyeyo.', '周末我要和朋友去看电影。', '「랑」「러」连读自然过渡，重音落在 갈 거예요。'],
      ['지하철역이 어디에 있는지 가르쳐 주세요.', 'jihacheolyeogi eodie inneunji gareuchyeo juseyo.', '请告诉我地铁站在哪里。', '주세요 是万能请求句尾，语调下沉显得礼貌。'],
      ['한국 음식을 정말 좋아해요.', 'hanguk eumsigeul jeongmal joahaeyo.', '我真的很喜欢韩国料理。', '정말 稍作强调，表达「真的」。'],
    ],
    B1: [
      ['저는 통역사가 되고 싶어서 열심히 공부하고 있어요.', 'jeoneun tongyeoksa ga doeigo sipeoseo yeolsimhi gongbuhago isseoyo.', '我想成为口译员，所以正在努力学习。', '열심히 的双收音 심 要读准，句子保持平稳节奏。'],
      ['한국 드라마를 보면 한국어 실력이 늘어요.', 'hanguk deuramareul bomyeon hangugeo silryeogi neureoyo.', '看韩剧能提高韩语水平。', '보면…늘어요 的条件-结果结构要连贯。'],
      ['천천히 말씀해 주시겠어요?', 'cheoncheonhi malsseumhae jusigesseoyo?', '请您说得慢一点好吗？', '敬语 주시겠어요 语调上扬，礼貌请求。'],
    ],
    B2: [
      ['이 문제에 대해서는 좀 더 신중하게 생각해 봐야겠어요.', 'i munje-e daehaeseoneun jom deo sinjunghage saenggakhae bwayagesseoyo.', '这个问题我需要再慎重地考虑一下。', '신중하게 重读，体现「慎重」的态度。'],
      ['솔직히 말씀드리면 저도 확신이 없어요.', 'soljiki malsseumdeurimyeon jeodo hwaksini eopseoyo.', '说实话，我也没有把握。', '솔직히 之后微微停顿，再坦诚地说出后文。'],
      ['두 가지 선택지 사이에 큰 차이가 있어요.', 'du gaji seontaeksi saie keun chaiga isseoyo.', '两个选项之间有很大差异。', '큰 차이가 双重强调，突出「差异大」。'],
    ],
    C1: [
      ['이 점을 감안하셔서 다시 한번 검토해 주시기 바랍니다.', 'i jeomeul gamanhasyeo dasi hanbeon geomtohae jusigi baramnida.', '考虑到这一点，恳请您再次审核。', '바랍니다 是正式请求句尾，语调沉稳庄重。'],
      ['확신이 서지 않는 부분은 여쭤봐도 될까요?', 'hwaksini seoji anhneun bubuneun yeojjyeobwado doelkkayo?', '没有把握的部分可以请教您吗？', '여쭤봐도 될까요 是谦恭的请求，句尾轻扬。'],
      ['바쁘신 와중에 죄송합니다만, 부디 검토해 주시면 감사하겠습니다.', 'bappeusin wajunge joesonghamnida man, judi geomtohae jusimyeon gamsahagetsseumnida.', '百忙之中打扰您了，如蒙审阅不胜感激。', '죄송합니다만 后停顿，감사하겠습니다 庄重收尾。'],
    ],
  },
};

// ---------- 徽章 ----------
export const BADGES = [
  ['first_step', '初来乍到', 'Sparkles', '完成注册，开启语言之旅', 1],
  ['first_lesson', '学习启航', 'BookOpen', '完成第一节课', 2],
  ['vocab_50', '单词新秀', 'Layers', '掌握 50 个单词', 3],
  ['vocab_200', '词汇大师', 'BookMarked', '掌握 200 个单词', 4],
  ['streak_3', '三日之约', 'Flame', '连续学习 3 天', 5],
  ['streak_7', '七日坚持', 'FlameKindling', '连续学习 7 天', 6],
  ['xp_500', '经验积累', 'Star', '累计获得 500 XP', 7],
  ['xp_2000', '千锤百炼', 'Medal', '累计获得 2000 XP', 8],
  ['all_module', '全能选手', 'Dumbbell', '练过全部四种学习模块', 9],
  ['perfect_run', '十全十美', 'Target', '单次练习正确率 100%', 10],
  ['social_star', '社交之星', 'MessageCircle', '发布第一条社区动态', 11],
  ['popular_star', '人气之星', 'Heart', '获得 10 个赞', 12],
];

// ---------- 社区种子用户与动态 ----------
export const BOT_USERS = [
  ['小雨学日语', 348, 'N2 备考中，目标是明年七月'],
  ['Kevin_English', 14, 'English teacher & lifelong learner'],
  ['韩语冲鸭', 262, 'TOPIK 4 → 6 冲刺'],
  ['LinguaFan', 122, '三语同时学，痛并快乐着'],
  ['樱花日语社', 348, '分享日语学习日常'],
  ['首尔夜跑者', 262, '白天学韩语，晚上跑步'],
  ['GrammarGeek', 45, '语法是语言的骨架'],
  ['多语少年', 200, '语言是看世界的窗口'],
];

export const BOT_POSTS = [
  ['Day 47 打卡！今天在语法模块练了「ことになっている」，原来「规定如此」和「自己决定」的表达完全不同，差点在对话里用错……一起来区分！', 'ja', 12],
  ['自学的第 100 天：从只会 あいうえお，到能听懂动漫一半的台词。坚持真的有用，共勉！', 'ja', 34],
  ['求教：韩语「-(으)ㄹ 거예요」和「-겠어요」到底差在哪？感觉都能表示将来……', 'ko', 9],
  ['分享一个背单词的土办法：把例句抄在便利贴上贴满房间，三个月词汇量翻倍。词汇模块的间隔重复算法确实顶用。', 'all', 28],
  ['今天听力模块第一次满分！B2 的「Lost Luggage」听了三遍才全对，但成就感爆棚！', 'en', 19],
  ['英语 B2 的倒装好难……Rarely 开头要倒装这种规则到底是谁发明的哈哈，不过 rally 起来，刷完这关！', 'en', 15],
  ['感谢平台！去东京自由行全程无障碍沟通，药妆店小姐姐还夸我发音标准。口语跟读模块的相似度打分太有用了。', 'ja', 41],
  ['有人想组队学韩语吗？每天互相打卡监督，我们已经坚持 21 天了，评论区报名！', 'ko', 23],
];

export const BOT_COMMENTS = [
  [4, 1, '便利贴大法好！我也试试！'],
  [4, 3, '间隔重复确实科学，Anki 党狂喜'],
  [1, 4, '「ことにしている」是自己决定养成习惯，刚好一起记！'],
  [7, 3, '求分享行程攻略！'],
  [7, 1, '满分羡慕，我听力还在 A2 挣扎'],
  [6, 4, '倒装句刷多了就有语感了，加油！'],
  [8, 5, '加我一个！TOPIK 3 水平'],
  [8, 7, '组队 +1，互相监督效率翻倍'],
  [2, 6, '100 天太厉害了，向你看齐！'],
  [3, 7, '-(으)ㄹ 거예요 偏客观将然，-겠어요 带主观意志和推测，个人理解'],
];

export { LEVEL_INFO };

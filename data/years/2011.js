window.KAOYAN_DATA = window.KAOYAN_DATA || {};

window.KAOYAN_DATA[2011] = {
  year: 2011,
  title: '2011年考研英语一',
  passages: [
    {
      id: '2011-text-1',
      indexLabel: '第一篇',
      title: '纽约爱乐任命新总监与古典音乐会危机',
      topicTag: '文化与媒体',
      sourceInfo: '选自美国古典音乐评论文章，借纽约爱乐乐团任命艾伦为音乐总监一事，剖析传统古典音乐会面临的录音冲击与转型难题',
      overview: {
        mainIdea: '文章从纽约爱乐乐团2009年出人意料地任命知名度不高的艾伦为新任音乐总监谈起，指出乐评界看似热烈的赞誉实则暗含保留；继而由个人观感切入，揭示廉价且高质量的经典录音正在引发传统古典音乐会的生存危机，最终指出乐团若想突围，不能仅靠扩展曲目，还必须重塑与新观众的关系。',
        authorAttitude: '作者对艾伦的指挥水平持保留与审慎态度（I have no idea whether Gilbert is a great conductor or even a good one），对传统古典音乐会的处境则清醒而冷静，认为唯有改变乐团与新观众之间的关系才能摆脱危机。',
        examTips: '全文以“新闻事件—保留评价—危机实质—应对之道”递进。注意第二段faint praise的讽刺意味、第三段author对CD与iTunes的偏爱，以及第四段对recordings优势的三大概括（廉价、随处可得、艺术水准往往更高且可随时随地欣赏），这些都是细节题与推断题的高频考点。',
        structureFlow: [
          { para: '第一段', label: '引出任命新闻', detail: '纽约爱乐乐团于2009年突然宣布聘请艾伦为下任音乐总监，引发古典乐界热议与表面热烈反响。' },
          { para: '第二段', label: '揭示评价保留', detail: '艾伦知名度相对有限，乐评人汤马西尼的称赞与马勒、布列兹等前辈相比显得像是委婉的贬低。' },
          { para: '第三段', label: '提出个人感受', detail: '作者坦言不知艾伦水平如何，并指出如今只需借助CD架或iTunes下载即可聆听精彩管弦乐。' },
          { para: '第四段', label: '点明行业危机', detail: '忠实乐迷误解了问题核心；古典演奏家不仅面临其他艺术门类竞争，更受20世纪伟大录音的冲击，传统音乐会陷入危机。' },
          { para: '第五段', label: '探讨破局方向', detail: '演奏新曲目或许是一种回应，但仅靠扩大曲目库远远不够，乐团必须首先改变与新观众的关系。' }
        ]
      },
      paragraphs: [
        {
          id: 't1-p1',
          label: '第一段',
          summary: '介绍纽约爱乐任命新音乐总监引发的反响',
          sentences: [
            {
              id: 't1-p1-s1',
              en: 'The decision of the New York Philharmonic to hire Alan Gilbert as its next music director has been the talk of the classical-music world ever since the sudden announcement of his appointment in 2009.',
              segments: [
                { text: 'The decision ', role: 'main' },
                { text: 'of the New York Philharmonic to hire Alan Gilbert as its next music director ', role: 'modifier' },
                { text: 'has been the talk of the classical-music world', role: 'main' },
                { text: ' ', role: 'normal' },
                { text: 'ever since the sudden announcement of his appointment in 2009.', role: 'modifier' }
              ],
              zh: '自2009年突然宣布艾伦的任命以来，纽约爱乐乐团聘请他担任下一任音乐总监的决定一直是古典音乐界的热议话题。',
              isLongSentence: true,
              note: 'the talk of意为“……的热门话题”。主语The decision后面带了长串定语，一直到has been才出现谓语动词。',
              analysis: {
                patternName: '长主语隔开主谓与时间状语',
                backboneEn: 'The decision has been the talk of the classical-music world.',
                backboneZh: '这一决定一直是古典音乐界的热议话题。',
                breakdown: [
                  { chunk: 'of the New York Philharmonic to hire Alan Gilbert as its next music director', roleLabel: '后置定语', explanation: '说明decision的发出方和具体内容，读时打包理解为“纽约爱乐聘请艾伦为下任音乐总监的决定”。' },
                  { chunk: 'has been the talk of the classical-music world', roleLabel: '谓语与表语', explanation: '现在完成时强调热议从过去持续到现在。' },
                  { chunk: 'ever since the sudden announcement of his appointment in 2009', roleLabel: '时间状语', explanation: '交代事件引发热议的起始时间点。' }
                ],
                translationTip: '英文把时间状语ever since放在句末，译成中文时可提前到句首，使句子重心落在“热议话题”上。',
                examPoint: '首句常交代核心事件与背景，sudden与appointment暗示该任命在业内并非人人预料之内。'
              }
            },
            {
              id: 't1-p1-s2',
              en: 'For the most part, the response has been favorable, to say the least.',
              segments: [
                { text: 'For the most part, ', role: 'modifier' },
                { text: 'the response has been favorable', role: 'main' },
                { text: ', ', role: 'normal' },
                { text: 'to say the least.', role: 'modifier' }
              ],
              zh: '在很大程度上，外界的反应至少可以说是积极的。',
              isLongSentence: false,
              note: 'to say the least意为“至少可以这么说、退一步说”，常见插入语，语气上其实略留余地。'
            },
            {
              id: 't1-p1-s3',
              en: '"Hooray! At last!" wrote Anthony Tommasini, a sober-sided classical-music critic.',
              segments: [
                { text: '"Hooray! At last!" ', role: 'modifier' },
                { text: 'wrote Anthony Tommasini', role: 'main' },
                { text: ', ', role: 'normal' },
                { text: 'a sober-sided classical-music critic.', role: 'modifier' }
              ],
              zh: '一贯沉稳严肃的古典音乐评论家安东尼写道：“好极了！终于等到这一天了！”',
              isLongSentence: false,
              note: '直接引语前置引起全部倒装。sober-sided指“严肃稳重的、不苟言笑的”，与他激动的话语形成反差。'
            }
          ]
        },
        {
          id: 't1-p2',
          label: '第二段',
          summary: '指出任命出人意料，乐评人的赞誉实则有所保留',
          sentences: [
            {
              id: 't1-p2-s1',
              en: 'One of the reasons why the appointment came as such a surprise, however, is that Gilbert is comparatively little known.',
              segments: [
                { text: 'One of the reasons ', role: 'main' },
                { text: 'why the appointment came as such a surprise', role: 'clause' },
                { text: ', ', role: 'normal' },
                { text: 'however, ', role: 'connector' },
                { text: 'is ', role: 'main' },
                { text: 'that Gilbert is comparatively little known.', role: 'clause' }
              ],
              zh: '然而，这一任命之所以如此出人意料，原因之一在于艾伦的知名度相对较低。',
              isLongSentence: false,
              note: 'however插入句中转折，定语从句why...修饰reasons，表语从句that...说明原因内容。'
            },
            {
              id: 't1-p2-s2',
              en: 'Even Tommasini, who had advocated Gilbert\'s appointment in the Times, calls him "an unpretentious musician with no air of the formidable conductor about him."',
              segments: [
                { text: 'Even Tommasini, ', role: 'main' },
                { text: 'who had advocated Gilbert\'s appointment in the Times', role: 'clause' },
                { text: ', ', role: 'normal' },
                { text: 'calls him "an unpretentious musician with no air of the formidable conductor about him."', role: 'main' }
              ],
              zh: '就连曾在《纽约时报》上力挺艾伦出任的汤马西尼，也称他是“一位谦逊朴实的音乐家，身上毫无令人敬畏的指挥大师派头”。',
              isLongSentence: false,
              note: 'unpretentious意为“不张扬的、朴实的”；air作名词常表“派头、神态”；formidable在此指“令人敬畏的、气场强大的”。'
            },
            {
              id: 't1-p2-s3',
              en: 'As a description of the next music director of an orchestra that has hitherto been led by musicians like Gustav Mahler and Pierre Boulez, that seems likely to have struck at least some Times readers as faint praise.',
              segments: [
                { text: 'As a description of the next music director of an orchestra ', role: 'modifier' },
                { text: 'that has hitherto been led by musicians like Gustav Mahler and Pierre Boulez', role: 'clause' },
                { text: ', ', role: 'normal' },
                { text: 'that seems likely to have struck at least some Times readers as faint praise.', role: 'main' }
              ],
              zh: '作为对一个历来由古斯塔夫等大师和皮埃尔等人执掌的乐团下任音乐总监的评价，这番话在至少部分《纽约时报》读者看来，恐怕像是勉强的恭维。',
              isLongSentence: true,
              note: 'strike someone as意为“给某人留下某种印象”；faint praise指“微弱的赞美、明褒暗贬”。',
              analysis: {
                patternName: '长介词短语前置与定语从句嵌套',
                backboneEn: 'That seems likely to have struck readers as faint praise.',
                backboneZh: '那番话很可能给读者留下了勉强恭维的印象。',
                breakdown: [
                  { chunk: 'As a description of the next music director of an orchestra', roleLabel: '身份状语', explanation: '前置设定评价的背景语境，强调纽约爱乐这一职位的分量。' },
                  { chunk: 'that has hitherto been led by musicians like Gustav Mahler and Pierre Boulez', roleLabel: '定语从句', explanation: '修饰orchestra，列举两位历史级大师，突出今昔反差。' },
                  { chunk: 'that seems likely to have struck at least some Times readers as faint praise', roleLabel: '主句', explanation: '主语that指代前一句汤马西尼的原话，to have struck为不定式完成式表推测过去已发生的感受。' }
                ],
                translationTip: '先译前置的身份背景与两位前辈大师的修饰语，再译主句“那番话在部分读者看来……”。',
                examPoint: 'faint praise是经典语义题考点，指表面称赞实则缺乏真正热忱或暗示实力不足。'
              }
            }
          ]
        },
        {
          id: 't1-p3',
          label: '第三段',
          summary: '作者以个人听歌习惯说明现场演出的可替代性',
          sentences: [
            {
              id: 't1-p3-s1',
              en: 'For my part, I have no idea whether Gilbert is a great conductor or even a good one.',
              segments: [
                { text: 'For my part, ', role: 'modifier' },
                { text: 'I have no idea ', role: 'main' },
                { text: 'whether Gilbert is a great conductor or even a good one.', role: 'clause' }
              ],
              zh: '就我而言，我并不知道艾伦是一位伟大的指挥家，甚至不知道他是否算得上一位优秀的指挥家。',
              isLongSentence: false,
              note: 'For my part意为“就我个人而言”，引出作者主观视角。whether引导同位语从句解释idea的具体内容。'
            },
            {
              id: 't1-p3-s2',
              en: 'To be sure, he performs an impressive variety of interesting compositions, but it is not necessary for me to visit Avery Fisher Hall, or anywhere else, to hear interesting orchestral music.',
              segments: [
                { text: 'To be sure, ', role: 'connector' },
                { text: 'he performs an impressive variety of interesting compositions', role: 'main' },
                { text: ', ', role: 'normal' },
                { text: 'but ', role: 'connector' },
                { text: 'it is not necessary for me to visit Avery Fisher Hall', role: 'main' },
                { text: ', or anywhere else, ', role: 'modifier' },
                { text: 'to hear interesting orchestral music.', role: 'modifier' }
              ],
              zh: '诚然，他演奏的曲目丰富多样、引人入胜，但我并无必要亲自前往艾弗里大厅或其他任何地方去聆听精彩的管弦乐。',
              isLongSentence: false,
              note: 'To be sure引导让步，后接but转折直陈核心观点。composition在此指“音乐作品、乐曲”。'
            },
            {
              id: 't1-p3-s3',
              en: 'All I have to do is to go to my CD shelf, or boot up my computer and download still more recorded music from iTunes.',
              segments: [
                { text: 'All ', role: 'main' },
                { text: 'I have to do ', role: 'clause' },
                { text: 'is to go to my CD shelf, or boot up my computer and download still more recorded music from iTunes.', role: 'main' }
              ],
              zh: '我所要做的不过是走到CD架旁，或者打开电脑，从iTunes上再多下载些录音音乐。',
              isLongSentence: false,
              note: 'boot up指“启动电脑”；still放在比较级more前表程度加强，意为“还要更多”。'
            }
          ]
        },
        {
          id: 't1-p4',
          label: '第四段',
          summary: '阐明优质廉价录音引发了传统古典音乐会的危机',
          sentences: [
            {
              id: 't1-p4-s1',
              en: 'Devoted concertgoers who reply that recordings are no substitute for live performance are missing the point.',
              segments: [
                { text: 'Devoted concertgoers ', role: 'main' },
                { text: 'who reply that recordings are no substitute for live performance ', role: 'clause' },
                { text: 'are missing the point.', role: 'main' }
              ],
              zh: '那些反驳说录音无法替代现场演出的忠实乐迷，并没有抓住问题的关键。',
              isLongSentence: false,
              note: 'no substitute for意为“无法替代……”；miss the point意为“没抓到重点、误解要害”。'
            },
            {
              id: 't1-p4-s2',
              en: 'For the time, attention, and money of the art-loving public, classical instrumentalists must compete not only with opera houses, dance troupes, theater companies, and museums, but also with the recorded performances of the great classical musicians of the 20th century.',
              segments: [
                { text: 'For the time, attention, and money of the art-loving public, ', role: 'modifier' },
                { text: 'classical instrumentalists must compete ', role: 'main' },
                { text: 'not only with opera houses, dance troupes, theater companies, and museums, but also with the recorded performances of the great classical musicians of the 20th century.', role: 'modifier' }
              ],
              zh: '为了争夺热爱艺术的公众的时间、注意力和金钱，古典乐器演奏家不仅要与歌剧院、舞团、剧团和博物馆竞争，还要与20世纪伟大古典音乐家留下的录音演出竞争。',
              isLongSentence: true,
              note: 'not only...but also...引出两类竞争对手，重点落在后者“20世纪伟大音乐家的录音演出”。',
              analysis: {
                patternName: '目的状语前置与并列介词结构',
                backboneEn: 'Classical instrumentalists must compete not only with live venues, but also with recorded performances.',
                backboneZh: '古典演奏家不仅要与现场艺术机构竞争，还要与录音演出竞争。',
                breakdown: [
                  { chunk: 'For the time, attention, and money of the art-loving public', roleLabel: '目的状语', explanation: '前置阐明竞争所争夺的三项有限资源。' },
                  { chunk: 'not only with opera houses, dance troupes, theater companies, and museums', roleLabel: '第一竞争对象', explanation: '列举各类现场艺术与文化机构，属传统竞争。' },
                  { chunk: 'but also with the recorded performances of the great classical musicians of the 20th century', roleLabel: '核心竞争对象', explanation: '递进引出文章真正强调的新对手：大师级录音作品。' }
                ],
                translationTip: '按中文逻辑先译“为了争夺……”，再译主干与“不仅……而且……”的两个并列对象，层次分明。',
                examPoint: 'compete with揭示古典音乐会的现实困境，注意与前句no substitute for形成辩证呼应。'
              }
            },
            {
              id: 't1-p4-s3',
              en: 'These recordings are cheap, available everywhere, and very often much higher in artistic quality than today\'s live performances; moreover, they can be "consumed" at a time and place of the listener\'s choosing.',
              segments: [
                { text: 'These recordings are cheap, available everywhere, and very often much higher in artistic quality than today\'s live performances', role: 'main' },
                { text: '; ', role: 'normal' },
                { text: 'moreover, ', role: 'connector' },
                { text: 'they can be "consumed" at a time and place of the listener\'s choosing.', role: 'main' }
              ],
              zh: '这些录音价格低廉、随处可得，而且在艺术水准上往往远高于如今的现场演出；此外，听众还可以在自己选定的时间和地点“享用”它们。',
              isLongSentence: true,
              note: '分号前后递进罗列录音的四大优势：廉价、便携易得、品质更高、时空自由。consumed加引号体现文化产品的消费属性。',
              analysis: {
                patternName: '分号并列复合句与多重表语',
                backboneEn: 'These recordings are cheap, available, and higher in quality; they can be consumed anytime and anywhere.',
                backboneZh: '这些录音廉价、易得且水准更高；还能随时随地被消费。',
                breakdown: [
                  { chunk: 'cheap, available everywhere, and very often much higher in artistic quality than today\'s live performances', roleLabel: '并列表语', explanation: '三个层层推进的形容词短语，从成本、便利性到艺术品质全面对比现场演出。' },
                  { chunk: 'at a time and place of the listener\'s choosing', roleLabel: '时空状语', explanation: 'of the listener\'s choosing相当于that the listener chooses，强调主动权完全在听众手中。' }
                ],
                translationTip: '把of the listener\'s choosing意译为“由听众自由选定的”，句意更地道流畅。',
                examPoint: '细节题常把这四条优势做同义改写，或设置与“现场演出更便宜”相反的干扰项。'
              }
            },
            {
              id: 't1-p4-s4',
              en: 'The widespread availability of such recordings has thus brought about a crisis in the institution of the traditional classical concert.',
              segments: [
                { text: 'The widespread availability of such recordings ', role: 'main' },
                { text: 'has ', role: 'main' },
                { text: 'thus ', role: 'connector' },
                { text: 'brought about a crisis in the institution of the traditional classical concert.', role: 'main' }
              ],
              zh: '因此，这类录音的广泛普及给传统古典音乐会这一机制带来了危机。',
              isLongSentence: false,
              note: 'thus收束全段因果链。institution在此不是具体“机构”，而是指“长期形成的制度、传统形式”。'
            }
          ]
        },
        {
          id: 't1-p5',
          label: '第五段',
          summary: '提出仅扩大曲目不够，必须重塑与新观众的关系',
          sentences: [
            {
              id: 't1-p5-s1',
              en: 'One possible response is for classical performers to program attractive new music that is not yet available on record.',
              segments: [
                { text: 'One possible response is for classical performers to program attractive new music', role: 'main' },
                { text: ' ', role: 'normal' },
                { text: 'that is not yet available on record.', role: 'clause' }
              ],
              zh: '一种可能的应对方式是让古典演奏家编排尚未录制发行的、富有吸引力的新曲目。',
              isLongSentence: false,
              note: 'program此处作动词，意为“编排演出节目、列入曲目单”，是艺术语境典型熟词僻义。'
            },
            {
              id: 't1-p5-s2',
              en: 'Gilbert\'s own interest in new music has been widely noted: Alex Ross, a classical-music critic, has described him as a man who is capable of turning the Philharmonic into "a markedly different, more vibrant organization."',
              segments: [
                { text: 'Gilbert\'s own interest in new music has been widely noted', role: 'main' },
                { text: ': ', role: 'normal' },
                { text: 'Alex Ross, ', role: 'main' },
                { text: 'a classical-music critic, ', role: 'modifier' },
                { text: 'has described him as a man ', role: 'main' },
                { text: 'who is capable of turning the Philharmonic into "a markedly different, more vibrant organization."', role: 'clause' }
              ],
              zh: '艾伦本人对新音乐的兴趣广受关注：古典音乐评论家亚历克斯曾称他能够把纽约爱乐乐团打造成“一个截然不同、更具活力的团体”。',
              isLongSentence: true,
              note: '冒号后举例佐证前句。describe...as...意为“把……形容为……”；vibrant意为“充满活力的”。',
              analysis: {
                patternName: '冒号解释与同位语加定语从句',
                backboneEn: 'Gilbert\'s interest has been noted: Alex Ross has described him as a man.',
                backboneZh: '艾伦的兴趣广受关注：亚历克斯将他形容为一个那样的人。',
                breakdown: [
                  { chunk: 'a classical-music critic', roleLabel: '同位语', explanation: '补充说明Alex Ross的职业身份，增强引述权威性。' },
                  { chunk: 'who is capable of turning the Philharmonic into "a markedly different, more vibrant organization."', roleLabel: '定语从句', explanation: '修饰a man，交代人们期待艾伦带来的变革方向。' }
                ],
                translationTip: '冒号后顺译为完整句子，把定语从句中turn...into...译作“把……打造成……”。',
                examPoint: '注意这是评论家亚历克斯的评价，下一句作者便用But转折追问这一“不同”的本质究竟是什么。'
              }
            },
            {
              id: 't1-p5-s3',
              en: 'But what will be the nature of that difference?',
              segments: [
                { text: 'But ', role: 'connector' },
                { text: 'what will be the nature of that difference?', role: 'main' }
              ],
              zh: '但这种“不同”的本质究竟会是什么呢？',
              isLongSentence: false,
              note: '短促设问句制造转折，把讨论从“新曲目”拉向更深层的“乐团与观众关系”。'
            },
            {
              id: 't1-p5-s4',
              en: 'Merely expanding the orchestra\'s repertoire will not be enough.',
              segments: [
                { text: 'Merely expanding the orchestra\'s repertoire ', role: 'main' },
                { text: 'will not be enough.', role: 'main' }
              ],
              zh: '仅仅扩大乐团的保留曲目库是不够的。',
              isLongSentence: false,
              note: '动名词短语作主语。repertoire指“全部可演奏的曲目、保留剧目”。'
            },
            {
              id: 't1-p5-s5',
              en: 'If Gilbert and the Philharmonic are to succeed, they must first change the relationship between America\'s oldest orchestra and the new audience it hopes to attract.',
              segments: [
                { text: 'If Gilbert and the Philharmonic are to succeed, ', role: 'clause' },
                { text: 'they must first change the relationship ', role: 'main' },
                { text: 'between America\'s oldest orchestra and the new audience ', role: 'modifier' },
                { text: 'it hopes to attract.', role: 'clause' }
              ],
              zh: '如果艾伦和纽约爱乐乐团想要取得成功，他们必须首先改变这支美国最古老乐团与其希望吸引的新观众之间的关系。',
              isLongSentence: false,
              note: 'be to succeed表“意图、目的”。it hopes to attract为省略关系代词的定语从句，修饰the new audience。'
            }
          ]
        }
      ],
      vocab: [
        { id: '2011-t1-appointment', word: 'appointment', ipa: '/əˈpɔɪntmənt/', pos: '名词', meaning: '任命，委任；约定', contextNote: '本文中指正式的职务任命，而非日常“约会”', collocation: 'announce an appointment（宣布任命）' },
        { id: '2011-t1-favorable', word: 'favorable', ipa: '/ˈfeɪvərəbəl/', pos: '形容词', meaning: '赞许的，有利的，积极的', contextNote: '阅读态度题高频正向词，对应反义词unfavorable或hostile', collocation: 'favorable response（积极反响）' },
        { id: '2011-t1-advocate', word: 'advocate', ipa: '/ˈædvəkeɪt/', pos: '动词/名词', meaning: '提倡，力挺，拥护；倡导者', contextNote: '作动词与作名词时词尾元音读音略有区别', collocation: 'advocate an appointment（支持某项任命）' },
        { id: '2011-t1-unpretentious', word: 'unpretentious', ipa: '/ˌʌnprɪˈtenʃəs/', pos: '形容词', meaning: '朴实的，不张扬的，谦逊的', contextNote: '词根pretend表“炫耀/伪装”，加否定前缀表示平实无架子', collocation: 'an unpretentious musician（谦逊朴实的音乐家）' },
        { id: '2011-t1-formidable', word: 'formidable', ipa: '/ˈfɔːmɪdəbəl/', pos: '形容词', meaning: '令人敬畏的，气场强大的；难对付的', contextNote: '此处修饰指挥家，偏向有威严感、不容小觑', collocation: 'a formidable conductor（令人敬畏的指挥家）' },
        { id: '2011-t1-hitherto', word: 'hitherto', ipa: '/ˌhɪðəˈtuː/', pos: '副词', meaning: '迄今为止，直到那时', contextNote: '正式书面词，常与完成时连用，等价于so far或until now', collocation: 'hitherto been led by（历来由……执掌）' },
        { id: '2011-t1-faint', word: 'faint', ipa: '/feɪnt/', pos: '形容词', meaning: '微弱的，勉强的，隐约的', contextNote: 'faint praise是英语惯用表达，暗示表面赞扬实则保留', collocation: 'faint praise（勉强的恭维）' },
        { id: '2011-t1-substitute', word: 'substitute', ipa: '/ˈsʌbstɪtjuːt/', pos: '名词/动词', meaning: '替代品；代替', contextNote: '常与介词for搭配，no substitute for意为“不可替代”', collocation: 'no substitute for live performance（无法替代现场演出）' },
        { id: '2011-t1-institution', word: 'institution', ipa: '/ˌɪnstɪˈtjuːʃən/', pos: '名词', meaning: '制度，传统机制；机构', contextNote: '高频熟词僻义，本文中指传统古典音乐会这一既有机制', collocation: 'the institution of the concert（音乐会这一传统形式）' },
        { id: '2011-t1-program', word: 'program', ipa: '/ˈprəʊɡræm/', pos: '动词', meaning: '编排演出曲目，安排节目', contextNote: '名词“节目/程序”作动词时的文艺领域常用义', collocation: 'program attractive new music（编排有吸引力的新曲目）' },
        { id: '2011-t1-vibrant', word: 'vibrant', ipa: '/ˈvaɪbrənt/', pos: '形容词', meaning: '充满活力的，生机勃勃的', contextNote: '写作与阅读中形容组织或城市生命力的高级替换词', collocation: 'a more vibrant organization（更具活力的团体）' },
        { id: '2011-t1-repertoire', word: 'repertoire', ipa: '/ˈrepətwɑː/', pos: '名词', meaning: '保留曲目，全部曲目库；技能库', contextNote: '源自法语，在音乐语境中常指乐团常规演出的曲目集合', collocation: 'expand the repertoire（扩大曲目库）' }
      ]
    },
    {
      id: '2011-text-2',
      indexLabel: '第二篇',
      title: '高管裸辞谋求CEO职位的新风尚',
      topicTag: '商业与经济',
      sourceInfo: '选自《商业周刊》等财经报道，聚焦金融危机后企业副职高管公开辞职、主动求职首席执行官的职场新趋势',
      overview: {
        mainIdea: '文章以美国银行前总裁麦吉公开辞职以谋求CEO职位并迅速履新为例，指出越来越的企业二号人物不再用含糊借口掩饰离职，而是直接“裸辞”表达抱负；尽管这种做法打破了猎头偏爱在任CEO的传统，且部分高管等待期较长，但金融危机正在消除人们对“裸辞”的固有偏见，旧的职场安全法则已被彻底颠覆。',
        authorAttitude: '作者整体保持客观报道与中性偏认可的态度，通过多位高管实例和猎头观点，如实呈现“主动离职谋求更高职位”这一现象的机遇、风险与观念转变。',
        examTips: '关注文中的职场隐喻与熟词僻义：straight up（坦率的）、cloak（掩盖）、lined up（安排妥当的）、make the jump without a net（无退路地冒险跳槽，指裸辞）、poach（挖角）、sitting CEOs（在任首席执行官）。第四至六段的对比尤为重要：传统规则与新现实的反转。',
        structureFlow: [
          { para: '第一段', label: '引出典型案例', detail: '美国银行总裁麦吉坦率宣布离职是为了执掌一家公司，两周内便获哈特福德金融集团接洽并出任CEO兼董事长。' },
          { para: '第二段', label: '剖析群体动因', detail: '麦吉并非孤例，雅芳和运通的二号人物也同样离职；股东施压、晋升落空及动荡环境促使高管保持透明。' },
          { para: '第三段', label: '交代宏观背景', detail: '随着复苏迹象初现，副手们更愿意冒险裸辞，而研究显示因董事会留任现帅，第三季度CEO更替率同比下降23%。' },
          { para: '第四段', label: '对比传统行规', detail: '辞职另谋高就实属非常规，多年来高管和猎头坚持认为最有吸引力的CEO人选必须是在任高管中“挖来”的。' },
          { para: '第五段', label: '提示现实风险', detail: '以埃伦和罗伯特两人为例，说明裸辞后并非人人都能迅速上位，有人等待一年，有人等了三年。' },
          { para: '第六段', label: '总结观念反转', detail: '金融危机淡化了离职的旧污名，如今“待在原位更安全”的传统法则已被根本颠覆，待得太久反而受损最重。' }
        ]
      },
      paragraphs: [
        {
          id: 't2-p1',
          label: '第一段',
          summary: '以麦吉坦率辞职并迅速出任CEO的案例开篇',
          sentences: [
            {
              id: 't2-p1-s1',
              en: 'When Liam McGee departed as president of Bank of America in August, his explanation was surprisingly straight up.',
              segments: [
                { text: 'When Liam McGee departed as president of Bank of America in August, ', role: 'clause' },
                { text: 'his explanation was surprisingly straight up.', role: 'main' }
              ],
              zh: '当利亚姆于八月卸任美国银行总裁一职时，他给出的解释坦率得令人意外。',
              isLongSentence: false,
              note: 'straight up为口语化形容词短语，意为“坦率的、直截了当的”。depart as意为“卸任……职务”。'
            },
            {
              id: 't2-p1-s2',
              en: 'Rather than cloaking his exit in the usual vague excuses, he came right out and said he was leaving "to pursue my goal of running a company."',
              segments: [
                { text: 'Rather than cloaking his exit in the usual vague excuses, ', role: 'modifier' },
                { text: 'he came right out and said ', role: 'main' },
                { text: 'he was leaving "to pursue my goal of running a company."', role: 'clause' }
              ],
              zh: '他没有像通常那样用含糊不清的借口掩盖自己的离开，而是直截了当地表示，离职是“为了追求我执掌一家公司的目标”。',
              isLongSentence: false,
              note: 'cloak...in...意为“用……掩饰/包装……”；come right out and say意为“坦白直说”。'
            },
            {
              id: 't2-p1-s3',
              en: 'Broadcasting his ambition was "very much my decision," McGee says.',
              segments: [
                { text: 'Broadcasting his ambition was "very much my decision," ', role: 'main' },
                { text: 'McGee says.', role: 'modifier' }
              ],
              zh: '麦吉表示，公开宣扬自己的抱负“完全是我个人的决定”。',
              isLongSentence: false,
              note: 'broadcast在此引申为“向外界公开宣布”；very much修饰my decision表“完完全全是”。'
            },
            {
              id: 't2-p1-s4',
              en: 'Within two weeks, he was talking for the first time with the board of Hartford Financial Services Group, which named him CEO and chairman on September 29.',
              segments: [
                { text: 'Within two weeks, ', role: 'modifier' },
                { text: 'he was talking for the first time with the board of Hartford Financial Services Group', role: 'main' },
                { text: ', ', role: 'normal' },
                { text: 'which named him CEO and chairman on September 29.', role: 'clause' }
              ],
              zh: '不到两周，他就首次与哈特福德金融服务集团的董事会展开接洽，该集团于9月29日任命他为首席执行官兼董事长。',
              isLongSentence: false,
              note: 'which引导非限制性定语从句，修饰先行词the board of Hartford Financial Services Group。'
            }
          ]
        },
        {
          id: 't2-p2',
          label: '第二段',
          summary: '阐释高管裸辞并公开抱负的益处与行业背景',
          sentences: [
            {
              id: 't2-p2-s1',
              en: 'McGee says leaving without a position lined up gave him time to reflect on what kind of company he wanted to run.',
              segments: [
                { text: 'McGee says ', role: 'main' },
                { text: 'leaving without a position lined up gave him time to reflect on ', role: 'clause' },
                { text: 'what kind of company he wanted to run.', role: 'clause' }
              ],
              zh: '麦吉说，在没有提前找好下家的情况下离开，给了他时间去思考自己究竟想执掌怎样的公司。',
              isLongSentence: false,
              note: 'lined up意为“已安排妥当的、已敲定的”；reflect on意为“认真思考、反思”。'
            },
            {
              id: 't2-p2-s2',
              en: 'It also sent a clear message to the outside world about his aspirations.',
              segments: [
                { text: 'It also sent a clear message to the outside world ', role: 'main' },
                { text: 'about his aspirations.', role: 'modifier' }
              ],
              zh: '这也向外界传递了关于他抱负的明确信号。',
              isLongSentence: false,
              note: 'aspiration指“远大的志向、抱负”，与前段ambition形成同义复现。'
            },
            {
              id: 't2-p2-s3',
              en: 'And McGee isn\'t alone.',
              segments: [
                { text: 'And ', role: 'connector' },
                { text: 'McGee isn\'t alone.', role: 'main' }
              ],
              zh: '而且麦吉并非个例。',
              isLongSentence: false,
              note: '极短过渡句，将视角从个人引向高管群体。'
            },
            {
              id: 't2-p2-s4',
              en: 'In recent weeks the No. 2 executives at Avon and American Express quit with the explanation that they were looking for a CEO post.',
              segments: [
                { text: 'In recent weeks ', role: 'modifier' },
                { text: 'the No. 2 executives at Avon and American Express quit ', role: 'main' },
                { text: 'with the explanation ', role: 'modifier' },
                { text: 'that they were looking for a CEO post.', role: 'clause' }
              ],
              zh: '最近几周，雅芳和美国运通的二号高管双双辞职，并解释说自己正在寻找首席执行官的职位。',
              isLongSentence: false,
              note: 'that引导同位语从句解释explanation的具体内容。post在此指“职位、岗位”。'
            },
            {
              id: 't2-p2-s5',
              en: 'As boards scrutinize succession plans in response to shareholder pressure, executives who don\'t get the nod also may wish to move on.',
              segments: [
                { text: 'As boards scrutinize succession plans in response to shareholder pressure, ', role: 'clause' },
                { text: 'executives ', role: 'main' },
                { text: 'who don\'t get the nod ', role: 'clause' },
                { text: 'also may wish to move on.', role: 'main' }
              ],
              zh: '随着董事会在股东压力下严格审视继任计划，那些没有获得认可提拔的高管或许也希望另谋发展。',
              isLongSentence: true,
              note: 'get the nod字面是“得到点头”，引申为“获得批准、被选中”；move on指“继续前行、跳槽离开”。',
              analysis: {
                patternName: '原因时间状语从句与定语从句嵌于主句',
                backboneEn: 'Executives also may wish to move on.',
                backboneZh: '高管们或许也希望另谋出路。',
                breakdown: [
                  { chunk: 'As boards scrutinize succession plans in response to shareholder pressure', roleLabel: '背景状语从句', explanation: '交代高管产生离职念头的公司治理背景，scrutinize意为“仔细审查”。' },
                  { chunk: 'who don\'t get the nod', roleLabel: '定语从句', explanation: '精准限定是哪些高管——即在继任竞争中未被选中者。' }
                ],
                translationTip: '先译as引导的背景条件，再译主语及定语从句“那些未获首肯的高管”，最后落到“也想另谋高就”。',
                examPoint: 'in response to提示因果关联，succession plans指“接班人/继任计划”。'
              }
            },
            {
              id: 't2-p2-s6',
              en: 'A turbulent business environment also has senior managers cautious of letting vague pronouncements cloud their reputations.',
              segments: [
                { text: 'A turbulent business environment also has senior managers cautious ', role: 'main' },
                { text: 'of letting vague pronouncements cloud their reputations.', role: 'modifier' }
              ],
              zh: '动荡的商业环境也让高层管理者们格外谨慎，不愿让含糊其辞的声明蒙蔽或损害自己的声誉。',
              isLongSentence: false,
              note: 'cloud此处作动词，意为“使蒙上阴影、破坏”。pronouncement指“正式声明、公开表态”。'
            }
          ]
        },
        {
          id: 't2-p3',
          label: '第三段',
          summary: '交代复苏初现与CEO更替率下降的数据背景',
          sentences: [
            {
              id: 't2-p3-s1',
              en: 'As the first signs of recovery begin to take hold, deputy chiefs may be more willing to make the jump without a net.',
              segments: [
                { text: 'As the first signs of recovery begin to take hold, ', role: 'clause' },
                { text: 'deputy chiefs may be more willing to make the jump without a net.', role: 'main' }
              ],
              zh: '随着经济复苏的最初迹象开始显现，副职高管们或许更愿意在没有退路的情况下冒险一跳。',
              isLongSentence: false,
              note: 'take hold意为“生根、开始生效”；make the jump without a net借用杂技比喻，指“在没有安全网保护下裸辞跳槽”。'
            },
            {
              id: 't2-p3-s2',
              en: 'In the third quarter, CEO turnover was down 23% from a year ago as nervous boards stuck with the leaders they had, according to Liberum Research.',
              segments: [
                { text: 'In the third quarter, ', role: 'modifier' },
                { text: 'CEO turnover was down 23% from a year ago ', role: 'main' },
                { text: 'as nervous boards stuck with the leaders ', role: 'clause' },
                { text: 'they had', role: 'clause' },
                { text: ', ', role: 'normal' },
                { text: 'according to Liberum Research.', role: 'modifier' }
              ],
              zh: '据利伯伦研究公司的数据显示，由于焦虑的董事会倾向于留用现有领导者，第三季度首席执行官的更替率较去年同期下降了23%。',
              isLongSentence: true,
              note: 'turnover在此指“人员更替率/流动率”，而非“营业额”；stick with意为“坚持留用、不轻易更换”。',
              analysis: {
                patternName: '时间状语与原因状语从句加数据来源',
                backboneEn: 'CEO turnover was down 23% from a year ago.',
                backboneZh: '首席执行官的更替率同比下降了23%。',
                breakdown: [
                  { chunk: 'as nervous boards stuck with the leaders they had', roleLabel: '原因状语从句', explanation: '解释更替率下滑的原因，they had作定语修饰the leaders。' },
                  { chunk: 'according to Liberum Research', roleLabel: '来源状语', explanation: '标明数据出处，体现新闻报道的客观依据。' }
                ],
                translationTip: '按中文新闻习惯，把according to置于句首，接原因从句，最后落到数据结论。',
                examPoint: '注意原始试题中%曾因排版转义被截断，此处已完整恢复；turnover一词多义是考研高频考点。'
              }
            }
          ]
        },
        {
          id: 't2-p4',
          label: '第四段',
          summary: '对比猎头行业偏爱在任CEO的传统行规',
          sentences: [
            {
              id: 't2-p4-s1',
              en: 'The decision to quit a senior position to look for a better one is unconventional.',
              segments: [
                { text: 'The decision ', role: 'main' },
                { text: 'to quit a senior position to look for a better one ', role: 'modifier' },
                { text: 'is unconventional.', role: 'main' }
              ],
              zh: '辞去高层职位去寻找更好的机会，这一决定并不符合常规。',
              isLongSentence: false,
              note: 'unconventional由否定前缀un加conventional构成，意为“非常规的、打破成规的”。'
            },
            {
              id: 't2-p4-s2',
              en: 'For years executives and headhunters have adhered to the rule that the most attractive CEO candidates are the ones who must be poached.',
              segments: [
                { text: 'For years ', role: 'modifier' },
                { text: 'executives and headhunters have adhered to the rule ', role: 'main' },
                { text: 'that the most attractive CEO candidates are the ones ', role: 'clause' },
                { text: 'who must be poached.', role: 'clause' }
              ],
              zh: '多年来，高管和猎头一直奉行这样一条规则：最具吸引力的首席执行官候选人，必然是那些必须从别处挖来的人。',
              isLongSentence: true,
              note: 'adhere to意为“坚持、遵守”；poach原意为“偷猎”，在商业职场语境中特指“高薪挖角”。',
              analysis: {
                patternName: '同位语从句嵌套定语从句',
                backboneEn: 'Executives and headhunters have adhered to the rule.',
                backboneZh: '高管和猎头一直坚持这一规则。',
                breakdown: [
                  { chunk: 'that the most attractive CEO candidates are the ones', roleLabel: '同位语从句', explanation: '具体阐释the rule的内容。' },
                  { chunk: 'who must be poached', roleLabel: '定语从句', explanation: '修饰the ones，强调候选人须处于在职状态、被对手争夺。' }
                ],
                translationTip: '把同位语从句独立放在冒号后翻译，句子结构更醒目。',
                examPoint: 'poach与下文sitting CEOs构成同义呼应，说明传统观念认为待业者缺乏竞争力。'
              }
            },
            {
              id: 't2-p4-s3',
              en: 'Says Korn/Ferry senior partner Dennis Carey: "I can\'t think of a single search I\'ve done where a board has not instructed me to look at sitting CEOs first."',
              segments: [
                { text: 'Says Korn/Ferry senior partner Dennis Carey: ', role: 'modifier' },
                { text: '"I can\'t think of a single search ', role: 'main' },
                { text: 'I\'ve done ', role: 'clause' },
                { text: 'where a board has not instructed me to look at sitting CEOs first."', role: 'clause' }
              ],
              zh: '光辉国际高级合伙人丹尼斯说道：“在我的所有猎头寻访案例中，我想不起有任何一次董事会没有要求我先考察在任的首席执行官。”',
              isLongSentence: false,
              note: '双重否定can\'t think of a single...where...not...表达“每一次无一例外都……”。sitting在此指“现任的、在位的”。'
            }
          ]
        },
        {
          id: 't2-p5',
          label: '第五段',
          summary: '举出两名高管等待良久才再就业的谨慎实例',
          sentences: [
            {
              id: 't2-p5-s1',
              en: 'Those who jumped without a job haven\'t always landed in top positions quickly.',
              segments: [
                { text: 'Those ', role: 'main' },
                { text: 'who jumped without a job ', role: 'clause' },
                { text: 'haven\'t always landed in top positions quickly.', role: 'main' }
              ],
              zh: '那些没有找好下家就裸辞的人，并不总能迅速坐上最高管理职位。',
              isLongSentence: false,
              note: 'haven\'t always为部分否定，意为“并非总是”。land in指“成功获得/落脚于（某职位）”。'
            },
            {
              id: 't2-p5-s2',
              en: 'Ellen Marram quit as chief of Tropicana a decade ago, saying she wanted to be a CEO.',
              segments: [
                { text: 'Ellen Marram quit as chief of Tropicana a decade ago', role: 'main' },
                { text: ', ', role: 'normal' },
                { text: 'saying she wanted to be a CEO.', role: 'modifier' }
              ],
              zh: '十年前，埃伦辞去了纯果乐负责人一职，并表示自己想当首席执行官。',
              isLongSentence: false,
              note: '现在分词短语saying...作伴随状语，补充她离职时表达的意愿。'
            },
            {
              id: 't2-p5-s3',
              en: 'It was a year before she became head of a tiny Internet-based commodities exchange.',
              segments: [
                { text: 'It was a year ', role: 'main' },
                { text: 'before she became head of a tiny Internet-based commodities exchange.', role: 'clause' }
              ],
              zh: '过了一年之久，她才成为一家小型互联网大宗商品交易所的负责人。',
              isLongSentence: false,
              note: 'It was + 一段时间 + before...为固定句型，意为“过了多久才……”。'
            },
            {
              id: 't2-p5-s4',
              en: 'Robert Willumstad left Citigroup in 2005 with ambitions to be a CEO.',
              segments: [
                { text: 'Robert Willumstad left Citigroup in 2005 ', role: 'main' },
                { text: 'with ambitions to be a CEO.', role: 'modifier' }
              ],
              zh: '罗伯特于2005年怀揣成为首席执行官的抱负离开了花旗集团。',
              isLongSentence: false,
              note: 'with ambitions to do something作伴随状语，表达离开时的明确目标。'
            },
            {
              id: 't2-p5-s5',
              en: 'He finally took that post at a major financial institution three years later.',
              segments: [
                { text: 'He finally took that post at a major financial institution ', role: 'main' },
                { text: 'three years later.', role: 'modifier' }
              ],
              zh: '三年后，他终于在一家大型金融机构出任了这一职位。',
              isLongSentence: false,
              note: '与前文麦吉“不到两周”形成鲜明时间跨度对比，体现了裸辞的风险与不确定性。'
            }
          ]
        },
        {
          id: 't2-p6',
          label: '第六段',
          summary: '总结旧污名正在消散，传统职场法则被彻底颠覆',
          sentences: [
            {
              id: 't2-p6-s1',
              en: 'Many recruiters say the old disgrace is fading for top performers.',
              segments: [
                { text: 'Many recruiters say ', role: 'main' },
                { text: 'the old disgrace is fading for top performers.', role: 'clause' }
              ],
              zh: '许多招聘人员表示，对于顶尖人才而言，过去那种（离职待业的）污名正在消散。',
              isLongSentence: false,
              note: 'disgrace指“耻辱、污名、不光彩”，此处指过去认为“辞职没下家很丢人”的偏见。'
            },
            {
              id: 't2-p6-s2',
              en: 'The financial crisis has made it more acceptable to be between jobs or to leave a bad one.',
              segments: [
                { text: 'The financial crisis has made it more acceptable ', role: 'main' },
                { text: 'to be between jobs or to leave a bad one.', role: 'modifier' }
              ],
              zh: '金融危机让暂时待业或离开一家糟糕的公司变得更容易被人接受。',
              isLongSentence: false,
              note: 'it作形式宾语，真正的宾语是后面的并列不定式。between jobs为委婉职场表达，指“处于两份工作之间的空窗期”。'
            },
            {
              id: 't2-p6-s3',
              en: '"The traditional rule was it\'s safer to stay where you are, but that\'s been fundamentally inverted," says one headhunter.',
              segments: [
                { text: '"The traditional rule was ', role: 'main' },
                { text: 'it\'s safer to stay where you are', role: 'clause' },
                { text: ', ', role: 'normal' },
                { text: 'but ', role: 'connector' },
                { text: 'that\'s been fundamentally inverted," ', role: 'main' },
                { text: 'says one headhunter.', role: 'modifier' }
              ],
              zh: '一位猎头表示：“传统法则认为待在原地更安全，但如今这一点已被彻底颠覆了。”',
              isLongSentence: true,
              note: 'invert意为“倒置、彻底颠覆”，是全文收束观念转变的核心动词。',
              analysis: {
                patternName: '直接引语中的转折并列句',
                backboneEn: 'The traditional rule was safer to stay, but that has been inverted.',
                backboneZh: '传统规则是原地不动更安全，但这一点已被颠覆。',
                breakdown: [
                  { chunk: 'it\'s safer to stay where you are', roleLabel: '表语从句', explanation: '陈述旧的职场安全信条。' },
                  { chunk: 'that\'s been fundamentally inverted', roleLabel: '转折分句', explanation: '用副词fundamentally强化反转的彻底性。' }
                ],
                translationTip: '将says one headhunter提前到句首作为引述引导语，符合中文习惯。',
                examPoint: '常考查主旨或推理题：作者结尾借猎头之口确认“主动离职正在成为可被接受的新常态”。'
              }
            },
            {
              id: 't2-p6-s4',
              en: '"The people who\'ve been hurt the worst are those who\'ve stayed too long."',
              segments: [
                { text: '"The people ', role: 'main' },
                { text: 'who\'ve been hurt the worst ', role: 'clause' },
                { text: 'are those ', role: 'main' },
                { text: 'who\'ve stayed too long."', role: 'clause' }
              ],
              zh: '“受损最严重的人，往往是那些在原地待得太久的人。”',
              isLongSentence: false,
              note: '句式对称工整，前后两个定语从句强有力地收束全文，印证上句“传统法则已被彻底颠覆”。'
            }
          ]
        }
      ],
      vocab: [
        { id: '2011-t2-cloak', word: 'cloak', ipa: '/kləʊk/', pos: '动词/名词', meaning: '掩盖，遮掩；斗篷', contextNote: '名词“披风”引申为动词“用借口掩饰真实意图”', collocation: 'cloak one\'s exit in excuses（用借口掩饰离职）' },
        { id: '2011-t2-vague', word: 'vague', ipa: '/veɪɡ/', pos: '形容词', meaning: '含糊的，不明确的，模糊的', contextNote: '本文两次出现，修饰借口与声明，与straight up构成反义对照', collocation: 'vague excuses（含糊的借口）' },
        { id: '2011-t2-aspiration', word: 'aspiration', ipa: '/ˌæspəˈreɪʃən/', pos: '名词', meaning: '抱负，志向，渴望', contextNote: '偏向积极远大的职业或人生追求', collocation: 'send a message about aspirations（传递抱负信号）' },
        { id: '2011-t2-scrutinize', word: 'scrutinize', ipa: '/ˈskruːtənaɪz/', pos: '动词', meaning: '仔细审查，详尽检查', contextNote: '商业及学术文章高频词，等价于examine closely', collocation: 'scrutinize succession plans（审视继任计划）' },
        { id: '2011-t2-turbulent', word: 'turbulent', ipa: '/ˈtɜːbjʊlənt/', pos: '形容词', meaning: '动荡的，骚乱的，波涛汹涌的', contextNote: '常用于描述金融危机时期的经济或商业大环境', collocation: 'a turbulent business environment（动荡的商业环境）' },
        { id: '2011-t2-turnover', word: 'turnover', ipa: '/ˈtɜːnəʊvə/', pos: '名词', meaning: '人员更替率；营业额，周转率', contextNote: '考研经典一词多义，本文中指高管离职与更换频率', collocation: 'CEO turnover was down（首席执行官更替率下降）' },
        { id: '2011-t2-unconventional', word: 'unconventional', ipa: '/ˌʌnkənˈvenʃənəl/', pos: '形容词', meaning: '非常规的，不落俗套的', contextNote: '指打破业界长期习惯的做法', collocation: 'an unconventional decision（非常规的决定）' },
        { id: '2011-t2-adhere', word: 'adhere', ipa: '/ədˈhɪə/', pos: '动词', meaning: '坚持，遵守，遵循', contextNote: '固定搭配adhere to，不可省略介词to', collocation: 'adhere to the rule（奉行这一规则）' },
        { id: '2011-t2-poach', word: 'poach', ipa: '/pəʊtʃ/', pos: '动词', meaning: '挖角；偷猎', contextNote: '职场商业语境熟词僻义，指从竞争对手处挖走人才', collocation: 'candidates who must be poached（必须被挖角的候选人）' },
        { id: '2011-t2-disgrace', word: 'disgrace', ipa: '/dɪsˈɡreɪs/', pos: '名词', meaning: '污名，耻辱，丢脸', contextNote: '此处表示过去人们对主动辞职待业的负面偏见', collocation: 'the old disgrace is fading（旧污名正在消散）' },
        { id: '2011-t2-invert', word: 'invert', ipa: '/ɪnˈvɜːt/', pos: '动词', meaning: '彻底颠覆，倒置，反转', contextNote: '常用于总结新旧观念的完全逆转', collocation: 'be fundamentally inverted（被根本颠覆）' },
        { id: '2011-t2-pronouncement', word: 'pronouncement', ipa: '/prəˈnaʊnsmənt/', pos: '名词', meaning: '正式声明，公告，公开表态', contextNote: '较statement更具官方或权威色彩', collocation: 'vague pronouncements（含糊其辞的声明）' }
      ]
    },
    {
      id: '2011-text-3',
      indexLabel: '第三篇',
      title: '多元营销媒体分类与危机应对',
      topicTag: '商业与经济',
      sourceInfo: '选自商业管理评论（麦肯锡季刊风格），系统划分付费媒体、赢得媒体、自有媒体、售出媒体与被劫持媒体',
      overview: {
        mainIdea: '文章指出营销成功的旧准则“花多少钱办多少事”已不再适用。如今企业除了传统的“付费媒体”，还能借助“赢得媒体”与“自有媒体”，甚至衍生出将自有平台流量变现的“售出媒体”（如强生公司的BabyCenter）；与此同时，技术变革也带来了“被劫持媒体”的风险，企业需要像丰田召回危机应对那样，在社交媒体上迅速而周密地回应消费者。',
        authorAttitude: '作者持专业、理性的分析视角，既客观肯定了售出媒体在创收、客观形象和流量拓展等方面的积极价值，也清醒警示了社交媒体时代被劫持媒体所带来的品牌声誉风险。',
        examTips: '全文概念密度高，务必在脑中建立五类媒体的清晰对照表：paid media（付费媒体）、earned media（赢得媒体）、owned media（自有媒体）、sold media（售出媒体）、hijacked media（被劫持媒体）。第二段BabyCenter的三大好处以及第三、四段对hijacked media与Toyota案例的分析是核心出题区。',
        structureFlow: [
          { para: '第一段', label: '提出三类基础媒体', detail: '否定旧营销铁律，依次介绍传统的付费媒体、消费者自发传播的赢得媒体以及企业掌控的自有媒体。' },
          { para: '第二段', label: '界定售出媒体模式', detail: '提出“售出媒体”概念，以强生旗下BabyCenter为例，说明引入其他营销商带来的创收、客观性、情报学习与流量扩展收益。' },
          { para: '第三段', label: '揭示被劫持媒体风险', detail: '技术变革是一把双刃剑，消费者和活动人士可能反向劫持企业资产或社交网络，发起负面指控并向企业施压。' },
          { para: '第四段', label: '剖析危机应对之道', detail: '面对抵制危机企业学习曲线陡峭，并以丰田利用Twitter和Digg积极直接互动、缓解召回危机损失为例说明应对策略。' }
        ]
      },
      paragraphs: [
        {
          id: 't3-p1',
          label: '第一段',
          summary: '打破旧营销法则，引出付费、赢得与自有媒体',
          sentences: [
            {
              id: 't3-p1-s1',
              en: 'The rough guide to marketing success used to be that you got what you paid for.',
              segments: [
                { text: 'The rough guide to marketing success ', role: 'main' },
                { text: 'used to be ', role: 'main' },
                { text: 'that you got what you paid for.', role: 'clause' }
              ],
              zh: '过去，衡量营销成功的大致准则是一分钱一分货。',
              isLongSentence: false,
              note: 'used to be提示今昔对比；you got what you paid for译为“一分钱一分货、花钱买回报”最地道。'
            },
            {
              id: 't3-p1-s2',
              en: 'No longer.',
              segments: [
                { text: 'No longer.', role: 'main' }
              ],
              zh: '但如今再也不适用了。',
              isLongSentence: false,
              note: '省略句干脆利落，直接否定传统营销经验。'
            },
            {
              id: 't3-p1-s3',
              en: 'While traditional "paid" media—such as television commercials and print advertisements—still play a major role, companies today can exploit many alternative forms of media.',
              segments: [
                { text: 'While traditional "paid" media—', role: 'clause' },
                { text: 'such as television commercials and print advertisements—', role: 'modifier' },
                { text: 'still play a major role, ', role: 'clause' },
                { text: 'companies today can exploit many alternative forms of media.', role: 'main' }
              ],
              zh: '尽管电视广告和平面广告等传统“付费”媒体仍发挥着重要作用，但如今的企业可以利用许多其他替代形式的媒体。',
              isLongSentence: false,
              note: 'while表让步“尽管”。exploit此处为中性词，意为“充分利用、开发”，非贬义的“剥削”。'
            },
            {
              id: 't3-p1-s4',
              en: 'Consumers passionate about a product may create "earned" media by willingly promoting it to friends, and a company may leverage "owned" media by sending e-mail alerts about products and sales to customers registered with its Web site.',
              segments: [
                { text: 'Consumers ', role: 'main' },
                { text: 'passionate about a product ', role: 'modifier' },
                { text: 'may create "earned" media ', role: 'main' },
                { text: 'by willingly promoting it to friends', role: 'modifier' },
                { text: ', ', role: 'normal' },
                { text: 'and ', role: 'connector' },
                { text: 'a company may leverage "owned" media ', role: 'main' },
                { text: 'by sending e-mail alerts about products and sales to customers registered with its Web site.', role: 'modifier' }
              ],
              zh: '热爱某款产品的消费者可能会自愿向朋友推荐它，从而创造出“赢得”媒体；企业也可以向在其网站注册的顾客发送产品与促销邮件提醒，从而充分利用“自有”媒体。',
              isLongSentence: true,
              note: '对称并列结构分别定义earned media与owned media。leverage作动词意为“有效利用、借助”。',
              analysis: {
                patternName: '并列复合句中的平行定义结构',
                backboneEn: 'Consumers may create "earned" media, and a company may leverage "owned" media.',
                backboneZh: '消费者可能创造赢得媒体，企业可能利用自有媒体。',
                breakdown: [
                  { chunk: 'by willingly promoting it to friends', roleLabel: '方式状语', explanation: '说明消费者创造赢得媒体的途径：自愿口碑传播。' },
                  { chunk: 'by sending e-mail alerts about products and sales to customers registered with its Web site', roleLabel: '方式状语', explanation: '说明企业运营自有媒体的途径：向注册用户推送资讯。' }
                ],
                translationTip: '英文两分句结构高度对称，译成中文时用分号隔开，并把方式状语顺译为“从而……”。',
                examPoint: '掌握earned（消费者自发）与owned（企业自有）的核心区别，是理解下文售出媒体和被劫持媒体的前提。'
              }
            },
            {
              id: 't3-p1-s5',
              en: 'The way consumers now approach the process of making purchase decisions means that marketing\'s impact stems from a broad range of factors beyond conventional paid media.',
              segments: [
                { text: 'The way ', role: 'main' },
                { text: 'consumers now approach the process of making purchase decisions ', role: 'clause' },
                { text: 'means ', role: 'main' },
                { text: 'that marketing\'s impact stems from a broad range of factors beyond conventional paid media.', role: 'clause' }
              ],
              zh: '消费者如今作出购买决策的方式意味着，营销的影响力源于传统付费媒体之外的广泛因素。',
              isLongSentence: false,
              note: 'stem from意为“源于、源自”。beyond意为“超出……之外”。'
            }
          ]
        },
        {
          id: 't3-p2',
          label: '第二段',
          summary: '提出售出媒体概念并以BabyCenter阐释其多重收益',
          sentences: [
            {
              id: 't3-p2-s1',
              en: 'Paid and owned media are controlled by marketers promoting their own products.',
              segments: [
                { text: 'Paid and owned media are controlled by marketers ', role: 'main' },
                { text: 'promoting their own products.', role: 'modifier' }
              ],
              zh: '付费媒体和自有媒体都由推广自身产品的营销方所掌控。',
              isLongSentence: false,
              note: 'marketer指“营销人员/营销企业”；promoting...为现在分词后置定语。'
            },
            {
              id: 't3-p2-s2',
              en: 'For earned media, such marketers act as the initiator for users\' responses.',
              segments: [
                { text: 'For earned media, ', role: 'modifier' },
                { text: 'such marketers act as the initiator for users\' responses.', role: 'main' }
              ],
              zh: '对于赢得媒体而言，这类营销方则充当用户反应的发起者。',
              isLongSentence: false,
              note: 'initiator意为“发起者、倡导者”，表明赢得媒体并非营销方直接控制，而只是引发。'
            },
            {
              id: 't3-p2-s3',
              en: 'But in some cases, one marketer\'s owned media become another marketer\'s paid media—for instance, when an e-commerce retailer sells ad space on its Web site.',
              segments: [
                { text: 'But in some cases, ', role: 'connector' },
                { text: 'one marketer\'s owned media become another marketer\'s paid media—', role: 'main' },
                { text: 'for instance, ', role: 'modifier' },
                { text: 'when an e-commerce retailer sells ad space on its Web site.', role: 'clause' }
              ],
              zh: '但在某些情况下，一家营销方的自有媒体会变成另一家营销方的付费媒体——例如，当电商零售商在其网站上出售广告位时。',
              isLongSentence: false,
              note: '破折号后举电商卖广告位为例，引出核心新概念“售出媒体”。'
            },
            {
              id: 't3-p2-s4',
              en: 'We define such sold media as owned media whose traffic is so strong that other organizations place their content or e-commerce engines within that environment.',
              segments: [
                { text: 'We define such sold media as owned media ', role: 'main' },
                { text: 'whose traffic is so strong ', role: 'clause' },
                { text: 'that other organizations place their content or e-commerce engines within that environment.', role: 'clause' }
              ],
              zh: '我们将这种“售出媒体”定义为：流量极为强大，以至于其他机构愿意把自己的内容或电商引擎置入该环境中的自有媒体。',
              isLongSentence: true,
              note: 'whose引导定语从句修饰owned media，内部嵌套so...that...结果状语从句。traffic指“网站访问量/流量”。',
              analysis: {
                patternName: '定义结构加定语从句与结果从句嵌套',
                backboneEn: 'We define such sold media as owned media.',
                backboneZh: '我们将这种售出媒体定义为自有媒体。',
                breakdown: [
                  { chunk: 'whose traffic is so strong', roleLabel: '定语从句', explanation: '指出售出媒体的前提条件是拥有庞大的网络流量。' },
                  { chunk: 'that other organizations place their content or e-commerce engines within that environment', roleLabel: '结果状语从句', explanation: '说明强大流量吸引外部机构入驻的具体结果。' }
                ],
                translationTip: '把定语从句和结果从句转化为owned media的前置定语“流量极强、以至于其他机构愿意……的自有媒体”。',
                examPoint: '精准把握sold media本质：它既是原企业的owned media，又成为合作方的paid media。'
              }
            },
            {
              id: 't3-p2-s5',
              en: 'This trend, which we believe is still in its infancy, effectively began with retailers and travel providers such as airlines and hotels and will no doubt go further.',
              segments: [
                { text: 'This trend, ', role: 'main' },
                { text: 'which we believe is still in its infancy, ', role: 'clause' },
                { text: 'effectively began with retailers and travel providers such as airlines and hotels and will no doubt go further.', role: 'main' }
              ],
              zh: '我们认为这一趋势目前仍处于起步阶段，它实际上始于零售商以及航空公司、酒店等旅游服务供应商，而且毫无疑问还会进一步发展。',
              isLongSentence: false,
              note: 'in its infancy意为“处于萌芽/起步阶段”；effectively在此指“实际上、实质上”。'
            },
            {
              id: 't3-p2-s6',
              en: 'Johnson & Johnson, for example, has created BabyCenter, a stand-alone media property that promotes complementary and even competitive products.',
              segments: [
                { text: 'Johnson & Johnson, ', role: 'main' },
                { text: 'for example, ', role: 'modifier' },
                { text: 'has created BabyCenter, ', role: 'main' },
                { text: 'a stand-alone media property ', role: 'modifier' },
                { text: 'that promotes complementary and even competitive products.', role: 'clause' }
              ],
              zh: '例如，强生公司创建了BabyCenter，这是一个独立的媒体资产，用来推广互补乃至竞争对手的产品。',
              isLongSentence: false,
              note: 'stand-alone意为“独立的”；complementary意为“互补的”（注意区别于拼写相近的complimentary“赞美的、免费的”）。'
            },
            {
              id: 't3-p2-s7',
              en: 'Besides generating income, the presence of other marketers makes the site seem objective, gives companies opportunities to learn valuable information about the appeal of other companies\' marketing, and may help expand user traffic for all companies concerned.',
              segments: [
                { text: 'Besides generating income, ', role: 'modifier' },
                { text: 'the presence of other marketers ', role: 'main' },
                { text: 'makes the site seem objective, gives companies opportunities to learn valuable information about the appeal of other companies\' marketing, and may help expand user traffic for all companies concerned.', role: 'main' }
              ],
              zh: '除了创收之外，其他营销方的加入还让该网站显得更加客观，使企业有机会获取关于他方营销吸引力的宝贵信息，并可能有助于为所有相关公司扩大用户流量。',
              isLongSentence: true,
              note: '三个并列谓语makes...、gives...、and may help...完整列出售出媒体的三大附加收益。concerned后置修饰companies表“相关的”。',
              analysis: {
                patternName: '介词短语前置与三连并列谓语',
                backboneEn: 'The presence makes the site seem objective, gives opportunities, and may help expand traffic.',
                backboneZh: '其他营销方的存在使网站显得客观，提供机会，并有助于扩大流量。',
                breakdown: [
                  { chunk: 'Besides generating income', roleLabel: '附加状语', explanation: '顺带点明最直接的收益——创收。' },
                  { chunk: 'makes the site seem objective', roleLabel: '收益一', explanation: '不只有自家产品，提升公信力与中立感。' },
                  { chunk: 'gives companies opportunities to learn valuable information about the appeal of other companies\' marketing', roleLabel: '收益二', explanation: '借平台观察竞争对手或合作方的营销效果。' },
                  { chunk: 'and may help expand user traffic for all companies concerned', roleLabel: '收益三', explanation: '实现多方共赢，共同做大用户流量盘。' }
                ],
                translationTip: '按中文表达逐项顺译这四个好处（创收+客观+学习信息+扩大流量），清晰利落。',
                examPoint: '细节题极易从这四点收益中出题，常设排除题（问哪一项不是售出媒体的好处）。'
              }
            }
          ]
        },
        {
          id: 't3-p3',
          label: '第三段',
          summary: '转而警示技术变革引发的被劫持媒体风险',
          sentences: [
            {
              id: 't3-p3-s1',
              en: 'The same dramatic technological changes that have provided marketers with more (and more diverse) communications choices have also increased the risk that passionate consumers will voice their opinions in quicker, more visible, and much more damaging ways.',
              segments: [
                { text: 'The same dramatic technological changes ', role: 'main' },
                { text: 'that have provided marketers with more (and more diverse) communications choices ', role: 'clause' },
                { text: 'have also increased the risk ', role: 'main' },
                { text: 'that passionate consumers will voice their opinions in quicker, more visible, and much more damaging ways.', role: 'clause' }
              ],
              zh: '为营销方提供了更多（也更多元化）传播选择的同一场剧烈技术变革，也加大了这样一种风险：满怀激情的消费者会以更迅速、更显眼、也更具破坏性的方式发表意见。',
              isLongSentence: true,
              note: '前后两个that从句性质不同：第一个修饰changes为定语从句，第二个解释risk为同位语从句。voice作动词表“表达、发声”。',
              analysis: {
                patternName: '定语从句修饰主语与同位语从句解释宾语',
                backboneEn: 'The same dramatic technological changes have also increased the risk.',
                backboneZh: '同一场剧烈的技术变革也增加了风险。',
                breakdown: [
                  { chunk: 'that have provided marketers with more (and more diverse) communications choices', roleLabel: '定语从句', explanation: '回顾上文技术带来的积极面。' },
                  { chunk: 'that passionate consumers will voice their opinions in quicker, more visible, and much more damaging ways', roleLabel: '同位语从句', explanation: '展开说明所增加的风险具体是什么。' }
                ],
                translationTip: '先译主语的长定语，再落到“也加大了这样一种风险：……”，把同位语从句放在冒号后自然展开。',
                examPoint: 'the same...have also increased...精准点出科技变革的“双刃剑”特征。'
              }
            },
            {
              id: 't3-p3-s2',
              en: 'Such hijacked media are the opposite of earned media: an asset or campaign becomes hostage to consumers, other stakeholders, or activists who make negative allegations about a brand or product.',
              segments: [
                { text: 'Such hijacked media are the opposite of earned media', role: 'main' },
                { text: ': ', role: 'normal' },
                { text: 'an asset or campaign becomes hostage to consumers, other stakeholders, or activists ', role: 'main' },
                { text: 'who make negative allegations about a brand or product.', role: 'clause' }
              ],
              zh: '这种“被劫持媒体”与“赢得媒体”截然相反：一项资产或营销活动沦为消费者、其他利益相关者或激进人士的人质，这些人会对某个品牌或产品提出负面指控。',
              isLongSentence: false,
              note: 'hijacked media意为“被劫持的媒体”；hostage指“人质”，生动表现企业失去控制权的窘境；allegation指“（未经证实的）指控”。'
            },
            {
              id: 't3-p3-s3',
              en: 'Members of social networks, for instance, are learning that they can hijack media to apply pressure on the businesses that originally created them.',
              segments: [
                { text: 'Members of social networks, ', role: 'main' },
                { text: 'for instance, ', role: 'modifier' },
                { text: 'are learning ', role: 'main' },
                { text: 'that they can hijack media to apply pressure on the businesses ', role: 'clause' },
                { text: 'that originally created them.', role: 'clause' }
              ],
              zh: '例如，社交网络的成员们正在学会，他们可以劫持这些媒体平台，向最初创建它们的企业施加压力。',
              isLongSentence: false,
              note: 'apply pressure on意为“对……施压”。句末them指代media，而非members。'
            }
          ]
        },
        {
          id: 't3-p4',
          label: '第四段',
          summary: '以丰田召回危机为例说明被劫持媒体的应对策略',
          sentences: [
            {
              id: 't3-p4-s1',
              en: 'If that happens, passionate consumers would try to persuade others to boycott products, putting the reputation of the target company at risk.',
              segments: [
                { text: 'If that happens, ', role: 'clause' },
                { text: 'passionate consumers would try to persuade others to boycott products', role: 'main' },
                { text: ', ', role: 'normal' },
                { text: 'putting the reputation of the target company at risk.', role: 'modifier' }
              ],
              zh: '一旦这种情况发生，情绪激动的消费者就会试图说服他人抵制产品，使目标公司的声誉面临风险。',
              isLongSentence: false,
              note: 'boycott意为“联合抵制”；现在分词短语putting...at risk作结果状语。'
            },
            {
              id: 't3-p4-s2',
              en: 'In such a case, the company\'s response may not be sufficiently quick or thoughtful, and the learning curve has been steep.',
              segments: [
                { text: 'In such a case, ', role: 'modifier' },
                { text: 'the company\'s response may not be sufficiently quick or thoughtful', role: 'main' },
                { text: ', ', role: 'normal' },
                { text: 'and ', role: 'connector' },
                { text: 'the learning curve has been steep.', role: 'main' }
              ],
              zh: '在这种情况下，企业的回应可能不够迅速或周密，而且这一学习过程可谓十分艰难陡峭。',
              isLongSentence: false,
              note: 'steep learning curve是商业常见表达，意为“学习难度大、需要快速掌握的高门槛曲线”。'
            },
            {
              id: 't3-p4-s3',
              en: 'Toyota Motor, for example, alleviated some of the damage from its recall crisis earlier this year with a relatively quick and well-orchestrated social-media response campaign, which included efforts to engage with consumers directly on sites such as Twitter and the social-news site Digg.',
              segments: [
                { text: 'Toyota Motor, ', role: 'main' },
                { text: 'for example, ', role: 'modifier' },
                { text: 'alleviated some of the damage from its recall crisis earlier this year ', role: 'main' },
                { text: 'with a relatively quick and well-orchestrated social-media response campaign', role: 'modifier' },
                { text: ', ', role: 'normal' },
                { text: 'which included efforts to engage with consumers directly on sites such as Twitter and the social-news site Digg.', role: 'clause' }
              ],
              zh: '例如，丰田汽车在今年早些时候的召回危机中，通过一场相对迅速且精心策划的社交媒体回应行动减轻了部分损失，其中包括努力在Twitter和社交新闻网站Digg等平台上与消费者直接互动。',
              isLongSentence: true,
              note: 'alleviate意为“减轻、缓解”；well-orchestrated意为“精心策划和统筹的”；engage with指“与……积极互动沟通”。',
              analysis: {
                patternName: '长方式状语与非限制性定语从句',
                backboneEn: 'Toyota Motor alleviated some of the damage with a response campaign.',
                backboneZh: '丰田汽车通过一场回应行动减轻了部分损失。',
                breakdown: [
                  { chunk: 'from its recall crisis earlier this year', roleLabel: '后置定语', explanation: '限定damage的具体来源是当年早些时候的汽车召回事件。' },
                  { chunk: 'with a relatively quick and well-orchestrated social-media response campaign', roleLabel: '方式状语', explanation: '呼应前句的quick和thoughtful，说明丰田成功的关键在于快而有序。' },
                  { chunk: 'which included efforts to engage with consumers directly on sites such as Twitter and the social-news site Digg', roleLabel: '非限制性定语从句', explanation: '进一步说明回应行动的具体形式：直接面向用户互动。' }
                ],
                translationTip: '把which引导的定语从句拆为独立分句，用“其中包括……”承接，避免句子过于冗长。',
                examPoint: '作者对丰田案例持肯定态度（注意alleviated some of the damage，只说“减轻部分损失”，并非“彻底消除”）。'
              }
            }
          ]
        }
      ],
      vocab: [
        { id: '2011-t3-exploit', word: 'exploit', ipa: '/ɪkˈsplɔɪt/', pos: '动词', meaning: '充分利用，开发；剥削', contextNote: '商业语境中常为中性偏积极义，指有效挖掘资源价值', collocation: 'exploit alternative forms of media（利用其他形式的媒体）' },
        { id: '2011-t3-leverage', word: 'leverage', ipa: '/ˈliːvərɪdʒ/', pos: '动词/名词', meaning: '充分利用，借助；杠杆作用', contextNote: '高频商业动词，相当于make full use of', collocation: 'leverage owned media（充分利用自有媒体）' },
        { id: '2011-t3-initiator', word: 'initiator', ipa: '/ɪˈnɪʃieɪtə/', pos: '名词', meaning: '发起者，创始人，启动者', contextNote: '派生自initiate，描述赢得媒体中企业的触发角色', collocation: 'act as the initiator（充当发起者）' },
        { id: '2011-t3-infancy', word: 'infancy', ipa: '/ˈɪnfənsi/', pos: '名词', meaning: '起步阶段，萌芽期，婴儿期', contextNote: '固定短语in its infancy常用来描述新兴商业趋势', collocation: 'still in its infancy（仍处于起步阶段）' },
        { id: '2011-t3-complementary', word: 'complementary', ipa: '/ˌkɒmplɪˈmentəri/', pos: '形容词', meaning: '互补的，相辅相成的', contextNote: '易混词辨析：中间为e表“互补”，中间为i则表“赞美的/免费的”', collocation: 'complementary products（互补产品）' },
        { id: '2011-t3-stakeholder', word: 'stakeholder', ipa: '/ˈsteɪkhəʊldə/', pos: '名词', meaning: '利益相关者', contextNote: '商业管理高频词，指股东、员工、客户等所有受企业影响者', collocation: 'other stakeholders（其他利益相关者）' },
        { id: '2011-t3-allegation', word: 'allegation', ipa: '/ˌælɪˈɡeɪʃən/', pos: '名词', meaning: '指控，断言（常指未经证实）', contextNote: '新闻与法律语境高频词，动词为allege', collocation: 'make negative allegations（提出负面指控）' },
        { id: '2011-t3-boycott', word: 'boycott', ipa: '/ˈbɔɪkɒt/', pos: '动词/名词', meaning: '联合抵制', contextNote: '消费者维权或抗议行动中常见动词', collocation: 'boycott products（抵制产品）' },
        { id: '2011-t3-alleviate', word: 'alleviate', ipa: '/əˈliːvieɪt/', pos: '动词', meaning: '减轻，缓解，缓和', contextNote: '高频书面动词，等价于ease或relieve，只表“减轻”而非“根除”', collocation: 'alleviate some of the damage（减轻部分损失）' },
        { id: '2011-t3-orchestrated', word: 'orchestrated', ipa: '/ˈɔːkɪstreɪtɪd/', pos: '形容词', meaning: '精心策划的，协调统筹的', contextNote: '原意为“为管弦乐队编曲”，引申为“周密安排协调的”', collocation: 'well-orchestrated campaign（精心策划的行动）' },
        { id: '2011-t3-hijack', word: 'hijack', ipa: '/ˈhaɪdʒæk/', pos: '动词', meaning: '劫持，强行控制', contextNote: '在社交媒体语境下引申为反向利用并操纵品牌平台', collocation: 'hijack media（劫持媒体平台）' },
        { id: '2011-t3-curve', word: 'curve', ipa: '/kɜːv/', pos: '名词', meaning: '曲线；变化趋势', contextNote: 'steep learning curve指“需要付出很大努力才能掌握的陡峭学习曲线”', collocation: 'the learning curve has been steep（学习过程艰难陡峭）' }
      ]
    },
    {
      id: '2011-text-4',
      indexLabel: '第四篇',
      title: '明星育儿光环与现实幸福感落差',
      topicTag: '社会与心理',
      sourceInfo: '选自《大西洋月刊》等美式文化评论，借珍妮弗关于养育子女的封面报道，批判名人杂志渲染不切实际的育儿光环',
      overview: {
        mainIdea: '文章由珍妮弗引发热议的杂志文章切入——她提出应将幸福重新定义为“过去时状态”，而非逐时逐刻的快乐。接着作者讽刺当下社会过度歌颂生育、对无子女者缺乏公平，并直指名人杂志将单亲育儿描绘得轻松迷人是极不真实的；最后指出，虽然成年人未必会盲目跟风生孩子，但每周接触这些毫无压力的完美育儿形象，仍可能在潜意识里加剧人们对现实育儿生活的不满。',
        authorAttitude: '作者态度鲜明而略带辛辣反讽，对珍妮弗的观点持赞许态度（insightful, provocative），对名人杂志不切实际的育儿宣传则明确持批判与讽刺立场（hugely unrealistic, read: with round-the-clock help）。',
        examTips: '重点体会作者的反讽语气与修辞：kitten-killing（杀害小猫，极端类比社会对后悔生子的斥责）、baby-size holes（婴儿大小的空缺）、round-the-clock help（全天候帮手，揭穿明星“独自”抚养的真相），以及结尾“瑞秋发型”的类比。',
        structureFlow: [
          { para: '第一段', label: '引出封面热议', detail: '珍妮弗挑衅性的封面报道引发讨论，她主张把幸福视为“过去时状态”——当下磨人的育儿事后可化为巨大满足。' },
          { para: '第二段', label: '展示报刊常态', detail: '报摊上随处可见光鲜的明星母子封面，几乎每周都在宣扬迷人的母亲与准妈妈形象。' },
          { para: '第三段', label: '批判社会偏见', detail: '社会一味歌颂生育，后悔生子犹如大逆不道；不快乐的父母极少怀疑自己，而不快乐的无子女者却饱受指责。' },
          { para: '第四段', label: '揭穿明星幻象', detail: '研究显示父母比无子女伴侣更不幸福，单亲父母最甚，而明星杂志把有全天候帮手的单亲育儿描绘得易如反掌。' },
          { para: '第五段', label: '剖析潜意识影响', detail: '成年人明白生孩子不像剪发型，但每周看到的无压力育儿图像，可能已在潜意识中加剧我们对现实体验的不满。' }
        ]
      },
      paragraphs: [
        {
          id: 't4-p1',
          label: '第一段',
          summary: '引出珍妮弗引发热议的文章及其对幸福的新定义',
          sentences: [
            {
              id: 't4-p1-s1',
              en: 'It\'s no surprise that Jennifer Senior\'s insightful, provocative magazine cover story, "I Love My Children, I Hate My Life," is arousing much chatter—nothing gets people talking like the suggestion that child rearing is anything less than a completely fulfilling, life-enriching experience.',
              segments: [
                { text: 'It\'s no surprise ', role: 'main' },
                { text: 'that Jennifer Senior\'s insightful, provocative magazine cover story, "I Love My Children, I Hate My Life," is arousing much chatter—', role: 'clause' },
                { text: 'nothing gets people talking like the suggestion ', role: 'main' },
                { text: 'that child rearing is anything less than a completely fulfilling, life-enriching experience.', role: 'clause' }
              ],
              zh: '珍妮弗那篇深刻而挑衅的杂志封面报道《我爱我的孩子，我恨我的生活》引发了热烈讨论，这不足为奇——没有什么比暗示育儿并非完全令人充实、丰富人生的体验更能挑起人们的话匣子了。',
              isLongSentence: true,
              note: 'provocative意为“挑衅的、发人深省并引人争议的”；anything less than意为“绝非、并非完全是”。',
              analysis: {
                patternName: '形式主语与破折号解释加同位语从句',
                backboneEn: 'It\'s no surprise that the story is arousing chatter—nothing gets people talking like the suggestion.',
                backboneZh: '这篇报道引发热议毫不奇怪——没有什么比那种说法更让人议论纷纷。',
                breakdown: [
                  { chunk: 'that Jennifer Senior\'s insightful, provocative magazine cover story, "I Love My Children, I Hate My Life," is arousing much chatter', roleLabel: '真正主语从句', explanation: '说明不足为奇的具体事件，insightful与provocative直接体现作者赞赏。' },
                  { chunk: 'that child rearing is anything less than a completely fulfilling, life-enriching experience', roleLabel: '同位语从句', explanation: '解释suggestion的内容，挑战社会对育儿的完美化刻板印象。' }
                ],
                translationTip: '破折号后顺译为“没有什么比……更能引发议论了”，anything less than意译为“并非完全是”。',
                examPoint: '首句两个正面评价词insightful和provocative直接锚定作者对珍妮弗观点的支持态度。'
              }
            },
            {
              id: 't4-p1-s2',
              en: 'Rather than concluding that children make parents either happy or miserable, Senior suggests we need to redefine happiness: instead of thinking of it as something that can be measured by moment-to-moment joy, we should consider being happy as a past-tense condition.',
              segments: [
                { text: 'Rather than concluding ', role: 'modifier' },
                { text: 'that children make parents either happy or miserable, ', role: 'clause' },
                { text: 'Senior suggests ', role: 'main' },
                { text: 'we need to redefine happiness', role: 'clause' },
                { text: ': ', role: 'normal' },
                { text: 'instead of thinking of it as something ', role: 'modifier' },
                { text: 'that can be measured by moment-to-moment joy', role: 'clause' },
                { text: ', ', role: 'normal' },
                { text: 'we should consider being happy as a past-tense condition.', role: 'main' }
              ],
              zh: '珍妮弗并没有得出孩子让父母要么幸福要么痛苦的结论，而是建议我们需要重新定义幸福：与其把幸福视为一种可以通过时时刻刻的快乐来衡量的东西，不如把幸福看作一种“过去时状态”。',
              isLongSentence: true,
              note: 'rather than与instead of两度形成破立对比；past-tense condition指事后回望才能感受到的满足。',
              analysis: {
                patternName: '破立对比与冒号展开解释',
                backboneEn: 'Senior suggests we need to redefine happiness: we should consider being happy as a past-tense condition.',
                backboneZh: '珍妮弗建议重新定义幸福：应把幸福视为过去时状态。',
                breakdown: [
                  { chunk: 'Rather than concluding that children make parents either happy or miserable', roleLabel: '对比状语', explanation: '否定非黑即白的简单二元结论。' },
                  { chunk: 'instead of thinking of it as something that can be measured by moment-to-moment joy', roleLabel: '对比状语', explanation: '否定以当下瞬时快乐衡量幸福的标准。' },
                  { chunk: 'we should consider being happy as a past-tense condition', roleLabel: '核心定义', explanation: '给出新视角——幸福往往是在事后回想时才显现。' }
                ],
                translationTip: '把两个否定对比结构统一处理为“并没有……而是……”和“与其……不如……”，逻辑极其清晰。',
                examPoint: '细节题常考Senior如何重新定义幸福：核心是“回溯性的满足感”而非“即时的欢愉”。'
              }
            },
            {
              id: 't4-p1-s3',
              en: 'Even though the day-to-day experience of raising kids can be soul-crushingly hard, Senior writes that "the very things that in the moment dampen our moods can later be sources of intense gratification and delight."',
              segments: [
                { text: 'Even though the day-to-day experience of raising kids can be soul-crushingly hard, ', role: 'clause' },
                { text: 'Senior writes ', role: 'main' },
                { text: 'that "the very things ', role: 'clause' },
                { text: 'that in the moment dampen our moods ', role: 'clause' },
                { text: 'can later be sources of intense gratification and delight."', role: 'clause' }
              ],
              zh: '尽管日复一日的育儿体验有时艰难得让人心力交瘁，但珍妮弗写道：“那些在当下浇灭我们情绪的事情，日后却可能成为强烈满足感与喜悦的源泉。”',
              isLongSentence: false,
              note: 'the very作形容词表强调“恰恰正是”；dampen our moods意为“扫兴、让情绪低落”；gratification意为“满足感”。'
            }
          ]
        },
        {
          id: 't4-p2',
          label: '第二段',
          summary: '描绘报摊上充斥明星母子封面的常见现象',
          sentences: [
            {
              id: 't4-p2-s1',
              en: 'The magazine cover showing an attractive mother holding a cute baby is hardly the only Madonna-and-child image on newsstands this week.',
              segments: [
                { text: 'The magazine cover ', role: 'main' },
                { text: 'showing an attractive mother holding a cute baby ', role: 'modifier' },
                { text: 'is hardly the only Madonna-and-child image on newsstands this week.', role: 'main' }
              ],
              zh: '一张迷人母亲抱着可爱婴儿的杂志封面，绝非本周报摊上唯一的“圣母抱子”图像。',
              isLongSentence: false,
              note: 'Madonna-and-child原指基督教艺术中圣母抱圣婴的经典意象，此处借指光彩照人的明星妈妈与宝宝照片。hardly意为“几乎不、绝非”。'
            },
            {
              id: 't4-p2-s2',
              en: 'There are also stories about newly adoptive—and newly single—mom Sandra Bullock, as well as the usual "Jennifer Aniston is pregnant" news.',
              segments: [
                { text: 'There are also stories about newly adoptive—', role: 'main' },
                { text: 'and newly single—', role: 'modifier' },
                { text: 'mom Sandra Bullock, ', role: 'main' },
                { text: 'as well as the usual "Jennifer Aniston is pregnant" news.', role: 'modifier' }
              ],
              zh: '此外还有关于新近收养孩子——也新近恢单——的母亲桑德拉的报道，以及照例出现的“珍妮弗怀孕了”之类的新闻。',
              isLongSentence: false,
              note: '破折号插入and newly single强调单身母亲身份，为第四段批判名人杂志美化单亲育儿埋下伏笔。'
            },
            {
              id: 't4-p2-s3',
              en: 'Practically every week features at least one celebrity mom, or mom-to-be, smiling on the newsstands.',
              segments: [
                { text: 'Practically every week features at least one celebrity mom, ', role: 'main' },
                { text: 'or mom-to-be, ', role: 'modifier' },
                { text: 'smiling on the newsstands.', role: 'modifier' }
              ],
              zh: '几乎每周的报摊上，都会至少有一位微笑着的名人妈妈或准妈妈占据封面。',
              isLongSentence: false,
              note: 'feature作动词意为“以……为特色/主打”；mom-to-be意为“准妈妈”。'
            }
          ]
        },
        {
          id: 't4-p3',
          label: '第三段',
          summary: '批评社会一味歌颂生育而对无子女者缺乏公平',
          sentences: [
            {
              id: 't4-p3-s1',
              en: 'In a society that so persistently celebrates procreation, is it any wonder that admitting you regret having children is equivalent to admitting you support kitten-killing?',
              segments: [
                { text: 'In a society ', role: 'modifier' },
                { text: 'that so persistently celebrates procreation, ', role: 'clause' },
                { text: 'is it any wonder ', role: 'main' },
                { text: 'that admitting you regret having children is equivalent to admitting you support kitten-killing?', role: 'clause' }
              ],
              zh: '在一个如此执着地歌颂生育的社会里，承认自己后悔生孩子就等同于承认自己支持杀害小猫，这又有什么奇怪的呢？',
              isLongSentence: true,
              note: 'procreation意为“生育、繁殖”。以kitten-killing夸张反讽，说明社会舆论对“后悔生育”近乎零容忍。',
              analysis: {
                patternName: '反问句嵌套定语从句与主语从句',
                backboneEn: 'Is it any wonder that admitting regret is equivalent to admitting support for kitten-killing?',
                backboneZh: '承认后悔等同于承认支持杀害小猫，这有什么奇怪吗？',
                breakdown: [
                  { chunk: 'In a society that so persistently celebrates procreation', roleLabel: '背景状语与定语从句', explanation: '设定社会文化前提：生育被过度推崇。' },
                  { chunk: 'is it any wonder that...', roleLabel: '反问主句', explanation: '表达“不足为奇”，引出社会对异见者的极端道德评判。' }
                ],
                translationTip: '反问句保留中文语气“这又有什么奇怪的呢？”，突出作者犀利的反讽风格。',
                examPoint: 'be equivalent to意为“等同于”，是阅读理解逻辑等价题的常客。'
              }
            },
            {
              id: 't4-p3-s2',
              en: 'It doesn\'t seem quite fair, then, to compare the regrets of parents to the regrets of the childless.',
              segments: [
                { text: 'It doesn\'t seem quite fair, ', role: 'main' },
                { text: 'then, ', role: 'connector' },
                { text: 'to compare the regrets of parents to the regrets of the childless.', role: 'modifier' }
              ],
              zh: '那么，把父母的遗憾与无子女者的遗憾相提并论，似乎就不太公平了。',
              isLongSentence: false,
              note: 'then作插入副词表“那么、由此看来”。the childless用定冠词加形容词表示一类人“无子女者”。'
            },
            {
              id: 't4-p3-s3',
              en: 'Unhappy parents rarely are provoked to wonder if they shouldn\'t have had kids, but unhappy childless folks are bothered with the message that children are the single most important thing in the world: obviously their misery must be a direct result of the gaping baby-size holes in their lives.',
              segments: [
                { text: 'Unhappy parents rarely are provoked to wonder ', role: 'main' },
                { text: 'if they shouldn\'t have had kids, ', role: 'clause' },
                { text: 'but ', role: 'connector' },
                { text: 'unhappy childless folks are bothered with the message ', role: 'main' },
                { text: 'that children are the single most important thing in the world', role: 'clause' },
                { text: ': ', role: 'normal' },
                { text: 'obviously their misery must be a direct result of the gaping baby-size holes in their lives.', role: 'main' }
              ],
              zh: '不快乐的父母很少会被促使去想自己当初是不是不该生孩子，但不快乐的无子女者却饱受“孩子是世界上唯一最重要的东西”这一观念的困扰：显然，他们的痛苦一定是其生活中那一个个婴儿般大小的巨大空缺所直接导致的。',
              isLongSentence: true,
              note: 'obviously此处带明显反讽语气，是在复述社会加诸无子女者身上的武断逻辑。gaping意为“大张着的、触目惊心的”。',
              analysis: {
                patternName: '转折并列句与同位语从句加冒号反讽',
                backboneEn: 'Unhappy parents rarely wonder, but unhappy childless folks are bothered with the message.',
                backboneZh: '不快乐的父母很少怀疑，但无子女者却饱受那种信息困扰。',
                breakdown: [
                  { chunk: 'if they shouldn\'t have had kids', roleLabel: '宾语从句', explanation: '说明父母很少反思生育决定本身。' },
                  { chunk: 'that children are the single most important thing in the world', roleLabel: '同位语从句', explanation: '点明社会向无子女者灌输的单一价值观。' },
                  { chunk: 'obviously their misery must be a direct result of the gaping baby-size holes in their lives', roleLabel: '反讽推论', explanation: '模仿外界偏见口气，讽刺其将无子女者的一切不幸都归咎于没生孩子。' }
                ],
                translationTip: '冒号后保留“显然……一定是……”的反讽口吻，使读者一眼看穿作者其实是在批评这种逻辑。',
                examPoint: '考生切忌把obviously后的内容误读为作者本人真心认同的观点！'
              }
            }
          ]
        },
        {
          id: 't4-p4',
          label: '第四段',
          summary: '批判名人杂志渲染不切实际的单亲育儿轻松形象',
          sentences: [
            {
              id: 't4-p4-s1',
              en: 'Of course, the image of parenthood that celebrity magazines like Us Weekly and People present is hugely unrealistic, especially when the parents are single mothers like Bullock.',
              segments: [
                { text: 'Of course, ', role: 'connector' },
                { text: 'the image of parenthood ', role: 'main' },
                { text: 'that celebrity magazines like Us Weekly and People present ', role: 'clause' },
                { text: 'is hugely unrealistic, ', role: 'main' },
                { text: 'especially when the parents are single mothers like Bullock.', role: 'clause' }
              ],
              zh: '当然，《美国周刊》和《人物》等名人杂志所呈现的为人父母形象极其不切实际，尤其是当这些父母是像桑德拉那样的单身母亲时。',
              isLongSentence: false,
              note: 'hugely unrealistic直陈作者对名人杂志的批判立场。parenthood指“为人父母的状态”。'
            },
            {
              id: 't4-p4-s2',
              en: 'According to several studies concluding that parents are less happy than childless couples, single parents are the least happy of all.',
              segments: [
                { text: 'According to several studies ', role: 'modifier' },
                { text: 'concluding that parents are less happy than childless couples, ', role: 'modifier' },
                { text: 'single parents are the least happy of all.', role: 'main' }
              ],
              zh: '根据几项得出“父母比无子女伴侣更不幸福”结论的研究显示，单亲父母是所有人群中最不幸福的。',
              isLongSentence: false,
              note: 'concluding...为现在分词后置定语修饰studies，用研究数据反击杂志营造的完美幻象。'
            },
            {
              id: 't4-p4-s3',
              en: 'No shock there, considering how much work it is to raise a kid without a partner to lean on; yet to hear Sandra and Britney tell it, raising a kid on their "own" (read: with round-the-clock help) is a piece of cake.',
              segments: [
                { text: 'No shock there, ', role: 'main' },
                { text: 'considering how much work it is to raise a kid without a partner to lean on', role: 'modifier' },
                { text: '; ', role: 'normal' },
                { text: 'yet ', role: 'connector' },
                { text: 'to hear Sandra and Britney tell it, ', role: 'modifier' },
                { text: 'raising a kid on their "own" (read: with round-the-clock help) is a piece of cake.', role: 'main' }
              ],
              zh: '这毫不令人震惊，毕竟没有伴侣可以依靠而独自抚养孩子有多么辛苦可想而知；然而听桑德拉和布兰妮讲起来，“独自”抚养孩子（也就是有全天候帮手照料）简直易如反掌。',
              isLongSentence: false,
              note: 'lean on意为“依靠”；read作括号内插入词相当于“应该理解为、换句话说”；round-the-clock意为“全天候24小时的”；a piece of cake意为“小菜一碟”。'
            }
          ]
        },
        {
          id: 't4-p5',
          label: '第五段',
          summary: '指出完美的育儿图像会在潜意识里加剧现实不满',
          sentences: [
            {
              id: 't4-p5-s1',
              en: 'It\'s hard to imagine that many people are dumb enough to want children just because Reese and Angelina make it look so glamorous: most adults understand that a baby is not a haircut.',
              segments: [
                { text: 'It\'s hard to imagine ', role: 'main' },
                { text: 'that many people are dumb enough to want children ', role: 'clause' },
                { text: 'just because Reese and Angelina make it look so glamorous', role: 'clause' },
                { text: ': ', role: 'normal' },
                { text: 'most adults understand ', role: 'main' },
                { text: 'that a baby is not a haircut.', role: 'clause' }
              ],
              zh: '很难想象会有多少人蠢到仅仅因为瑞茜和安吉丽娜把生养孩子显得如此光鲜亮丽就想要孩子：大多数成年人都明白，宝宝可不是理个发型那么简单。',
              isLongSentence: false,
              note: 'glamorous意为“光鲜迷人的”。以haircut（发型）作幽默类比，说明生孩子是不可轻率模仿的重大决定。'
            },
            {
              id: 't4-p5-s2',
              en: 'But it\'s interesting to wonder if the images we see every week of stress-free, happiness-enhancing parenthood aren\'t in some small, subconscious way contributing to our own dissatisfactions with the actual experience, in the same way that a small part of us hoped getting "the Rachel" might make us look just a little bit like Jennifer Aniston.',
              segments: [
                { text: 'But it\'s interesting to wonder ', role: 'main' },
                { text: 'if the images ', role: 'clause' },
                { text: 'we see every week ', role: 'clause' },
                { text: 'of stress-free, happiness-enhancing parenthood aren\'t in some small, subconscious way contributing to our own dissatisfactions with the actual experience', role: 'clause' },
                { text: ', ', role: 'normal' },
                { text: 'in the same way ', role: 'modifier' },
                { text: 'that a small part of us hoped ', role: 'clause' },
                { text: 'getting "the Rachel" might make us look just a little bit like Jennifer Aniston.', role: 'clause' }
              ],
              zh: '但值得玩味的是，我们每周看到的那些毫无压力、增添幸福的育儿画面，是否正在以某种微小而潜移默化的方式，加剧着我们对真实育儿体验的不满——就像我们内心深处也曾有那么一丝指望，剪一个“瑞秋头”或许能让自己看起来有那么一点像珍妮弗一样。',
              isLongSentence: true,
              note: '全文压轴长难句。if引导宾语从句，aren\'t...contributing to否定疑问表达隐含肯定猜测；in the same way that...引出形象类比。',
              analysis: {
                patternName: '多重从句嵌套与结尾类比结构',
                backboneEn: 'It\'s interesting to wonder if the images aren\'t contributing to our dissatisfactions.',
                backboneZh: '值得思考的是，那些画面是否正在加剧我们的不满。',
                breakdown: [
                  { chunk: 'we see every week', roleLabel: '定语从句', explanation: '修饰the images，强调媒体影响的持续性与高频次。' },
                  { chunk: 'of stress-free, happiness-enhancing parenthood', roleLabel: '后置定语', explanation: '继续修饰the images，概括杂志渲染的理想化特征。' },
                  { chunk: 'in some small, subconscious way', roleLabel: '方式状语', explanation: '指明影响是微妙且潜意识层面的，分寸极其克制。' },
                  { chunk: 'in the same way that a small part of us hoped getting "the Rachel" might make us look just a little bit like Jennifer Aniston', roleLabel: '类比状语', explanation: '呼应前句haircut，用剪同款发型的微妙心理类比人们受完美育儿画面潜移默化的影响。' }
                ],
                translationTip: '把主干从句与结尾的in the same way类比用破折号隔开译出，避免长句层层缠绕。',
                examPoint: '主旨题与推断题高频考点：作者并非认为杂志直接诱导人们生子，而是怀疑它潜移默化地加重了现实中的育儿落差感。'
              }
            }
          ]
        }
      ],
      vocab: [
        { id: '2011-t4-provocative', word: 'provocative', ipa: '/prəˈvɒkətɪv/', pos: '形容词', meaning: '挑衅的，煽动性的，引人深思争议的', contextNote: '与insightful并列，在本文中表达对挑战传统观点文章的赞许', collocation: 'a provocative cover story（引人争议的封面报道）' },
        { id: '2011-t4-redefine', word: 'redefine', ipa: '/ˌriːdɪˈfaɪn/', pos: '动词', meaning: '重新定义，重新界定', contextNote: '动词前缀re表“再次”，点明珍妮弗的核心主张', collocation: 'redefine happiness（重新定义幸福）' },
        { id: '2011-t4-dampen', word: 'dampen', ipa: '/ˈdæmpən/', pos: '动词', meaning: '抑制，扫兴，使情绪低落；弄湿', contextNote: '由“打湿”引申为“泼冷水、削弱热情或心情”', collocation: 'dampen our moods（浇灭我们的情绪）' },
        { id: '2011-t4-gratification', word: 'gratification', ipa: '/ˌɡrætɪfɪˈkeɪʃən/', pos: '名词', meaning: '满足感，欣慰，喜悦', contextNote: '较satisfaction更为书面和强烈，形容深层心理回报', collocation: 'intense gratification（强烈的满足感）' },
        { id: '2011-t4-procreation', word: 'procreation', ipa: '/ˌprəʊkriˈeɪʃən/', pos: '名词', meaning: '生育，繁殖，生殖', contextNote: '正式社会学词汇，比having children更显严肃与客观', collocation: 'celebrate procreation（歌颂生育）' },
        { id: '2011-t4-equivalent', word: 'equivalent', ipa: '/ɪˈkwɪvələnt/', pos: '形容词/名词', meaning: '等价的，等同的；等价物', contextNote: '高频逻辑词，固定搭配be equivalent to', collocation: 'be equivalent to admitting（等同于承认）' },
        { id: '2011-t4-provoke', word: 'provoke', ipa: '/prəˈvəʊk/', pos: '动词', meaning: '促使，激发；激怒，挑衅', contextNote: '与首段provocative同源，本文中为中性义“引发、促使去思考”', collocation: 'be provoked to wonder（被促使去思考）' },
        { id: '2011-t4-gaping', word: 'gaping', ipa: '/ˈɡeɪpɪŋ/', pos: '形容词', meaning: '大张着的，巨大的，触目惊心的', contextNote: '常形容裂缝、空洞或显著缺口，带强烈画面感', collocation: 'gaping baby-size holes（婴儿般大小的巨大空缺）' },
        { id: '2011-t4-unrealistic', word: 'unrealistic', ipa: '/ˌʌnrɪəˈlɪstɪk/', pos: '形容词', meaning: '不切实际的，不符合现实的', contextNote: '作者批判名人杂志育儿宣传的核心评价词', collocation: 'hugely unrealistic（极其不切实际）' },
        { id: '2011-t4-glamorous', word: 'glamorous', ipa: '/ˈɡlæmərəs/', pos: '形容词', meaning: '光鲜迷人的，富有魅力的', contextNote: '常用于形容明星、时尚或表面浮华的生活方式', collocation: 'make it look glamorous（使其显得光鲜亮丽）' },
        { id: '2011-t4-subconscious', word: 'subconscious', ipa: '/ˌsʌbˈkɒnʃəs/', pos: '形容词/名词', meaning: '潜意识的，下意识的；潜意识', contextNote: '前缀sub表“在……之下”，精准刻画媒体影响的隐蔽性', collocation: 'in a subconscious way（以潜意识的方式）' },
        { id: '2011-t4-parenthood', word: 'parenthood', ipa: '/ˈpeərənthʊd/', pos: '名词', meaning: '父母身份，为人父母的状态', contextNote: '后缀hood表“身份/状态”，类似childhood、adulthood', collocation: 'the image of parenthood（为人父母的形象）' }
      ]
    }
  ]
};

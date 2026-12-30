window.KAOYAN_DATA = window.KAOYAN_DATA || {};

window.KAOYAN_DATA[2021] = {
  year: 2021,
  title: '2021年考研英语一',
  passages: [
    {
      id: '2021-text-1',
      indexLabel: '第一篇',
      title: '英国铁路票价上涨与服务困局',
      topicTag: '经济与社会',
      sourceInfo: '选自英国《每日电讯报》社论，评析英国铁路票价连年跑赢通胀、罢工频发与改革滞后等问题',
      overview: {
        mainIdea: '文章批评英国铁路运营商每年初持续大幅涨价却未能提供相匹配的基本服务，指出频繁罢工与维护不善正激起乘客合理愤怒，敦促政府通过最低服务立法与一揽子改革切实改善铁路现状，否则国有化威胁将卷土重来。',
        authorAttitude: '作者立场鲜明而务实：对铁路运营商只顾涨价与工会在罢工中的责任持批评态度，对乘客承受高额通勤负担却遭遇恶劣服务的处境表达强烈同情，并警示政府必须尽快采取实质性改革措施。',
        examTips: '关注段落间的逻辑推进：首段质疑票价年年上涨的合理性，次段引出政府辩护与地区失衡，第三段以However转折切入罢工与赔偿争议，末段提出政策方案与国有化警告。注意it is all very well... but...的让步转折结构以及seen off、with a vengeance等习语的准确理解。',
        structureFlow: [
          { para: '第一段', label: '质疑年年涨价', detail: '痛批铁路运营商每年一月照例涨价且幅度高于通胀指数，加重通勤者负担。' },
          { para: '第二段', label: '剖析政策辩护', detail: '解释政府将成本转嫁给乘客而非全体纳税人的理由，并指出地区关注度失衡。' },
          { para: '第三段', label: '转折批判罢工', detail: '指出乘客支付高额票价却饱受严重罢工折磨，明确工会责任并呼吁赔偿受影响乘客。' },
          { para: '第四段', label: '敦促实质改革', detail: '肯定政府最低服务立法承诺，警告若不尽快回应乘客正当愤怒，国有化将卷土重来。' }
        ]
      },
      paragraphs: [
        {
          id: 't1-p1',
          label: '第一段',
          summary: '质疑英国铁路票价每年高于通胀的例行上涨',
          sentences: [
            {
              id: 't1-p1-s1',
              en: 'How can the train operators possibly justify yet another increase to rail passenger fares?',
              segments: [
                { text: 'How can the train operators possibly justify ', role: 'main' },
                { text: 'yet another increase to rail passenger fares?', role: 'main' }
              ],
              zh: '铁路运营商究竟怎么能为又一次上调客运票价找到正当理由呢？',
              isLongSentence: false,
              note: '开篇反问直接亮明批判态度。justify意为“证明……正当”，possibly加强质疑语气，yet another表达“又一次”的厌烦感。'
            },
            {
              id: 't1-p1-s2',
              en: 'It has become a grimly reliable annual ritual: every January the cost of travelling by train rises, imposing a significant extra burden on those who have no option but to use the rail network to get to work or otherwise.',
              segments: [
                { text: 'It has become a grimly reliable annual ritual: ', role: 'main' },
                { text: 'every January the cost of travelling by train rises', role: 'main' },
                { text: ', ', role: 'normal' },
                { text: 'imposing a significant extra burden on those ', role: 'modifier' },
                { text: 'who have no option but to use the rail network to get to work or otherwise.', role: 'clause' }
              ],
              zh: '这已经成为一种令人沮丧却准时上演的年度惯例：每年一月乘火车出行的成本都会上涨，给那些除了乘火车上班或办事别无选择的人施加沉重的额外负担。',
              isLongSentence: true,
              note: '冒号后解释annual ritual的具体内容，现在分词短语imposing...表示伴随结果。have no option but to do意为“别无选择只能做某事”。',
              analysis: {
                patternName: '冒号解释与现在分词结果状语嵌套定语从句',
                backboneEn: 'It has become an annual ritual: the cost rises, imposing a burden on those.',
                backboneZh: '这成了年度惯例：成本上涨，给那些人施加负担。',
                breakdown: [
                  { chunk: 'grimly reliable annual ritual', roleLabel: '讽刺性表语', explanation: 'grimly（冷峻而令人郁闷地）与reliable（准时可靠的）搭配，讽刺票价年年必涨。' },
                  { chunk: 'imposing a significant extra burden on those', roleLabel: '结果状语', explanation: '现在分词作状语，承接前文票价上涨的自然结果。' },
                  { chunk: 'who have no option but to use the rail network to get to work or otherwise', roleLabel: '定语从句', explanation: '修饰先行词those，说明受影响最深的是刚性通勤及出行群体。' }
                ],
                translationTip: '冒号后可顺译为独立分句，imposing引导的短语用“从而给……带来……”衔接，并将who从句前置为“那些别无选择只能……的人”。',
                examPoint: 'or otherwise意为“或出于其他目的”，阅读题常借those who have no option but to...定位被迫承受涨价的受害群体。'
              }
            },
            {
              id: 't1-p1-s3',
              en: "This year's rise, an average of 2.7 percent, may be a fraction lower than last year's, but it is still well above the official Consumer Price Index (CPI) measure of inflation.",
              segments: [
                { text: "This year's rise, ", role: 'main' },
                { text: 'an average of 2.7 percent, ', role: 'modifier' },
                { text: "may be a fraction lower than last year's", role: 'main' },
                { text: ', ', role: 'normal' },
                { text: 'but ', role: 'connector' },
                { text: 'it is still well above the official Consumer Price Index (CPI) measure of inflation.', role: 'main' }
              ],
              zh: '今年的涨幅平均为2.7%，或许比去年略低一点，但仍远高于官方衡量通胀的居民消费价格指数。',
              isLongSentence: false,
              note: 'may...but...构成典型让步转折。a fraction在此指“一点点、微弱幅度”；well above意为“远高于”。'
            }
          ]
        },
        {
          id: 't1-p2',
          label: '第二段',
          summary: '阐释政府允许涨价的理由及地区关注度失衡',
          sentences: [
            {
              id: 't1-p2-s1',
              en: 'Successive governments have permitted such increases on the grounds that the cost of investing in and running the rail network should be borne by those who use it, rather than the general taxpayer.',
              segments: [
                { text: 'Successive governments have permitted such increases ', role: 'main' },
                { text: 'on the grounds ', role: 'modifier' },
                { text: 'that the cost of investing in and running the rail network should be borne by those ', role: 'clause' },
                { text: 'who use it, ', role: 'clause' },
                { text: 'rather than the general taxpayer.', role: 'modifier' }
              ],
              zh: '历届政府之所以允许此类涨价，理由是投资和运营铁路网络的成本应由使用者而非全体普通纳税人承担。',
              isLongSentence: true,
              note: 'on the grounds that意为“以……为理由”，引导同位语从句解释grounds。be borne by是bear（承担）的被动形式。',
              analysis: {
                patternName: '同位语从句嵌套定语从句',
                backboneEn: 'Successive governments have permitted such increases.',
                backboneZh: '历届政府一直允许此类涨价。',
                breakdown: [
                  { chunk: 'on the grounds that...', roleLabel: '原因状语与同位语从句', explanation: '交代政府放行涨价的官方政策依据，that不作成分。' },
                  { chunk: 'the cost of investing in and running the rail network', roleLabel: '从句主语', explanation: '两个并列动名词共享宾语the rail network。' },
                  { chunk: 'by those who use it, rather than the general taxpayer', roleLabel: '对比性施动者', explanation: '点明“谁使用谁付费”的原则，与普通纳税人形成鲜明对比。' }
                ],
                translationTip: '将on the grounds that译为“理由是……”，把those who use it译为“铁路使用者”，使对比更加干脆利落。',
                examPoint: 'successive意为“历届的、连续的”，注意不要与successful（成功的）混淆；bear的过去分词borne常考“承担费用/责任”。'
              }
            },
            {
              id: 't1-p2-s2',
              en: 'Why, the argument goes, should a car-driving pensioner from Lincolnshire have to subsidise the daily commute of a stockbroker from Surrey?',
              segments: [
                { text: 'Why, ', role: 'main' },
                { text: 'the argument goes, ', role: 'modifier' },
                { text: 'should a car-driving pensioner from Lincolnshire have to subsidise the daily commute of a stockbroker from Surrey?', role: 'main' }
              ],
              zh: '按照这种论调，林肯郡一位自己开车的退休老人，凭什么要补贴萨里郡一位股票经纪人的日常通勤呢？',
              isLongSentence: false,
              note: 'the argument goes作插入语，引出上述观点的通俗例证。作者借普通退休老人与富裕股票经纪人的悬殊对比，形象还原了“使用者付费”的辩护逻辑。'
            },
            {
              id: 't1-p2-s3',
              en: 'Equally, there is a sense that the travails of commuters in the South East, many of whom will face among the biggest rises, have received too much attention compared to those who must endure the relatively poor infrastructure of the Midlands and the North.',
              segments: [
                { text: 'Equally, ', role: 'connector' },
                { text: 'there is a sense ', role: 'main' },
                { text: 'that the travails of commuters in the South East, ', role: 'clause' },
                { text: 'many of whom will face among the biggest rises, ', role: 'clause' },
                { text: 'have received too much attention ', role: 'clause' },
                { text: 'compared to those ', role: 'modifier' },
                { text: 'who must endure the relatively poor infrastructure of the Midlands and the North.', role: 'clause' }
              ],
              zh: '同样，人们也普遍觉得，与那些不得不忍受中部和北部相对落后基础设施的乘客相比，东南部通勤者的苦难（其中许多人将面临最大涨幅之一）受到了过多关注。',
              isLongSentence: true,
              note: 'there is a sense that...意为“人们普遍有这样一种感觉”。句中同时嵌入非限制性定语从句many of whom...和限制性定语从句who must endure...。',
              analysis: {
                patternName: '同位语从句与双定语从句多层嵌套',
                backboneEn: 'There is a sense that the travails have received too much attention.',
                backboneZh: '有一种感觉认为这些苦难受到了过多关注。',
                breakdown: [
                  { chunk: 'the travails of commuters in the South East', roleLabel: '同位语从句主语', explanation: 'travails指“艰难处境、煎熬”，核心词决定谓语用复数have received。' },
                  { chunk: 'many of whom will face among the biggest rises', roleLabel: '插入式定语从句', explanation: '修饰commuters，补充交代东南部通勤者受涨价冲击最重。' },
                  { chunk: 'compared to those who must endure the relatively poor infrastructure of the Midlands and the North', roleLabel: '比较状语与定语从句', explanation: 'those指代commuters，点明地区间基础设施与舆论关注的不平衡。' }
                ],
                translationTip: '先译出主干“同样，人们觉得”，再把compared to引导的比较部分提前到“受到了过多关注”之前，中文更合乎逻辑。',
                examPoint: 'travails为书面高频词，表“痛苦、艰难”；注意区分South East与Midlands/North的地域对比。'
              }
            }
          ]
        },
        {
          id: 't1-p3',
          label: '第三段',
          summary: '批评罢工造成严重干扰并呼吁赔偿受害乘客',
          sentences: [
            {
              id: 't1-p3-s1',
              en: 'However, over the past 12 months, those commuters have also experienced some of the worst rail strikes in years.',
              segments: [
                { text: 'However, ', role: 'connector' },
                { text: 'over the past 12 months, ', role: 'modifier' },
                { text: 'those commuters have also experienced some of the worst rail strikes in years.', role: 'main' }
              ],
              zh: '然而，在过去12个月里，这些通勤者还经历了多年来最严重的一些铁路罢工。',
              isLongSentence: false,
              note: 'However强力转折，将讨论从“涨价争议”拉回“服务质量失格”。'
            },
            {
              id: 't1-p3-s2',
              en: 'It is all very well train operators trumpeting the improvements they are making to the network, but passengers should be able to expect a basic level of service for the substantial sums they are now paying to travel.',
              segments: [
                { text: 'It is all very well train operators trumpeting the improvements ', role: 'main' },
                { text: 'they are making to the network, ', role: 'clause' },
                { text: 'but ', role: 'connector' },
                { text: 'passengers should be able to expect a basic level of service ', role: 'main' },
                { text: 'for the substantial sums ', role: 'modifier' },
                { text: 'they are now paying to travel.', role: 'clause' }
              ],
              zh: '铁路运营商大肆吹嘘他们正在对铁路网做出的改进固然不错，但乘客既然如今为出行支付了巨额费用，理应能够期待最基本的服务水准。',
              isLongSentence: true,
              note: 'It is all very well... but...是经典英式议论让步句型，字面是“……固然很好，但是……”，实则委婉否定前半句的借口。',
              analysis: {
                patternName: '让步转折句型嵌套省略关系词的定语从句',
                backboneEn: 'It is all very well [for operators] trumpeting the improvements, but passengers should expect a basic level of service.',
                backboneZh: '运营商吹嘘改进固然不错，但乘客应能期待基本服务。',
                breakdown: [
                  { chunk: 'train operators trumpeting the improvements', roleLabel: '动名词复合结构', explanation: 'trumpet作动词意为“大肆宣扬、鼓吹”，含轻微讽刺意味。' },
                  { chunk: 'they are making to the network', roleLabel: '定语从句', explanation: '省略关系代词that/which，修饰improvements。' },
                  { chunk: 'for the substantial sums they are now paying to travel', roleLabel: '原因/交换状语', explanation: 'for表示“作为……的回报”，后接省略关系词的定语从句修饰sums。' }
                ],
                translationTip: 'It is all very well可灵活译为“……固然好听/说得轻巧”，转折后突出“支付巨款理应享受基本服务”的逻辑反差。',
                examPoint: 'trumpet作为熟词僻义动词常考“大力宣扬”；substantial sums指“巨额资金”。'
              }
            },
            {
              id: 't1-p3-s3',
              en: 'The responsibility for the latest wave of strikes rests on the unions.',
              segments: [
                { text: 'The responsibility for the latest wave of strikes ', role: 'main' },
                { text: 'rests on the unions.', role: 'main' }
              ],
              zh: '最新一波罢工的责任在于工会。',
              isLongSentence: false,
              note: '短句直截了当点明归责。rest on意为“落在……身上、取决于”。'
            },
            {
              id: 't1-p3-s4',
              en: 'However, there is a strong case that those who have been worst affected by industrial action should receive compensation for the disruption they have suffered.',
              segments: [
                { text: 'However, ', role: 'connector' },
                { text: 'there is a strong case ', role: 'main' },
                { text: 'that those ', role: 'clause' },
                { text: 'who have been worst affected by industrial action ', role: 'clause' },
                { text: 'should receive compensation ', role: 'clause' },
                { text: 'for the disruption they have suffered.', role: 'modifier' }
              ],
              zh: '然而，有充分理由认为，那些受罢工行动影响最严重的乘客，应当为其遭受的出行中断获得赔偿。',
              isLongSentence: false,
              note: 'there is a strong case that...意为“有充分理由认为……”。industrial action是英式新闻高频委婉语，特指“罢工等劳资行动”。'
            }
          ]
        },
        {
          id: 't1-p4',
          label: '第四段',
          summary: '评估政府改革举措并警示国有化风险卷土重来',
          sentences: [
            {
              id: 't1-p4-s1',
              en: 'The Government has pledged to change the law to introduce a minimum service requirement so that, even when strikes occur, services can continue to operate.',
              segments: [
                { text: 'The Government has pledged to change the law ', role: 'main' },
                { text: 'to introduce a minimum service requirement ', role: 'modifier' },
                { text: 'so that, ', role: 'connector' },
                { text: 'even when strikes occur, ', role: 'clause' },
                { text: 'services can continue to operate.', role: 'clause' }
              ],
              zh: '政府已承诺修改法律以引入最低服务标准要求，以便即使发生罢工，铁路服务仍能继续维持运转。',
              isLongSentence: false,
              note: 'pledge to do意为“郑重承诺做某事”。so that引导目的状语从句，内部嵌套even when让步时间状语从句。'
            },
            {
              id: 't1-p4-s2',
              en: "This should form part of a wider package of measures to address the long-running problems on Britain's railways.",
              segments: [
                { text: 'This should form part of a wider package of measures ', role: 'main' },
                { text: "to address the long-running problems on Britain's railways.", role: 'modifier' }
              ],
              zh: '这应当成为解决英国铁路长期痼疾的一揽子更广泛措施的一部分。',
              isLongSentence: false,
              note: 'a package of measures意为“一揽子举措”；address在此作动词，意为“设法解决、应对”。'
            },
            {
              id: 't1-p4-s3',
              en: 'Yes, more investment is needed, but passengers will not be willing to pay more indefinitely if they must also endure cramped, unreliable services, punctuated by regular chaos when timetables are changed, or planned maintenance is managed incompetently.',
              segments: [
                { text: 'Yes, more investment is needed, ', role: 'main' },
                { text: 'but ', role: 'connector' },
                { text: 'passengers will not be willing to pay more indefinitely ', role: 'main' },
                { text: 'if they must also endure cramped, unreliable services, ', role: 'clause' },
                { text: 'punctuated by regular chaos ', role: 'modifier' },
                { text: 'when timetables are changed, or planned maintenance is managed incompetently.', role: 'clause' }
              ],
              zh: '诚然，更多投资确有必要，但如果乘客还必须忍受拥挤不堪、不可靠的服务——而且每逢时刻表调整或计划内维修管理不善便陷入定期混乱——他们不会愿意无限期地多付钱。',
              isLongSentence: true,
              note: 'be punctuated by原意为“被标点隔开”，引申为“不时被……打断”。incompetently直击运营管理无能。',
              analysis: {
                patternName: '条件状语从句嵌套分词定语与时间状语从句',
                backboneEn: 'More investment is needed, but passengers will not be willing to pay more indefinitely.',
                backboneZh: '需要更多投资，但乘客不会愿意无限期多付钱。',
                breakdown: [
                  { chunk: 'if they must also endure cramped, unreliable services', roleLabel: '条件状语从句', explanation: '提出乘客拒绝继续买单的现实前提。' },
                  { chunk: 'punctuated by regular chaos', roleLabel: '过去分词定语', explanation: '修饰services，形象描绘日常服务屡屡被混乱打断。' },
                  { chunk: 'when timetables are changed, or planned maintenance is managed incompetently', roleLabel: '时间状语从句', explanation: '列举引发定期混乱的两大具体运营失职场景。' }
                ],
                translationTip: '可将if条件从句前置到“他们不会愿意……”之前，并用破折号引出punctuated by的补充说明，避免句式头重脚轻。',
                examPoint: 'indefinitely意为“无限期地”；punctuated by是考研极高频的比喻性动词短语。'
              }
            },
            {
              id: 't1-p4-s4',
              en: 'The threat of nationalisation may have been seen off for now, but it will return with a vengeance if the justified anger of passengers is not addressed in short order.',
              segments: [
                { text: 'The threat of nationalisation may have been seen off for now, ', role: 'main' },
                { text: 'but ', role: 'connector' },
                { text: 'it will return with a vengeance ', role: 'main' },
                { text: 'if the justified anger of passengers is not addressed in short order.', role: 'clause' }
              ],
              zh: '铁路国有化的威胁或许暂时被击退了，但倘若乘客正当的愤怒不能在短期内得到妥善回应，它必将更加猛烈地卷土重来。',
              isLongSentence: false,
              note: 'see off意为“击退、摆脱”；with a vengeance意为“更加猛烈地、变本加厉地”；in short order意为“迅速地、很快”。末句构成全文最有力的收束警告。'
            }
          ]
        }
      ],
      vocab: [
        { id: '2021-t1-justify', word: 'justify', ipa: '/ˈdʒʌstɪfaɪ/', pos: '动词', meaning: '证明……正当，为……辩护', contextNote: '议论文高频动词，常与质疑或论证语境绑定', collocation: 'justify another increase（为再次涨价找理由）' },
        { id: '2021-t1-ritual', word: 'ritual', ipa: '/ˈrɪtʃuəl/', pos: '名词', meaning: '惯例，仪式，例行公事', contextNote: '此处带讽刺色彩，指年年准时上演的涨价戏码', collocation: 'a grimly reliable annual ritual（令人沮丧的年度惯例）' },
        { id: '2021-t1-successive', word: 'successive', ipa: '/səkˈsesɪv/', pos: '形容词', meaning: '历届的，连续的，接连的', contextNote: '切勿与successful混淆，真题常用来修饰政府或年份', collocation: 'successive governments（历届政府）' },
        { id: '2021-t1-subsidise', word: 'subsidise', ipa: '/ˈsʌbsɪdaɪz/', pos: '动词', meaning: '补贴，资助', contextNote: '美式拼写为subsidize，经济政策类阅读常客', collocation: 'subsidise the daily commute（补贴日常通勤）' },
        { id: '2021-t1-travails', word: 'travails', ipa: '/ˈtræveɪlz/', pos: '名词', meaning: '苦难，煎熬，艰难处境', contextNote: '书面化复数名词，强调整日通勤的痛苦经历', collocation: 'the travails of commuters（通勤者的煎熬）' },
        { id: '2021-t1-trumpet', word: 'trumpet', ipa: '/ˈtrʌmpɪt/', pos: '动词', meaning: '大肆宣扬，吹嘘', contextNote: '熟词僻义，由名词“小号”引申为高调宣扬', collocation: 'trumpeting the improvements（大肆吹嘘改进措施）' },
        { id: '2021-t1-industrial-action', word: 'industrial action', ipa: '/ɪnˈdʌstriəl ˈækʃən/', pos: '名词短语', meaning: '劳资抗议行动（尤指罢工）', contextNote: '英式新闻标准表达，不要字面误译为“工业行为”', collocation: 'affected by industrial action（受罢工影响）' },
        { id: '2021-t1-compensation', word: 'compensation', ipa: '/ˌkɒmpenˈseɪʃən/', pos: '名词', meaning: '赔偿，补偿', contextNote: '常与介词for搭配说明受损害的事项', collocation: 'receive compensation for the disruption（因中断获得赔偿）' },
        { id: '2021-t1-pledge', word: 'pledge', ipa: '/pledʒ/', pos: '动词', meaning: '郑重承诺，保证', contextNote: '比promise更正式，常见于政府政策报道', collocation: 'pledge to change the law（承诺修法）' },
        { id: '2021-t1-indefinitely', word: 'indefinitely', ipa: '/ɪnˈdefɪnətli/', pos: '副词', meaning: '无限期地，不确定地', contextNote: '由definite加否定前缀in构成，阅读高频副词', collocation: 'pay more indefinitely（无限期多付钱）' },
        { id: '2021-t1-punctuate', word: 'punctuate', ipa: '/ˈpʌŋktʃueɪt/', pos: '动词', meaning: '不时打断；给……加标点', contextNote: '被动语态be punctuated by在真题中常表“频频出现某种干扰”', collocation: 'punctuated by regular chaos（屡屡被混乱打断）' },
        { id: '2021-t1-vengeance', word: 'vengeance', ipa: '/ˈvendʒəns/', pos: '名词', meaning: '复仇，报复；猛烈', contextNote: '习语with a vengeance意为“更加猛烈地、卷土重来”', collocation: 'return with a vengeance（更加猛烈地卷土重来）' }
      ]
    },
    {
      id: '2021-text-2',
      indexLabel: '第二篇',
      title: '印尼扶贫计划意外遏制森林砍伐',
      topicTag: '自然与环境',
      sourceInfo: '选自美国《科学新闻》报道，介绍约翰斯霍普金斯大学经济学家Paul Ferraro对印尼有条件现金转移支付（CCT）项目环保效应的实证研究',
      overview: {
        mainIdea: '尽管扶贫与环保长期被视为互相冲突的目标，但最新实证研究发现，印尼推行的有条件现金转移支付（CCT）反贫困项目与该国森林砍伐率下降30%显著相关，原因在于农村贫困人口将补贴当作应对恶劣天气的临时保险，从而减少了开荒种稻的需求。',
        authorAttitude: '作者保持客观严谨的科学报道态度，既肯定该研究打破传统认知的积极发现（“利人亦利环境”），也审慎保留其外推适用性的未知空间（whether this research translates elsewhere is anybody\'s guess）。',
        examTips: '梳理“传统认知—反例研究—原因机制—推广前景”四步脉络。命题常在第四段考查相关性（correlation）与因果性（causality）的区别，以及在末段考查Ferraro对研究结果可迁移性（transferability）的判断。',
        structureFlow: [
          { para: '第一段', label: '引出转折现象', detail: '点明印尼森林砍伐增速连续三年放缓，并指出扶贫项目可能是原因之一。' },
          { para: '第二段', label: '解释CCT项目', detail: '介绍2007年启动的有条件现金转移支付项目及其在全球及印尼的减贫成效。' },
          { para: '第三段', label: '提出传统矛盾', detail: '指出CCT项目通常不考虑环境影响，扶贫与环保常被视作互相冲突的目标。' },
          { para: '第四段', label: '辨析因果关系', detail: '强调相关不等于因果，并回顾墨西哥旧研究如何支持了扶贫毁林的传统观点。' },
          { para: '第五段', label: '引出印尼研究', detail: '转折说明扶贫未必伤害环境，交代Ferraro对热带雨林大国印尼的调查动机。' },
          { para: '第六段', label: '呈现核心数据', detail: '通过卫星数据分析显示，该扶贫项目与森林砍伐减少30%密切相关。' },
          { para: '第七段', label: '揭示作用机制', detail: '解释农村穷人将现金作为抵御恶劣天气的临时保险，无需再毁林增种水稻。' },
          { para: '第八段', label: '展望外推价值', detail: '评估结论在其他亚洲地区推广的可能，并凸显其减排收益远超项目成本。' }
        ]
      },
      paragraphs: [
        {
          id: 't2-p1',
          label: '第一段',
          summary: '指出印尼森林砍伐放缓可能归功于反贫困项目',
          sentences: [
            {
              id: 't2-p1-s1',
              en: "Last year marked the third year in a row of when Indonesia's bleak rate of deforestation has slowed in pace.",
              segments: [
                { text: 'Last year marked the third year in a row ', role: 'main' },
                { text: "of when Indonesia's bleak rate of deforestation has slowed in pace.", role: 'clause' }
              ],
              zh: '去年标志着印尼令人担忧的森林砍伐速度连续第三年放缓。',
              isLongSentence: false,
              note: 'in a row意为“连续地”；bleak意为“暗淡的、不容乐观的”。首句交代积极转向的大背景。'
            },
            {
              id: 't2-p1-s2',
              en: "One reason for the turnaround may be the country's antipoverty program.",
              segments: [
                { text: 'One reason for the turnaround ', role: 'main' },
                { text: "may be the country's antipoverty program.", role: 'main' }
              ],
              zh: '这一局势好转的原因之一可能是该国的反贫困项目。',
              isLongSentence: false,
              note: 'turnaround意为“好转、局势扭转”。用may be保持科学报道应有的审慎措辞。'
            }
          ]
        },
        {
          id: 't2-p2',
          label: '第二段',
          summary: '说明印尼有条件现金转移支付项目的运作方式与成效',
          sentences: [
            {
              id: 't2-p2-s1',
              en: 'In 2007, Indonesia started phasing in a program that gives money to its poorest residents under certain conditions, such as requiring people to keep kids in school or get regular medical care.',
              segments: [
                { text: 'In 2007, ', role: 'modifier' },
                { text: 'Indonesia started phasing in a program ', role: 'main' },
                { text: 'that gives money to its poorest residents under certain conditions, ', role: 'clause' },
                { text: 'such as requiring people to keep kids in school or get regular medical care.', role: 'modifier' }
              ],
              zh: '2007年，印尼开始分阶段推行一项计划，在特定条件下向最贫困居民发放现金，例如要求他们让孩子继续上学或定期接受医疗检查。',
              isLongSentence: true,
              note: 'phase in是政策类高频短语，意为“逐步引进、分阶段推行”，其反义词为phase out（逐步淘汰）。',
              analysis: {
                patternName: '定语从句与such as举例补充',
                backboneEn: 'Indonesia started phasing in a program.',
                backboneZh: '印尼开始分阶段推行一项计划。',
                breakdown: [
                  { chunk: 'that gives money to its poorest residents under certain conditions', roleLabel: '定语从句', explanation: '修饰a program，完整定义何为“有条件现金转移支付”。' },
                  { chunk: 'such as requiring people to keep kids in school or get regular medical care', roleLabel: '举例状语', explanation: '具象说明发放现金需满足的两项教育与医疗附加条件。' }
                ],
                translationTip: '先译时间与主干“2007年印尼开始分阶段推行一项计划”，再把定语从句顺译为独立短句交代内容与条件。',
                examPoint: 'phase in/out属于考研阅读极易考查的政策动词短语；under certain conditions对应下文CCT中的conditional。'
              }
            },
            {
              id: 't2-p2-s2',
              en: 'Called conditional cash transfers or CCTs, these social assistance programs are designed to reduce inequality and break the cycle of poverty.',
              segments: [
                { text: 'Called conditional cash transfers or CCTs, ', role: 'modifier' },
                { text: 'these social assistance programs are designed to reduce inequality and break the cycle of poverty.', role: 'main' }
              ],
              zh: '这类社会救助计划被称为“有条件现金转移支付”（简称CCT），旨在缩小不平等并打破贫困循环。',
              isLongSentence: false,
              note: '过去分词短语Called...置于句首作状语，自然引出专有术语定义。'
            },
            {
              id: 't2-p2-s3',
              en: "They're already used in dozens of countries worldwide.",
              segments: [
                { text: "They're already used ", role: 'main' },
                { text: 'in dozens of countries worldwide.', role: 'modifier' }
              ],
              zh: '它们目前已在全世界数十个国家得到采用。',
              isLongSentence: false,
              note: '说明CCT并非印尼独创，而是全球广泛使用的成熟减贫工具。'
            },
            {
              id: 't2-p2-s4',
              en: 'In Indonesia, the program has provided enough food and medicine to substantially reduce severe growth problems among children.',
              segments: [
                { text: 'In Indonesia, ', role: 'modifier' },
                { text: 'the program has provided enough food and medicine ', role: 'main' },
                { text: 'to substantially reduce severe growth problems among children.', role: 'modifier' }
              ],
              zh: '在印尼，该项目提供了充足的食物和药品，大幅减少了儿童严重的发育问题。',
              isLongSentence: false,
              note: 'substantially意为“显著地、大幅地”。本句交代项目在传统民生领域的确凿成效。'
            }
          ]
        },
        {
          id: 't2-p3',
          label: '第三段',
          summary: '点出扶贫与环保传统上被视为冲突目标',
          sentences: [
            {
              id: 't2-p3-s1',
              en: "But CCT programs don't generally consider effects on the environment.",
              segments: [
                { text: 'But ', role: 'connector' },
                { text: "CCT programs don't generally consider effects on the environment.", role: 'main' }
              ],
              zh: '但CCT项目通常并不考虑对环境产生的影响。',
              isLongSentence: false,
              note: 'But转折，切入文章核心关切——扶贫政策与生态环境之间的张力。'
            },
            {
              id: 't2-p3-s2',
              en: 'In fact, poverty alleviation and environmental protection are often viewed as conflicting goals, says Paul Ferraro, an economist at Johns Hopkins University.',
              segments: [
                { text: 'In fact, ', role: 'connector' },
                { text: 'poverty alleviation and environmental protection are often viewed as conflicting goals, ', role: 'main' },
                { text: 'says Paul Ferraro, ', role: 'main' },
                { text: 'an economist at Johns Hopkins University.', role: 'modifier' }
              ],
              zh: '约翰斯霍普金斯大学经济学家Paul Ferraro指出，事实上，扶贫与环保经常被视为相互冲突的目标。',
              isLongSentence: false,
              note: 'poverty alleviation是“扶贫、减贫”的标准学术表达。Ferraro的身份以同位语交代，是全文核心研究者。'
            }
          ]
        },
        {
          id: 't2-p4',
          label: '第四段',
          summary: '区分相关性与因果性，并回顾墨西哥旧研究',
          sentences: [
            {
              id: 't2-p4-s1',
              en: "That's because economic growth can be correlated with environmental degradation, while protecting the environment is sometimes correlated with greater poverty.",
              segments: [
                { text: "That's because ", role: 'connector' },
                { text: 'economic growth can be correlated with environmental degradation, ', role: 'clause' },
                { text: 'while ', role: 'connector' },
                { text: 'protecting the environment is sometimes correlated with greater poverty.', role: 'clause' }
              ],
              zh: '这是因为经济增长可能与环境恶化相关，而保护环境有时又与更严重的贫困相伴。',
              isLongSentence: false,
              note: 'be correlated with意为“与……存在相关性”。while在此表示鲜明对比，而非时间。'
            },
            {
              id: 't2-p4-s2',
              en: "However, those correlations don't prove cause and effect.",
              segments: [
                { text: 'However, ', role: 'connector' },
                { text: "those correlations don't prove cause and effect.", role: 'main' }
              ],
              zh: '然而，这些相关性并不能证明因果关系。',
              isLongSentence: false,
              note: '科研类文章黄金命题点：相关性（correlation）不等于因果性（cause and effect）。'
            },
            {
              id: 't2-p4-s3',
              en: 'The only previous study analyzing causality, based on an area in Mexico that had instituted CCTs, supported the traditional view.',
              segments: [
                { text: 'The only previous study ', role: 'main' },
                { text: 'analyzing causality, ', role: 'modifier' },
                { text: 'based on an area in Mexico ', role: 'modifier' },
                { text: 'that had instituted CCTs, ', role: 'clause' },
                { text: 'supported the traditional view.', role: 'main' }
              ],
              zh: '此前唯一一项分析因果关系的研究以墨西哥一个推行CCT项目的地区为对象，其结果支持了传统观点。',
              isLongSentence: true,
              note: '主语和谓语被分词短语及定语从句拉开了较远距离，找准主干The only previous study supported the traditional view即可迅速读懂。',
              analysis: {
                patternName: '主谓分隔与多层后置定语嵌套',
                backboneEn: 'The only previous study supported the traditional view.',
                backboneZh: '此前唯一的研究支持了传统观点。',
                breakdown: [
                  { chunk: 'analyzing causality', roleLabel: '现在分词定语', explanation: '修饰study，点明研究关注的是“因果关系”而非简单相关。' },
                  { chunk: 'based on an area in Mexico', roleLabel: '过去分词定语', explanation: '补充交代该研究的数据来源地。' },
                  { chunk: 'that had instituted CCTs', roleLabel: '定语从句', explanation: '修饰an area，institute作动词意为“建立、推行（制度或项目）”。' }
                ],
                translationTip: '把双分词短语和定语从句合并前置为“此前唯一一项分析因果关系、基于墨西哥某CCT推行地区的研究”。',
                examPoint: '注意对比墨西哥旧研究（支持传统冲突观）与印尼新研究（打破传统观）的不同结论，真题极爱在此设对比题。'
              }
            },
            {
              id: 't2-p4-s4',
              en: 'There, as people got more money, some of them may have more cleared land for cattle to raise for meat, Ferraro says.',
              segments: [
                { text: 'There, ', role: 'modifier' },
                { text: 'as people got more money, ', role: 'clause' },
                { text: 'some of them may have more cleared land for cattle to raise for meat, ', role: 'main' },
                { text: 'Ferraro says.', role: 'main' }
              ],
              zh: 'Ferraro说，在那里，随着人们拿到更多钱，其中一些人可能开垦出更多土地来饲养肉牛。',
              isLongSentence: false,
              note: 'cleared land指“被砍伐清理出的林地/空地”。这解释了墨西哥案例中“有钱反而毁林”的直观逻辑。'
            }
          ]
        },
        {
          id: 't2-p5',
          label: '第五段',
          summary: '转折说明扶贫未必毁林并交代研究背景',
          sentences: [
            {
              id: 't2-p5-s1',
              en: 'Such programs do not have to negatively affect the environment, though.',
              segments: [
                { text: 'Such programs do not have to negatively affect the environment, ', role: 'main' },
                { text: 'though.', role: 'connector' }
              ],
              zh: '不过，这类项目并不必然会对环境产生负面影响。',
              isLongSentence: false,
              note: 'though置于句尾作副词表转折。do not have to意为“不一定、不必”，精准传达审慎态度。'
            },
            {
              id: 't2-p5-s2',
              en: "Ferraro wanted to see if Indonesia's poverty-alleviation program was affecting deforestation.",
              segments: [
                { text: 'Ferraro wanted to see ', role: 'main' },
                { text: "if Indonesia's poverty-alleviation program was affecting deforestation.", role: 'clause' }
              ],
              zh: 'Ferraro想弄清楚印尼的扶贫项目是否正在影响森林砍伐。',
              isLongSentence: false,
              note: 'if引导宾语从句，意为“是否”，等于whether。'
            },
            {
              id: 't2-p5-s3',
              en: 'Indonesia has the third-largest area of tropical forest in the world and one of the highest deforestation rates.',
              segments: [
                { text: 'Indonesia has the third-largest area of tropical forest in the world ', role: 'main' },
                { text: 'and ', role: 'connector' },
                { text: 'one of the highest deforestation rates.', role: 'main' }
              ],
              zh: '印尼拥有世界第三大热带雨林面积，同时也是森林砍伐率最高的国家之一。',
              isLongSentence: false,
              note: '解释为何选择印尼作为研究样本：生态体量巨大且问题极具代表性。'
            }
          ]
        },
        {
          id: 't2-p6',
          label: '第六段',
          summary: '展示卫星数据分析得出的毁林率下降结果',
          sentences: [
            {
              id: 't2-p6-s1',
              en: "Ferraro analyzed satellite data showing annual forest loss from 2008 to 2012—including during Indonesia's phase-in of the antipoverty program—in 7,468 forested villages across 15 provinces.",
              segments: [
                { text: 'Ferraro analyzed satellite data ', role: 'main' },
                { text: 'showing annual forest loss from 2008 to 2012', role: 'modifier' },
                { text: "—including during Indonesia's phase-in of the antipoverty program—", role: 'modifier' },
                { text: 'in 7,468 forested villages across 15 provinces.', role: 'modifier' }
              ],
              zh: 'Ferraro分析了2008年至2012年间（涵盖印尼分阶段推行该反贫困项目期间）15个省7468个林区村庄年度森林损失的卫星数据。',
              isLongSentence: true,
              note: '破折号间插入语强调数据时间窗口正好覆盖政策分阶段落地期，为评估政策效应提供依据。',
              analysis: {
                patternName: '现在分词后置定语与破折号插入语',
                backboneEn: 'Ferraro analyzed satellite data.',
                backboneZh: 'Ferraro分析了卫星数据。',
                breakdown: [
                  { chunk: 'showing annual forest loss from 2008 to 2012', roleLabel: '现在分词定语', explanation: '修饰satellite data，界定数据记录的指标与年份范围。' },
                  { chunk: "including during Indonesia's phase-in of the antipoverty program", roleLabel: '破折号插入语', explanation: '说明研究时段与项目推行期重合，增强结论可靠性。' },
                  { chunk: 'in 7,468 forested villages across 15 provinces', roleLabel: '地点状语', explanation: '大样本量凸显实证研究的严谨性与代表性。' }
                ],
                translationTip: '英文把地点和时间全挂在句尾，译成中文时将“15个省7468个林区村庄年度森林损失”打包放在“卫星数据”之前作定语。',
                examPoint: 'phase-in为名词化用法，意为“分阶段实施期”，对应第二段动词短语phasing in。'
              }
            },
            {
              id: 't2-p6-s2',
              en: '"We see that the program is associated with a 30 percent reduction in deforestation," Ferraro says.',
              segments: [
                { text: '"We see ', role: 'main' },
                { text: 'that the program is associated with a 30 percent reduction in deforestation," ', role: 'clause' },
                { text: 'Ferraro says.', role: 'main' }
              ],
              zh: 'Ferraro表示：“我们看到，该项目与森林砍伐量减少30%相关。”',
              isLongSentence: false,
              note: '核心定量结论。注意作者依然审慎使用is associated with（与……相关），呼应第四段对因果论证的严谨态度。'
            }
          ]
        },
        {
          id: 't2-p7',
          label: '第七段',
          summary: '阐明扶贫现金充当天气保险的护林机制',
          sentences: [
            {
              id: 't2-p7-s1',
              en: "That's likely because the rural poor are using the money as makeshift insurance policies against inclement weather, Ferraro says.",
              segments: [
                { text: "That's likely because ", role: 'connector' },
                { text: 'the rural poor are using the money as makeshift insurance policies against inclement weather, ', role: 'clause' },
                { text: 'Ferraro says.', role: 'main' }
              ],
              zh: 'Ferraro解释说，这很可能是因为农村贫困人口把这笔钱当作抵御恶劣天气的临时保险。',
              isLongSentence: false,
              note: 'makeshift意为“临时凑合的、权宜的”；inclement weather指“恶劣天气”。这是一个绝佳的形象比喻。'
            },
            {
              id: 't2-p7-s2',
              en: 'Typically, if rains are delayed, people may clear land to plant more rice to supplement their harvests.',
              segments: [
                { text: 'Typically, ', role: 'modifier' },
                { text: 'if rains are delayed, ', role: 'clause' },
                { text: 'people may clear land to plant more rice to supplement their harvests.', role: 'main' }
              ],
              zh: '通常情况下，如果雨季推迟，人们可能会毁林开荒来多种水稻，以弥补收成不足。',
              isLongSentence: false,
              note: 'supplement意为“补充、弥补”。说明没有现金补贴时，农户被迫用砍树扩种应对减产风险。'
            },
            {
              id: 't2-p7-s3',
              en: 'With the CCTs, individuals instead can use the money to supplement their harvests.',
              segments: [
                { text: 'With the CCTs, ', role: 'modifier' },
                { text: 'individuals instead can use the money to supplement their harvests.', role: 'main' }
              ],
              zh: '有了CCT项目后，人们转而可以用这笔钱来弥补收成缺口。',
              isLongSentence: false,
              note: '与前句形成精准对照：有了现金缓冲，毁林开荒就失去了迫切性。'
            }
          ]
        },
        {
          id: 't2-p8',
          label: '第八段',
          summary: '评估研究外推前景并强调生态效益远超成本',
          sentences: [
            {
              id: 't2-p8-s1',
              en: "Whether this research translates elsewhere is anybody's guess.",
              segments: [
                { text: 'Whether this research translates elsewhere ', role: 'clause' },
                { text: "is anybody's guess.", role: 'main' }
              ],
              zh: '这项研究结论是否适用于其他地方，谁也说不准。',
              isLongSentence: false,
              note: 'translate在此作熟词僻义，意为“转化、推广适用”；be anybody\'s guess为地道的英语习语，意为“谁也无法预料”。'
            },
            {
              id: 't2-p8-s2',
              en: 'Ferraro suggests the results may transfer to other parts of Asia, due to commonalities such as the importance of growing rice and market access.',
              segments: [
                { text: 'Ferraro suggests ', role: 'main' },
                { text: 'the results may transfer to other parts of Asia, ', role: 'clause' },
                { text: 'due to commonalities such as the importance of growing rice and market access.', role: 'modifier' }
              ],
              zh: 'Ferraro认为，由于水稻种植的重要性以及市场准入等共性，这一结果或许可以推广到亚洲其他地区。',
              isLongSentence: false,
              note: 'transfer呼应上句translates，均表“迁移适用”。commonalities指“共同特征、相似之处”。'
            },
            {
              id: 't2-p8-s3',
              en: "And regardless of transferability, the study shows that what's good for people may also be good for the environment.",
              segments: [
                { text: 'And ', role: 'connector' },
                { text: 'regardless of transferability, ', role: 'modifier' },
                { text: 'the study shows ', role: 'main' },
                { text: "that what's good for people may also be good for the environment.", role: 'clause' }
              ],
              zh: '而且无论其是否具备可推广性，这项研究都表明，对人有益的事或许同样有益于环境。',
              isLongSentence: false,
              note: '点题金句，直接回击了第三段“扶贫与环保必然冲突”的陈旧观念。'
            },
            {
              id: 't2-p8-s4',
              en: 'Even if this program didn\'t reduce poverty, Ferraro says, "the value of the avoided deforestation just for carbon dioxide emissions alone is more than the program costs."',
              segments: [
                { text: "Even if this program didn't reduce poverty, ", role: 'clause' },
                { text: 'Ferraro says, ', role: 'main' },
                { text: '"the value of the avoided deforestation just for carbon dioxide emissions alone is more than the program costs."', role: 'main' }
              ],
              zh: 'Ferraro说，即便这个项目完全没有起到减贫作用，“单就二氧化碳减排而言，避免森林砍伐所产生的价值也已经超过了项目本身的成本。”',
              isLongSentence: true,
              note: 'Even if引导让步假设，反衬出项目在碳减排层面带来的惊人附加回报，进一步强化了环保与民生双赢的论点。',
              analysis: {
                patternName: '让步条件状语从句与插入语',
                backboneEn: 'The value of the avoided deforestation is more than the program costs.',
                backboneZh: '避免森林砍伐的价值超过项目成本。',
                breakdown: [
                  { chunk: "Even if this program didn't reduce poverty", roleLabel: '让步状语从句', explanation: '虚拟语气强调极端假设，突出环保收益本身的独立分量。' },
                  { chunk: 'just for carbon dioxide emissions alone', roleLabel: '范围限定状语', explanation: 'just与alone叠用强化“单凭这一项”的惊人性价比。' },
                  { chunk: 'more than the program costs', roleLabel: '表语比较结构', explanation: '将生态收益与财政投入直接量化对比，收束全文。' }
                ],
                translationTip: '先译让步从句“即便……”，再把just for... alone提前到引号内句首译为“单就二氧化碳减排而言”，突出论证力度。',
                examPoint: '注意avoided deforestation指“被避免掉的毁林”，是环境经济学计算碳汇价值的核心概念。'
              }
            }
          ]
        }
      ],
      vocab: [
        { id: '2021-t2-bleak', word: 'bleak', ipa: '/bliːk/', pos: '形容词', meaning: '暗淡的，令人担忧的；阴冷的', contextNote: '常用来形容严峻的经济或环境指标', collocation: 'bleak rate of deforestation（令人担忧的毁林速度）' },
        { id: '2021-t2-turnaround', word: 'turnaround', ipa: '/ˈtɜːnəraʊnd/', pos: '名词', meaning: '好转，局势扭转', contextNote: '新闻高频词，常指困境出现积极拐点', collocation: 'reason for the turnaround（局势好转的原因）' },
        { id: '2021-t2-phase-in', word: 'phase in', ipa: '/feɪz ɪn/', pos: '动词短语', meaning: '分阶段推行，逐步引入', contextNote: '政策文本高频短语，反义为phase out', collocation: 'phase in a program（分阶段推行项目）' },
        { id: '2021-t2-alleviation', word: 'alleviation', ipa: '/əˌliːviˈeɪʃən/', pos: '名词', meaning: '缓解，减轻', contextNote: '由动词alleviate派生，常见于减贫与疾病缓解语境', collocation: 'poverty alleviation（扶贫，减贫）' },
        { id: '2021-t2-degradation', word: 'degradation', ipa: '/ˌdeɡrəˈdeɪʃən/', pos: '名词', meaning: '恶化，退化，降解', contextNote: '环境类阅读高频核心名词', collocation: 'environmental degradation（环境恶化）' },
        { id: '2021-t2-correlate', word: 'correlate', ipa: '/ˈkɒrəleɪt/', pos: '动词', meaning: '与……相关联', contextNote: '阅读常设陷阱，切忌将correlation直接等同于causality', collocation: 'be correlated with（与……相关）' },
        { id: '2021-t2-causality', word: 'causality', ipa: '/kɔːˈzæləti/', pos: '名词', meaning: '因果关系', contextNote: '与cause and effect形成同义复现', collocation: 'analyzing causality（分析因果关系）' },
        { id: '2021-t2-institute', word: 'institute', ipa: '/ˈɪnstɪtjuːt/', pos: '动词', meaning: '建立，设立，推行', contextNote: '熟词僻义，由名词“研究所”转为及物动词', collocation: 'institute CCTs（推行CCT项目）' },
        { id: '2021-t2-makeshift', word: 'makeshift', ipa: '/ˈmeɪkʃɪft/', pos: '形容词', meaning: '临时凑合的，权宜的', contextNote: '修饰insurance policies非常形象，体现穷人应对风险的智慧', collocation: 'makeshift insurance policies（临时保险单）' },
        { id: '2021-t2-inclement', word: 'inclement', ipa: '/ɪnˈklemənt/', pos: '形容词', meaning: '（天气）恶劣的，寒冷风雨的', contextNote: '书面化气象形容词，等价于harsh/severe', collocation: 'inclement weather（恶劣天气）' },
        { id: '2021-t2-translate', word: 'translate', ipa: '/trænsˈleɪt/', pos: '动词', meaning: '转化，推广适用；翻译', contextNote: '高频熟词僻义，后文用transfer同义替换', collocation: 'translate elsewhere（适用于其他地方）' },
        { id: '2021-t2-commonality', word: 'commonality', ipa: '/ˌkɒməˈnæləti/', pos: '名词', meaning: '共性，共同特征', contextNote: '复数形式常见于比较类学术论证', collocation: 'due to commonalities（由于存在共性）' }
      ]
    },
    {
      id: '2021-text-3',
      indexLabel: '第三篇',
      title: '维多利亚时代肖像照为何鲜见笑容',
      topicTag: '历史与文化',
      sourceInfo: '选自英国历史学者的文化随笔，从摄影技术演进与牙齿卫生、阶级审美双重角度剖析19世纪人物肖像照多呈板着脸状态的成因',
      overview: {
        mainIdea: '尽管作者热衷于在推特上分享维多利亚时代先人微笑的老照片以打破刻板印象，但绝大多数留存肖像照中人物依然表情僵硬。文章指出，早年达盖尔摄影法曝光时间极长只是第一阶段的技术原因；待1880至1890年代快门大幅提速后，人们依然不愿咧嘴笑，根本原因在于口腔卫生糟糕导致露齿笑有损尊严，且被视为缺乏教养的底层举止。',
        authorAttitude: '作者行文幽默生动、考据扎实，以历史学者的好奇心与人文温度重新审视19世纪祖先的日常生活，既打破了对维多利亚时代人“古板无趣”的脸谱化认知，也客观呈现了当时的社会卫生与阶级礼仪约束。',
        examTips: '牢牢抓住“技术原因（第三、四段）—社会文化原因（第五、六段）”的递进转折。特别注意第四段末尾so we must look elsewhere这一关键过渡句，它直接否定了“长曝光”可以解释1890年代之后不笑现象的选项陷阱。',
        structureFlow: [
          { para: '第一段', label: '分享微笑老照', detail: '作者热衷搜集并发布维多利亚时代微笑照片，引发网友惊叹先人同样鲜活可爱。' },
          { para: '第二段', label: '承认主流现象', detail: '坦承微笑照占比极小，大多数1840至1900年肖像照中人物表情僵硬冷漠，由此发问。' },
          { para: '第三段', label: '解释早期技术', detail: '说明1840至1850年代达盖尔摄影法曝光极长，难以保持固定笑容，故面无表情成常态。' },
          { para: '第四段', label: '转折排除技术', detail: '指出1880至1890年代便携相机让瞬间曝光成为可能，必须从技术之外寻找原因。' },
          { para: '第五段', label: '牙齿卫生因素', detail: '引用当时俗语，揭示牙科尚未诞生导致人们齿况堪忧，整齐白牙极为罕见。' },
          { para: '第六段', label: '阶级审美忌讳', detail: '说明露齿傻笑被视为底层失礼之举，连爱笑的马克吐温也反感肖像照定格愚蠢笑容。' }
        ]
      },
      paragraphs: [
        {
          id: 't3-p1',
          label: '第一段',
          summary: '讲述搜集并发布维多利亚人微笑照所引发的反响',
          sentences: [
            {
              id: 't3-p1-s1',
              en: "As a historian, who's always searching for the text or the image that makes us re-evaluate the past, I've become preoccupied with looking for photographs that show our Victorian ancestors smiling (what better way to shatter the image of 19th-century prudery?).",
              segments: [
                { text: 'As a historian, ', role: 'modifier' },
                { text: "who's always searching for the text or the image ", role: 'clause' },
                { text: 'that makes us re-evaluate the past, ', role: 'clause' },
                { text: "I've become preoccupied with looking for photographs ", role: 'main' },
                { text: 'that show our Victorian ancestors smiling ', role: 'clause' },
                { text: '(what better way to shatter the image of 19th-century prudery?).', role: 'modifier' }
              ],
              zh: '作为一名始终在寻找能让我们重新审视过去的文本或影像的历史学者，我一直着迷于寻找展现维多利亚时代先人微笑的老照片（还有什么方式比这更能打破19世纪拘谨古板的形象呢？）。',
              isLongSentence: true,
              note: 'be preoccupied with意为“全神贯注于、着迷于”。括号内反问句点明作者寻找微笑照的动机——破除历史刻板印象。',
              analysis: {
                patternName: '多重定语从句嵌套与括号反问补充',
                backboneEn: "I've become preoccupied with looking for photographs.",
                backboneZh: '我一直着迷于寻找照片。',
                breakdown: [
                  { chunk: "who's always searching for the text or the image that makes us re-evaluate the past", roleLabel: '双重定语从句', explanation: '说明历史学者的职业追求，that从句嵌套在who从句内。' },
                  { chunk: 'that show our Victorian ancestors smiling', roleLabel: '定语从句', explanation: '修饰photographs，限定照片内容主题。' },
                  { chunk: '(what better way to shatter the image of 19th-century prudery?)', roleLabel: '括号反问', explanation: 'shatter意为“粉碎、打破”，prudery指“假正经、拘谨古板”。' }
                ],
                translationTip: '将who和that从句合并顺译作“作为一名……的历史学者”，括号内保留生动反问语气，还原作者随笔的亲切感。',
                examPoint: 'prudery与re-evaluate是理解作者打破“维多利亚人刻板古板印象”初衷的关键词。'
              }
            },
            {
              id: 't3-p1-s2',
              en: "I've found quite a few, and—since I started posting them on Twitter—they have been causing quite a stir.",
              segments: [
                { text: "I've found quite a few, ", role: 'main' },
                { text: 'and', role: 'connector' },
                { text: '—since I started posting them on Twitter—', role: 'clause' },
                { text: 'they have been causing quite a stir.', role: 'main' }
              ],
              zh: '我找到了相当多这样的照片，自从我开始把它们发到推特上之后，它们引发了不小的轰动。',
              isLongSentence: false,
              note: 'cause quite a stir是地道习语，意为“引起很大轰动/反响”。'
            },
            {
              id: 't3-p1-s3',
              en: 'People have been surprised to see evidence that Victorians had fun and could, and did, laugh.',
              segments: [
                { text: 'People have been surprised to see evidence ', role: 'main' },
                { text: 'that Victorians had fun and could, and did, laugh.', role: 'clause' }
              ],
              zh: '人们看到证明维多利亚时代人也有乐趣、不仅能够笑而且确实会笑的证据时，都感到非常惊讶。',
              isLongSentence: false,
              note: 'could, and did, laugh通过助动词did强调事实，打破了人们对那个时代的刻板印象。'
            },
            {
              id: 't3-p1-s4',
              en: 'They are noting that the Victorians suddenly seem to become more human as the hundred-or-so years that separate us fade away through our common experience of laughter.',
              segments: [
                { text: 'They are noting ', role: 'main' },
                { text: 'that the Victorians suddenly seem to become more human ', role: 'clause' },
                { text: 'as the hundred-or-so years ', role: 'clause' },
                { text: 'that separate us ', role: 'clause' },
                { text: 'fade away through our common experience of laughter.', role: 'clause' }
              ],
              zh: '他们纷纷指出，随着横亘在我们之间的一百年左右时光在共同的欢笑体验中悄然消融，维多利亚时代人突然显得更加鲜活有人情味了。',
              isLongSentence: false,
              note: 'fade away意为“逐渐消失、淡化”。笑容跨越时空，让历史人物变得亲近可感。'
            }
          ]
        },
        {
          id: 't3-p2',
          label: '第二段',
          summary: '承认微笑照实属少数并引出全文核心追问',
          sentences: [
            {
              id: 't3-p2-s1',
              en: 'Of course, I need to concede that my collection of "Smiling Victorians" makes up only a tiny percentage of the vast catalogue of photographic portraiture created between 1840 and 1900, the majority of which show sitters posing miserably and stiffly in front of painted backdrops, or staring absently into the middle distance.',
              segments: [
                { text: 'Of course, ', role: 'connector' },
                { text: 'I need to concede ', role: 'main' },
                { text: 'that my collection of "Smiling Victorians" makes up only a tiny percentage of the vast catalogue of photographic portraiture ', role: 'clause' },
                { text: 'created between 1840 and 1900, ', role: 'modifier' },
                { text: 'the majority of which show sitters posing miserably and stiffly in front of painted backdrops, ', role: 'clause' },
                { text: 'or staring absently into the middle distance.', role: 'modifier' }
              ],
              zh: '当然，我必须承认，我收藏的“微笑的维多利亚人”在1840年至1900年间创作的庞大肖像摄影档案中只占极小比例；其中绝大多数照片里的被摄者都是在手绘背景幕布前愁眉苦脸、僵硬摆拍，或者茫然地凝视着不远处。',
              isLongSentence: true,
              note: 'concede表示“承认（对己方略不利的事实）”。sitter是摄影与绘画术语，指“模特、坐着被拍的人”。',
              analysis: {
                patternName: '宾语从句嵌套过去分词定语与非限制性定语从句',
                backboneEn: 'I need to concede that my collection makes up only a tiny percentage of the catalogue.',
                backboneZh: '我必须承认我的收藏只占庞大目录的极小比例。',
                breakdown: [
                  { chunk: 'created between 1840 and 1900', roleLabel: '过去分词定语', explanation: '修饰photographic portraiture，明确历史时间跨度。' },
                  { chunk: 'the majority of which show sitters...', roleLabel: '非限制性定语从句', explanation: 'which指代the vast catalogue，具体描摹多数老照片里的典型呆板神态。' },
                  { chunk: 'posing miserably and stiffly... or staring absently into the middle distance', roleLabel: '并列现在分词短语', explanation: '作为sitters的宾语补足语，对比出作者收藏的珍稀。' }
                ],
                translationTip: '在the majority of which处断开另起分句译为“其中绝大多数……”，避免超长句让人窒息。',
                examPoint: 'absently意为“心不在焉地、茫然地”；middle distance指“中景/不远处”，体现被摄者游离神态。'
              }
            },
            {
              id: 't3-p2-s2',
              en: 'How do we explain this trend?',
              segments: [
                { text: 'How do we explain this trend?', role: 'main' }
              ],
              zh: '我们该如何解释这一现象呢？',
              isLongSentence: false,
              note: '短小设问句利落转场，统摄后文所有解释段落。'
            }
          ]
        },
        {
          id: 't3-p3',
          label: '第三段',
          summary: '阐述早期长曝光摄影技术对表情的限制',
          sentences: [
            {
              id: 't3-p3-s1',
              en: 'During the 1840s and 1850s, in the early days of photography, exposure times were notoriously long: the daguerreotype photographic method (producing an image on a silvered copper plate) could take several minutes to complete, resulting in blurred images as sitters shifted position or adjusted their limbs.',
              segments: [
                { text: 'During the 1840s and 1850s, ', role: 'modifier' },
                { text: 'in the early days of photography, ', role: 'modifier' },
                { text: 'exposure times were notoriously long: ', role: 'main' },
                { text: 'the daguerreotype photographic method ', role: 'main' },
                { text: '(producing an image on a silvered copper plate) ', role: 'modifier' },
                { text: 'could take several minutes to complete, ', role: 'main' },
                { text: 'resulting in blurred images ', role: 'modifier' },
                { text: 'as sitters shifted position or adjusted their limbs.', role: 'clause' }
              ],
              zh: '在1840年代和1850年代的摄影早期，曝光时间长得令人头疼：达盖尔银版摄影法（在镀银铜板上成像）可能需要数分钟才能完成，一旦被摄者挪动姿势或调整四肢，就会拍出模糊的照片。',
              isLongSentence: true,
              note: 'notoriously long带幽默夸张，意为“出了名地漫长”。括号内简明解释冷门术语daguerreotype，阅读时顺势理解即可。',
              analysis: {
                patternName: '冒号具体解释与现在分词结果状语',
                backboneEn: 'Exposure times were long: the method could take several minutes.',
                backboneZh: '曝光时间很长：这种方法可能要花几分钟。',
                breakdown: [
                  { chunk: 'producing an image on a silvered copper plate', roleLabel: '括号解释语', explanation: '用通俗技术细节解释达盖尔摄影法原理，不必纠结生词。' },
                  { chunk: 'resulting in blurred images', roleLabel: '结果状语', explanation: '交代长曝光下轻微晃动导致的成像恶果。' },
                  { chunk: 'as sitters shifted position or adjusted their limbs', roleLabel: '原因/时间状语', explanation: '具体说明被摄者难以长时间僵坐不动的生理动作。' }
                ],
                translationTip: '冒号前先交代背景与核心结论，冒号后以独立长句自然展开技术原因和成像后果。',
                examPoint: 'exposure time指“曝光时间”，blurred意为“模糊的”，是真题解释早期照片鲜见笑容的阶段性理由。'
              }
            },
            {
              id: 't3-p3-s2',
              en: 'The thought of holding a fixed grin as the camera performed its magical duties was too much to contemplate, and so a non-committal blank stare became the norm.',
              segments: [
                { text: 'The thought of holding a fixed grin ', role: 'main' },
                { text: 'as the camera performed its magical duties ', role: 'clause' },
                { text: 'was too much to contemplate, ', role: 'main' },
                { text: 'and so ', role: 'connector' },
                { text: 'a non-committal blank stare became the norm.', role: 'main' }
              ],
              zh: '在相机履行其神奇职责的同时一直维持僵硬的笑容，光想一想就让人吃不消，于是那种不置可否的空洞凝视便成了常态。',
              isLongSentence: false,
              note: 'non-committal意为“不表态的、不置可否的”；too much to contemplate意为“简直不敢想象/让人难以承受”。'
            }
          ]
        },
        {
          id: 't3-p4',
          label: '第四段',
          summary: '说明后期快门提速后仍须寻找技术外的原因',
          sentences: [
            {
              id: 't3-p4-s1',
              en: "But exposure times were much quicker by the 1880s, and the introduction of the Box Brownie and other portable cameras meant that, though slow by today's digital standards, the exposure was almost instantaneous.",
              segments: [
                { text: 'But ', role: 'connector' },
                { text: 'exposure times were much quicker by the 1880s, ', role: 'main' },
                { text: 'and ', role: 'connector' },
                { text: 'the introduction of the Box Brownie and other portable cameras meant ', role: 'main' },
                { text: 'that, ', role: 'clause' },
                { text: "though slow by today's digital standards, ", role: 'clause' },
                { text: 'the exposure was almost instantaneous.', role: 'clause' }
              ],
              zh: '然而到了1880年代，曝光时间已大大缩短；勃朗宁盒式相机及其他便携式相机的问世意味着，尽管以今天的数码标准来看依然偏慢，当时的曝光几乎已是瞬间完成的。',
              isLongSentence: false,
              note: 'that宾语从句中插入though让步状语，阅读时跳过插入语先抓the exposure was almost instantaneous主干。'
            },
            {
              id: 't3-p4-s2',
              en: 'Spontaneous smiles were relatively easy to capture by the 1890s, so we must look elsewhere for an explanation of why Victorians still hesitated to smile.',
              segments: [
                { text: 'Spontaneous smiles were relatively easy to capture by the 1890s, ', role: 'main' },
                { text: 'so ', role: 'connector' },
                { text: 'we must look elsewhere for an explanation ', role: 'main' },
                { text: 'of why Victorians still hesitated to smile.', role: 'clause' }
              ],
              zh: '到了1890年代，抓拍自然流露的笑容已经相对容易了，因此我们必须到其他地方去寻找维多利亚时代人为何仍不愿微笑的解释。',
              isLongSentence: false,
              note: '全文结构枢纽句。look elsewhere明确提示技术限制已不是后期不笑的答案，引出下文社会文化因素。'
            }
          ]
        },
        {
          id: 't3-p5',
          label: '第五段',
          summary: '揭示口腔卫生恶劣导致露齿笑有损体面',
          sentences: [
            {
              id: 't3-p5-s1',
              en: 'One explanation might be the loss of dignity displayed through a cheesy grin.',
              segments: [
                { text: 'One explanation might be the loss of dignity ', role: 'main' },
                { text: 'displayed through a cheesy grin.', role: 'modifier' }
              ],
              zh: '一种解释可能是，刻意挤出的露齿笑会让人丧失尊严。',
              isLongSentence: false,
              note: 'cheesy grin指“做作、傻气、咧嘴露齿的笑容”。'
            },
            {
              id: 't3-p5-s2',
              en: '"Nature gave us lips to conceal our teeth," ran one popular Victorian maxim, alluding to the fact that before the birth of proper dentistry, mouths were often in a shocking state of hygiene.',
              segments: [
                { text: '"Nature gave us lips to conceal our teeth," ', role: 'main' },
                { text: 'ran one popular Victorian maxim, ', role: 'main' },
                { text: 'alluding to the fact ', role: 'modifier' },
                { text: 'that before the birth of proper dentistry, mouths were often in a shocking state of hygiene.', role: 'clause' }
              ],
              zh: '“大自然赐予我们嘴唇就是为了遮住牙齿。”一条流行的维多利亚时代格言如是说，这句话暗指在正规牙科医学诞生之前，人们的口腔卫生状况往往令人触目惊心。',
              isLongSentence: true,
              note: 'allude to意为“暗指、影射”；maxim意为“格言、谚语”。倒装引用句ran one popular Victorian maxim生动典雅。',
              analysis: {
                patternName: '倒装引用与现在分词伴随状语嵌套同位语从句',
                backboneEn: 'One popular Victorian maxim ran, alluding to the fact.',
                backboneZh: '一条流行的维多利亚格言这样说道，暗指那个事实。',
                breakdown: [
                  { chunk: 'Nature gave us lips to conceal our teeth', roleLabel: '引用格言', explanation: '幽默辛辣地反映出当时人们以掩盖牙齿为礼貌。' },
                  { chunk: 'alluding to the fact', roleLabel: '伴随状语', explanation: '现在分词引出格言背后隐藏的现实原因。' },
                  { chunk: 'that before the birth of proper dentistry, mouths were often in a shocking state of hygiene', roleLabel: '同位语从句', explanation: '解释说明the fact，直接点出牙科落后与口腔卫生堪忧。' }
                ],
                translationTip: '先译引号内格言，接“……如是说”，再把alluding to顺译为“这句话暗指……”引入事实背景。',
                examPoint: 'conceal（遮盖）与allude to（暗指）是理解本段社会风俗的关键动词；dentistry指“牙科医学”。'
              }
            },
            {
              id: 't3-p5-s3',
              en: 'A flashing set of healthy and clean, regular "pearly whites" was a rare sight in Victorian society, the preserve of the super-rich (and even then, dental hygiene was not guaranteed).',
              segments: [
                { text: 'A flashing set of healthy and clean, regular "pearly whites" ', role: 'main' },
                { text: 'was a rare sight in Victorian society, ', role: 'main' },
                { text: 'the preserve of the super-rich ', role: 'modifier' },
                { text: '(and even then, dental hygiene was not guaranteed).', role: 'modifier' }
              ],
              zh: '一口闪亮、健康、洁净且整齐的“珍珠白牙”在维多利亚社会极为罕见，那是超级富豪的专属（而且即便如此，口腔卫生也未必有保障）。',
              isLongSentence: false,
              note: 'the preserve of意为“……的专利/专属领域”，作a rare sight的同位语补充阶层属性。'
            }
          ]
        },
        {
          id: 't3-p6',
          label: '第六段',
          summary: '阐明露齿笑被视为缺乏教养并引用马克吐温佐证',
          sentences: [
            {
              id: 't3-p6-s1',
              en: "A toothy grin (especially when there were gaps or blackened gnashers) lacked class: drunks, tramps, prostitutes and buffoonish music hall performers might gurn and grin with a smile as wide as Lewis Carroll's gum-exposing Cheshire Cat, but it was not a becoming look for properly bred persons.",
              segments: [
                { text: 'A toothy grin ', role: 'main' },
                { text: '(especially when there were gaps or blackened gnashers) ', role: 'modifier' },
                { text: 'lacked class: ', role: 'main' },
                { text: 'drunks, tramps, prostitutes and buffoonish music hall performers might gurn and grin ', role: 'main' },
                { text: "with a smile as wide as Lewis Carroll's gum-exposing Cheshire Cat, ", role: 'modifier' },
                { text: 'but ', role: 'connector' },
                { text: 'it was not a becoming look for properly bred persons.', role: 'main' }
              ],
              zh: '露齿大笑（尤其是牙缝稀疏或满口黑牙时）显得毫无品位：醉汉、流浪汉、妓女和插科打诨的音乐厅表演者或许会像刘易斯卡罗尔笔下露出牙龈的柴郡猫那样挤眉弄眼、咧嘴傻笑，但对于受过良好教养的人来说，这并非得体的仪容。',
              isLongSentence: true,
              note: 'becoming在此作形容词熟词僻义，意为“得体的、相称的”。列举边缘群体与体面人士对比，凸显阶级礼仪约束。',
              analysis: {
                patternName: '冒号展开例证与并列对比句',
                backboneEn: 'A toothy grin lacked class: marginalized groups might grin, but it was not a becoming look.',
                backboneZh: '露齿笑缺乏品位：底层群体或许会咧嘴笑，但这不是得体仪容。',
                breakdown: [
                  { chunk: 'especially when there were gaps or blackened gnashers', roleLabel: '括号补充', explanation: 'gnashers是“牙齿”的俚语，形象描绘缺牙或龋齿的尴尬画面。' },
                  { chunk: "with a smile as wide as Lewis Carroll's gum-exposing Cheshire Cat", roleLabel: '比喻状语', explanation: '引用《爱丽丝梦游仙境》中露牙龈大笑的柴郡猫强化夸张效果。' },
                  { chunk: 'but it was not a becoming look for properly bred persons', roleLabel: '转折对比', explanation: '点出核心社会观念：不露齿笑是中上阶层身份与教养的体现。' }
                ],
                translationTip: '冒号前译清核心判断“显得毫无品位”，冒号后借助中文排比流畅呈现各类人物形象，最后落脚到“受良好教养者”。',
                examPoint: 'lacked class与not a becoming look共同回答了为何1890年代之后人们依然抗拒露齿拍照。'
              }
            },
            {
              id: 't3-p6-s2',
              en: 'Even Mark Twain, a man who enjoyed a hearty laugh, said that when it came to photographic portraits there could be "nothing more damning than a silly, foolish smile fixed forever".',
              segments: [
                { text: 'Even Mark Twain, ', role: 'main' },
                { text: 'a man who enjoyed a hearty laugh, ', role: 'modifier' },
                { text: 'said ', role: 'main' },
                { text: 'that when it came to photographic portraits ', role: 'clause' },
                { text: 'there could be "nothing more damning than a silly, foolish smile fixed forever".', role: 'clause' }
              ],
              zh: '就连一向喜欢放声大笑的马克吐温也曾说过，一提到肖像照片，世上恐怕“没有什么比一个永远定格的傻乎乎的笑容更毁形象的了”。',
              isLongSentence: false,
              note: 'damning意为“致命的、极其不利的”。以幽默大师马克吐温作极端反例收尾，极具说服力。'
            }
          ]
        }
      ],
      vocab: [
        { id: '2021-t3-preoccupied', word: 'preoccupied', ipa: '/priːˈɒkjʊpaɪd/', pos: '形容词', meaning: '全神贯注的，着迷的，心事重重的', contextNote: '常与介词with连用', collocation: 'become preoccupied with（着迷于）' },
        { id: '2021-t3-prudery', word: 'prudery', ipa: '/ˈpruːdəri/', pos: '名词', meaning: '过分拘谨，假正经，古板', contextNote: '用来概括人们对维多利亚时代的传统刻板印象', collocation: '19th-century prudery（19世纪的拘谨古板）' },
        { id: '2021-t3-concede', word: 'concede', ipa: '/kənˈsiːd/', pos: '动词', meaning: '承认，让步；放弃', contextNote: '议论文让步转折核心词，承认部分事实以增强客观性', collocation: 'need to concede that（必须承认）' },
        { id: '2021-t3-notoriously', word: 'notoriously', ipa: '/nəʊˈtɔːriəsli/', pos: '副词', meaning: '出了名地，臭名昭著地', contextNote: '常用于带负面评价的特征修饰', collocation: 'notoriously long（出了名地漫长）' },
        { id: '2021-t3-non-committal', word: 'non-committal', ipa: '/ˌnɒnkəˈmɪtəl/', pos: '形容词', meaning: '不表态的，不置可否的，含糊的', contextNote: '形容早期肖像照中无悲无喜的中立神态', collocation: 'a non-committal blank stare（不置可否的空洞凝视）' },
        { id: '2021-t3-instantaneous', word: 'instantaneous', ipa: '/ˌɪnstənˈteɪniəs/', pos: '形容词', meaning: '瞬间的，即时的', contextNote: '与前文long形成鲜明技术跨度对比', collocation: 'almost instantaneous（几乎瞬间完成）' },
        { id: '2021-t3-spontaneous', word: 'spontaneous', ipa: '/spɒnˈteɪniəs/', pos: '形容词', meaning: '自发的，自然流露的', contextNote: '考研高频词，形容非摆拍、发自内心的笑容', collocation: 'spontaneous smiles（自然流露的笑容）' },
        { id: '2021-t3-maxim', word: 'maxim', ipa: '/ˈmæksɪm/', pos: '名词', meaning: '格言，箴言，俗语', contextNote: '比proverb更偏重行为准则或社会信条', collocation: 'a popular Victorian maxim（一条流行的维多利亚格言）' },
        { id: '2021-t3-allude', word: 'allude', ipa: '/əˈluːd/', pos: '动词', meaning: '暗指，影射，间接提及', contextNote: '固定搭配allude to，阅读理解推断题高频词', collocation: 'alluding to the fact（暗指这一事实）' },
        { id: '2021-t3-preserve', word: 'preserve', ipa: '/prɪˈzɜːv/', pos: '名词', meaning: '专属领域，专利；保护区', contextNote: '高频熟词僻义，由动词“保护”引申为专享特权', collocation: 'the preserve of the super-rich（超级富豪的专属）' },
        { id: '2021-t3-becoming', word: 'becoming', ipa: '/bɪˈkʌmɪŋ/', pos: '形容词', meaning: '得体的，合适的，相称的', contextNote: '经典熟词僻义，切勿望文生义作“正在成为”', collocation: 'not a becoming look（不是得体的仪容）' },
        { id: '2021-t3-damning', word: 'damning', ipa: '/ˈdæmɪŋ/', pos: '形容词', meaning: '致命的，毁形象的，极其不利的', contextNote: '常修饰证据或评价，表达强烈负面后果', collocation: 'nothing more damning（没有比这更毁形象的）' }
      ]
    },
    {
      id: '2021-text-4',
      indexLabel: '第四篇',
      title: '网络中立性之争与国会立法呼唤',
      topicTag: '科技与法律',
      sourceInfo: '选自《洛杉矶时报》社论，评析美国联邦上诉法院维持联邦通信委员会（FCC）2017年废除网络中立性裁决后引发的监管真空与法律混战',
      overview: {
        mainIdea: '文章回顾美国社会对网络中立性规则的长期诉求与博弈，批判2017年FCC废除严格规则并放弃监管权力的做法，指出上诉法院虽维持了这一去监管裁决却驳回了全面禁止州立法的企图，导致联邦与各州法律冲突愈演愈烈；作者最终呼吁国会挺身而出，一劳永逸地赋予FCC明确权限以保护互联网开放与创新。',
        authorAttitude: '作者态度鲜明坚定：明确支持严格的网络中立性监管，批评FCC放弃监管职能（abdication）和2017年废规令，高度赞同法官Millett关于该判决脱节现实的看法，并强烈敦促国会采取立法行动终结混乱。',
        examTips: '厘清美国三方角力关系：民主党主导的2015年严格规则 vs 共和党主导的2017年废规令；FCC想同时禁止各州监管 vs 上诉法院维持废规但放行州个别立法；最后引出作者诉求——国会必须立法。注意unhinged、pre-empt、abdication等法律政治核心词。',
        structureFlow: [
          { para: '第一段', label: '阐述规则诉求', detail: '说明消费者与互联网企业长期担心宽带商偏袒自家业务，呼吁立法捍卫网络开放与创新。' },
          { para: '第二段', label: '梳理拉锯历史', detail: '交代上诉法院再度介入反而延长争斗，对比2015年严格规制与2017年共和党废规令。' },
          { para: '第三段', label: '驳斥FCC辩解', detail: '揭露FCC一方面声称其他机构会监管反竞争，一方面却自行终止了对宽带商流量封顶的调查。' },
          { para: '第四段', label: '剖析法院判决', detail: '指出法院援引2005年旧判例维持废规，但引用法官Millett警告该结果脱离现代宽带现实。' },
          { para: '第五段', label: '揭示央地冲突', detail: '说明法院驳回了禁止所有州立法的企图，预示联邦与加州等强硬立法州之间将爆发出更多诉讼。' },
          { para: '第六段', label: '呼吁国会立法', detail: '收束全文，敦促国会一劳永逸授予FCC明确职权，禁止宽带商干预网络流量并守护开放创新。' }
        ]
      },
      paragraphs: [
        {
          id: 't4-p1',
          label: '第一段',
          summary: '交代网络中立性规则产生的背景与核心诉求',
          sentences: [
            {
              id: 't4-p1-s1',
              en: "From the early days of broadband, advocates for consumers and web-based companies worried that the cable and phone companies selling broadband connections had the power and incentive to favor their own or their partners' websites and services over those of their rivals.",
              segments: [
                { text: 'From the early days of broadband, ', role: 'modifier' },
                { text: 'advocates for consumers and web-based companies worried ', role: 'main' },
                { text: 'that the cable and phone companies ', role: 'clause' },
                { text: 'selling broadband connections ', role: 'modifier' },
                { text: 'had the power and incentive to favor their own or their partners\' websites and services ', role: 'clause' },
                { text: 'over those of their rivals.', role: 'modifier' }
              ],
              zh: '从宽带兴起的早期开始，消费者和互联网企业的倡导者们就一直担心，出售宽带接入的有线电视和电话公司既有能力也有动机偏袒自家或合作伙伴的网站与服务，从而压制竞争对手的同类业务。',
              isLongSentence: true,
              note: 'favor A over B是核心短语，意为“偏袒A而不利B”。those指代前文的websites and services。',
              analysis: {
                patternName: '宾语从句嵌套现在分词定语与对比结构',
                backboneEn: 'Advocates worried that the companies had the power and incentive to favor their own websites over those of their rivals.',
                backboneZh: '倡导者们担心这些公司有能力有动机偏袒自家网站而非对手的。',
                breakdown: [
                  { chunk: 'selling broadband connections', roleLabel: '现在分词定语', explanation: '修饰cable and phone companies，界定这些基础设施巨头身份。' },
                  { chunk: 'had the power and incentive to favor...', roleLabel: '复合宾语结构', explanation: '同时点明宽带巨头既具备“能力”（power），又怀有“动机”（incentive）。' },
                  { chunk: 'over those of their rivals', roleLabel: '对比状语', explanation: '点明被区别对待的竞争对手，直观解释为何需要网络中立性。' }
                ],
                translationTip: '把selling broadband connections前置为“出售宽带接入服务的”，favor...over...译作“偏袒……而打压……”，句意顿显利落。',
                examPoint: 'have the power and incentive to是美国反垄断与监管议题高频表达。'
              }
            },
            {
              id: 't4-p1-s2',
              en: "That's why there has been such a strong demand for rules that would prevent broadband providers from picking winners and losers online, preserving the freedom and innovation that have been the lifeblood of the internet.",
              segments: [
                { text: "That's why ", role: 'connector' },
                { text: 'there has been such a strong demand for rules ', role: 'main' },
                { text: 'that would prevent broadband providers from picking winners and losers online, ', role: 'clause' },
                { text: 'preserving the freedom and innovation ', role: 'modifier' },
                { text: 'that have been the lifeblood of the internet.', role: 'clause' }
              ],
              zh: '正因如此，人们才强烈要求制定规则，阻止宽带提供商在网上人为指定赢家和输家，从而捍卫作为互联网命脉的自由与创新。',
              isLongSentence: false,
              note: 'pick winners and losers形象比喻通过流量操控决定企业生死。preserving...作现在分词结果状语。'
            }
          ]
        },
        {
          id: 't4-p2',
          label: '第二段',
          summary: '梳理2015至2017年FCC在网络中立性上的反复与废规',
          sentences: [
            {
              id: 't4-p2-s1',
              en: 'Yet that demand has been almost impossible to fill—in part because of pushback from broadband providers, anti-regulatory conservatives and the courts.',
              segments: [
                { text: 'Yet ', role: 'connector' },
                { text: 'that demand has been almost impossible to fill', role: 'main' },
                { text: '—in part because of pushback from broadband providers, anti-regulatory conservatives and the courts.', role: 'modifier' }
              ],
              zh: '然而，这种诉求几乎难以得到满足——部分原因在于宽带提供商、反监管的保守派以及法院的阻力。',
              isLongSentence: false,
              note: 'pushback是美式政经新闻高频词，意为“阻力、反弹、强烈反对”。'
            },
            {
              id: 't4-p2-s2',
              en: 'A federal appeals court weighed in again Tuesday, but instead of providing a badly needed resolution, it only prolonged the fight.',
              segments: [
                { text: 'A federal appeals court weighed in again Tuesday, ', role: 'main' },
                { text: 'but ', role: 'connector' },
                { text: 'instead of providing a badly needed resolution, ', role: 'modifier' },
                { text: 'it only prolonged the fight.', role: 'main' }
              ],
              zh: '一家联邦上诉法院周二再次介入此事，但非但没有提供亟需的解决方案，反而只是拉长了这场争斗。',
              isLongSentence: false,
              note: 'weigh in意为“介入、发表意见”；prolong意为“拖延、拉长”，直接流露出作者对法院判决的失望。'
            },
            {
              id: 't4-p2-s3',
              en: 'At issue before the U.S. Court of Appeals for the District of Columbia Circuit was the latest take of the Federal Communications Commission (FCC) on net neutrality, adopted on a party-line vote in 2017.',
              segments: [
                { text: 'At issue before the U.S. Court of Appeals for the District of Columbia Circuit ', role: 'main' },
                { text: 'was the latest take of the Federal Communications Commission (FCC) on net neutrality, ', role: 'main' },
                { text: 'adopted on a party-line vote in 2017.', role: 'modifier' }
              ],
              zh: '提交美国哥伦比亚特区巡回上诉法院审理的争议焦点，是联邦通信委员会（FCC）在2017年按党派划线投票通过的关于网络中立性的最新立场。',
              isLongSentence: true,
              note: '典型倒装句，介词短语At issue（处于争议焦点）置于句首，真正主语是the latest take...。take作名词意为“观点、立场”。',
              analysis: {
                patternName: '表语前置完全倒装与过去分词定语',
                backboneEn: 'The latest take of the FCC was at issue.',
                backboneZh: 'FCC的最新立场是争议焦点。',
                breakdown: [
                  { chunk: 'At issue before the U.S. Court of Appeals for the District of Columbia Circuit', roleLabel: '前置表语', explanation: '交代案件审理法院，倒装突出核心争点。' },
                  { chunk: 'the latest take of the FCC on net neutrality', roleLabel: '真正主语', explanation: 'take为熟词僻义名词，意为“态度、看法、政策立场”。' },
                  { chunk: 'adopted on a party-line vote in 2017', roleLabel: '过去分词定语', explanation: 'party-line vote指完全按党派阵营站队表决，暗示高度政治化。' }
                ],
                translationTip: '将倒装还原并顺译为“提交……法院审理的争议焦点是FCC于2017年……的最新立场”。',
                examPoint: 'at issue是法律阅读极高频习语，等于under discussion / in dispute。'
              }
            },
            {
              id: 't4-p2-s4',
              en: "The Republican penned order not only eliminated the strict net neutrality rules the FCC had adopted when it had a Democratic majority in 2015, but rejected the commission's authority to require broadband providers to do much of anything.",
              segments: [
                { text: 'The Republican penned order ', role: 'main' },
                { text: 'not only eliminated the strict net neutrality rules ', role: 'main' },
                { text: 'the FCC had adopted when it had a Democratic majority in 2015, ', role: 'clause' },
                { text: 'but ', role: 'connector' },
                { text: "rejected the commission's authority to require broadband providers to do much of anything.", role: 'main' }
              ],
              zh: '这份由共和党起草的政令不仅废除了FCC在2015年民主党占多数时通过的严格网络中立性规则，还否定了该委员会要求宽带提供商采取几乎任何行动的权力。',
              isLongSentence: false,
              note: 'not only... but [also]...连接两个并列谓语，层层递进揭露2017年政令的彻底去监管化倾向。'
            },
            {
              id: 't4-p2-s5',
              en: "The order also declared that state and local governments couldn't regulate broadband providers either.",
              segments: [
                { text: 'The order also declared ', role: 'main' },
                { text: "that state and local governments couldn't regulate broadband providers either.", role: 'clause' }
              ],
              zh: '该政令还宣布，州政府和地方政府同样无权监管宽带提供商。',
              isLongSentence: false,
              note: '为第五段法院“驳回全面禁止州立法企图”埋下直接伏笔。'
            }
          ]
        },
        {
          id: 't4-p3',
          label: '第三段',
          summary: '揭露FCC自相矛盾的反竞争监管说辞',
          sentences: [
            {
              id: 't4-p3-s1',
              en: 'The commission argued that other agencies would protect against anti-competitive behavior, such as a broadband-providing conglomerate like AT&T favoring its own video-streaming service at the expense of Netflix and Apple TV.',
              segments: [
                { text: 'The commission argued ', role: 'main' },
                { text: 'that other agencies would protect against anti-competitive behavior, ', role: 'clause' },
                { text: 'such as a broadband-providing conglomerate like AT&T ', role: 'modifier' },
                { text: 'favoring its own video-streaming service at the expense of Netflix and Apple TV.', role: 'modifier' }
              ],
              zh: '该委员会辩称，其他机构会防范反竞争行为，比如像AT&T这样的宽带企业集团以牺牲网飞和苹果TV为代价偏袒自家视频流媒体服务。',
              isLongSentence: false,
              note: 'conglomerate指“大型企业集团”；at the expense of意为“以……为代价”。'
            },
            {
              id: 't4-p3-s2',
              en: "Yet the FCC also ended the investigations of broadband providers that imposed data caps on their rivals' streaming services but not their own.",
              segments: [
                { text: 'Yet ', role: 'connector' },
                { text: 'the FCC also ended the investigations of broadband providers ', role: 'main' },
                { text: "that imposed data caps on their rivals' streaming services but not their own.", role: 'clause' }
              ],
              zh: '然而，FCC同时也终止了对那些仅对竞争对手流媒体服务实施流量封顶、却放过自家服务的宽带提供商的调查。',
              isLongSentence: false,
              note: 'Yet冷峻打脸，戳穿FCC言行不一。data cap指“数据流量上限”。'
            }
          ]
        },
        {
          id: 't4-p4',
          label: '第四段',
          summary: '分析上诉法院维持废规判决及法官的异议警示',
          sentences: [
            {
              id: 't4-p4-s1',
              en: 'On Tuesday, the appeals court unanimously upheld the 2017 order deregulating broadband providers, citing a Supreme Court ruling from 2005 that upheld a similarly deregulatory move.',
              segments: [
                { text: 'On Tuesday, ', role: 'modifier' },
                { text: 'the appeals court unanimously upheld the 2017 order ', role: 'main' },
                { text: 'deregulating broadband providers, ', role: 'modifier' },
                { text: 'citing a Supreme Court ruling from 2005 ', role: 'modifier' },
                { text: 'that upheld a similarly deregulatory move.', role: 'clause' }
              ],
              zh: '周二，上诉法院一致维持了2017年解除对宽带提供商监管的政令，其依据是最高法院2005年维持类似去监管举措的一项裁决。',
              isLongSentence: true,
              note: 'uphold是法律核心动词，意为“维持（原判/政令）”；cite意为“引用（判例/法条）”。',
              analysis: {
                patternName: '现在分词状语嵌套定语从句',
                backboneEn: 'The appeals court upheld the 2017 order.',
                backboneZh: '上诉法院维持了2017年的政令。',
                breakdown: [
                  { chunk: 'deregulating broadband providers', roleLabel: '现在分词定语', explanation: '说明2017年政令的本质是“解除监管”。' },
                  { chunk: 'citing a Supreme Court ruling from 2005', roleLabel: '伴随/依据状语', explanation: '交代美国判例法体系下法院作出一致裁决的法律依据。' },
                  { chunk: 'that upheld a similarly deregulatory move', roleLabel: '定语从句', explanation: '修饰ruling，点出旧判例本身同样偏向去监管。' }
                ],
                translationTip: '将citing引导的伴随状语单独译为“其依据是……”，使司法推理关系一目了然。',
                examPoint: 'unanimously意为“一致地”，deregulatory为派生形容词“放松/解除管制的”。'
              }
            },
            {
              id: 't4-p4-s2',
              en: 'But Judge Patricia Millett rightly argued in a concurring opinion that "the result is unhinged from the realities of modern broadband service," and said Congress or the Supreme Court could intervene to "avoid trapping Internet regulation in technological anachronism."',
              segments: [
                { text: 'But ', role: 'connector' },
                { text: 'Judge Patricia Millett rightly argued ', role: 'main' },
                { text: 'in a concurring opinion ', role: 'modifier' },
                { text: 'that "the result is unhinged from the realities of modern broadband service," ', role: 'clause' },
                { text: 'and ', role: 'connector' },
                { text: 'said ', role: 'main' },
                { text: 'Congress or the Supreme Court could intervene ', role: 'clause' },
                { text: 'to "avoid trapping Internet regulation in technological anachronism."', role: 'modifier' }
              ],
              zh: '但Patricia Millett法官在一份附议意见书中正确地指出，“这一结果与现代宽带服务的现实严重脱节”，并表示国会或最高法院可以介入，以“避免将互联网监管困在过时的技术时代里”。',
              isLongSentence: true,
              note: 'rightly直接暴露作者鲜明支持态度！unhinged from意为“与……脱节”；anachronism意为“时代错误、过时之物”。',
              analysis: {
                patternName: '并列谓语与双重直接引语',
                backboneEn: 'Judge Millett argued that the result is unhinged, and said Congress or the Supreme Court could intervene.',
                backboneZh: 'Millett法官指出结果脱节，并称国会或最高法院可介入。',
                breakdown: [
                  { chunk: 'in a concurring opinion', roleLabel: '法律术语状语', explanation: '指法官同意判决结果但另附不同理由或警示的“附议意见书”。' },
                  { chunk: 'unhinged from the realities of modern broadband service', roleLabel: '形象比喻表语', explanation: 'unhinge原指“摘下门铰链”，引申为“完全脱节、失常”。' },
                  { chunk: 'avoid trapping Internet regulation in technological anachronism', roleLabel: '目的状语', explanation: '批评拿2005年旧判例套用今天的宽带生态无异于刻舟求剑。' }
                ],
                translationTip: '先译主语与状语“但Millett法官在附议意见书中正确指出”，再依次自然呈现两段精彩引语。',
                examPoint: '作者评价副词rightly是判定态度题的金钥匙，说明作者完全站队Millett法官。'
              }
            }
          ]
        },
        {
          id: 't4-p5',
          label: '第五段',
          summary: '交代法院驳回全面禁令引发联邦与各州新一轮混战',
          sentences: [
            {
              id: 't4-p5-s1',
              en: "In the meantime, the court threw out the FCC's attempt to block all state rules on net neutrality, while preserving the commission's power to pre-empt individual state laws that undermine its order.",
              segments: [
                { text: 'In the meantime, ', role: 'modifier' },
                { text: "the court threw out the FCC's attempt ", role: 'main' },
                { text: 'to block all state rules on net neutrality, ', role: 'modifier' },
                { text: 'while ', role: 'connector' },
                { text: "preserving the commission's power to pre-empt individual state laws ", role: 'modifier' },
                { text: 'that undermine its order.', role: 'clause' }
              ],
              zh: '与此同时，法院驳回了FCC试图封杀所有州级网络中立性规则的企图，但保留了该委员会抢先废止削弱其政令的个别州法律的权力。',
              isLongSentence: false,
              note: 'throw out在法律语境下意为“驳回”；pre-empt为美国联邦法术语，指“联邦法优先取代/先发制人压制州法”。'
            },
            {
              id: 't4-p5-s2',
              en: "That means more battles like the one now going on between the Justice Department and California, which enacted a tough net neutrality law in the wake of the FCC's abdication.",
              segments: [
                { text: 'That means more battles ', role: 'main' },
                { text: 'like the one now going on between the Justice Department and California, ', role: 'modifier' },
                { text: 'which enacted a tough net neutrality law ', role: 'clause' },
                { text: "in the wake of the FCC's abdication.", role: 'modifier' }
              ],
              zh: '这意味着将出现更多类似眼下司法部与加利福尼亚州之间的诉讼大战；此前在FCC放弃监管职责之后，加州自行颁布了一部严厉的网络中立性法律。',
              isLongSentence: false,
              note: 'in the wake of意为“紧接着、在……之后”；abdication原指“退位”，此处锐利抨击FCC“放弃法定职责、渎职”。'
            }
          ]
        },
        {
          id: 't4-p6',
          label: '第六段',
          summary: '总结并强烈呼吁国会立法终结监管拉锯',
          sentences: [
            {
              id: 't4-p6-s1',
              en: 'The endless legal battles and back-and-forth at the FCC cry out for Congress to act.',
              segments: [
                { text: 'The endless legal battles and back-and-forth at the FCC ', role: 'main' },
                { text: 'cry out for Congress to act.', role: 'main' }
              ],
              zh: '没完没了的法律诉讼以及FCC的反复横跳，迫切呼唤国会采取行动。',
              isLongSentence: false,
              note: 'cry out for意为“迫切需要、强烈呼吁”；back-and-forth形象概括两党执政下监管政策的反复摇摆。'
            },
            {
              id: 't4-p6-s2',
              en: 'It needs to give the commission explicit authority once and for all to bar broadband providers from meddling in the traffic on their network and to create clear rules protecting openness and innovation online.',
              segments: [
                { text: 'It needs to give the commission explicit authority once and for all ', role: 'main' },
                { text: 'to bar broadband providers from meddling in the traffic on their network ', role: 'modifier' },
                { text: 'and ', role: 'connector' },
                { text: 'to create clear rules protecting openness and innovation online.', role: 'modifier' }
              ],
              zh: '国会需要一劳永逸地赋予该委员会明确职权，禁止宽带提供商干预自家网络流量，并制定保护互联网开放性与创新的清晰规则。',
              isLongSentence: false,
              note: 'once and for all意为“一劳永逸地、彻底地”；bar... from...意为“禁止……做……”；meddle in意为“干预、插手”。与首段freedom and innovation形成完美首尾呼应。'
            }
          ]
        }
      ],
      vocab: [
        { id: '2021-t4-incentive', word: 'incentive', ipa: '/ɪnˈsentɪv/', pos: '名词', meaning: '动机，激励，刺激因素', contextNote: '经济学与法律类阅读最高频名词之一', collocation: 'power and incentive（能力与动机）' },
        { id: '2021-t4-pushback', word: 'pushback', ipa: '/ˈpʊʃbæk/', pos: '名词', meaning: '阻力，反对，反弹', contextNote: '美式新闻高频复合名词，表强烈抵制', collocation: 'pushback from broadband providers（来自宽带商的阻力）' },
        { id: '2021-t4-weigh-in', word: 'weigh in', ipa: '/weɪ ɪn/', pos: '动词短语', meaning: '介入，发表意见，参与争论', contextNote: '常见于司法或政治评论中形容权威方表态', collocation: 'weighed in again Tuesday（周二再次介入）' },
        { id: '2021-t4-at-issue', word: 'at issue', ipa: '/æt ˈɪʃuː/', pos: '介词短语', meaning: '在争议中，成为争论焦点', contextNote: '法律文章常放在句首引发完全倒装', collocation: 'at issue before the court（提交法院审理的争点）' },
        { id: '2021-t4-take', word: 'take', ipa: '/teɪk/', pos: '名词', meaning: '观点，立场，解读', contextNote: '高频熟词僻义，由动词“拿、采取”转为名词看法', collocation: 'the latest take on net neutrality（关于网络中立性的最新立场）' },
        { id: '2021-t4-conglomerate', word: 'conglomerate', ipa: '/kənˈɡlɒmərət/', pos: '名词', meaning: '大型企业集团，联合企业', contextNote: '特指业务横跨多领域的商业巨头', collocation: 'a broadband-providing conglomerate（宽带企业集团）' },
        { id: '2021-t4-uphold', word: 'uphold', ipa: '/ʌpˈhəʊld/', pos: '动词', meaning: '维持（原判或政令）；捍卫', contextNote: '法院新闻核心动词，反义为overturn/throw out', collocation: 'upheld the 2017 order（维持了2017年政令）' },
        { id: '2021-t4-unhinged', word: 'unhinged', ipa: '/ʌnˈhɪndʒd/', pos: '形容词', meaning: '脱节的，失常的', contextNote: '原指门脱离合页，比喻判决脱离现实', collocation: 'unhinged from the realities（与现实严重脱节）' },
        { id: '2021-t4-anachronism', word: 'anachronism', ipa: '/əˈnækrənɪzəm/', pos: '名词', meaning: '时代错误，过时的事物', contextNote: '高阶评论词，批评法规滞后于技术演进', collocation: 'technological anachronism（过时的技术时代）' },
        { id: '2021-t4-pre-empt', word: 'pre-empt', ipa: '/priːˈempt/', pos: '动词', meaning: '先发制人取代，抢先阻止', contextNote: '法律术语，指联邦法压制或替代州法', collocation: 'pre-empt individual state laws（取代个别州法律）' },
        { id: '2021-t4-abdication', word: 'abdication', ipa: '/ˌæbdɪˈkeɪʃən/', pos: '名词', meaning: '放弃职责，退位，推卸', contextNote: '强烈贬义词，直指FCC主动丢掉法定监管职权', collocation: "in the wake of the FCC's abdication（在FCC放弃职责之后）" },
        { id: '2021-t4-meddle', word: 'meddle', ipa: '/ˈmedəl/', pos: '动词', meaning: '干预，插手，管闲事', contextNote: '含明显负面色彩，指不当操控网络流量', collocation: 'meddling in the traffic（干预网络流量）' }
      ]
    }
  ]
};

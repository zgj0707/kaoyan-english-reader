window.KAOYAN_DATA = window.KAOYAN_DATA || {};

window.KAOYAN_DATA[2014] = {
  year: 2014,
  title: '2014年考研英语一',
  passages: [
    {
      id: '2014-text-1',
      indexLabel: '第一篇',
      title: '英国失业救济改革背后的苛政逻辑',
      topicTag: '社会与经济',
      sourceInfo: '选自《卫报》（The Guardian），评析英国财政大臣乔治奥斯本（George Osborne）推出的“先行求职”失业救济改革方案',
      overview: {
        mainIdea: '文章以反讽笔触剖析英国财政大臣奥斯本推行的“先行求职”福利改革，揭露其表面标榜“改善生活、减少依赖、维护基本公平”，实则将失业者污名化为懒惰的福利依赖者，并彻底动摇英国以国家保险缴费为基础的失业保障原则。',
        authorAttitude: '作者对奥斯本的福利改革持鲜明批判与讽刺态度（从apparent reasonableness、Help? Really?、Osborneland、indulge your falsehood等反语与嘲讽表达直接可见），同时对真正承受经济与心理双重打击的失业者抱有深切同情。',
        examTips: '核心阅读障碍在于识破“反语”（irony）：首段末句What could be more reasonable?及第二段开头的More apparent reasonableness并非赞同，而是反讽铺垫。解题时要警惕将奥斯本的冠冕说辞误认为作者观点，注意区分第二段转述的官方口径与第三、四段作者的真实立场。',
        structureFlow: [
          { para: '第一段', label: '引出改革措施', detail: '介绍奥斯本的“先行求职”方案，规定领取救济前须携简历登记求职并每周报到，结尾反问制造反讽张力。' },
          { para: '第二段', label: '揭露表面合理', detail: '列举七天等待期等新规及官方所谓“帮助就业、基本公平”的说辞，用连续反问戳破其温情伪装。' },
          { para: '第三段', label: '还原失业真相', detail: '从经济恐慌、心理羞耻与身份剥离等维度刻画失业者的真实痛苦，指出其真正渴望的是一份工作。' },
          { para: '第四段', label: '批判制度倒退', detail: '讽刺“奥斯本式荒谬世界”把失业者污名化为依赖狂，揭示英国福利由“缴费保险权利”倒退为“附带条件的施舍津贴”。' }
        ]
      },
      paragraphs: [
        {
          id: 't1-p1',
          label: '第一段',
          summary: '介绍奥斯本推出的“先行求职”失业救济方案并抛出反讽设问',
          sentences: [
            {
              id: 't1-p1-s1',
              en: 'In order to "change lives for the better" and reduce "dependency," George Osborne, Chancellor of the Exchequer, introduced the "upfront work search" scheme.',
              segments: [
                { text: 'In order to "change lives for the better" and reduce "dependency," ', role: 'modifier' },
                { text: 'George Osborne', role: 'main' },
                { text: ', Chancellor of the Exchequer, ', role: 'modifier' },
                { text: 'introduced the "upfront work search" scheme.', role: 'main' }
              ],
              zh: '为了“让生活变得更好”并减少“依赖”，英国财政大臣乔治奥斯本推出了“先行求职”方案。',
              isLongSentence: false,
              note: '引号中的change lives for the better、dependency和upfront work search均为引用官方措辞，暗含作者的质疑与距离感。Chancellor of the Exchequer指英国财政大臣。'
            },
            {
              id: 't1-p1-s2',
              en: 'Only if the jobless arrive at the jobcentre with a CV, register for online job search, and start looking for work will they be eligible for benefit—and then they should report weekly rather than fortnightly.',
              segments: [
                { text: 'Only if ', role: 'connector' },
                { text: 'the jobless arrive at the jobcentre with a CV, register for online job search, and start looking for work ', role: 'clause' },
                { text: 'will they be eligible for benefit', role: 'main' },
                { text: '—', role: 'normal' },
                { text: 'and then ', role: 'connector' },
                { text: 'they should report weekly rather than fortnightly.', role: 'main' }
              ],
              zh: '失业者唯有携带简历前往就业中心、登记在线求职并开始找工作，才有资格领取救济金——而且此后他们必须每周报到一次，而不是每两周一次。',
              isLongSentence: true,
              note: 'Only if引导条件状语从句置于句首，引发主句will they be eligible for benefit部分倒装。',
              analysis: {
                patternName: 'Only if前置倒装与并列补充',
                backboneEn: 'Only if [condition] will they be eligible for benefit—and then they should report weekly.',
                backboneZh: '只有满足条件，他们才有资格领取救济金，而且之后须每周报到。',
                breakdown: [
                  { chunk: 'Only if the jobless arrive at the jobcentre with a CV, register for online job search, and start looking for work', roleLabel: '条件状语从句', explanation: '三个并列谓语动词（arrive、register、start）构成领取救济的前置硬性门槛。' },
                  { chunk: 'will they be eligible for benefit', roleLabel: '倒装主句', explanation: '受句首Only if触发，情态动词will提前至主语they之前。' },
                  { chunk: 'and then they should report weekly rather than fortnightly', roleLabel: '并列说明', explanation: '破折号后进一步说明获批后的监管频率收紧，fortnightly意为“每两周一次”。' }
                ],
                translationTip: '英文把三个条件动作塞进前置从句，中文顺译“只有……才能……”即可，破折号后用“而且此后”衔接，凸显门槛层层加码。',
                examPoint: 'Only+状语/从句位于句首时主句必须倒装；be eligible for意为“有资格获得”，是社会政策类文章高频短语。'
              }
            },
            {
              id: 't1-p1-s3',
              en: 'What could be more reasonable?',
              segments: [
                { text: 'What could be more reasonable?', role: 'main' }
              ],
              zh: '还有什么比这更合理的呢？',
              isLongSentence: false,
              note: '表面赞叹、实则强烈反讽的修辞性问句，为下文揭示该方案的荒谬埋下伏笔。'
            }
          ]
        },
        {
          id: 't1-p2',
          label: '第二段',
          summary: '列举七天等待期等新规并揭露官方“基本公平”说辞的虚伪',
          sentences: [
            {
              id: 't1-p2-s1',
              en: 'More apparent reasonableness followed.',
              segments: [
                { text: 'More apparent reasonableness followed.', role: 'main' }
              ],
              zh: '更多表面上的“合理举措”随之而来。',
              isLongSentence: false,
              note: 'apparent在此意为“表面上的、貌似如此的”，是作者态度由暗讽转向明讽的关键信号词。'
            },
            {
              id: 't1-p2-s2',
              en: "There will now be a seven-day wait for the jobseeker's allowance.",
              segments: [
                { text: "There will now be a seven-day wait for the jobseeker's allowance.", role: 'main' }
              ],
              zh: '如今领取求职者津贴还要经历七天的等待期。',
              isLongSentence: false,
              note: "jobseeker's allowance即英国官方对失业救济金的称谓，第四段作者会专门拆解这一称谓暗藏的逻辑偷换。"
            },
            {
              id: 't1-p2-s3',
              en: '"Those first few days should be spent looking for work, not looking to sign on," he claimed.',
              segments: [
                { text: '"Those first few days should be spent looking for work, not looking to sign on," ', role: 'main' },
                { text: 'he claimed.', role: 'modifier' }
              ],
              zh: '他声称：“最初的这几天应该花在找工作上，而不是想着登记领救济。”',
              isLongSentence: false,
              note: 'sign on是英式英语常用短语，特指“登记领取失业救济金”。claimed相比said更带怀疑色彩。'
            },
            {
              id: 't1-p2-s4',
              en: '"We\'re doing these things because we know they help people stay off benefits and help those on benefits get into work faster."',
              segments: [
                { text: '"We\'re doing these things ', role: 'main' },
                { text: 'because we know they help people stay off benefits and help those on benefits get into work faster."', role: 'clause' }
              ],
              zh: '“我们之所以这么做，是因为我们知道这些措施能帮人们远离救济，并帮正在领救济的人更快重返职场。”',
              isLongSentence: false,
              note: 'stay off benefits（远离救济）与on benefits（依赖救济）形成鲜明对比，凸显官方话术的自我辩护。'
            },
            {
              id: 't1-p2-s5',
              en: 'Help? Really?',
              segments: [
                { text: 'Help? Really?', role: 'main' }
              ],
              zh: '帮助？真的吗？',
              isLongSentence: false,
              note: '两个极短的质问句直接撕破官方温情面纱，将作者的讽刺与愤慨推向高潮。'
            },
            {
              id: 't1-p2-s6',
              en: 'On first hearing, this was the socially concerned chancellor, trying to change lives for the better, complete with "reforms" to an obviously indulgent system that demands too little effort from the newly unemployed to find work, and subsidises laziness.',
              segments: [
                { text: 'On first hearing, ', role: 'modifier' },
                { text: 'this was the socially concerned chancellor', role: 'main' },
                { text: ', ', role: 'normal' },
                { text: 'trying to change lives for the better', role: 'modifier' },
                { text: ', ', role: 'normal' },
                { text: 'complete with "reforms" to an obviously indulgent system ', role: 'modifier' },
                { text: 'that demands too little effort from the newly unemployed to find work, and subsidises laziness.', role: 'clause' }
              ],
              zh: '乍一听，这位财政大臣似乎关切民生，一心想让人们生活得更好，还顺带对一个显然过于纵容的制度动了“改革”手术——据说该制度对新近失业者求职要求太低，简直是在补贴懒惰。',
              isLongSentence: true,
              note: 'On first hearing（乍一听）奠定了本句“先扬后抑、替对方画皮”的反讽语气。obviously indulgent与subsidises laziness都是作者模仿对方口吻的嘲讽。',
              analysis: {
                patternName: '伴随修饰与定语从句嵌套',
                backboneEn: 'This was the socially concerned chancellor.',
                backboneZh: '这便是那位心系社会的财政大臣。',
                breakdown: [
                  { chunk: 'trying to change lives for the better', roleLabel: '现在分词短语', explanation: '作伴随状语或非限制性定语，补充说明财政大臣试图树立的正面形象。' },
                  { chunk: 'complete with "reforms" to an obviously indulgent system', roleLabel: '形容词短语', explanation: 'complete with意为“附带、伴有”，reforms加引号表强烈讽刺。' },
                  { chunk: 'that demands too little effort from the newly unemployed to find work, and subsidises laziness', roleLabel: '定语从句', explanation: '修饰system，用并列谓语demands与subsidises模拟奥斯本阵营对旧制度的妖魔化指责。' }
                ],
                translationTip: '将that定语从句拆为破折号后的独立分句，并酌情加上“据说”二字，能精准传达作者的反讽立场而不致误译为作者认同。',
                examPoint: 'reading题常借indulgent system和subsidises laziness设陷阱，混淆“奥斯本的偏见”与“作者的判断”。'
              }
            },
            {
              id: 't1-p2-s7',
              en: 'What motivated him, we were to understand, was his zeal for "fundamental fairness"—protecting the taxpayer, controlling spending and ensuring that only the most deserving claimants received their benefits.',
              segments: [
                { text: 'What motivated him', role: 'clause' },
                { text: ', ', role: 'normal' },
                { text: 'we were to understand', role: 'modifier' },
                { text: ', ', role: 'normal' },
                { text: 'was his zeal for "fundamental fairness"', role: 'main' },
                { text: '—', role: 'normal' },
                { text: 'protecting the taxpayer, controlling spending and ensuring ', role: 'modifier' },
                { text: 'that only the most deserving claimants received their benefits.', role: 'clause' }
              ],
              zh: '我们被引导去相信，驱使他这么做的是他对“基本公平”的热忱——也就是保护纳税人、控制开支，并确保只有最值得帮助的申领者才能拿到救济金。',
              isLongSentence: true,
              note: 'we were to understand作插入语，意为“按官方想让我们理解的那样”，再次拉开作者与奥斯本说辞的距离。',
              analysis: {
                patternName: '主语从句与插入语结合',
                backboneEn: 'What motivated him was his zeal for "fundamental fairness".',
                backboneZh: '驱使他的是他对“基本公平”的热忱。',
                breakdown: [
                  { chunk: 'What motivated him', roleLabel: '主语从句', explanation: 'what引导名词性从句作主语，强调政策背后的动因。' },
                  { chunk: 'we were to understand', roleLabel: '插入语', explanation: '表达“按官方灌输的说法”，带有明显的不信任与嘲讽。' },
                  { chunk: 'protecting the taxpayer, controlling spending and ensuring that...', roleLabel: '动名词并列解释', explanation: '破折号后以三个动名词短语具体拆解所谓“基本公平”的政治口号。' }
                ],
                translationTip: '把插入语we were to understand提至句首译作“我们被引导去相信”，顺势引出后面层层包装的政治口号。',
                examPoint: 'claimant在社会保障语境下指“（救济金、赔偿金的）申领人”；deserving在此指“值得救助的”。'
              }
            }
          ]
        },
        {
          id: 't1-p3',
          label: '第三段',
          summary: '描摹失业者承受的真实痛苦，驳斥“贪图福利”的荒谬预设',
          sentences: [
            {
              id: 't1-p3-s1',
              en: "Losing a job is hurting: you don't skip down to the jobcentre with a song in your heart, delighted at the prospect of doubling your income from the generous state.",
              segments: [
                { text: 'Losing a job is hurting', role: 'main' },
                { text: ': ', role: 'normal' },
                { text: "you don't skip down to the jobcentre with a song in your heart", role: 'main' },
                { text: ', ', role: 'normal' },
                { text: 'delighted at the prospect of doubling your income from the generous state.', role: 'modifier' }
              ],
              zh: '失业是令人痛苦的：你绝不会心里哼着歌儿、蹦蹦跳跳地跑去就业中心，满心欢喜地盘算着靠慷慨的国家让收入翻倍。',
              isLongSentence: false,
              note: 'skip down to和with a song in your heart用夸张欢快的画面反衬失业的凄楚，同时讽刺“靠救济就能发财”的荒谬臆想。'
            },
            {
              id: 't1-p3-s2',
              en: 'It is financially terrifying, psychologically embarrassing and you know that support is minimal and extraordinarily hard to get.',
              segments: [
                { text: 'It is financially terrifying, psychologically embarrassing ', role: 'main' },
                { text: 'and ', role: 'connector' },
                { text: 'you know ', role: 'main' },
                { text: 'that support is minimal and extraordinarily hard to get.', role: 'clause' }
              ],
              zh: '失业在经济上令人恐惧，在心理上令人尴尬，而且你心里很清楚，所能得到的救助微乎其微，申请起来还难如登天。',
              isLongSentence: false,
              note: '原文此处存在OCR重复印误，已清理恢复为真题标准文本。financially terrifying与psychologically embarrassing对仗工整。'
            },
            {
              id: 't1-p3-s3',
              en: 'You are now not wanted; you are now excluded from the work environment that offers purpose and structure in your life.',
              segments: [
                { text: 'You are now not wanted', role: 'main' },
                { text: '; ', role: 'normal' },
                { text: 'you are now excluded from the work environment ', role: 'main' },
                { text: 'that offers purpose and structure in your life.', role: 'clause' }
              ],
              zh: '如今你不再被需要了；你被排斥在那个曾经为你生活提供目标感与秩序感的工作环境之外。',
              isLongSentence: false,
              note: 'structure在语境中不是“建筑物结构”，而是指“生活的规律、条理与秩序感”。'
            },
            {
              id: 't1-p3-s4',
              en: 'Worse, the crucial income to feed yourself and your family and pay the bills has disappeared.',
              segments: [
                { text: 'Worse, ', role: 'connector' },
                { text: 'the crucial income ', role: 'main' },
                { text: 'to feed yourself and your family and pay the bills ', role: 'modifier' },
                { text: 'has disappeared.', role: 'main' }
              ],
              zh: '更糟的是，用来养活自己和家人、支付各项账单的关键收入也中断了。',
              isLongSentence: false,
              note: 'Worse作状语递进，从心理落差转入最残酷的生存危机。'
            },
            {
              id: 't1-p3-s5',
              en: 'Ask anyone newly unemployed what they want and the answer is always: a job.',
              segments: [
                { text: 'Ask anyone newly unemployed ', role: 'main' },
                { text: 'what they want ', role: 'clause' },
                { text: 'and ', role: 'connector' },
                { text: 'the answer is always: a job.', role: 'main' }
              ],
              zh: '去问任何一个新近失业的人他们想要什么，答案永远都是：一份工作。',
              isLongSentence: false,
              note: '祈使句+and+陈述句结构，语气斩钉截铁，有力回击前文“失业者贪图救济”的偏见。'
            }
          ]
        },
        {
          id: 't1-p4',
          label: '第四段',
          summary: '批判“奥斯本世界”对英国福利保险原则的彻底侵蚀',
          sentences: [
            {
              id: 't1-p4-s1',
              en: 'But in Osborneland, your first instinct is to fall into dependency—permanent dependency if you can get it—supported by a state only too ready to indulge your falsehood.',
              segments: [
                { text: 'But ', role: 'connector' },
                { text: 'in Osborneland, ', role: 'modifier' },
                { text: 'your first instinct is to fall into dependency', role: 'main' },
                { text: '—', role: 'normal' },
                { text: 'permanent dependency if you can get it', role: 'modifier' },
                { text: '—', role: 'normal' },
                { text: 'supported by a state only too ready to indulge your falsehood.', role: 'modifier' }
              ],
              zh: '但在“奥斯本式世界”里，你的第一本能却是陷入依赖——如果能得逞，甚至要永久依赖——而且还有一个迫不及待想纵容你欺瞒行为的国家替你兜底。',
              isLongSentence: true,
              note: 'Osborneland是作者自造的讽刺词，类似“奇幻国度”，指奥斯本脑中脱离现实的想象世界。only too ready意为“再愿意不过、迫不及待”。',
              analysis: {
                patternName: '破折号插入强调与过去分词后置定语',
                backboneEn: 'Your first instinct is to fall into dependency.',
                backboneZh: '你的第一本能是陷入依赖。',
                breakdown: [
                  { chunk: 'permanent dependency if you can get it', roleLabel: '破折号插入语', explanation: '顺着奥斯本的偏见夸张推进，增强嘲讽力度。' },
                  { chunk: 'supported by a state only too ready to indulge your falsehood', roleLabel: '过去分词短语', explanation: '修饰dependency，only too并非否定“太不愿意”，而是表示“非常、迫不及待”。' }
                ],
                translationTip: 'only too ready to在考研阅读中极易误译，务必记住only too+形容词等同于very/extremely，意为“非常乐意”。',
                examPoint: '作者借Osborneland再次明确与财政大臣观点的彻底决裂，常考态度题与词义猜测题。'
              }
            },
            {
              id: 't1-p4-s2',
              en: 'It is as though 20 years of ever-tougher reforms of the job search and benefit administration system never happened.',
              segments: [
                { text: 'It is as though ', role: 'connector' },
                { text: '20 years of ever-tougher reforms of the job search and benefit administration system never happened.', role: 'clause' }
              ],
              zh: '仿佛过去20年间对求职和福利管理制度进行的日趋严苛的改革从未发生过一样。',
              isLongSentence: false,
              note: 'as though引导表语从句，使用一般过去时never happened表虚拟语气，讽刺奥斯本无视既有的严厉改革史。'
            },
            {
              id: 't1-p4-s3',
              en: 'The principle of British welfare is no longer that you can insure yourself against the risk of unemployment and receive unconditional payments if the disaster happens.',
              segments: [
                { text: 'The principle of British welfare is no longer ', role: 'main' },
                { text: 'that you can insure yourself against the risk of unemployment and receive unconditional payments ', role: 'clause' },
                { text: 'if the disaster happens.', role: 'clause' }
              ],
              zh: '英国福利制度的原则已不再是：你可以为自己投保以抵御失业风险，一旦灾祸降临便能无条件领取赔付。',
              isLongSentence: false,
              note: 'no longer点明制度本质的断裂——从基于缴费的“保险契约”变成了附带严苛条件的“施舍”。'
            },
            {
              id: 't1-p4-s4',
              en: 'Even the very phrase "jobseeker\'s allowance" is about redefining the unemployed as a "jobseeker" who had no fundamental right to a benefit he or she has earned through making national insurance contributions.',
              segments: [
                { text: 'Even the very phrase "jobseeker\'s allowance" is about redefining the unemployed as a "jobseeker" ', role: 'main' },
                { text: 'who had no fundamental right to a benefit ', role: 'clause' },
                { text: 'he or she has earned through making national insurance contributions.', role: 'clause' }
              ],
              zh: '就连“求职者津贴”这一措辞本身，也是在把失业者重新定义为一名“求职者”，仿佛他或她对自己通过缴纳国家保险金而挣得的救济并无基本权利。',
              isLongSentence: true,
              note: 'redefining A as B揭示语言操纵背后的政治意图。benefit后面省略了关系代词that/which。',
              analysis: {
                patternName: '双重定语从句嵌套',
                backboneEn: 'The phrase "jobseeker\'s allowance" is about redefining the unemployed as a "jobseeker".',
                backboneZh: '“求职者津贴”这一说法意在把失业者重新定义为“求职者”。',
                breakdown: [
                  { chunk: 'who had no fundamental right to a benefit', roleLabel: '定语从句', explanation: '修饰先行词a "jobseeker"，揭露这一新标签如何剥夺失业者的权利正当性。' },
                  { chunk: 'he or she has earned through making national insurance contributions', roleLabel: '嵌套定语从句', explanation: '修饰a benefit，强调救济金本是公民缴费换来的应得权益，而非无偿施舍。' }
                ],
                translationTip: '将嵌套的第二个定语从句前置修饰benefit，译为“通过缴纳国家保险金而挣得的救济金”，语义紧凑有力。',
                examPoint: 'national insurance contributions是理解英国福利制度核心争议的关键概念，常在主旨或细节题中考查。'
              }
            },
            {
              id: 't1-p4-s5',
              en: 'Instead, the claimant receives a time-limited "allowance," conditional on actively seeking a job; no entitlement and no insurance, at £71.70 a week, one of the least generous in the EU.',
              segments: [
                { text: 'Instead, ', role: 'connector' },
                { text: 'the claimant receives a time-limited "allowance," ', role: 'main' },
                { text: 'conditional on actively seeking a job', role: 'modifier' },
                { text: '; ', role: 'normal' },
                { text: 'no entitlement and no insurance, at £71.70 a week, one of the least generous in the EU.', role: 'modifier' }
              ],
              zh: '相反，申领人拿到的是一份有期限的“津贴”，且以积极求职为前提；既无应得权利，也无保险保障，每周仅71.70英镑，在欧盟国家中属于最吝啬的水平之一。',
              isLongSentence: false,
              note: '结尾用£71.70的具体数字与欧盟最低水平之一收束全文，铁证如山，彻底击碎前文所谓“慷慨纵容”的谎言。'
            }
          ]
        }
      ],
      vocab: [
        { id: '2014-t1-upfront', word: 'upfront', ipa: '/ˌʌpˈfrʌnt/', pos: '形容词', meaning: '先行的，前置的；坦率的', contextNote: '本文中指领取救济前必须先履行的前置求职程序', collocation: 'upfront work search（先行求职）' },
        { id: '2014-t1-eligible', word: 'eligible', ipa: '/ˈelɪdʒəbəl/', pos: '形容词', meaning: '有资格的，符合条件的', contextNote: '政策法律类高频词，常与介词for搭配', collocation: 'be eligible for benefit（有资格领取救济）' },
        { id: '2014-t1-fortnightly', word: 'fortnightly', ipa: '/ˈfɔːtnaɪtli/', pos: '副词/形容词', meaning: '每两周一次地', contextNote: '英式高频时间词，由fortnight（两周）派生', collocation: 'report weekly rather than fortnightly（每周而非每两周报到）' },
        { id: '2014-t1-allowance', word: 'allowance', ipa: '/əˈlaʊəns/', pos: '名词', meaning: '津贴，补贴；零花钱', contextNote: '本文中作者刻意对比allowance（施舍般津贴）与entitlement（法定权利）', collocation: "jobseeker's allowance（求职者津贴）" },
        { id: '2014-t1-indulgent', word: 'indulgent', ipa: '/ɪnˈdʌldʒənt/', pos: '形容词', meaning: '纵容的，宽容过度的', contextNote: '与动词indulge（纵容、沉溺）同源，本文中为反讽用词', collocation: 'an indulgent system（过于纵容的制度）' },
        { id: '2014-t1-subsidise', word: 'subsidise', ipa: '/ˈsʌbsɪdaɪz/', pos: '动词', meaning: '资助，补贴', contextNote: '英式拼写，美式为subsidize；阅读经济类文章高频词', collocation: 'subsidise laziness（补贴懒惰）' },
        { id: '2014-t1-zeal', word: 'zeal', ipa: '/ziːl/', pos: '名词', meaning: '热情，热忱，狂热', contextNote: '常用于形容对某项事业或原则的强烈追求，偶尔暗含过度偏执', collocation: 'zeal for fundamental fairness（对基本公平的热忱）' },
        { id: '2014-t1-claimant', word: 'claimant', ipa: '/ˈkleɪmənt/', pos: '名词', meaning: '申领人，索赔人', contextNote: '福利与法律语境中指合法提出申领请求的人', collocation: 'deserving claimants（值得救助的申领者）' },
        { id: '2014-t1-structure', word: 'structure', ipa: '/ˈstrʌktʃə(r)/', pos: '名词', meaning: '（生活的）条理，秩序；结构', contextNote: '熟词僻义，与purpose并列说明工作带来的精神支撑', collocation: 'purpose and structure in life（生活的目标感与秩序感）' },
        { id: '2014-t1-falsehood', word: 'falsehood', ipa: '/ˈfɔːlshʊd/', pos: '名词', meaning: '谎言，虚假，欺瞒', contextNote: '名词后缀-hood构成抽象名词，语气比lie更书面', collocation: 'indulge your falsehood（纵容你的欺瞒）' },
        { id: '2014-t1-redefine', word: 'redefine', ipa: '/ˌriːdɪˈfaɪn/', pos: '动词', meaning: '重新定义，重新界定', contextNote: '揭示概念偷换或政策转向的高频动词', collocation: 'redefine the unemployed as a jobseeker（将失业者重新定义为求职者）' },
        { id: '2014-t1-entitlement', word: 'entitlement', ipa: '/ɪnˈtaɪtlmənt/', pos: '名词', meaning: '应得权利，法定资格', contextNote: '与allowance形成核心对立，是理解本文主旨的词眼', collocation: 'no entitlement and no insurance（既无应得权利也无保险）' }
      ]
    },
    {
      id: '2014-text-2',
      indexLabel: '第二篇',
      title: '美国法律服务高成本症结与改革出路',
      topicTag: '商业与法律',
      sourceInfo: '选自《经济学人》（The Economist），探讨美国法律教育高昂成本与律师事务所封闭所有权结构引发的行业积弊及改革建议',
      overview: {
        mainIdea: '美国法律服务费用居高不下、诉讼乱象频发，根源在于两方面：一是漫长且昂贵的法律教育路径使毕业生背负巨债，二是行会式的封闭所有权结构禁止非律师持股。文章呼吁美国效仿澳大利亚和英国，放宽学历与执业考核限制并允许非律师入股律所。',
        authorAttitude: '作者对美国现行法律教育与律所监管体制持鲜明批评态度（costly nightmare、excessive costs、too conservative、restrictive guild-like ownership structure），对引入本科法学教育、提前参加律考以及允许外部资本入股等改革举措表示明确支持。',
        examTips: '全文呈经典“提出问题—分析双因—给出对策”的议论文结构。第三段（原因一：法学教育昂贵）与第五段（原因二：行会式所有权封闭）形成严密对应。阅读时注意第四段与第六段的改革建议，常考“推断题”和“细节因果题”。',
        structureFlow: [
          { para: '第一段', label: '引出行业痛点', detail: '指出全球律师都易招致反感，而美国客户对律师的抱怨尤为充分。' },
          { para: '第二段', label: '展现乱象代价', detail: '法律服务支出增速两倍于通胀，毕业生难进大所而沦为恶意诉讼制造者，令侵权诉讼体制沦为昂贵噩梦。' },
          { para: '第三段', label: '剖析原因之一', detail: '揭露美国法学教育路径单一且耗时漫长，毕业生背负平均10万美元法学院债务。' },
          { para: '第四段', label: '提出教育改革', detail: '主张允许本科读法学、读两年后即可参加律考，指出州监管机构过于保守阻碍落地。' },
          { para: '第五段', label: '剖析原因之二', detail: '指出除哥伦比亚特区外禁止非律师持股，这种行会式封闭结构推高费用并拖慢创新。' },
          { para: '第六段', label: '呼吁放开持股', detail: '论证外部持股将引入技术与职业经理人以提效降费，呼吁美国效仿澳、英推进自由化改革。' }
        ]
      },
      paragraphs: [
        {
          id: 't2-p1',
          label: '第一段',
          summary: '点明美国客户对律师行业的抱怨尤为突出',
          sentences: [
            {
              id: 't2-p1-s1',
              en: 'All around the world, lawyers generate more hostility than the members of any other profession—with the possible exception of journalism.',
              segments: [
                { text: 'All around the world, ', role: 'modifier' },
                { text: 'lawyers generate more hostility than the members of any other profession', role: 'main' },
                { text: '—', role: 'normal' },
                { text: 'with the possible exception of journalism.', role: 'modifier' }
              ],
              zh: '放眼全球，律师招致的敌意比任何其他行业的从业者都要多——新闻业或许是唯一的例外。',
              isLongSentence: false,
              note: '典型的《经济学人》英式幽默开篇，破折号后顺带调侃了一下同行新闻业。'
            },
            {
              id: 't2-p1-s2',
              en: 'But there are few places where clients have more grounds for complaint than America.',
              segments: [
                { text: 'But ', role: 'connector' },
                { text: 'there are few places ', role: 'main' },
                { text: 'where clients have more grounds for complaint than America.', role: 'clause' }
              ],
              zh: '但几乎没有哪个地方像美国一样，让客户有如此充足的理由抱怨律师。',
              isLongSentence: false,
              note: 'have grounds for complaint是地道书面表达，grounds作复数意为“理由、根据”。'
            }
          ]
        },
        {
          id: 't2-p2',
          label: '第二段',
          summary: '描述法律服务费用暴涨及毕业生涌向恶意诉讼的现状',
          sentences: [
            {
              id: 't2-p2-s1',
              en: 'During the decade before the economic crisis, spending on legal services in America grew twice as fast as inflation.',
              segments: [
                { text: 'During the decade before the economic crisis, ', role: 'modifier' },
                { text: 'spending on legal services in America grew twice as fast as inflation.', role: 'main' }
              ],
              zh: '在经济危机前的十年间，美国法律服务支出的增长速度是通胀率的两倍。',
              isLongSentence: false,
              note: '用倍数对比量化费用膨胀的速度，为后文分析高成本根源铺垫。'
            },
            {
              id: 't2-p2-s2',
              en: 'The best lawyers made skyscrapers-full of money, tempting ever more students to pile into law schools.',
              segments: [
                { text: 'The best lawyers made skyscrapers-full of money', role: 'main' },
                { text: ', ', role: 'normal' },
                { text: 'tempting ever more students to pile into law schools.', role: 'modifier' }
              ],
              zh: '顶尖律师赚得盆满钵满，吸引着越来越多的学生一窝蜂涌入法学院。',
              isLongSentence: false,
              note: 'skyscrapers-full of money是极具画面感的比喻，形容“像摩天大楼一样多的巨款”。pile into意为“成群涌入”。'
            },
            {
              id: 't2-p2-s3',
              en: 'But most law graduates never get a big-firm job.',
              segments: [
                { text: 'But ', role: 'connector' },
                { text: 'most law graduates never get a big-firm job.', role: 'main' }
              ],
              zh: '但大多数法学毕业生根本进不了大型律所。',
              isLongSentence: false,
              note: '短句转折，点明“高薪梦”与就业现实之间的巨大落差。'
            },
            {
              id: 't2-p2-s4',
              en: 'Many of them instead become the kind of nuisance-lawsuit filer that makes the tort system a costly nightmare.',
              segments: [
                { text: 'Many of them instead become the kind of nuisance-lawsuit filer ', role: 'main' },
                { text: 'that makes the tort system a costly nightmare.', role: 'clause' }
              ],
              zh: '他们中的许多人反而成了那种专打骚扰性官司的人，令美国的侵权诉讼体制沦为一场代价高昂的噩梦。',
              isLongSentence: false,
              note: 'nuisance-lawsuit指无实质依据、专以纠缠施压和勒索和解金为目的的恶意诉讼。tort为法律高频词，意为“侵权行为”。'
            }
          ]
        },
        {
          id: 't2-p3',
          label: '第三段',
          summary: '分析原因一：美国法学教育路径单一且债务沉重',
          sentences: [
            {
              id: 't2-p3-s1',
              en: 'There are many reasons for this.',
              segments: [
                { text: 'There are many reasons for this.', role: 'main' }
              ],
              zh: '造成这种局面的原因有很多。',
              isLongSentence: false,
              note: '承上启下的过渡句，正式切入成因分析。'
            },
            {
              id: 't2-p3-s2',
              en: 'One is the excessive costs of a legal education.',
              segments: [
                { text: 'One is the excessive costs of a legal education.', role: 'main' }
              ],
              zh: '其一是法学教育的成本过高。',
              isLongSentence: false,
              note: 'excessive明确表达作者对现行教育成本的否定判断。'
            },
            {
              id: 't2-p3-s3',
              en: 'There is just one path for a lawyer in most American states: a four-year undergraduate degree in some unrelated subjects, then a three-year law degree at one of 200 law schools authorized by the American Bar Association and an expensive preparation for the bar exam.',
              segments: [
                { text: 'There is just one path for a lawyer in most American states', role: 'main' },
                { text: ': ', role: 'normal' },
                { text: 'a four-year undergraduate degree in some unrelated subjects', role: 'modifier' },
                { text: ', ', role: 'normal' },
                { text: 'then a three-year law degree at one of 200 law schools ', role: 'modifier' },
                { text: 'authorized by the American Bar Association ', role: 'modifier' },
                { text: 'and an expensive preparation for the bar exam.', role: 'modifier' }
              ],
              zh: '在美国大多数州，成为律师只有唯一一条路径：先花四年拿到某个毫不相干专业的本科学位，再在美国律师协会认证的200所法学院之一攻读三年法学学位，最后还要投入不菲的费用备战律师资格考试。',
              isLongSentence: true,
              note: '冒号后连续三个名词短语拉长了视觉节奏，恰如其分地传达出这套培养路径的冗长繁琐。',
              analysis: {
                patternName: '冒号总分与三段并列枚举',
                backboneEn: 'There is just one path for a lawyer in most American states.',
                backboneZh: '在美国大多数州，成为律师只有一条路。',
                breakdown: [
                  { chunk: 'a four-year undergraduate degree in some unrelated subjects', roleLabel: '阶段一', explanation: '无关专业的四年本科教育，凸显时间与学费成本高昂。' },
                  { chunk: 'then a three-year law degree at one of 200 law schools authorized by the American Bar Association', roleLabel: '阶段二', explanation: '过去分词authorized by...作后置定语，说明法学院还受美国律师协会垄断式认证。' },
                  { chunk: 'and an expensive preparation for the bar exam', roleLabel: '阶段三', explanation: '考前高额培训费用进一步加重经济负担。' }
                ],
                translationTip: '按时间先后顺序翻译为“先……再……最后……”，自然清晰地展现美国律师培养的三重关卡。',
                examPoint: 'bar exam指“律师资格考试”，American Bar Association即“美国律师协会”。'
              }
            },
            {
              id: 't2-p3-s4',
              en: "This leaves today's average law-school graduate with $100,000 of debt on top of undergraduate debts.",
              segments: [
                { text: "This leaves today's average law-school graduate with $100,000 of debt ", role: 'main' },
                { text: 'on top of undergraduate debts.', role: 'modifier' }
              ],
              zh: '这使得如今普通法学院毕业生在原本的本科债务之外，又背上了10万美元的新债。',
              isLongSentence: false,
              note: 'on top of意为“除……之外，雪上加霜的是”。average在此指“普通的、一般水平的”。'
            },
            {
              id: 't2-p3-s5',
              en: 'Law-school debt means that they have to work fearsomely hard.',
              segments: [
                { text: 'Law-school debt means ', role: 'main' },
                { text: 'that they have to work fearsomely hard.', role: 'clause' }
              ],
              zh: '沉重的法学院债务迫使他们不得不拼命地工作。',
              isLongSentence: false,
              note: 'fearsomely为副词，意为“极其、可怕地”，渲染毕业生在债务重压下的生存焦虑。'
            }
          ]
        },
        {
          id: 't2-p4',
          label: '第四段',
          summary: '提出缩短法学教育与提前律考的改革建议',
          sentences: [
            {
              id: 't2-p4-s1',
              en: 'Reforming the system would help both lawyers and their customers.',
              segments: [
                { text: 'Reforming the system would help both lawyers and their customers.', role: 'main' }
              ],
              zh: '改革这一制度将使律师及其客户双双受益。',
              isLongSentence: false,
              note: '虚拟语气would help表示改革尚未实现但前景积极。'
            },
            {
              id: 't2-p4-s2',
              en: 'Sensible ideas have been around for a long time, but the state-level bodies that govern the profession have been too conservative to implement them.',
              segments: [
                { text: 'Sensible ideas have been around for a long time', role: 'main' },
                { text: ', ', role: 'normal' },
                { text: 'but ', role: 'connector' },
                { text: 'the state-level bodies ', role: 'main' },
                { text: 'that govern the profession ', role: 'clause' },
                { text: 'have been too conservative to implement them.', role: 'main' }
              ],
              zh: '明智的改革构想早已存在多时，但监管该行业的州级机构却过于保守，迟迟不愿付诸实施。',
              isLongSentence: false,
              note: 'too...to...意为“太……以致无法……”。bodies在此为高频熟词僻义，指“机构、团体”。'
            },
            {
              id: 't2-p4-s3',
              en: 'One idea is to allow people to study law as an undergraduate degree.',
              segments: [
                { text: 'One idea is to allow people to study law as an undergraduate degree.', role: 'main' }
              ],
              zh: '一种思路是允许学生在本科阶段就修读法学学位。',
              isLongSentence: false,
              note: '与英国及许多大陆法系国家通行做法接轨，直接砍掉多余的四年无关本科阶段。'
            },
            {
              id: 't2-p4-s4',
              en: 'Another is to let students sit for the bar after only two years of law school.',
              segments: [
                { text: 'Another is to let students sit for the bar after only two years of law school.', role: 'main' }
              ],
              zh: '另一种思路是允许学生读完两年法学院后就参加律师资格考试。',
              isLongSentence: false,
              note: 'sit for the bar相当于take the bar exam，意为“参加律师资格考试”。'
            },
            {
              id: 't2-p4-s5',
              en: 'If the bar exam is truly a stern enough test for a would-be lawyer, those who can sit it earlier should be allowed to do so.',
              segments: [
                { text: 'If ', role: 'connector' },
                { text: 'the bar exam is truly a stern enough test for a would-be lawyer', role: 'clause' },
                { text: ', ', role: 'normal' },
                { text: 'those ', role: 'main' },
                { text: 'who can sit it earlier ', role: 'clause' },
                { text: 'should be allowed to do so.', role: 'main' }
              ],
              zh: '如果律师资格考试对准律师而言真的足够严苛，那么有能力提前通过考试的人就应当被允许提前应考。',
              isLongSentence: true,
              note: 'stern（严厉的、严苛的）和would-be（准……、未来的）均为考研高频精准词汇。',
              analysis: {
                patternName: '条件状语从句与定语从句嵌套',
                backboneEn: 'Those should be allowed to do so.',
                backboneZh: '那些人应该被允许那样做。',
                breakdown: [
                  { chunk: 'If the bar exam is truly a stern enough test for a would-be lawyer', roleLabel: '条件状语从句', explanation: '以退为进，用对手也承认的“考试严苛”作为提前参考的前提。' },
                  { chunk: 'who can sit it earlier', roleLabel: '定语从句', explanation: '修饰those，指代学习能力足以提前应对考试的法学院学生。' }
                ],
                translationTip: 'do so指代前文提到的sit the bar earlier，译成中文时直接显化为“提前应考”更自然。',
                examPoint: '作者用逻辑反推指出：真正把关质量的应是考试本身，而非僵化的学制年限。'
              }
            },
            {
              id: 't2-p4-s6',
              en: 'Students who do not need the extra training could cut their debt mountain by a third.',
              segments: [
                { text: 'Students ', role: 'main' },
                { text: 'who do not need the extra training ', role: 'clause' },
                { text: 'could cut their debt mountain by a third.', role: 'main' }
              ],
              zh: '不需要额外一年培训的学生，可以将自己如山般的债务削减三分之一。',
              isLongSentence: false,
              note: '三年减为两年，因此debt mountain削减了by a third（三分之一）。'
            }
          ]
        },
        {
          id: 't2-p5',
          label: '第五段',
          summary: '分析原因二：行会式封闭所有权结构禁止非律师持股',
          sentences: [
            {
              id: 't2-p5-s1',
              en: 'The other reason why costs are so high is the restrictive guild-like ownership structure of the business.',
              segments: [
                { text: 'The other reason ', role: 'main' },
                { text: 'why costs are so high ', role: 'clause' },
                { text: 'is the restrictive guild-like ownership structure of the business.', role: 'main' }
              ],
              zh: '成本如此高昂的另一个原因，是该行业限制严苛、宛如中世纪行会般的所有权结构。',
              isLongSentence: false,
              note: 'The other reason与第三段的One遥相呼应。guild-like（行会般的）精准点出行业排外与垄断属性。'
            },
            {
              id: 't2-p5-s2',
              en: 'Except in the District of Columbia, non-lawyers may not own any share of a law firm.',
              segments: [
                { text: 'Except in the District of Columbia, ', role: 'modifier' },
                { text: 'non-lawyers may not own any share of a law firm.', role: 'main' }
              ],
              zh: '除了哥伦比亚特区外，非律师人士不得持有律师事务所的任何股份。',
              isLongSentence: false,
              note: '用具体地域例外强化说明现行规定的刻板与普遍性。'
            },
            {
              id: 't2-p5-s3',
              en: 'This keeps fees high and innovation slow.',
              segments: [
                { text: 'This keeps fees high and innovation slow.', role: 'main' }
              ],
              zh: '这使得收费居高不下，创新步履维艰。',
              isLongSentence: false,
              note: '短小精悍的因果总结句，直接点明封闭产权结构的双重恶果。'
            },
            {
              id: 't2-p5-s4',
              en: 'There is pressure for change from within the profession, but opponents of change among the regulators insist that keeping outsiders out of a law firm isolates lawyers from the pressure to make money rather than serve clients ethically.',
              segments: [
                { text: 'There is pressure for change from within the profession', role: 'main' },
                { text: ', ', role: 'normal' },
                { text: 'but ', role: 'connector' },
                { text: 'opponents of change among the regulators insist ', role: 'main' },
                { text: 'that keeping outsiders out of a law firm isolates lawyers from the pressure ', role: 'clause' },
                { text: 'to make money rather than serve clients ethically.', role: 'modifier' }
              ],
              zh: '行业内部也存在变革压力，但监管者中反对改革的人却坚持认为，将局外人挡在律所门外能让律师免受逐利压力的影响，从而坚守职业道德为客户服务。',
              isLongSentence: true,
              note: 'isolate A from B意为“使A与B隔绝开”。此句呈现反方辩护理由，为下一段作者的反驳立起靶子。',
              analysis: {
                patternName: '转折并列与宾语从句嵌套',
                backboneEn: 'There is pressure for change, but opponents insist that keeping outsiders out isolates lawyers from the pressure.',
                backboneZh: '虽然存在变革压力，但反对者坚称把局外人挡在门外能让律师免受某种压力。',
                breakdown: [
                  { chunk: 'from within the profession', roleLabel: '介词短语', explanation: '表明变革呼声并非全来自外部，业内人士自身也已感到痛点。' },
                  { chunk: 'keeping outsiders out of a law firm', roleLabel: '动名词主语', explanation: '在that宾语从句中充当主语，指“禁止非律师持股”。' },
                  { chunk: 'to make money rather than serve clients ethically', roleLabel: '后置定语', explanation: '修饰the pressure，概括监管者担心外部资本破坏职业操守的核心顾虑。' }
                ],
                translationTip: '把rather than前后的动作对照译出——“免受逐利压力的影响，而不是坚守道德服务客户”，可顺滑理清反对者的逻辑。',
                examPoint: 'insist that在此并非虚拟语气，因为表达的是“坚持认为某种事实”而非“坚持要求做某事”。'
              }
            }
          ]
        },
        {
          id: 't2-p6',
          label: '第六段',
          summary: '反驳反对派并呼吁美国效仿澳、英推进法律行业自由化',
          sentences: [
            {
              id: 't2-p6-s1',
              en: "In fact, allowing non-lawyers to own shares in law firms would reduce costs and improve services to customers, by encouraging law firms to use technology and to employ professional managers to focus on improving firms' efficiency.",
              segments: [
                { text: 'In fact, ', role: 'connector' },
                { text: 'allowing non-lawyers to own shares in law firms would reduce costs and improve services to customers', role: 'main' },
                { text: ', ', role: 'normal' },
                { text: 'by encouraging law firms to use technology and to employ professional managers ', role: 'modifier' },
                { text: "to focus on improving firms' efficiency.", role: 'modifier' }
              ],
              zh: '事实上，允许非律师持有律所股份反而能降低成本、改善客户服务，因为这会鼓励律所引入技术并聘请职业经理人，专注于提升事务所的运营效率。',
              isLongSentence: true,
              note: 'In fact直接驳斥上段监管者的顾虑，给出完全相反的因果判断。',
              analysis: {
                patternName: '动名词主语与方式状语长链',
                backboneEn: 'Allowing non-lawyers to own shares would reduce costs and improve services.',
                backboneZh: '允许非律师持股将降低成本并改善服务。',
                breakdown: [
                  { chunk: 'allowing non-lawyers to own shares in law firms', roleLabel: '动名词短语', explanation: '作主语，精准对应前段反对的改革核心。' },
                  { chunk: 'by encouraging law firms to use technology and to employ professional managers', roleLabel: '方式状语', explanation: '解释“降本增效”的两条具体路径：用技术、请职业经理人。' },
                  { chunk: "to focus on improving firms' efficiency", roleLabel: '目的状语', explanation: '说明引入职业经理人的直接目标。' }
                ],
                translationTip: '逗号后by引导的长方式状语可译为“因为这会鼓励……”独立成句，层次更为分明。',
                examPoint: '细节题常考查“允许非律师持股的直接好处”，答案必然指向降成本、引技术、提效率。'
              }
            },
            {
              id: 't2-p6-s2',
              en: 'After all, other countries, such as Australia and Britain, have started liberalizing their legal professions.',
              segments: [
                { text: 'After all, ', role: 'connector' },
                { text: 'other countries', role: 'main' },
                { text: ', ', role: 'normal' },
                { text: 'such as Australia and Britain', role: 'modifier' },
                { text: ', ', role: 'normal' },
                { text: 'have started liberalizing their legal professions.', role: 'main' }
              ],
              zh: '毕竟，澳大利亚和英国等其他国家已经开始推进本国法律行业的自由化改革。',
              isLongSentence: false,
              note: '以国际先例作为现实依据，增强改革倡议的说服力。'
            },
            {
              id: 't2-p6-s3',
              en: 'America should follow.',
              segments: [
                { text: 'America should follow.', role: 'main' }
              ],
              zh: '美国理应跟进效仿。',
              isLongSentence: false,
              note: '三词收尾，短促有力，作者立场一览无余。'
            }
          ]
        }
      ],
      vocab: [
        { id: '2014-t2-hostility', word: 'hostility', ipa: '/hɒˈstɪləti/', pos: '名词', meaning: '敌意，反感，抵触', contextNote: '阅读态度题高频情感词，对应形容词hostile', collocation: 'generate hostility（招致敌意）' },
        { id: '2014-t2-grounds', word: 'grounds', ipa: '/ɡraʊndz/', pos: '名词（复数）', meaning: '理由，根据，缘由', contextNote: '经典熟词僻义，用复数时往往与“地面”无关', collocation: 'grounds for complaint（抱怨的理由）' },
        { id: '2014-t2-nuisance', word: 'nuisance', ipa: '/ˈnjuːsns/', pos: '名词', meaning: '麻烦事，骚扰，妨害行为', contextNote: '法律语境中nuisance lawsuit指恶意缠诉', collocation: 'nuisance-lawsuit filer（恶意诉讼发起人）' },
        { id: '2014-t2-tort', word: 'tort', ipa: '/tɔːt/', pos: '名词', meaning: '侵权行为', contextNote: '英美法律类文章常驻术语', collocation: 'the tort system（侵权诉讼体制）' },
        { id: '2014-t2-excessive', word: 'excessive', ipa: '/ɪkˈsesɪv/', pos: '形容词', meaning: '过度的，过高的', contextNote: '常带明显批评色彩，替换too high/too much', collocation: 'excessive costs（过高的成本）' },
        { id: '2014-t2-body', word: 'body', ipa: '/ˈbɒdi/', pos: '名词', meaning: '机构，团体，组织', contextNote: '考研阅读高频熟词僻义，如regulatory body（监管机构）', collocation: 'state-level bodies（州级机构）' },
        { id: '2014-t2-implement', word: 'implement', ipa: '/ˈɪmplɪment/', pos: '动词', meaning: '实施，执行，落实', contextNote: '议论文与写作高频动词，常搭配policy/reform/idea', collocation: 'implement reforms（实施改革）' },
        { id: '2014-t2-stern', word: 'stern', ipa: '/stɜːn/', pos: '形容词', meaning: '严厉的，严苛的，严格的', contextNote: '形容测试或标准时相当于strict/rigorous', collocation: 'a stern enough test（足够严苛的测试）' },
        { id: '2014-t2-would-be', word: 'would-be', ipa: '/ˈwʊdbiː/', pos: '形容词', meaning: '未来的，准……的，想要成为……的', contextNote: '复合形容词，常置于职业名词前', collocation: 'a would-be lawyer（准律师）' },
        { id: '2014-t2-restrictive', word: 'restrictive', ipa: '/rɪˈstrɪktɪv/', pos: '形容词', meaning: '限制性的，约束严苛的', contextNote: '经济制度类文章常用来描述壁垒与垄断', collocation: 'restrictive ownership structure（限制严苛的所有权结构）' },
        { id: '2014-t2-isolate', word: 'isolate', ipa: '/ˈaɪsəleɪt/', pos: '动词', meaning: '使隔离，使免受，使孤立', contextNote: '常构成isolate A from B结构', collocation: 'isolate lawyers from pressure（使律师免受压力）' },
        { id: '2014-t2-liberalize', word: 'liberalize', ipa: '/ˈlɪbərəlaɪz/', pos: '动词', meaning: '使自由化，放宽管制', contextNote: '经济政策语境下指放松准入与所有权限制', collocation: 'liberalize the legal profession（推进法律行业自由化）' }
      ]
    },
    {
      id: '2014-text-3',
      indexLabel: '第三篇',
      title: '富豪科学巨奖引发的争议与反思',
      topicTag: '科技与社会',
      sourceInfo: '选自《自然》（Nature）评论文章，探讨互联网富豪设立的新兴科学巨奖（如基础物理学奖）所引发的学界批评及其积极意义',
      overview: {
        mainIdea: '近年来由互联网富豪资助的新兴科学巨奖涌现，虽引发部分科学家关于“自我宣传、扭曲同行评议机制、固化孤胆天才神话”的批评，但文章指出传统诺贝尔奖本身也有“三人且须在世”的规则局限，最终呼吁科学界以理性和豁达的态度接受这些奖金。',
        authorAttitude: '作者对新兴科学巨奖持总体肯定、理性包容的态度：承认批评机制是科研文化的一部分，但明确强调“钱和关注流向科学总比流向别处好”，并以take such gifts with gratitude and grace收束全文。',
        examTips: '重点理清第二、四、五段的态度层级：第二段是a handful of scientists的激烈批评（注意不能等同于作者）；第四段指出新旧奖项各有合法性隐忧，并以诺奖历史反击“出身论”；第五段用As much as让步转折亮出作者终极判断。',
        structureFlow: [
          { para: '第一段', label: '引出新兴巨奖', detail: '以300万美元的基础物理学奖为例，介绍互联网富豪设立高额科学奖的新现象及捐助者初衷。' },
          { para: '第二段', label: '罗列学界批评', detail: '转述少数科学家的不满：认为富豪买不来诺奖声望、借机自我炒作，并可能扭曲同行评议体系与助长孤胆天才神话。' },
          { para: '第三段', label: '指出动机分散', detail: '承接上段，说明设奖者目标与学界批评一样分散，涵盖制造轰动、吸引人才和回馈学者等。' },
          { para: '第四段', label: '对比新旧局限', detail: '指出生命科学突破奖代表性不足，而诺贝尔奖“限三人且须在世”的规则也已落后于现代合作科研，合法性靠时间而非初衷。' },
          { para: '第五段', label: '亮出包容立场', detail: '总结两点清醒共识：多数人真被授奖也会接受，且资金关注投向科学本是好事，应怀着感激与风度接受。' }
        ]
      },
      paragraphs: [
        {
          id: 't3-p1',
          label: '第一段',
          summary: '介绍基础物理学奖等由互联网富豪资助的新兴科学奖项',
          sentences: [
            {
              id: 't3-p1-s1',
              en: "The US $3-million Fundamental Physics Prize is indeed an interesting experiment, as Alexander Polyakov said when he accepted this year's award in March.",
              segments: [
                { text: 'The US $3-million Fundamental Physics Prize is indeed an interesting experiment', role: 'main' },
                { text: ', ', role: 'normal' },
                { text: "as Alexander Polyakov said when he accepted this year's award in March.", role: 'clause' }
              ],
              zh: '正如亚历山大波利亚科夫在今年3月领奖时所说，奖金高达300万美元的基础物理学奖确实是一项有趣的实验。',
              isLongSentence: false,
              note: 'as引导非限制性定语从句，意为“正如……所说”。indeed提示作者对该奖项持开放观察立场。'
            },
            {
              id: 't3-p1-s2',
              en: 'And it is far from the only one of its type.',
              segments: [
                { text: 'And ', role: 'connector' },
                { text: 'it is far from the only one of its type.', role: 'main' }
              ],
              zh: '而且它绝非此类奖项中的唯一一个。',
              isLongSentence: false,
              note: 'far from意为“远非、绝不”，引出下文关于同类新兴巨奖涌现的背景介绍。'
            },
            {
              id: 't3-p1-s3',
              en: 'As a News Feature article in Nature discusses, a string of lucrative awards for researchers have joined the Nobel Prizes in recent years.',
              segments: [
                { text: 'As a News Feature article in Nature discusses, ', role: 'clause' },
                { text: 'a string of lucrative awards for researchers have joined the Nobel Prizes in recent years.', role: 'main' }
              ],
              zh: '正如《自然》杂志一篇新闻特写文章所探讨的，近年来一批奖金丰厚的科研奖项已加入到与诺贝尔奖并列的行列中。',
              isLongSentence: false,
              note: 'a string of意为“一连串、一系列”；lucrative意为“丰厚的、利润可观的”。'
            },
            {
              id: 't3-p1-s4',
              en: 'Many, like the Fundamental Physics Prize, are funded from the telephone-number-sized bank accounts of Internet entrepreneurs.',
              segments: [
                { text: 'Many', role: 'main' },
                { text: ', ', role: 'normal' },
                { text: 'like the Fundamental Physics Prize', role: 'modifier' },
                { text: ', ', role: 'normal' },
                { text: 'are funded from the telephone-number-sized bank accounts of Internet entrepreneurs.', role: 'main' }
              ],
              zh: '其中许多奖项与基础物理学奖一样，资金来源于互联网企业家们存款位数多如电话号码般的银行账户。',
              isLongSentence: false,
              note: 'telephone-number-sized是形象鲜活的复合形容词，夸张地描绘科技新贵财富规模之惊人。'
            },
            {
              id: 't3-p1-s5',
              en: 'These benefactors have succeeded in their chosen fields, they say, and they want to use their wealth to draw attention to those who have succeeded in science.',
              segments: [
                { text: 'These benefactors have succeeded in their chosen fields', role: 'main' },
                { text: ', ', role: 'normal' },
                { text: 'they say', role: 'modifier' },
                { text: ', ', role: 'normal' },
                { text: 'and ', role: 'connector' },
                { text: 'they want to use their wealth to draw attention to those ', role: 'main' },
                { text: 'who have succeeded in science.', role: 'clause' }
              ],
              zh: '他们表示，自己作为捐助者已经在所选领域取得了成功，因此希望动用财富让公众关注那些在科学领域取得成就的人。',
              isLongSentence: true,
              note: 'benefactor指“捐助者、施主”。they say提示此处仅是设奖者的自我陈述。',
              analysis: {
                patternName: '并列主干与插入语及定语从句',
                backboneEn: 'These benefactors have succeeded, and they want to use their wealth to draw attention to those.',
                backboneZh: '这些捐助者已经取得成功，他们想动用财富去吸引人们关注那些人。',
                breakdown: [
                  { chunk: 'they say', roleLabel: '插入语', explanation: '表明这是捐助者自述的动机，作者保持审慎的客观距离。' },
                  { chunk: 'to draw attention to those', roleLabel: '目的状语', explanation: '解释他们动用巨额财富设奖的直接意图。' },
                  { chunk: 'who have succeeded in science', roleLabel: '定语从句', explanation: '修饰代词those，与前文succeeded in their chosen fields形成巧妙对仗。' }
                ],
                translationTip: '将插入语they say提至句首译作“他们表示”，再按并列分句顺译，最后把定语从句前置修饰“人”，句意非常流畅。',
                examPoint: '两个succeeded呼应出科技新贵“以成功回馈成功”的设奖逻辑，reading细节题常据此定位捐助者初衷。'
              }
            }
          ]
        },
        {
          id: 't3-p2',
          label: '第二段',
          summary: '转述部分科学家对新兴富豪科学奖的集中批评',
          sentences: [
            {
              id: 't3-p2-s1',
              en: "What's not to like?",
              segments: [
                { text: "What's not to like?", role: 'main' }
              ],
              zh: '这有什么不好呢？',
              isLongSentence: false,
              note: '口语化反问句，用来巧妙引出下文出乎意料的多重批评声音。'
            },
            {
              id: 't3-p2-s2',
              en: 'Quite a lot, according to a handful of scientists quoted in the News Feature.',
              segments: [
                { text: 'Quite a lot', role: 'main' },
                { text: ', ', role: 'normal' },
                { text: 'according to a handful of scientists ', role: 'modifier' },
                { text: 'quoted in the News Feature.', role: 'modifier' }
              ],
              zh: '根据这篇新闻特写所引述的少数几名科学家的说法，令人不满的地方可不少。',
              isLongSentence: false,
              note: 'a handful of（少数几名）暗中限定了批评声音的代表性，表明作者并未将此视为学界共识。'
            },
            {
              id: 't3-p2-s3',
              en: 'You cannot buy class, as the old saying goes, and these upstart entrepreneurs cannot buy their prizes the prestige of the Nobels.',
              segments: [
                { text: 'You cannot buy class', role: 'main' },
                { text: ', ', role: 'normal' },
                { text: 'as the old saying goes', role: 'clause' },
                { text: ', ', role: 'normal' },
                { text: 'and ', role: 'connector' },
                { text: 'these upstart entrepreneurs cannot buy their prizes the prestige of the Nobels.', role: 'main' }
              ],
              zh: '老话说得好，金钱买不来格调；同样，这些暴发户企业家也买不来诺贝尔奖那样的声望。',
              isLongSentence: false,
              note: 'class在此指“格调、品位”；upstart带轻微贬义，指“新贵、暴发户”；buy+间接宾语+直接宾语意为“为……买到……”。'
            },
            {
              id: 't3-p2-s4',
              en: 'The new awards are an exercise in self-promotion for those behind them, say scientists.',
              segments: [
                { text: 'The new awards are an exercise in self-promotion for those behind them', role: 'main' },
                { text: ', ', role: 'normal' },
                { text: 'say scientists.', role: 'modifier' }
              ],
              zh: '科学家们说，这些新奖项不过是幕后资助者自我宣传的一场演练。',
              isLongSentence: false,
              note: 'exercise在此意为“（达到某种目的的）活动、行为”，并非“锻炼、练习”。'
            },
            {
              id: 't3-p2-s5',
              en: 'They could distort the achievement-based system of peer-review-led research.',
              segments: [
                { text: 'They could distort the achievement-based system of peer-review-led research.', role: 'main' }
              ],
              zh: '它们可能会扭曲以成果为基础、由同行评议主导的科研体系。',
              isLongSentence: false,
              note: 'peer-review（同行评议）是现代学术界评判成果与分配资源的基石。'
            },
            {
              id: 't3-p2-s6',
              en: 'They could cement the status quo of peer-reviewed research.',
              segments: [
                { text: 'They could cement the status quo of peer-reviewed research.', role: 'main' }
              ],
              zh: '它们可能会固化同行评议科研的现状。',
              isLongSentence: false,
              note: 'cement作动词意为“巩固、固化”；status quo为拉丁语借词，意为“现状”。注意与上一句在逻辑上其实略显自相矛盾，正衬托下段“批评本身也分散杂乱”。'
            },
            {
              id: 't3-p2-s7',
              en: 'They do not fund peer-reviewed research.',
              segments: [
                { text: 'They do not fund peer-reviewed research.', role: 'main' }
              ],
              zh: '它们并不资助经同行评议的研究项目。',
              isLongSentence: false,
              note: '连续使用短句排比They could.../They do not...，生动再现批评声的密集与急躁。'
            },
            {
              id: 't3-p2-s8',
              en: 'They perpetuate the myth of the lone genius.',
              segments: [
                { text: 'They perpetuate the myth of the lone genius.', role: 'main' }
              ],
              zh: '它们还让“孤胆天才”的神话长存不衰。',
              isLongSentence: false,
              note: 'perpetuate意为“使永久化、使长期存在”。lone genius与现代大规模团队协作科研理念相悖。'
            }
          ]
        },
        {
          id: 't3-p3',
          label: '第三段',
          summary: '指出设奖者的初衷与学界批评同样分散',
          sentences: [
            {
              id: 't3-p3-s1',
              en: 'The goals of the prize-givers seem as scattered as the criticism.',
              segments: [
                { text: 'The goals of the prize-givers seem as scattered as the criticism.', role: 'main' }
              ],
              zh: '设奖者们的目标似乎与那些批评声一样分散杂乱。',
              isLongSentence: false,
              note: '承上启下的过渡句，用scattered巧妙评价前段七嘴八舌的批评，并转入设奖者动机的多元化。'
            },
            {
              id: 't3-p3-s2',
              en: 'Some want to shock, others to draw people into science, or to better reward those who have made their careers in research.',
              segments: [
                { text: 'Some want to shock', role: 'main' },
                { text: ', ', role: 'normal' },
                { text: 'others to draw people into science', role: 'modifier' },
                { text: ', ', role: 'normal' },
                { text: 'or to better reward those ', role: 'modifier' },
                { text: 'who have made their careers in research.', role: 'clause' }
              ],
              zh: '有些人想制造轰动，另一些人想吸引人们投身科学，或者更好地奖励那些以科研为终身事业的人。',
              isLongSentence: false,
              note: 'others后面省略了want。通过并列列举体现设奖者并非单一动机。'
            }
          ]
        },
        {
          id: 't3-p4',
          label: '第四段',
          summary: '对比新旧科学奖项的规则局限并点出合法性源于时间',
          sentences: [
            {
              id: 't3-p4-s1',
              en: 'As Nature has pointed out before, there are some legitimate concerns about how science prizes—both new and old—are distributed.',
              segments: [
                { text: 'As Nature has pointed out before, ', role: 'clause' },
                { text: 'there are some legitimate concerns about ', role: 'main' },
                { text: 'how science prizes', role: 'clause' },
                { text: '—both new and old—', role: 'modifier' },
                { text: 'are distributed.', role: 'clause' }
              ],
              zh: '正如《自然》杂志此前指出的那样，关于科学奖项——无论是新的还是旧的——该如何分配，确实存在一些合理的担忧。',
              isLongSentence: false,
              note: '破折号插入both new and old是关键转折眼，将审视目光从新奖项扩展到包括诺奖在内的旧奖项。'
            },
            {
              id: 't3-p4-s2',
              en: 'The Breakthrough Prize in Life Sciences, launched this year, takes an unrepresentative view of what the life sciences include.',
              segments: [
                { text: 'The Breakthrough Prize in Life Sciences', role: 'main' },
                { text: ', ', role: 'normal' },
                { text: 'launched this year', role: 'modifier' },
                { text: ', ', role: 'normal' },
                { text: 'takes an unrepresentative view of ', role: 'main' },
                { text: 'what the life sciences include.', role: 'clause' }
              ],
              zh: '今年新设的生命科学突破奖，对生命科学所涵盖的范围抱有一种缺乏代表性的狭隘看法。',
              isLongSentence: false,
              note: '先举新奖的局限作为客观平衡的例证，unrepresentative指评选领域偏狭、不够全面。'
            },
            {
              id: 't3-p4-s3',
              en: "But the Nobel Foundation's limit of three recipients per prize, each of whom must still be living, has long been outgrown by the collaborative nature of modern research—as will be demonstrated by the inevitable row over who is ignored when it comes to acknowledging the discovery of the Higgs boson.",
              segments: [
                { text: 'But ', role: 'connector' },
                { text: "the Nobel Foundation's limit of three recipients per prize", role: 'main' },
                { text: ', ', role: 'normal' },
                { text: 'each of whom must still be living', role: 'clause' },
                { text: ', ', role: 'normal' },
                { text: 'has long been outgrown by the collaborative nature of modern research', role: 'main' },
                { text: '—', role: 'normal' },
                { text: 'as will be demonstrated by the inevitable row over ', role: 'clause' },
                { text: 'who is ignored ', role: 'clause' },
                { text: 'when it comes to acknowledging the discovery of the Higgs boson.', role: 'clause' }
              ],
              zh: '但诺贝尔基金会规定每个奖项最多颁给三人且获奖者必须健在，这一规则早已跟不上现代科研高度协作的本质——这一点在表彰希格斯玻色子的发现时，必然会因谁被忽略而引发的激烈争吵中得到印证。',
              isLongSentence: true,
              note: 'outgrow在此用被动语态has long been outgrown by，意为“早已被……所超越而显得过时”。row读作/raʊ/，意为“争吵、纠纷”。',
              analysis: {
                patternName: '非限制性定语从句与多重嵌套从句',
                backboneEn: "The Nobel Foundation's limit has long been outgrown by the collaborative nature of modern research.",
                backboneZh: '诺贝尔基金会的限制早已被现代科研的协作本质所超越。',
                breakdown: [
                  { chunk: 'each of whom must still be living', roleLabel: '定语从句', explanation: '修饰three recipients，补充诺奖不追授逝者的硬性规定。' },
                  { chunk: 'as will be demonstrated by the inevitable row', roleLabel: '非限制性定语从句', explanation: 'as指代前文整个判断，预测未来将发生的争议。' },
                  { chunk: 'over who is ignored when it comes to acknowledging the discovery of the Higgs boson', roleLabel: '宾语从句与时间状语', explanation: '具体说明争吵焦点——希格斯玻色子由庞大团队发现，多人注定无缘诺奖。' }
                ],
                translationTip: '破折号后的as定语从句独立成句，用“这一点将在……中得到印证”处理，层层嵌套也能译得清爽晓畅。',
                examPoint: '细节题常考诺奖规则与现代科研的矛盾，collaborative nature of modern research正是核心答案线索。'
              }
            },
            {
              id: 't3-p4-s4',
              en: 'The Nobels were, of course, themselves set up by a very rich individual who had decided what he wanted to do with his own money.',
              segments: [
                { text: 'The Nobels were', role: 'main' },
                { text: ', ', role: 'normal' },
                { text: 'of course', role: 'modifier' },
                { text: ', ', role: 'normal' },
                { text: 'themselves set up by a very rich individual ', role: 'main' },
                { text: 'who had decided ', role: 'clause' },
                { text: 'what he wanted to do with his own money.', role: 'clause' }
              ],
              zh: '当然，诺贝尔奖本身也是由一位非常富有的个人设立的，他只是决定了该如何支配自己的钱。',
              isLongSentence: true,
              note: '釜底抽薪式的历史类比，直接消解第二段批评者对互联网富豪“用钱设奖”的道德优越感。',
              analysis: {
                patternName: '插入语与嵌套从句',
                backboneEn: 'The Nobels were themselves set up by a very rich individual.',
                backboneZh: '诺贝尔奖本身是由一位富豪设立的。',
                breakdown: [
                  { chunk: 'of course', roleLabel: '插入语', explanation: '提醒读者一个被刻意遗忘的历史常识，语气冷静而犀利。' },
                  { chunk: 'who had decided what he wanted to do with his own money', roleLabel: '定语从句嵌套宾语从句', explanation: '强调阿尔弗雷德诺贝尔与今天的科技新贵本质无异，都是自主支配私人财富。' }
                ],
                translationTip: '“of course”提至句首作“当然”，再译主干和定语从句，自然带出“何必厚古薄今”的言外之意。',
                examPoint: '理解诺奖起源与新兴富豪设奖的共同点，是解答段落推理题与作者意图题的关键。'
              }
            },
            {
              id: 't3-p4-s5',
              en: 'Time, rather than intention, has given them legitimacy.',
              segments: [
                { text: 'Time', role: 'main' },
                { text: ', ', role: 'normal' },
                { text: 'rather than intention', role: 'modifier' },
                { text: ', ', role: 'normal' },
                { text: 'has given them legitimacy.', role: 'main' }
              ],
              zh: '赋予它们合法性的，是时间，而非设立时的初衷。',
              isLongSentence: false,
              note: '全篇极具哲理与分量的警句，彻底回应了对设奖者“动机不纯”的质疑。'
            }
          ]
        },
        {
          id: 't3-p5',
          label: '第五段',
          summary: '提出两点清醒认识并呼吁以感激和风度接受科学巨奖',
          sentences: [
            {
              id: 't3-p5-s1',
              en: 'As much as some scientists may complain about the new awards, two things seem clear.',
              segments: [
                { text: 'As much as ', role: 'connector' },
                { text: 'some scientists may complain about the new awards', role: 'clause' },
                { text: ', ', role: 'normal' },
                { text: 'two things seem clear.', role: 'main' }
              ],
              zh: '尽管有些科学家可能会对这些新奖项颇多抱怨，但有两件事似乎显而易见。',
              isLongSentence: false,
              note: 'As much as引导让步状语从句，相当于even though/although，标志全文收束到作者的核心结论。'
            },
            {
              id: 't3-p5-s2',
              en: 'First, most researchers would accept such a prize if they were offered one.',
              segments: [
                { text: 'First, ', role: 'connector' },
                { text: 'most researchers would accept such a prize ', role: 'main' },
                { text: 'if they were offered one.', role: 'clause' }
              ],
              zh: '首先，如果真有机会获颁这样一个奖项，大多数科研人员都会欣然接受。',
              isLongSentence: false,
              note: '使用虚拟语气would accept / were offered，以善意而犀利的现实洞察化解学界清高姿态。'
            },
            {
              id: 't3-p5-s3',
              en: 'Second, it is surely a good thing that the money and attention come to science rather than go elsewhere.',
              segments: [
                { text: 'Second, ', role: 'connector' },
                { text: 'it is surely a good thing ', role: 'main' },
                { text: 'that the money and attention come to science rather than go elsewhere.', role: 'clause' }
              ],
              zh: '其次，资金与关注流向科学界而不是流向其他地方，无疑是一件好事。',
              isLongSentence: false,
              note: 'it作形式主语，真正主语为that引导的从句。原文comma splice（逗号拼接）已按规范修正为句号。'
            },
            {
              id: 't3-p5-s4',
              en: "It is fair to criticize and question the mechanism—that is the culture of research, after all—but it is the prize-givers' money to do with as they please.",
              segments: [
                { text: 'It is fair to criticize and question the mechanism', role: 'main' },
                { text: '—', role: 'normal' },
                { text: 'that is the culture of research, after all', role: 'modifier' },
                { text: '—', role: 'normal' },
                { text: 'but ', role: 'connector' },
                { text: "it is the prize-givers' money to do with as they please.", role: 'main' }
              ],
              zh: '批评和质疑评奖机制无可厚非——毕竟这正是科研文化的一部分——但钱毕竟是设奖者自己的，他们有权随心支配。',
              isLongSentence: true,
              note: '先承认质疑合理性，再以but转折尊重出资者的财产支配权，体现出极其克制平衡的评论风范。',
              analysis: {
                patternName: '破折号插入与转折并列',
                backboneEn: "It is fair to criticize the mechanism, but it is the prize-givers' money.",
                backboneZh: '批评机制很合理，但那毕竟是设奖者的钱。',
                breakdown: [
                  { chunk: 'that is the culture of research, after all', roleLabel: '破折号插入语', explanation: '肯定科学界习惯质疑的传统，避免语气过于武断。' },
                  { chunk: 'to do with as they please', roleLabel: '后置定语与方式状语', explanation: '修饰money，强调捐助者对私人财富的绝对自主权。' }
                ],
                translationTip: '破折号间内容顺译保留“毕竟”，转折后意译为“钱毕竟是设奖者自己的，他们有权随心支配”，行文流畅自然。',
                examPoint: '作者对“批评评奖机制”既不全面否定也不盲目附和，考查态度题时应选理性包容或支持类选项。'
              }
            },
            {
              id: 't3-p5-s5',
              en: 'It is wise to take such gifts with gratitude and grace.',
              segments: [
                { text: 'It is wise to take such gifts with gratitude and grace.', role: 'main' }
              ],
              zh: '怀着感激与风度接受这样的馈赠，才是明智之举。',
              isLongSentence: false,
              note: '点睛结句，gratitude（感激）与grace（风度、气度）呼应全文理性宽厚的基调。'
            }
          ]
        }
      ],
      vocab: [
        { id: '2014-t3-lucrative', word: 'lucrative', ipa: '/ˈluːkrətɪv/', pos: '形容词', meaning: '回报丰厚的，利润可观的', contextNote: '考研经济与科技类常考词，本文中修饰高额奖金', collocation: 'lucrative awards（奖金丰厚的奖项）' },
        { id: '2014-t3-benefactor', word: 'benefactor', ipa: '/ˈbenɪfæktə(r)/', pos: '名词', meaning: '捐助者，赞助人，施主', contextNote: '词根bene-意为“好”，指提供财力支持的人', collocation: 'wealthy benefactors（富有的捐助者）' },
        { id: '2014-t3-upstart', word: 'upstart', ipa: '/ˈʌpstɑːt/', pos: '形容词/名词', meaning: '新贵的，暴发户式的', contextNote: '带轻微嘲讽或嫉妒色彩，常指骤然发迹之人', collocation: 'upstart entrepreneurs（新贵企业家）' },
        { id: '2014-t3-prestige', word: 'prestige', ipa: '/preˈstiːʒ/', pos: '名词', meaning: '声望，威望，影响力', contextNote: '常与university/prize/award搭配使用', collocation: 'the prestige of the Nobels（诺贝尔奖的声望）' },
        { id: '2014-t3-distort', word: 'distort', ipa: '/dɪˈstɔːt/', pos: '动词', meaning: '扭曲，歪曲，使变形', contextNote: '常指对制度、事实或市场的负面干扰', collocation: 'distort the system（扭曲体系）' },
        { id: '2014-t3-cement', word: 'cement', ipa: '/sɪˈment/', pos: '动词', meaning: '巩固，强化，固化', contextNote: '由名词“水泥”引申为动词，阅读高频熟词僻义', collocation: 'cement the status quo（固化现状）' },
        { id: '2014-t3-perpetuate', word: 'perpetuate', ipa: '/pəˈpetʃueɪt/', pos: '动词', meaning: '使永久化，使持续存在', contextNote: '多含负面评价，指让不良刻板印象或旧观念延续', collocation: 'perpetuate the myth（使神话长存）' },
        { id: '2014-t3-legitimate', word: 'legitimate', ipa: '/lɪˈdʒɪtɪmət/', pos: '形容词', meaning: '合理的，正当的，合法的', contextNote: '与下文名词legitimacy（合法性）形成同源呼应', collocation: 'legitimate concerns（合理的担忧）' },
        { id: '2014-t3-outgrow', word: 'outgrow', ipa: '/ˌaʊtˈɡrəʊ/', pos: '动词', meaning: '因成长而超越，使显得过时', contextNote: '此处被动用法说明旧规则跟不上新现实', collocation: 'be outgrown by modern research（被现代科研所超越）' },
        { id: '2014-t3-row', word: 'row', ipa: '/raʊ/', pos: '名词', meaning: '争吵，纠纷，争议', contextNote: '熟词僻义，读作/raʊ/时与“划船、一排”无关', collocation: 'the inevitable row（不可避免的争吵）' },
        { id: '2014-t3-legitimacy', word: 'legitimacy', ipa: '/lɪˈdʒɪtɪməsi/', pos: '名词', meaning: '合法性，正当性，权威性', contextNote: '政治、法律与社会评论高频核心词', collocation: 'give them legitimacy（赋予其合法性）' },
        { id: '2014-t3-grace', word: 'grace', ipa: '/ɡreɪs/', pos: '名词', meaning: '风度，气度，优雅，得体', contextNote: '收尾处与gratitude并列，倡导宽厚大气的心态', collocation: 'with gratitude and grace（怀着感激与风度）' }
      ]
    },
    {
      id: '2014-text-4',
      indexLabel: '第四篇',
      title: '美国人文社科报告回避博雅教育核心危机',
      topicTag: '教育与政治',
      sourceInfo: '选自《国家评论》（National Review）或《华尔街日报》风格书评，评述美国艺术与科学院（AAAS）报告《问题的核心》对高校意识形态失衡的回避',
      overview: {
        mainIdea: '美国艺术与科学院发布的报告《问题的核心》虽正确肯定了人文与社会科学对自由民主的重要价值，并提出了诸多值得称赞的教育目标，却回避了真正核心的危机：美国顶尖高校的博雅教育变得日益“不自由”，进步派意识形态垄断课堂并排斥保守派与古典自由主义思想。',
        authorAttitude: '作者对报告采用“先扬后抑”的克制批评立场：肯定其重视人文社科的初衷与具体目标（deserves praise、generally admirable），但严厉批评其回避核心症结、反而可能阻碍改革（never gets to the heart of the matter、may cause more harm than good、set back reform）。',
        examTips: '注意第四段中illiberal nature of liberal education的巧妙文字对比：前一个illiberal指“狭隘偏执、不宽容、非自由的”，后一个liberal education指“博雅教育/通识教育”。解题时必须区分“作者对报告的态度”和“报告自身提出的措施”。',
        structureFlow: [
          { para: '第一段', label: '先扬后抑定调', detail: '肯定AAAS报告重视人文社科的价值，随即指出其未能触及博雅教育危机的本质，恐适得其反。' },
          { para: '第二段', label: '交代成文背景', detail: '回溯2010年两党议员致信促成该委员会成立，并介绍其51名成员的豪华阵容。' },
          { para: '第三段', label: '概括可取目标', detail: '肯定报告提出的全面读写、史政教育、数字技术、课程建设、教师资助及国际事务学习等目标。' },
          { para: '第四段', label: '揭露核心盲区', detail: '直斥报告耗时两年半却未触及“问题的核心”——高校博雅教育的非自由化与左翼意识形态宣传化。' },
          { para: '第五段', label: '具体剖析失衡', detail: '对比指出教授们将进步派解读奉为正统，却将自由市场和自力更生等古典自由主义排除在合法学术探讨之外。' },
          { para: '第六段', label: '收束严厉警示', detail: '再度肯定AAAS的热情，但警示该报告掩盖了危机的深度与广度，很可能反而阻碍教育改革。' }
        ]
      },
      paragraphs: [
        {
          id: 't4-p1',
          label: '第一段',
          summary: '肯定报告初衷并指出其回避危机本质可能适得其反',
          sentences: [
            {
              id: 't4-p1-s1',
              en: '"The Heart of the Matter," the just-released report by the American Academy of Arts and Sciences (AAAS), deserves praise for affirming the importance of the humanities and social sciences to the prosperity and security of liberal democracy in America.',
              segments: [
                { text: '"The Heart of the Matter," ', role: 'main' },
                { text: 'the just-released report by the American Academy of Arts and Sciences (AAAS)', role: 'modifier' },
                { text: ', ', role: 'normal' },
                { text: 'deserves praise for affirming the importance of the humanities and social sciences ', role: 'main' },
                { text: 'to the prosperity and security of liberal democracy in America.', role: 'modifier' }
              ],
              zh: '美国艺术与科学院（AAAS）刚刚发布的报告《问题的核心》肯定了人文与社会科学对美国自由民主的繁荣与安全的重要性，这一点值得称赞。',
              isLongSentence: false,
              note: '开篇先给予正面评价，使后文的严厉批评显得公正客观。the humanities特指“人文学科”，须用复数。'
            },
            {
              id: 't4-p1-s2',
              en: "Regrettably, however, the report's failure to address the true nature of the crisis facing liberal education may cause more harm than good.",
              segments: [
                { text: 'Regrettably, ', role: 'modifier' },
                { text: 'however, ', role: 'connector' },
                { text: "the report's failure to address the true nature of the crisis ", role: 'main' },
                { text: 'facing liberal education ', role: 'modifier' },
                { text: 'may cause more harm than good.', role: 'main' }
              ],
              zh: '然而令人遗憾的是，该报告未能触及博雅教育所面临危机的真正本质，这或许会弊大于利。',
              isLongSentence: false,
              note: 'Regrettably, however亮明全文核心论点：报告回避了真问题。more harm than good意为“弊大于利”。'
            }
          ]
        },
        {
          id: 't4-p2',
          label: '第二段',
          summary: '交代两党议员发起背景与委员会的跨界构成',
          sentences: [
            {
              id: 't4-p2-s1',
              en: 'In 2010, leading congressional Democrats and Republicans sent letters to the AAAS asking that it identify actions that could be taken by "federal, state and local governments, universities, foundations, educators, individual benefactors and others" to "maintain national excellence in humanities and social scientific scholarship and education."',
              segments: [
                { text: 'In 2010, ', role: 'modifier' },
                { text: 'leading congressional Democrats and Republicans sent letters to the AAAS ', role: 'main' },
                { text: 'asking ', role: 'modifier' },
                { text: 'that it identify actions ', role: 'clause' },
                { text: 'that could be taken by "federal, state and local governments, universities, foundations, educators, individual benefactors and others" ', role: 'clause' },
                { text: 'to "maintain national excellence in humanities and social scientific scholarship and education."', role: 'modifier' }
              ],
              zh: '2010年，国会民主、共和两党的重要议员致信美国艺术与科学院，要求其明确“联邦、州和地方政府、大学、基金会、教育工作者、个人捐助者及其他各方”所能采取的行动，以“保持美国在人文与社会科学学术及教育领域的卓越地位”。',
              isLongSentence: true,
              note: 'asking that it identify...使用虚拟语气（省略should），体现“请求、要求”之意。',
              analysis: {
                patternName: '分词状语与双重从句嵌套',
                backboneEn: 'Leading congressional Democrats and Republicans sent letters to the AAAS.',
                backboneZh: '国会民主、共和两党的重要议员致信AAAS。',
                breakdown: [
                  { chunk: 'asking that it identify actions', roleLabel: '现在分词与宾语从句', explanation: '说明信件核心诉求，identify后省略should属正式书面虚拟语气。' },
                  { chunk: 'that could be taken by "federal, state and local governments..."', roleLabel: '定语从句', explanation: '修饰actions，列举需协同发力的多元主体。' },
                  { chunk: 'to "maintain national excellence in humanities and social scientific scholarship and education."', roleLabel: '目的状语', explanation: '交代国会推动这一调研的根本目标。' }
                ],
                translationTip: '按动作先后顺译：“致信……要求其明确……所能采取的行动，以保持……”，无需刻意倒装即可通顺达意。',
                examPoint: '双引号大段引用国会信件原文，为第六段指责报告“辜负国会重托”埋下伏笔。'
              }
            },
            {
              id: 't4-p2-s2',
              en: 'In response, the American Academy formed the Commission on the Humanities and Social Sciences.',
              segments: [
                { text: 'In response, ', role: 'connector' },
                { text: 'the American Academy formed the Commission on the Humanities and Social Sciences.', role: 'main' }
              ],
              zh: '作为回应，美国艺术与科学院成立了人文与社会科学委员会。',
              isLongSentence: false,
              note: 'In response紧凑承接上句的国会请求。'
            },
            {
              id: 't4-p2-s3',
              en: "Among the commission's 51 members are top-tier-university presidents, scholars, lawyers, judges, and business executives, as well as prominent figures from diplomacy, filmmaking, music and journalism.",
              segments: [
                { text: "Among the commission's 51 members are ", role: 'main' },
                { text: 'top-tier-university presidents, scholars, lawyers, judges, and business executives', role: 'main' },
                { text: ', ', role: 'normal' },
                { text: 'as well as prominent figures from diplomacy, filmmaking, music and journalism.', role: 'modifier' }
              ],
              zh: '该委员会的51名成员包括顶尖大学校长、学者、律师、法官、企业高管，以及来自外交、电影制作、音乐和新闻界的知名人士。',
              isLongSentence: false,
              note: '地点/范围介词短语前置引发全部倒装，真正主语是其后长串名人头衔列表。'
            }
          ]
        },
        {
          id: 't4-p3',
          label: '第三段',
          summary: '梳理并肯定报告提出的多项教育发展目标',
          sentences: [
            {
              id: 't4-p3-s1',
              en: 'The goals identified in the report are generally admirable.',
              segments: [
                { text: 'The goals ', role: 'main' },
                { text: 'identified in the report ', role: 'modifier' },
                { text: 'are generally admirable.', role: 'main' }
              ],
              zh: '报告中确立的各项总体目标大致上是值得称赞的。',
              isLongSentence: false,
              note: 'generally（总体上、大体上）留出保留余地，暗示肯定仅停留在表面目标层面。'
            },
            {
              id: 't4-p3-s2',
              en: 'Because representative government presupposes an informed citizenry, the report supports full literacy; stresses the study of history and government, particularly American history and American government; and encourages the use of new digital technologies.',
              segments: [
                { text: 'Because ', role: 'connector' },
                { text: 'representative government presupposes an informed citizenry', role: 'clause' },
                { text: ', ', role: 'normal' },
                { text: 'the report supports full literacy', role: 'main' },
                { text: '; ', role: 'normal' },
                { text: 'stresses the study of history and government, particularly American history and American government', role: 'main' },
                { text: '; ', role: 'normal' },
                { text: 'and ', role: 'connector' },
                { text: 'encourages the use of new digital technologies.', role: 'main' }
              ],
              zh: '由于代议制政府以具备知情能力的公民群体为前提，报告支持实现全民读写；强调对历史与政府制度——尤其是美国历史与美国政府制度——的学习；并鼓励运用新的数字技术。',
              isLongSentence: false,
              note: '三个并列谓语动词supports、stresses、encourages之间使用分号隔开，结构层次异常清晰。'
            },
            {
              id: 't4-p3-s3',
              en: "To encourage innovation and competition, the report calls for increased investment in research, the crafting of coherent curricula that improve students' ability to solve problems and communicate effectively in the 21st century, increased funding for teachers and the encouragement of scholars to bring their learning to bear on the great challenges of the day.",
              segments: [
                { text: 'To encourage innovation and competition, ', role: 'modifier' },
                { text: 'the report calls for increased investment in research', role: 'main' },
                { text: ', ', role: 'normal' },
                { text: 'the crafting of coherent curricula ', role: 'modifier' },
                { text: "that improve students' ability to solve problems and communicate effectively in the 21st century", role: 'clause' },
                { text: ', ', role: 'normal' },
                { text: 'increased funding for teachers ', role: 'modifier' },
                { text: 'and ', role: 'connector' },
                { text: 'the encouragement of scholars to bring their learning to bear on the great challenges of the day.', role: 'modifier' }
              ],
              zh: '为鼓励创新与竞争，报告呼吁加大科研投入、打造连贯统一的课程体系以提升学生解决21世纪问题及有效沟通的能力、增加教师经费，并鼓励学者运用自身学识应对当今时代的重大挑战。',
              isLongSentence: true,
              note: 'bring A to bear on B是地道高级短语，意为“把A运用到B上、使A对B发挥作用”。',
              analysis: {
                patternName: '目的状语与四项长宾语并列',
                backboneEn: 'The report calls for investment, curricula, funding and encouragement.',
                backboneZh: '报告呼吁加大投入、优化课程、增加经费并鼓励学者。',
                breakdown: [
                  { chunk: 'the crafting of coherent curricula that improve students\' ability...', roleLabel: '并列宾语与定语从句', explanation: 'coherent意为“连贯一致的”，curricula是curriculum的复数形式。' },
                  { chunk: 'to bring their learning to bear on the great challenges of the day', roleLabel: '不定式补足语', explanation: 'learning在此作名词，意为“学识、学问”；of the day意为“当代的、当今的”。' }
                ],
                translationTip: '将四项长名词短语统统动宾化译为“加大……打造……增加……并鼓励……”，彻底摆脱英文名词化翻译腔。',
                examPoint: 'reading细节题常把本段报告提出的措施列为正确或干扰项，须逐一核对是否确为报告主张。'
              }
            },
            {
              id: 't4-p3-s4',
              en: 'The report also advocates greater study of foreign languages, international affairs and the expansion of study abroad programs.',
              segments: [
                { text: 'The report also advocates greater study of foreign languages, international affairs and the expansion of study abroad programs.', role: 'main' }
              ],
              zh: '该报告还倡导加强外语与国际事务学习，并扩大海外留学项目的规模。',
              isLongSentence: false,
              note: 'advocate为考研高频及物动词，直接加名词短语作宾语，切勿多加for。'
            }
          ]
        },
        {
          id: 't4-p4',
          label: '第四段',
          summary: '直指报告未触及高校博雅教育“非自由化”的核心危机',
          sentences: [
            {
              id: 't4-p4-s1',
              en: 'Unfortunately, despite 2½ years in the making, "The Heart of the Matter" never gets to the heart of the matter: the illiberal nature of liberal education at our leading colleges and universities.',
              segments: [
                { text: 'Unfortunately, ', role: 'modifier' },
                { text: 'despite 2½ years in the making, ', role: 'modifier' },
                { text: '"The Heart of the Matter" never gets to the heart of the matter', role: 'main' },
                { text: ': ', role: 'normal' },
                { text: 'the illiberal nature of liberal education at our leading colleges and universities.', role: 'modifier' }
              ],
              zh: '遗憾的是，尽管耗时两年半精心酝酿，《问题的核心》却从未真正触及问题的核心：即我们顶尖高校中博雅教育的“非自由”本质。',
              isLongSentence: false,
              note: '极具锋芒的双关语：先借报告书名反讽其“未触核心”，再用illiberal nature对撞liberal education，点明全文最大痛点。'
            },
            {
              id: 't4-p4-s2',
              en: "The commission ignores that for several decades America's colleges and universities have produced graduates who don't know the content and character of liberal education and are thus deprived of its benefits.",
              segments: [
                { text: 'The commission ignores ', role: 'main' },
                { text: "that for several decades America's colleges and universities have produced graduates ", role: 'clause' },
                { text: "who don't know the content and character of liberal education and are thus deprived of its benefits.", role: 'clause' }
              ],
              zh: '委员会无视了这样一个事实：几十年来，美国的高校培养出的毕业生根本不了解博雅教育的内涵与品格，从而被剥夺了它所能带来的益处。',
              isLongSentence: false,
              note: 'be deprived of意为“被剥夺、丧失”，是社会教育类阅读高频负面表达。'
            },
            {
              id: 't4-p4-s3',
              en: 'Sadly, the spirit of inquiry once at home on campus has been replaced by the use of the humanities and social sciences as vehicles for publicizing "progressive," or left-liberal propaganda.',
              segments: [
                { text: 'Sadly, ', role: 'modifier' },
                { text: 'the spirit of inquiry ', role: 'main' },
                { text: 'once at home on campus ', role: 'modifier' },
                { text: 'has been replaced by the use of the humanities and social sciences ', role: 'main' },
                { text: 'as vehicles for publicizing "progressive," or left-liberal propaganda.', role: 'modifier' }
              ],
              zh: '令人悲哀的是，曾经在校园里扎根自如的探索精神已被取代；如今人文与社会科学沦为了宣扬“进步派”或左翼自由主义政治宣传的工具。',
              isLongSentence: true,
              note: 'at home在此意为“自在安适、司空见惯”，形容探索精神曾是校园本色。vehicle意为“媒介、工具、载体”。',
              analysis: {
                patternName: '被动语态主干与后置修饰',
                backboneEn: 'The spirit of inquiry has been replaced by the use of the humanities and social sciences.',
                backboneZh: '探索精神已被对人文与社科的某种利用所取代。',
                breakdown: [
                  { chunk: 'once at home on campus', roleLabel: '形容词短语后置定语', explanation: '修饰the spirit of inquiry，点明高校曾有自由探求真理的传统。' },
                  { chunk: 'as vehicles for publicizing "progressive," or left-liberal propaganda', roleLabel: '方式目的状语', explanation: 'propaganda含强烈贬义，指偏狭的意识形态宣传，而非客观学术研究。' }
                ],
                translationTip: '英文被动句has been replaced by可顺译，后半句转为主动表达“如今人文与社科沦为了宣扬……的工具”，批判力更强。',
                examPoint: '作者对progressive/left-liberal propaganda持鲜明反对立场，常在主旨题与态度题中考查。'
              }
            }
          ]
        },
        {
          id: 't4-p5',
          label: '第五段',
          summary: '举例揭露教授在课堂上推崇进步派而排斥古典自由主义思想',
          sentences: [
            {
              id: 't4-p5-s1',
              en: 'Today, professors routinely treat the progressive interpretation of history and progressive public policy as the proper subject of study while portraying conservative or classical liberal ideas—such as free markets or self-reliance—as falling outside the boundaries of routine, and sometimes legitimate, intellectual investigation.',
              segments: [
                { text: 'Today, ', role: 'modifier' },
                { text: 'professors routinely treat the progressive interpretation of history and progressive public policy as the proper subject of study ', role: 'main' },
                { text: 'while ', role: 'connector' },
                { text: 'portraying conservative or classical liberal ideas', role: 'clause' },
                { text: '—such as free markets or self-reliance—', role: 'modifier' },
                { text: 'as falling outside the boundaries of routine, and sometimes legitimate, intellectual investigation.', role: 'clause' }
              ],
              zh: '如今，教授们习惯性地将进步派对历史的解读以及进步派公共政策视为正当的研究对象，却将保守派或古典自由主义理念——如自由市场或自力更生——描绘成超出常规乃至有时超出合法学术探讨边界的东西。',
              isLongSentence: true,
              note: 'while引导鲜明的对比状语，前有treat A as B，后有portray C as D，精准勾勒高校课堂的意识形态双重标准。',
              analysis: {
                patternName: 'while对比结构与破折号举例',
                backboneEn: 'Professors treat the progressive interpretation as proper while portraying conservative ideas as falling outside legitimate investigation.',
                backboneZh: '教授们视进步派解读为正统，却将保守派思想描绘成不合规的探讨对象。',
                breakdown: [
                  { chunk: 'the progressive interpretation of history and progressive public policy', roleLabel: '被奉为正统的对象', explanation: '说明进步派视角已成为校园默认的“正确”范式。' },
                  { chunk: 'such as free markets or self-reliance', roleLabel: '破折号举例', explanation: '具象化所谓“保守派或古典自由主义理念”，其实都是美国传统核心观念。' },
                  { chunk: 'as falling outside the boundaries of routine, and sometimes legitimate, intellectual investigation', roleLabel: '宾语补足语', explanation: '形容上述理念被边缘化甚至被贴上“不合法”的标签。' }
                ],
                translationTip: 'while在此表强烈对比，译为“却、而”，把两组A as B的平行关系清晰对应呈现。',
                examPoint: '细节题常考高校教授如何对待古典自由主义观念，答案直指被排斥在合法学术研究之外。'
              }
            }
          ]
        },
        {
          id: 't4-p6',
          label: '第六段',
          summary: '收束全文并警示报告掩盖问题恐阻碍教育改革',
          sentences: [
            {
              id: 't4-p6-s1',
              en: 'The AAAS displays great enthusiasm for liberal education.',
              segments: [
                { text: 'The AAAS displays great enthusiasm for liberal education.', role: 'main' }
              ],
              zh: '美国艺术与科学院确实对博雅教育表现出极大的热情。',
              isLongSentence: false,
              note: '结尾再次先退一步予以客观肯定，保持严密克制的论证风格。'
            },
            {
              id: 't4-p6-s2',
              en: 'Yet its report may well set back reform by obscuring the depth and breadth of the challenge that Congress asked it to illuminate.',
              segments: [
                { text: 'Yet ', role: 'connector' },
                { text: 'its report may well set back reform ', role: 'main' },
                { text: 'by obscuring the depth and breadth of the challenge ', role: 'modifier' },
                { text: 'that Congress asked it to illuminate.', role: 'clause' }
              ],
              zh: '然而，这份报告掩盖了国会要求它阐明的那场挑战的深度与广度，很可能反而会阻碍改革。',
              isLongSentence: false,
              note: 'may well意为“很可能、完全有理由”；obscure（掩盖、使模糊）与illuminate（阐明、照亮）构成精妙的反义呼应，完美收尾全文。'
            }
          ]
        }
      ],
      vocab: [
        { id: '2014-t4-affirm', word: 'affirm', ipa: '/əˈfɜːm/', pos: '动词', meaning: '肯定，证实，断言', contextNote: '正式议论文高频肯定词，对应名词affirmation', collocation: 'affirm the importance of（肯定……的重要性）' },
        { id: '2014-t4-presuppose', word: 'presuppose', ipa: '/ˌpriːsəˈpəʊz/', pos: '动词', meaning: '以……为前提，预设', contextNote: '逻辑论证类高频词，由pre-+suppose构成', collocation: 'presuppose an informed citizenry（以知情公民为前提）' },
        { id: '2014-t4-literacy', word: 'literacy', ipa: '/ˈlɪtərəsi/', pos: '名词', meaning: '读写能力，文化素养', contextNote: '常引申指特定领域的素养，如digital literacy', collocation: 'full literacy（全民读写能力）' },
        { id: '2014-t4-coherent', word: 'coherent', ipa: '/kəʊˈhɪərənt/', pos: '形容词', meaning: '连贯的，一致的，条理清晰的', contextNote: '教育与写作评价高频褒义词', collocation: 'coherent curricula（连贯统一的课程体系）' },
        { id: '2014-t4-advocate', word: 'advocate', ipa: '/ˈædvəkeɪt/', pos: '动词', meaning: '提倡，倡导，拥护', contextNote: '作名词读/ˈædvəkət/，指倡导者、拥护者', collocation: 'advocate greater study（倡导加强学习）' },
        { id: '2014-t4-illiberal', word: 'illiberal', ipa: '/ɪˈlɪbərəl/', pos: '形容词', meaning: '狭隘的，不宽容的，非自由的', contextNote: '本文中与liberal education形成尖锐反讽对比', collocation: 'the illiberal nature（狭隘非自由的本质）' },
        { id: '2014-t4-deprive', word: 'deprive', ipa: '/dɪˈpraɪv/', pos: '动词', meaning: '剥夺，使丧失', contextNote: '高频搭配deprive sb of sth，常见被动式', collocation: 'be deprived of its benefits（被剥夺其益处）' },
        { id: '2014-t4-vehicle', word: 'vehicle', ipa: '/ˈviːəkl/', pos: '名词', meaning: '媒介，工具，载体；交通工具', contextNote: '考研高频熟词僻义，抽象语境中译为“工具/载体”', collocation: 'vehicles for publicizing propaganda（宣扬政治宣传的工具）' },
        { id: '2014-t4-propaganda', word: 'propaganda', ipa: '/ˌprɒpəˈɡændə/', pos: '名词', meaning: '政治宣传，偏狭灌输', contextNote: '英文中多含强烈贬义，不同于中性的publicity', collocation: 'left-liberal propaganda（左翼自由主义政治宣传）' },
        { id: '2014-t4-portray', word: 'portray', ipa: '/pɔːˈtreɪ/', pos: '动词', meaning: '描绘，把……刻画成', contextNote: '常用于portray A as B结构表达主观塑造', collocation: 'portray ideas as illegitimate（将某些理念描绘成不合法）' },
        { id: '2014-t4-obscure', word: 'obscure', ipa: '/əbˈskjʊə(r)/', pos: '动词', meaning: '掩盖，遮蔽，使模糊不清', contextNote: '尾句与illuminate构成精妙反义对仗', collocation: 'obscure the depth and breadth（掩盖深度与广度）' },
        { id: '2014-t4-illuminate', word: 'illuminate', ipa: '/ɪˈluːmɪneɪt/', pos: '动词', meaning: '阐明，解释清楚；照亮', contextNote: '抽象语境下常比喻“把复杂问题讲清楚”', collocation: 'illuminate the challenge（阐明挑战）' }
      ]
    }
  ]
};

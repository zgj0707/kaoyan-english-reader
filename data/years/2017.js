window.KAOYAN_DATA = window.KAOYAN_DATA || {};

window.KAOYAN_DATA[2017] = {
  year: 2017,
  title: '2017年考研英语一',
  passages: [
    {
      id: '2017-text-1',
      indexLabel: '第一篇',
      title: '美国机场安检排长队与PreCheck改革',
      topicTag: '社会与政策',
      sourceInfo: '选自《今日美国》（USA Today）社论，探讨美国机场安检排队耗时激增的成因及优化快速安检项目PreCheck的紧迫性',
      overview: {
        mainIdea: '文章从美国主要机场要求旅客提前两到三小时抵达的现象切入，指出过度耗时的低效安检会削弱公众支持并拖累经济与个人生活；在剖析排长队的多种成因后，作者建议政府无需急于扩建或招人，而应通过降低收费门槛、扩大PreCheck项目覆盖面来提高安检效率。',
        authorAttitude: '作者对当前低效且收费高昂的PreCheck运作现状持鲜明批评与督促态度（如fatal flaw、underused、suffers in unnecessary lines、long past time to make the program work），但肯定了机场安检的必要性以及PreCheck项目本身的双赢设计。',
        examTips: '把握“现象—问题—成因—对策—呼吁”的经典社论结构。第一至三段摆出排长队与安检效率存疑的矛盾，第四段列举三个成因，第五至七段聚焦PreCheck项目及其高价症结。命题常在细节题中混淆“航空公司强烈否认的原因”（过度塞满随身行李以避开托运费），在观点题中考查作者对降低PreCheck费用的态度。',
        structureFlow: [
          { para: '第一段', label: '引出排队现象', detail: '用提前两小时变为三小时的建议，直观呈现美国主要机场安检队伍日益庞大。' },
          { para: '第二段', label: '点明公众底线', detail: '承认美国人愿为安全承受耗时安检，但警告代价过高或效果过差会动摇公众支持。' },
          { para: '第三段', label: '揭露效率反差', detail: '以秘密测试屡屡失败与客流上涨导致排队激增作对比，质疑安检实际提升幅度。' },
          { para: '第四段', label: '剖析多重成因', detail: '从政府预估不足、机场空间有限以及旅客避免托运费三个维度分析排队原因。' },
          { para: '第五段', label: '提出核心方案', detail: '指出扩大PreCheck项目注册人数无需改建机场或急招人手，可实现双赢。' },
          { para: '第六段', label: '直击收费症结', detail: '点出每五年85美元的收费是PreCheck的致命缺陷，呼吁国会直接出资降费。' },
          { para: '第七段', label: '发出收尾呼吁', detail: '批评资源流向利用率低的通道而大众仍在排队，敦促当局尽快让项目真正奏效。' }
        ]
      },
      paragraphs: [
        {
          id: 't1-p1',
          label: '第一段',
          summary: '交代美国主要机场建议旅客提前三小时到机场的现象',
          sentences: [
            {
              id: 't1-p1-s1',
              en: 'First two hours, now three hours—this is how far in advance authorities are recommending people show up to catch a domestic flight, at least at some major U.S. airports with increasingly massive security lines.',
              segments: [
                { text: 'First two hours, now three hours—', role: 'modifier' },
                { text: 'this is ', role: 'main' },
                { text: 'how far in advance authorities are recommending people show up to catch a domestic flight', role: 'clause' },
                { text: ', ', role: 'normal' },
                { text: 'at least at some major U.S. airports with increasingly massive security lines.', role: 'modifier' }
              ],
              zh: '先是两小时，现在是三小时——这就是有关部门建议人们搭乘国内航班时提前抵达的时间，至少在美国一些安检队伍愈发庞大的主要机场是如此。',
              isLongSentence: true,
              note: '开篇用破折号衔接短语与主句，制造强烈的紧迫感。how far in advance引导表语从句，recommend后接省略should的宾语从句people show up。',
              analysis: {
                patternName: '破折号引出同位主句与表语从句',
                backboneEn: 'This is how far in advance authorities are recommending people show up.',
                backboneZh: '这就是有关部门建议人们提前抵达的时间。',
                breakdown: [
                  { chunk: 'First two hours, now three hours', roleLabel: '同位语前置', explanation: '浓缩的对比短语置于句首，直观凸显等待时间在不断拉长。' },
                  { chunk: 'how far in advance authorities are recommending people show up to catch a domestic flight', roleLabel: '表语从句', explanation: '说明this的具体内容，how far in advance指“提前多久”。' },
                  { chunk: 'at least at some major U.S. airports with increasingly massive security lines', roleLabel: '补充限定状语', explanation: '用at least严谨限定范围，并顺带点出问题根源是安检长队。' }
                ],
                translationTip: '英文破折号前后可照常顺译，将at least引导的范围限定放在句末自然收束，保持新闻开篇的干脆节奏。',
                examPoint: 'domestic flight指国内航班，与international flight相对；show up是高频短语，意为“到场、出现”。'
              }
            }
          ]
        },
        {
          id: 't1-p2',
          label: '第二段',
          summary: '阐明公众容忍安检的前提是安全与效率的平衡',
          sentences: [
            {
              id: 't1-p2-s1',
              en: 'Americans are willing to tolerate time-consuming security procedures in return for increased safety.',
              segments: [
                { text: 'Americans are willing to tolerate time-consuming security procedures', role: 'main' },
                { text: ' in return for increased safety.', role: 'modifier' }
              ],
              zh: '美国人愿意容忍耗时的安检程序，以换取更高的安全性。',
              isLongSentence: false,
              note: 'in return for是考研阅读高频介词短语，意为“作为……的回报、以换取……”。'
            },
            {
              id: 't1-p2-s2',
              en: 'The crash of EgyptAir Flight 804, which terrorists may have downed over the Mediterranean Sea, provides another tragic reminder of why.',
              segments: [
                { text: 'The crash of EgyptAir Flight 804', role: 'main' },
                { text: ', ', role: 'normal' },
                { text: 'which terrorists may have downed over the Mediterranean Sea', role: 'clause' },
                { text: ', ', role: 'normal' },
                { text: 'provides another tragic reminder of why.', role: 'main' }
              ],
              zh: '埃及航空804号航班可能遭恐怖分子在地中海上空击落而坠毁，这又一次惨痛地提醒了人们原因何在。',
              isLongSentence: false,
              note: 'down在此作动词，表示“击落”。句末of why省略了前文已明确的内容Americans are willing to tolerate time-consuming security procedures。'
            },
            {
              id: 't1-p2-s3',
              en: 'But demanding too much of air travelers or providing too little security in return undermines public support for the process.',
              segments: [
                { text: 'But ', role: 'connector' },
                { text: 'demanding too much of air travelers or providing too little security in return', role: 'main' },
                { text: ' undermines public support for the process.', role: 'main' }
              ],
              zh: '但是，对航空旅客要求过多，或是提供的安全保障回报过少，都会削弱公众对这一流程的支持。',
              isLongSentence: false,
              note: '两个并列动名词短语作主语，视为一个整体概念，故谓语动词undermines用单数。demand...of...意为“对……提出要求”。'
            },
            {
              id: 't1-p2-s4',
              en: "And it should: Wasted time is a drag on Americans' economic and private lives, not to mention infuriating.",
              segments: [
                { text: 'And ', role: 'connector' },
                { text: 'it should', role: 'main' },
                { text: ': ', role: 'normal' },
                { text: "Wasted time is a drag on Americans' economic and private lives", role: 'main' },
                { text: ', ', role: 'normal' },
                { text: 'not to mention infuriating.', role: 'modifier' }
              ],
              zh: '而且确实应该如此：浪费时间拖累了美国人的经济与私人生活，更不用说还让人窝火。',
              isLongSentence: false,
              note: 'it should承接前句，意为“公众支持确实应该被削弱”。a drag on是形象表达，指“对……的累赘或拖累”。'
            }
          ]
        },
        {
          id: 't1-p3',
          label: '第三段',
          summary: '以秘密检查失败和安检排队激增凸显效率问题',
          sentences: [
            {
              id: 't1-p3-s1',
              en: 'Last year, the Transportation Security Administration (TSA) found in a secret check that undercover investigators were able to sneak weapons—both fake and real—past airport security nearly every time they tried.',
              segments: [
                { text: 'Last year, ', role: 'modifier' },
                { text: 'the Transportation Security Administration (TSA) found', role: 'main' },
                { text: ' in a secret check ', role: 'modifier' },
                { text: 'that undercover investigators were able to sneak weapons—both fake and real—past airport security nearly every time they tried.', role: 'clause' }
              ],
              zh: '去年，美国运输安全管理局（TSA）在一项秘密检查中发现，便衣调查人员几乎每次尝试都能将假武器乃至真武器偷带过机场安检。',
              isLongSentence: true,
              note: 'sneak...past...意为“把……偷偷带过……”，此处直接揭示了此前安检的严重漏洞。',
              analysis: {
                patternName: '宾语从句与破折号插入语',
                backboneEn: 'The TSA found that undercover investigators were able to sneak weapons past airport security.',
                backboneZh: '运输安全管理局发现便衣调查员能把武器偷带过机场安检。',
                breakdown: [
                  { chunk: 'in a secret check', roleLabel: '方式状语', explanation: '插入谓语found和宾语从句之间，交代发现漏洞的场合。' },
                  { chunk: 'both fake and real', roleLabel: '同位语插入', explanation: '置于破折号内修饰weapons，强调连真武器也能混过安检。' },
                  { chunk: 'nearly every time they tried', roleLabel: '时间状语从句', explanation: 'every time引导从句，凸显安检失守并非偶然个案。' }
                ],
                translationTip: '破折号内的both fake and real可前置修饰“武器”，译为“真假武器”或“假武器乃至真武器”，比原位插入更顺口。',
                examPoint: 'undercover意为“卧底的、便衣的”，sneak突出悄悄溜过，是批评安检形同虚设的关键动词。'
              }
            },
            {
              id: 't1-p3-s2',
              en: "Enhanced security measures since then, combined with a rise in airline travel due to the improving economy and low oil prices, have resulted in long waits at major airports such as Chicago's O'Hare International.",
              segments: [
                { text: 'Enhanced security measures since then', role: 'main' },
                { text: ', ', role: 'normal' },
                { text: 'combined with a rise in airline travel due to the improving economy and low oil prices', role: 'modifier' },
                { text: ', ', role: 'normal' },
                { text: "have resulted in long waits at major airports such as Chicago's O'Hare International.", role: 'main' }
              ],
              zh: '自那以后加强的安检措施，加上经济好转与低油价带动的航空出行增长，导致芝加哥奥黑尔国际机场等大型机场出现了长时间排队。',
              isLongSentence: true,
              note: '主语是Enhanced security measures，逗号之间的combined with短语作伴随修饰语，解释另一叠加因素。',
              analysis: {
                patternName: '插入式过去分词短语与因果结果句',
                backboneEn: 'Enhanced security measures have resulted in long waits at major airports.',
                backboneZh: '加强的安检措施导致大型机场出现长时间等待。',
                breakdown: [
                  { chunk: 'combined with a rise in airline travel', roleLabel: '分词插入修饰', explanation: '补充说明与加强安检叠加在一起的另一项推手。' },
                  { chunk: 'due to the improving economy and low oil prices', roleLabel: '原因状语', explanation: '交代航空客流上涨的两大宏观原因。' },
                  { chunk: "such as Chicago's O'Hare International", roleLabel: '举例说明', explanation: '具体化major airports，增强报道的真实感。' }
                ],
                translationTip: '可将combined with译为“再加上”，把原因状语due to顺势译成“……带动的”，中文句意紧凑自然。',
                examPoint: 'result in表示“导致”，切勿与result from（起因于）混淆。'
              }
            },
            {
              id: 't1-p3-s3',
              en: 'It is not yet clear how much more effective airline security has become—but the lines are obvious.',
              segments: [
                { text: 'It is not yet clear ', role: 'main' },
                { text: 'how much more effective airline security has become', role: 'clause' },
                { text: '—', role: 'normal' },
                { text: 'but ', role: 'connector' },
                { text: 'the lines are obvious.', role: 'main' }
              ],
              zh: '目前尚不清楚航空安检的实际有效性究竟提升了多少——但排起的长队却显而易见。',
              isLongSentence: false,
              note: 'It为形式主语，真正主语是how引导的主语从句。破折号加but形成辛辣反差，讽刺成本可见、收益存疑。'
            }
          ]
        },
        {
          id: 't1-p4',
          label: '第四段',
          summary: '列举机场安检排长队的三个主要原因',
          sentences: [
            {
              id: 't1-p4-s1',
              en: 'Part of the issue is that the government did not anticipate the steep increase in airline travel, so the TSA is now rushing to get new screeners on the line.',
              segments: [
                { text: 'Part of the issue is ', role: 'main' },
                { text: 'that the government did not anticipate the steep increase in airline travel', role: 'clause' },
                { text: ', ', role: 'normal' },
                { text: 'so ', role: 'connector' },
                { text: 'the TSA is now rushing to get new screeners on the line.', role: 'main' }
              ],
              zh: '部分原因在于政府没有预料到航空出行的急剧增长，因此TSA目前正急忙将新的安检员安排上岗。',
              isLongSentence: false,
              note: 'steep在此处形容增幅“急剧的、陡峭的”。screener指安检员，on the line指在安检一线岗位上。'
            },
            {
              id: 't1-p4-s2',
              en: 'Part of the issue is that airports have only so much room for screening lanes.',
              segments: [
                { text: 'Part of the issue is ', role: 'main' },
                { text: 'that airports have only so much room for screening lanes.', role: 'clause' }
              ],
              zh: '另一部分原因在于机场可用于设置安检通道的空间十分有限。',
              isLongSentence: false,
              note: 'only so much是地道搭配，意为“就那么多、相当有限”，常用来表达资源或空间受限。'
            },
            {
              id: 't1-p4-s3',
              en: 'Another factor may be that more people are trying to overpack their carry-on bags to avoid checked-baggage fees, though the airlines strongly dispute this.',
              segments: [
                { text: 'Another factor may be ', role: 'main' },
                { text: 'that more people are trying to overpack their carry-on bags to avoid checked-baggage fees', role: 'clause' },
                { text: ', ', role: 'normal' },
                { text: 'though ', role: 'connector' },
                { text: 'the airlines strongly dispute this.', role: 'clause' }
              ],
              zh: '还有一个因素可能是，越来越多的人为了避开托运行李费而把随身行李塞得过满，尽管航空公司对此强烈否认。',
              isLongSentence: false,
              note: 'dispute作动词意为“质疑、反驳、否认”。注意carry-on bag指随身行李，checked baggage指托运行李。'
            }
          ]
        },
        {
          id: 't1-p5',
          label: '第五段',
          summary: '提出无需改建机场或急招人手的方案即扩大PreCheck项目',
          sentences: [
            {
              id: 't1-p5-s1',
              en: 'There is one step the TSA could take that would not require remodeling airports or rushing to hire: Enroll more people in the PreCheck program.',
              segments: [
                { text: 'There is one step ', role: 'main' },
                { text: 'the TSA could take ', role: 'clause' },
                { text: 'that would not require remodeling airports or rushing to hire', role: 'clause' },
                { text: ': ', role: 'normal' },
                { text: 'Enroll more people in the PreCheck program.', role: 'main' }
              ],
              zh: 'TSA可以采取一项既不需要改建机场也不必仓促招人的措施：让更多人加入PreCheck快速安检项目。',
              isLongSentence: true,
              note: '两个定语从句先后修饰one step，第二个用that引导且不可省略主语；冒号后以祈使句直接亮出核心举措。',
              analysis: {
                patternName: '双定语从句修饰先行词与冒号解释句',
                backboneEn: 'There is one step: Enroll more people in the PreCheck program.',
                backboneZh: '有一项措施：让更多人注册PreCheck项目。',
                breakdown: [
                  { chunk: 'the TSA could take', roleLabel: '限制性定语从句', explanation: '省略了关系代词that/which，说明措施的执行主体是TSA。' },
                  { chunk: 'that would not require remodeling airports or rushing to hire', roleLabel: '并列定语从句', explanation: '修饰one step，突出该方案成本低、见效快的优势。' },
                  { chunk: 'Enroll more people in the PreCheck program', roleLabel: '冒号具体说明', explanation: '直接点明作者力推的政策处方。' }
                ],
                translationTip: '把两个定语从句合并前置为“一项既不需要……也不必……的措施”，再引出冒号后的动作建议，符合中文论证习惯。',
                examPoint: 'remodel意为“改造、翻修”；enroll在此为“吸纳、登记注册”，常与in搭配。'
              }
            },
            {
              id: 't1-p5-s2',
              en: 'PreCheck is supposed to be a win-win for travelers and the TSA.',
              segments: [
                { text: 'PreCheck is supposed to be a win-win for travelers and the TSA.', role: 'main' }
              ],
              zh: 'PreCheck项目本应实现旅客与TSA的双赢。',
              isLongSentence: false,
              note: 'is supposed to常带有“按理应该、本来预期（但现实往往未做到）”的微妙语气，为下段转折埋伏笔。'
            },
            {
              id: 't1-p5-s3',
              en: 'Passengers who pass a background check are eligible to use expedited screening lanes.',
              segments: [
                { text: 'Passengers ', role: 'main' },
                { text: 'who pass a background check ', role: 'clause' },
                { text: 'are eligible to use expedited screening lanes.', role: 'main' }
              ],
              zh: '通过背景审查的旅客有资格使用快速安检通道。',
              isLongSentence: false,
              note: 'be eligible to do sth.表示“有资格做某事”；expedited意为“加快的、加急的”。'
            },
            {
              id: 't1-p5-s4',
              en: 'This allows the TSA to focus on travelers who are higher risk, saving time for everyone involved.',
              segments: [
                { text: 'This allows the TSA to focus on travelers ', role: 'main' },
                { text: 'who are higher risk', role: 'clause' },
                { text: ', ', role: 'normal' },
                { text: 'saving time for everyone involved.', role: 'modifier' }
              ],
              zh: '这使TSA能够将精力集中在风险较高的旅客身上，从而为所有相关人员节省时间。',
              isLongSentence: false,
              note: '逗号后的现在分词短语saving time...作结果状语，说明前文做法带来的整体利好。'
            },
            {
              id: 't1-p5-s5',
              en: 'The TSA wants to enroll 25 million people in PreCheck.',
              segments: [
                { text: 'The TSA wants to enroll 25 million people in PreCheck.', role: 'main' }
              ],
              zh: 'TSA希望让2500万人加入PreCheck项目。',
              isLongSentence: false,
              note: '给出理想目标人数，与下段首句“远未接近”形成鲜明落差。'
            }
          ]
        },
        {
          id: 't1-p6',
          label: '第六段',
          summary: '指出高昂收费是PreCheck注册不足的致命缺陷',
          sentences: [
            {
              id: 't1-p6-s1',
              en: 'It has not gotten anywhere close to that, and one big reason is sticker shock: Passengers must pay $85 every five years to process their background checks.',
              segments: [
                { text: 'It has not gotten anywhere close to that', role: 'main' },
                { text: ', ', role: 'normal' },
                { text: 'and ', role: 'connector' },
                { text: 'one big reason is sticker shock', role: 'main' },
                { text: ': ', role: 'normal' },
                { text: 'Passengers must pay $85 every five years to process their background checks.', role: 'main' }
              ],
              zh: '但项目远未达到这一目标，一个重要原因就是价格过高令人望而却步：旅客必须每五年支付85美元来办理背景审查。',
              isLongSentence: false,
              note: 'sticker shock是地道新闻词汇，直译“价签冲击”，即看到标价过高而感到震惊却步。not anywhere close to强调差距悬殊。'
            },
            {
              id: 't1-p6-s2',
              en: "Since the beginning, this price tag has been PreCheck's fatal flaw.",
              segments: [
                { text: 'Since the beginning, ', role: 'modifier' },
                { text: "this price tag has been PreCheck's fatal flaw.", role: 'main' }
              ],
              zh: '自一开始，这一收费标签就是PreCheck项目的致命缺陷。',
              isLongSentence: false,
              note: 'fatal flaw（致命缺陷）用词极重，直接亮明作者认为项目推进不力的症结所在。'
            },
            {
              id: 't1-p6-s3',
              en: 'Upcoming reforms might bring the price to a more reasonable level.',
              segments: [
                { text: 'Upcoming reforms might bring the price to a more reasonable level.', role: 'main' }
              ],
              zh: '即将出台的改革或许会把价格降至更合理的水平。',
              isLongSentence: false,
              note: 'might表达谨慎预期，暗示仅仅等待后续改革还不够直接有力。'
            },
            {
              id: 't1-p6-s4',
              en: 'But Congress should look into doing so directly, by helping to finance PreCheck enrollment or to cut costs in other ways.',
              segments: [
                { text: 'But ', role: 'connector' },
                { text: 'Congress should look into doing so directly', role: 'main' },
                { text: ', ', role: 'normal' },
                { text: 'by helping to finance PreCheck enrollment or to cut costs in other ways.', role: 'modifier' }
              ],
              zh: '但国会应该研究直接采取行动降低价格，方式包括资助PreCheck项目注册或通过其他途径削减成本。',
              isLongSentence: false,
              note: 'do so指代前文的bring the price to a more reasonable level。finance作动词意为“为……提供资金、资助”。'
            }
          ]
        },
        {
          id: 't1-p7',
          label: '第七段',
          summary: '批评资源浪费并敦促当局尽快让PreCheck项目奏效',
          sentences: [
            {
              id: 't1-p7-s1',
              en: 'The TSA cannot continue diverting resources into underused PreCheck lanes while most of the traveling public suffers in unnecessary lines.',
              segments: [
                { text: 'The TSA cannot continue diverting resources into underused PreCheck lanes', role: 'main' },
                { text: ' ', role: 'normal' },
                { text: 'while ', role: 'connector' },
                { text: 'most of the traveling public suffers in unnecessary lines.', role: 'clause' }
              ],
              zh: 'TSA不能在大多数出行公众苦于排起不必要长队的同时，继续将资源转移到利用率低下的PreCheck通道上。',
              isLongSentence: false,
              note: 'while在此表示强烈对比，divert...into...意为“将……转移到……”，underused指“未充分利用的”。'
            },
            {
              id: 't1-p7-s2',
              en: 'It is long past time to make the program work.',
              segments: [
                { text: 'It is long past time to make the program work.', role: 'main' }
              ],
              zh: '现在早就到了该让这一项目真正奏效的时候了。',
              isLongSentence: false,
              note: 'long past time是社论经典收尾句式，意为“早就过了……的时候，早就该……了”，敦促语气十分明确。'
            }
          ]
        }
      ],
      vocab: [
        { id: '2017-t1-tolerate', word: 'tolerate', ipa: '/ˈtɒləreɪt/', pos: '动词', meaning: '容忍，忍受', contextNote: '说明公众对耗时安检并非一味抗拒，前提是能换取安全', collocation: 'tolerate time-consuming procedures（容忍耗时程序）' },
        { id: '2017-t1-undermine', word: 'undermine', ipa: '/ˌʌndəˈmaɪn/', pos: '动词', meaning: '逐渐削弱，破坏', contextNote: '考研高频负面动词，常接support、trust、confidence等抽象名词', collocation: 'undermine public support（削弱公众支持）' },
        { id: '2017-t1-drag', word: 'drag', ipa: '/dræɡ/', pos: '名词', meaning: '累赘，拖累', contextNote: '名词熟词僻义，比喻对经济与生活造成的持续负担', collocation: 'a drag on economic lives（对经济生活的拖累）' },
        { id: '2017-t1-undercover', word: 'undercover', ipa: '/ˌʌndəˈkʌvə/', pos: '形容词', meaning: '便衣的，卧底的', contextNote: '修饰investigators，指执行秘密测试的调查人员', collocation: 'undercover investigators（便衣调查员）' },
        { id: '2017-t1-anticipate', word: 'anticipate', ipa: '/ænˈtɪsɪpeɪt/', pos: '动词', meaning: '预料，预期，预先考虑到', contextNote: '阅读中常与expect、predict同义替换', collocation: 'anticipate the steep increase（预料到急剧增长）' },
        { id: '2017-t1-dispute', word: 'dispute', ipa: '/dɪˈspjuːt/', pos: '动词/名词', meaning: '质疑，反驳，否认；争端', contextNote: '表示航空公司不认可“避开托运费导致排长队”的说法', collocation: 'strongly dispute this（对此强烈否认）' },
        { id: '2017-t1-eligible', word: 'eligible', ipa: '/ˈelɪdʒəbəl/', pos: '形容词', meaning: '有资格的，符合条件的', contextNote: '政策类文章高频词，常构成be eligible to do结构', collocation: 'eligible to use expedited lanes（有资格使用快速通道）' },
        { id: '2017-t1-expedited', word: 'expedited', ipa: '/ˈekspɪdaɪtɪd/', pos: '形容词', meaning: '加快的，加急的', contextNote: '动词expedite（加快）的过去分词形容词化', collocation: 'expedited screening lanes（快速安检通道）' },
        { id: '2017-t1-sticker-shock', word: 'sticker shock', ipa: '/ˈstɪkə ʃɒk/', pos: '名词短语', meaning: '面对高价的震惊与却步', contextNote: '生动指代公众看到85美元费用后拒绝注册的心理反应', collocation: 'one big reason is sticker shock（一大原因是价格过高）' },
        { id: '2017-t1-fatal', word: 'fatal', ipa: '/ˈfeɪtəl/', pos: '形容词', meaning: '致命的，灾难性的', contextNote: '此处引申为导致项目推行受阻的根本硬伤', collocation: 'fatal flaw（致命缺陷）' },
        { id: '2017-t1-finance', word: 'finance', ipa: '/ˈfaɪnæns/', pos: '动词', meaning: '为……提供资金，资助', contextNote: '动词用法是考研常考点，常替换fund', collocation: 'finance PreCheck enrollment（资助PreCheck注册）' },
        { id: '2017-t1-divert', word: 'divert', ipa: '/daɪˈvɜːt/', pos: '动词', meaning: '转移，使转向', contextNote: '多指将资金、注意力或资源从一处挪向另一处', collocation: 'divert resources into（将资源转移到）' }
      ]
    },
    {
      id: '2017-text-2',
      indexLabel: '第二篇',
      title: '夏威夷莫纳克亚山望远镜之争',
      topicTag: '科技与文化',
      sourceInfo: '选自《洛杉矶时报》（Los Angeles Times）评论，围绕莫纳克亚山三十米望远镜（TMT）选址争议，呼吁科学与本土文化相互包容',
      overview: {
        mainIdea: '围绕夏威夷圣山莫纳克亚山建造三十米望远镜（TMT）引发的抗议，作者指出双方争议背后既有历史主权伤痛与天文学界曾忽视本土文化和生态的过失，也有深层的共同追求：天文学与夏威夷传统文化本质上都在追问人类从何而来、去往何方。随着天文界作出妥协，二者完全可以和平共存。',
        authorAttitude: '作者持理性调和与建设性乐观态度：既承认天文学界过去有疏失、尊重夏威夷文化的复兴价值，也反对拆除全部望远镜的极端诉求，坚信科学与文化能够在莫纳克亚山实现共生。',
        examTips: '注意作者如何一步步拆解对立：第一至三段呈现“古今反差”和抗议缘由，第四段先退一步承认天文学家有责任，第五段用Yet强势转折提出全文核心论点——科学与本土文化拥有共同的好奇心与文化根基，第六段以妥协举措收束。命题常考查第四段末living culture的含义及第五段“两者共性”的细节匹配。',
        structureFlow: [
          { para: '第一段', label: '呈现古今反差', detail: '引述夏威夷末代女王名言指出古人崇敬观星者，与今日围绕TMT爆发的抗议形成反差。' },
          { para: '第二段', label: '交代选址矛盾', detail: '说明莫纳克亚山既是部分夏威夷人膜拜的圣山，也是全球绝佳的天文观测高地。' },
          { para: '第三段', label: '追溯抗议背景', detail: '指出反对建望远镜并非新鲜事，其根源涉及对圣地的尊重以及历史上主权丧失的创伤。' },
          { para: '第四段', label: '反思学界过失', detail: '坦承天文学家过于急于建大设备，一度忽略生态保护与圣山意义，而本土文化正在复兴。' },
          { para: '第五段', label: '升华共同追求', detail: '强调科学同样拥有文化历史，二者都出于探索未知的原始好奇心，在追问人类起源上殊途同归。' },
          { para: '第六段', label: '呼吁双方共存', detail: '列举天文界为降低视觉、考古和生态影响作出的妥协，主张欢迎所有人在此拥抱文化并探索星空。' }
        ]
      },
      paragraphs: [
        {
          id: 't2-p1',
          label: '第一段',
          summary: '对比夏威夷古代对观星者的推崇与如今对TMT的抗议',
          sentences: [
            {
              id: 't2-p1-s1',
              en: '"The ancient Hawaiians were astronomers," wrote Queen Liliuokalani, Hawaii\'s last reigning monarch, in 1897.',
              segments: [
                { text: '"The ancient Hawaiians were astronomers," ', role: 'clause' },
                { text: 'wrote Queen Liliuokalani', role: 'main' },
                { text: ', ', role: 'normal' },
                { text: "Hawaii's last reigning monarch", role: 'modifier' },
                { text: ', ', role: 'normal' },
                { text: 'in 1897.', role: 'modifier' }
              ],
              zh: '“古代夏威夷人就是天文学家，”夏威夷最后一位在位君主利留卡拉尼女王在1897年这样写道。',
              isLongSentence: false,
              note: '直接引语倒装开篇。reigning意为“在位的、统治中的”，点明引述者在夏威夷历史上的权威身份。'
            },
            {
              id: 't2-p1-s2',
              en: 'Star watchers were among the most esteemed members of Hawaiian society.',
              segments: [
                { text: 'Star watchers were among the most esteemed members of Hawaiian society.', role: 'main' }
              ],
              zh: '观星者曾是夏威夷社会中最受尊敬的成员之一。',
              isLongSentence: false,
              note: 'esteemed意为“受敬重的、受推崇的”，为下句转折做铺垫。'
            },
            {
              id: 't2-p1-s3',
              en: 'Sadly, all is not well with astronomy in Hawaii today.',
              segments: [
                { text: 'Sadly, ', role: 'modifier' },
                { text: 'all is not well with astronomy in Hawaii today.', role: 'main' }
              ],
              zh: '遗憾的是，如今夏威夷的天文学发展却并非一帆风顺。',
              isLongSentence: false,
              note: 'all is not well属于部分否定表达，意为“并非一切顺利”。Sadly奠定了作者惋惜的语气。'
            },
            {
              id: 't2-p1-s4',
              en: "Protests have erupted over construction of the Thirty Meter Telescope (TMT), a giant observatory that promises to revolutionize humanity's view of the cosmos.",
              segments: [
                { text: 'Protests have erupted over construction of the Thirty Meter Telescope (TMT)', role: 'main' },
                { text: ', ', role: 'normal' },
                { text: 'a giant observatory ', role: 'modifier' },
                { text: "that promises to revolutionize humanity's view of the cosmos.", role: 'clause' }
              ],
              zh: '围绕三十米望远镜（TMT）的建设爆发了抗议活动，而这座巨型天文台有望彻底革新人类对宇宙的认知。',
              isLongSentence: false,
              note: 'promise to do在此并非“承诺”，而是考研高频熟词僻义“有望、极有可能”。erupt常形容冲突、抗议突然爆发。'
            }
          ]
        },
        {
          id: 't2-p2',
          label: '第二段',
          summary: '阐明莫纳克亚山在文化信仰与天文观测上的双重价值',
          sentences: [
            {
              id: 't2-p2-s1',
              en: "At issue is the TMT's planned location on Mauna Kea, a dormant volcano worshiped by some Hawaiians as the piko, that connects the Hawaiian Islands to the heavens.",
              segments: [
                { text: 'At issue is ', role: 'main' },
                { text: "the TMT's planned location on Mauna Kea", role: 'main' },
                { text: ', ', role: 'normal' },
                { text: 'a dormant volcano ', role: 'modifier' },
                { text: 'worshiped by some Hawaiians as the piko', role: 'modifier' },
                { text: ', ', role: 'normal' },
                { text: 'that connects the Hawaiian Islands to the heavens.', role: 'clause' }
              ],
              zh: '争议的焦点在于TMT拟建于莫纳克亚山，这是一座休眠火山，被部分夏威夷人奉为连接夏威夷群岛与苍穹的“脐带”（神圣核心）。',
              isLongSentence: true,
              note: '介词短语At issue前置引起完全倒装，正常语序为The TMT\'s planned location on Mauna Kea is at issue。',
              analysis: {
                patternName: '倒装句与多重后置修饰',
                backboneEn: "The TMT's planned location on Mauna Kea is at issue.",
                backboneZh: 'TMT在莫纳克亚山的拟议选址正是争议焦点。',
                breakdown: [
                  { chunk: 'At issue is', roleLabel: '表语前置倒装', explanation: '为使句尾长主语及同位语结构紧凑而倒装，强调“争议焦点在于……”。' },
                  { chunk: 'a dormant volcano worshiped by some Hawaiians as the piko', roleLabel: '同位语及分词定语', explanation: '说明莫纳克亚山的地质属性与神圣信仰地位。' },
                  { chunk: 'that connects the Hawaiian Islands to the heavens', roleLabel: '定语从句', explanation: '解释土著词piko在当地宇宙观中的象征意义。' }
                ],
                translationTip: '译时可将倒装句直接顺译为“争议的焦点在于……”，再把同位语拆成独立小分句补充解释。',
                examPoint: 'at issue是阅读高频固定搭配，意为“处于争议中、是关键问题”；dormant意为“休眠的、潜在的”。'
              }
            },
            {
              id: 't2-p2-s2',
              en: "But Mauna Kea is also home to some of the world's most powerful telescopes.",
              segments: [
                { text: 'But ', role: 'connector' },
                { text: "Mauna Kea is also home to some of the world's most powerful telescopes.", role: 'main' }
              ],
              zh: '但莫纳克亚山同时也是世界上一些最强大望远镜的所在地。',
              isLongSentence: false,
              note: 'be home to意为“是……的所在地、孕育了……”，此处自然过渡到山的科学价值。'
            },
            {
              id: 't2-p2-s3',
              en: "Rested in the Pacific Ocean, Mauna Kea's peak rises above the bulk of our planet's dense atmosphere, where conditions allow telescopes to obtain images of unsurpassed clarity.",
              segments: [
                { text: 'Rested in the Pacific Ocean, ', role: 'modifier' },
                { text: "Mauna Kea's peak rises above the bulk of our planet's dense atmosphere", role: 'main' },
                { text: ', ', role: 'normal' },
                { text: 'where conditions allow telescopes to obtain images of unsurpassed clarity.', role: 'clause' }
              ],
              zh: '莫纳克亚山坐落于太平洋之中，其山峰高耸于地球绝大部分稠密大气层之上，那里的观测条件使望远镜能够拍到清晰度无与伦比的图像。',
              isLongSentence: false,
              note: 'the bulk of意为“绝大部分”；where引导非限制性定语从句，修饰上方的观测环境区域。unsurpassed clarity指“无与伦比的清晰度”。'
            }
          ]
        },
        {
          id: 't2-p3',
          label: '第三段',
          summary: '追溯反对在莫纳克亚山建望远镜的历史与情感根源',
          sentences: [
            {
              id: 't2-p3-s1',
              en: 'Opposition to telescopes on Mauna Kea is nothing new.',
              segments: [
                { text: 'Opposition to telescopes on Mauna Kea is nothing new.', role: 'main' }
              ],
              zh: '反对在莫纳克亚山建造望远镜并非新鲜事。',
              isLongSentence: false,
              note: 'short topic sentence，用is nothing new点出矛盾由来已久。'
            },
            {
              id: 't2-p3-s2',
              en: 'A small but vocal group of Hawaiians and environmentalists have long viewed their presence as disrespect for sacred land and a painful reminder of the occupation of what was once a sovereign nation.',
              segments: [
                { text: 'A small but vocal group of Hawaiians and environmentalists have long viewed their presence as disrespect for sacred land and a painful reminder of the occupation', role: 'main' },
                { text: ' of ', role: 'normal' },
                { text: 'what was once a sovereign nation.', role: 'clause' }
              ],
              zh: '一小群但呼声强烈的夏威夷人和环保主义者长期以来认为，这些望远镜的存在是对圣地的不敬，也是对这个昔日主权国家曾遭占领的痛苦提醒。',
              isLongSentence: true,
              note: '注意主语虽为a group，但作者以复数概念衔接，故用have。view A as B意为“把A视作B”。',
              analysis: {
                patternName: '并列宾语补足语与名词性宾语从句',
                backboneEn: 'A group have viewed their presence as disrespect and a painful reminder.',
                backboneZh: '一群人一直把它们的存在视作不敬和痛苦提醒。',
                breakdown: [
                  { chunk: 'A small but vocal group of Hawaiians and environmentalists', roleLabel: '核心主语', explanation: '精确刻画反对者特征：人数不多但发声积极。' },
                  { chunk: 'disrespect for sacred land and a painful reminder of the occupation', roleLabel: '并列介词宾语', explanation: '分别从宗教文化与历史主权两个层面解释反对动因。' },
                  { chunk: 'what was once a sovereign nation', roleLabel: '宾语从句', explanation: '指夏威夷被并入美国前曾是独立主权王国的历史。' }
                ],
                translationTip: '把what was once a sovereign nation顺译为“昔日主权国家”，紧扣occupation（占领）呈现历史痛感。',
                examPoint: 'vocal意为“直言不讳的、发声强烈的”，并非仅指“声乐的”；sovereign nation指主权国家。'
              }
            }
          ]
        },
        {
          id: 't2-p4',
          label: '第四段',
          summary: '承认天文学界过往疏失并肯定夏威夷文化的复兴',
          sentences: [
            {
              id: 't2-p4-s1',
              en: 'Some blame for the current controversy belongs to astronomers.',
              segments: [
                { text: 'Some blame for the current controversy belongs to astronomers.', role: 'main' }
              ],
              zh: '当前争议的部分责任应归咎于天文学家。',
              isLongSentence: false,
              note: 'belong to在此表示“归属于、应由……承担”。先作理性反思有助于增强下文的说服力。'
            },
            {
              id: 't2-p4-s2',
              en: 'In their eagerness to build bigger telescopes, they forgot that science is not the only way of understanding the world.',
              segments: [
                { text: 'In their eagerness to build bigger telescopes, ', role: 'modifier' },
                { text: 'they forgot ', role: 'main' },
                { text: 'that science is not the only way of understanding the world.', role: 'clause' }
              ],
              zh: '由于急于建造更大的望远镜，他们忘记了科学并不是理解世界的唯一途径。',
              isLongSentence: false,
              note: '句首In their eagerness作原因状语，点出科研推进中容易忽略多元认知视角的局限。'
            },
            {
              id: 't2-p4-s3',
              en: "They did not always prioritize the protection of Mauna Kea's fragile ecosystems or its holiness to the islands' inhabitants.",
              segments: [
                { text: "They did not always prioritize the protection of Mauna Kea's fragile ecosystems or its holiness to the islands' inhabitants.", role: 'main' }
              ],
              zh: '他们并不总是优先保护莫纳克亚山脆弱的生态系统，以及这座山对岛上居民的神圣意义。',
              isLongSentence: false,
              note: 'did not always是部分否定，意为“并非总是”，语气客观克制。prioritize意为“把……放在首位”。'
            },
            {
              id: 't2-p4-s4',
              en: 'Hawaiian culture is not a relic of the past; it is a living culture undergoing a renaissance today.',
              segments: [
                { text: 'Hawaiian culture is not a relic of the past', role: 'main' },
                { text: '; ', role: 'normal' },
                { text: 'it is a living culture ', role: 'main' },
                { text: 'undergoing a renaissance today.', role: 'modifier' }
              ],
              zh: '夏威夷文化并非过去的遗迹；它是一种鲜活的文化，如今正在经历一场复兴。',
              isLongSentence: false,
              note: '分号前后“否定陈旧标签+肯定当下活力”形成鲜明对照。relic指“遗物、陈迹”，renaissance指“复兴、重生”。'
            }
          ]
        },
        {
          id: 't2-p5',
          label: '第五段',
          summary: '阐明科学探索与夏威夷文化共享同样的好奇心与人类追问',
          sentences: [
            {
              id: 't2-p5-s1',
              en: 'Yet science has a cultural history, too, with roots going back to the dawn of civilization.',
              segments: [
                { text: 'Yet ', role: 'connector' },
                { text: 'science has a cultural history, too', role: 'main' },
                { text: ', ', role: 'normal' },
                { text: 'with roots going back to the dawn of civilization.', role: 'modifier' }
              ],
              zh: '然而，科学同样拥有一部文化史，其根源可以追溯到文明的曙光时期。',
              isLongSentence: false,
              note: 'Yet开启全文核心转折。with复合结构（名词+现在分词）作伴随状语，强调科学本身就是人类文化的一部分。'
            },
            {
              id: 't2-p5-s2',
              en: "The same curiosity to find what lies beyond the horizon that first brought early Polynesians to Hawaii's shores inspires astronomers today to explore the heavens.",
              segments: [
                { text: 'The same curiosity to find ', role: 'main' },
                { text: 'what lies beyond the horizon ', role: 'clause' },
                { text: "that first brought early Polynesians to Hawaii's shores ", role: 'clause' },
                { text: 'inspires astronomers today to explore the heavens.', role: 'main' }
              ],
              zh: '当初正是那种想探寻地平线之外有什么的好奇心，将早期波利尼西亚人带到了夏威夷海岸；而今天，激励天文学家探索苍穹的也是同样一份好奇心。',
              isLongSentence: true,
              note: '主语curiosity被不定式（内含what宾语从句）和that定语从句拉得很长，阅读时要迅速找到核心谓语inspires。',
              analysis: {
                patternName: '长主语嵌套不定式与定语从句',
                backboneEn: 'The same curiosity inspires astronomers today to explore the heavens.',
                backboneZh: '同样的好奇心激励今日的天文学家探索苍穹。',
                breakdown: [
                  { chunk: 'to find what lies beyond the horizon', roleLabel: '后置定语', explanation: '说明好奇心的具体指向，内嵌what引导的宾语从句。' },
                  { chunk: "that first brought early Polynesians to Hawaii's shores", roleLabel: '定语从句', explanation: '修饰the same curiosity，用波利尼西亚先民航海来夏威夷作历史类比。' },
                  { chunk: 'inspires astronomers today to explore the heavens', roleLabel: '主句谓宾补', explanation: '将古代先民与现代天文学家的探索精神直接画上等号。' }
                ],
                translationTip: '英文主语太长时，中文可拆成前后两句，用“正是……；而今天……也是……”来复现the same的强烈呼应。',
                examPoint: 'horizon既指地理地平线，也常引申为眼界与认知边界。'
              }
            },
            {
              id: 't2-p5-s3',
              en: 'Calls to disassemble all telescopes on Mauna Kea or to ban future development there ignore the reality that astronomy and Hawaiian culture both seek to answer big questions about who we are, where we come from and where we are going.',
              segments: [
                { text: 'Calls ', role: 'main' },
                { text: 'to disassemble all telescopes on Mauna Kea or to ban future development there ', role: 'modifier' },
                { text: 'ignore the reality ', role: 'main' },
                { text: 'that astronomy and Hawaiian culture both seek to answer big questions about who we are, where we come from and where we are going.', role: 'clause' }
              ],
              zh: '要求拆除莫纳克亚山上所有望远镜或禁止当地未来开发的呼声，忽视了一个事实：天文学和夏威夷文化都在试图回答“我们是谁、我们从哪里来、我们往哪里去”这样的宏大问题。',
              isLongSentence: true,
              note: 'that引导同位语从句解释the reality的具体内容；三个并列的疑问词从句共同作about的宾语，点明哲学共性。',
              analysis: {
                patternName: '并列不定式定语与同位语从句',
                backboneEn: 'Calls ignore the reality.',
                backboneZh: '这些呼声忽视了一个现实。',
                breakdown: [
                  { chunk: 'to disassemble all telescopes on Mauna Kea or to ban future development there', roleLabel: '并列后置定语', explanation: '修饰Calls，列举作者反对的极端诉求。' },
                  { chunk: 'that astronomy and Hawaiian culture both seek to answer big questions', roleLabel: '同位语从句', explanation: '揭示二者在精神内核上并无冲突。' },
                  { chunk: 'about who we are, where we come from and where we are going', roleLabel: '介词宾语从句', explanation: '用人类终极三问升华主旨。' }
                ],
                translationTip: '先交代“要求……的呼声忽视了一个事实”，再用冒号引出同位语从句内容，层级极为清晰。',
                examPoint: 'disassemble意为“拆解、拆除”，由否定前缀dis与assemble构成。'
              }
            },
            {
              id: 't2-p5-s4',
              en: 'Perhaps that is why we explore the starry skies, as if answering a primal calling to know ourselves and our true ancestral homes.',
              segments: [
                { text: 'Perhaps ', role: 'modifier' },
                { text: 'that is ', role: 'main' },
                { text: 'why we explore the starry skies', role: 'clause' },
                { text: ', ', role: 'normal' },
                { text: 'as if answering a primal calling to know ourselves and our true ancestral homes.', role: 'modifier' }
              ],
              zh: '或许这正是我们探索星空的原因，仿佛是在回应一种原始的召唤，去了解我们自己以及我们真正的先祖家园。',
              isLongSentence: false,
              note: 'as if后接现在分词省略了主语与系动词（as if we were answering）。primal calling指“源于人类本能的原始呼唤”。'
            }
          ]
        },
        {
          id: 't2-p6',
          label: '第六段',
          summary: '介绍天文界作出的妥协举措并呼吁文化与科学共存',
          sentences: [
            {
              id: 't2-p6-s1',
              en: 'The astronomy community is making compromises to change its use of Mauna Kea.',
              segments: [
                { text: 'The astronomy community is making compromises ', role: 'main' },
                { text: 'to change its use of Mauna Kea.', role: 'modifier' }
              ],
              zh: '天文学界正在作出妥协，以改变其利用莫纳克亚山的方式。',
              isLongSentence: false,
              note: 'make compromises意为“作出妥协、让步”，开启结尾的建设性解决方案。'
            },
            {
              id: 't2-p6-s2',
              en: "The TMT site was chosen to minimize the telescope's visibility around the island and to avoid archaeological and environmental impact.",
              segments: [
                { text: 'The TMT site was chosen ', role: 'main' },
                { text: 'to minimize the telescope\'s visibility around the island and to avoid archaeological and environmental impact.', role: 'modifier' }
              ],
              zh: 'TMT的选址经过考量，旨在尽量降低望远镜在全岛范围内的可见度，并避免对考古遗址和生态环境造成影响。',
              isLongSentence: false,
              note: '两个并列的不定式短语共同充当目的状语，具体说明选址上的克制。'
            },
            {
              id: 't2-p6-s3',
              en: 'To limit the number of telescopes on Mauna Kea, old ones will be removed at the end of their lifetimes and their sites returned to a natural state.',
              segments: [
                { text: 'To limit the number of telescopes on Mauna Kea, ', role: 'modifier' },
                { text: 'old ones will be removed at the end of their lifetimes ', role: 'main' },
                { text: 'and ', role: 'connector' },
                { text: 'their sites returned to a natural state.', role: 'main' }
              ],
              zh: '为了控制莫纳克亚山上望远镜的数量，老旧望远镜在寿终正寝后将被拆除，其原址也将恢复到自然状态。',
              isLongSentence: false,
              note: '第二分句their sites [will be] returned省略了重复的助动词will be，属于英语常见的并列省略。'
            },
            {
              id: 't2-p6-s4',
              en: 'There is no reason why everyone cannot be welcomed on Mauna Kea to embrace their cultural heritage and to study the stars.',
              segments: [
                { text: 'There is no reason ', role: 'main' },
                { text: 'why everyone cannot be welcomed on Mauna Kea to embrace their cultural heritage and to study the stars.', role: 'clause' }
              ],
              zh: '没有理由不欢迎所有人来到莫纳克亚山，在那里拥抱各自的文化遗产，同时仰望研究星空。',
              isLongSentence: false,
              note: 'There is no reason why...not是典型的双重否定收尾，强化“完全可以包容共存”的积极立场。'
            }
          ]
        }
      ],
      vocab: [
        { id: '2017-t2-esteemed', word: 'esteemed', ipa: '/ɪˈstiːmd/', pos: '形容词', meaning: '受尊敬的，受推崇的', contextNote: '形容古代观星者在夏威夷社会地位崇高', collocation: 'the most esteemed members（最受尊敬的成员）' },
        { id: '2017-t2-promise', word: 'promise', ipa: '/ˈprɒmɪs/', pos: '动词', meaning: '有望，极有可能；承诺', contextNote: '考研高频熟词僻义，常与不定式连用表达积极前景', collocation: 'promise to revolutionize（有望彻底革新）' },
        { id: '2017-t2-dormant', word: 'dormant', ipa: '/ˈdɔːmənt/', pos: '形容词', meaning: '休眠的，蛰伏的，暂不活跃的', contextNote: '此处修饰火山，亦可修饰潜伏的疾病或需求', collocation: 'a dormant volcano（休眠火山）' },
        { id: '2017-t2-unsurpassed', word: 'unsurpassed', ipa: '/ˌʌnsəˈpɑːst/', pos: '形容词', meaning: '无与伦比的，未被超越的', contextNote: '由surpass（超越）加否定前缀构成', collocation: 'unsurpassed clarity（无与伦比的清晰度）' },
        { id: '2017-t2-vocal', word: 'vocal', ipa: '/ˈvəʊkəl/', pos: '形容词', meaning: '直言不讳的，呼声强烈的', contextNote: '常用于描述积极表达意见或抗议的群体', collocation: 'a small but vocal group（人数虽少但呼声强烈的群体）' },
        { id: '2017-t2-sovereign', word: 'sovereign', ipa: '/ˈsɒvrɪn/', pos: '形容词/名词', meaning: '主权的，独立自主的；君主', contextNote: '涉及历史与政治议题时的核心高频词', collocation: 'a sovereign nation（主权国家）' },
        { id: '2017-t2-prioritize', word: 'prioritize', ipa: '/praɪˈɒrətaɪz/', pos: '动词', meaning: '优先考虑，把……放在首位', contextNote: '源自名词priority（优先事项）', collocation: 'prioritize the protection（优先考虑保护工作）' },
        { id: '2017-t2-relic', word: 'relic', ipa: '/ˈrelɪk/', pos: '名词', meaning: '遗迹，遗物，陈旧残余', contextNote: '作者借否定它来强调夏威夷文化仍具现实生命力', collocation: 'a relic of the past（过去的遗迹）' },
        { id: '2017-t2-renaissance', word: 'renaissance', ipa: '/rɪˈneɪsəns/', pos: '名词', meaning: '复兴，再生，复苏', contextNote: '首字母大写专指文艺复兴，小写泛指任何文化或行业复兴', collocation: 'undergo a renaissance（经历复兴）' },
        { id: '2017-t2-disassemble', word: 'disassemble', ipa: '/ˌdɪsəˈsembəl/', pos: '动词', meaning: '拆除，拆卸，拆解', contextNote: '反义词为assemble（组装、集合）', collocation: 'disassemble all telescopes（拆除所有望远镜）' },
        { id: '2017-t2-primal', word: 'primal', ipa: '/ˈpraɪməl/', pos: '形容词', meaning: '原始的，根本的，本能的', contextNote: '强调深植于人类天性深处的冲动或使命感', collocation: 'a primal calling（原始的召唤）' },
        { id: '2017-t2-compromise', word: 'compromise', ipa: '/ˈkɒmprəmaɪz/', pos: '名词/动词', meaning: '妥协，折中；危及', contextNote: '名词表双方让步；作动词有时带负面义“损害”', collocation: 'make compromises（作出妥协）' }
      ]
    },
    {
      id: '2017-text-3',
      indexLabel: '第三篇',
      title: '英国脱欧与GDP衡量标准的反思',
      topicTag: '经济与社会',
      sourceInfo: '选自英国《独立报》（The Independent）评论，借罗伯特（Robert F. Kennedy）名言与英国脱欧公投，探讨GDP无法衡量国民福祉的局限',
      overview: {
        mainIdea: '文章借英国经济指标亮眼却仍有逾1700万人投票支持脱欧的反差现象，指出单一的GDP指标无法反映经济增长是否真正转化为民众福祉（如健康、教育、环境与社会参与）。作者呼吁决策者将重心从GDP数字转向提升民众幸福感，方能应对未来经济放缓的冲击。',
        authorAttitude: '作者对GDP作为国家成功唯一衡量标准的做法持鲜明否定态度（称其为flawed concept、no longer enough），对那些能够把精力重新聚焦于国民福祉的政策制定者持肯定与期许态度。',
        examTips: '核心逻辑在于“悖论—研究解惑—启示—回归名言—政策建议”。第二段抛出“英国GDP令人羡慕却出现脱欧”的悖论，第三、四段借助覆盖163国的年度研究予以解释，第六段直接回扣首段肯尼迪名言。命题常考查GDP指标的缺陷、英国在研究中的表现以及作者对决策者的建议。',
        structureFlow: [
          { para: '第一段', label: '援引名言破题', detail: '引述肯尼迪关于GDP忽略生命真正价值的名言，并结合英国脱欧指出此刻重估正逢其时。' },
          { para: '第二段', label: '抛出脱欧悖论', detail: '点出英国GDP与就业表现极佳却仍出现1700多万人支持脱欧的鲜明反差。' },
          { para: '第三段', label: '引入跨国研究', detail: '借助163国研究揭示英国在将增长转化为民众福祉方面垫底，说明评价需超越GDP。' },
          { para: '第四段', label: '对比不同表现', detail: '指出主要经济体在健康教育等领域下滑，而部分相对贫困的欧洲国家却在多项民生指标上大幅进步。' },
          { para: '第五段', label: '提炼核心启示', detail: '简短独段点睛：当GDP不再是唯一标尺时，世界看起来将大不相同。' },
          { para: '第六段', label: '呼应肯尼迪言论', detail: '明确解释名言含义，指出GDP漏掉了环境质量、教育成果等关乎幸福感的关键因素。' },
          { para: '第七段', label: '提出政策出路', detail: '提醒经济放缓虽可能冲击日常服务，但聚焦民众福祉的决策者有望避免悲观预测并取得进步。' }
        ]
      },
      paragraphs: [
        {
          id: 't3-p1',
          label: '第一段',
          summary: '借肯尼迪名言和英国脱欧引出重估GDP的必要性',
          sentences: [
            {
              id: 't3-p1-s1',
              en: 'Robert F. Kennedy once said that a country\'s GDP measures "everything except that which makes life worthwhile."',
              segments: [
                { text: 'Robert F. Kennedy once said ', role: 'main' },
                { text: 'that a country\'s GDP measures "everything except that which makes life worthwhile."', role: 'clause' }
              ],
              zh: '罗伯特（Robert F. Kennedy）曾说过，一个国家的GDP衡量了“除那些让生活变得值得过之外的一切”。',
              isLongSentence: false,
              note: 'that which是书面化表达，等同于what，指代“使生活有价值的事物”。opening quote直击全文批判核心。'
            },
            {
              id: 't3-p1-s2',
              en: 'With Britain voting to leave the European Union, and GDP already predicted to slow as a result, it is now a timely moment to assess what he was referring to.',
              segments: [
                { text: 'With Britain voting to leave the European Union', role: 'modifier' },
                { text: ', ', role: 'normal' },
                { text: 'and ', role: 'connector' },
                { text: 'GDP already predicted to slow as a result', role: 'modifier' },
                { text: ', ', role: 'normal' },
                { text: 'it is now a timely moment to assess ', role: 'main' },
                { text: 'what he was referring to.', role: 'clause' }
              ],
              zh: '随着英国公投决定脱离欧盟，且外界已预测GDP将因此放缓，现在正是评估他所指含义的恰当时机。',
              isLongSentence: true,
              note: '句首为with引导的两个并列独立结构作背景状语：voting用主动，predicted用被动；主句用it作形式主语。',
              analysis: {
                patternName: '并列with复合结构与形式主语句',
                backboneEn: 'It is now a timely moment to assess what he was referring to.',
                backboneZh: '现在正是评估他所指含义的恰当时机。',
                breakdown: [
                  { chunk: 'With Britain voting to leave the European Union', roleLabel: '背景状语', explanation: '现在分词主动语态，交代英国脱欧这一最新时事背景。' },
                  { chunk: 'and GDP already predicted to slow as a result', roleLabel: '并列背景状语', explanation: '过去分词被动语态，说明脱欧带来的直接经济预期。' },
                  { chunk: 'what he was referring to', roleLabel: '宾语从句', explanation: '作assess的宾语，回扣首句肯尼迪的名言。' }
                ],
                translationTip: '把with复合结构顺译为“随着……且……”，主干紧接“现在正是……的恰当时机”，层次分明。',
                examPoint: 'timely是形容词（及时的、恰逢其时的），切勿因词尾ly误判为副词。'
              }
            }
          ]
        },
        {
          id: 't3-p2',
          label: '第二段',
          summary: '质疑GDP概念缺陷并抛出英国经济亮眼却选择脱欧的悖论',
          sentences: [
            {
              id: 't3-p2-s1',
              en: 'The question of GDP and its usefulness has annoyed policymakers for over half a century.',
              segments: [
                { text: 'The question of GDP and its usefulness has annoyed policymakers for over half a century.', role: 'main' }
              ],
              zh: 'GDP及其效用问题困扰政策制定者已超过半个世纪。',
              isLongSentence: false,
              note: 'annoy在此不是简单的“惹恼”，而是“长期困扰、令人头疼”。'
            },
            {
              id: 't3-p2-s2',
              en: 'Many argue that it is a flawed concept.',
              segments: [
                { text: 'Many argue ', role: 'main' },
                { text: 'that it is a flawed concept.', role: 'clause' }
              ],
              zh: '许多人认为它是一个存在缺陷的概念。',
              isLongSentence: false,
              note: 'flawed意为“有缺陷的、不完善的”，直接为GDP贴上质疑标签。'
            },
            {
              id: 't3-p2-s3',
              en: 'It measures things that do not matter and misses things that do.',
              segments: [
                { text: 'It measures things ', role: 'main' },
                { text: 'that do not matter ', role: 'clause' },
                { text: 'and ', role: 'connector' },
                { text: 'misses things ', role: 'main' },
                { text: 'that do.', role: 'clause' }
              ],
              zh: '它衡量了无关紧要的东西，却漏掉了真正重要的东西。',
              isLongSentence: false,
              note: '句尾that do省略了matter，构成工整简洁的对仗。matter作动词意为“重要、要紧”。'
            },
            {
              id: 't3-p2-s4',
              en: "By most recent measures, the UK's GDP has been the envy of the Western world, with record low unemployment and high growth figures.",
              segments: [
                { text: 'By most recent measures, ', role: 'modifier' },
                { text: "the UK's GDP has been the envy of the Western world", role: 'main' },
                { text: ', ', role: 'normal' },
                { text: 'with record low unemployment and high growth figures.', role: 'modifier' }
              ],
              zh: '按照最新多数指标衡量，英国的GDP一直令西方世界羡慕不已，拥有创纪录的低失业率和高增长数据。',
              isLongSentence: false,
              note: 'the envy of意为“令……羡慕的对象”。这一句越是强调英国纸面经济亮眼，下句的反问就越有力。'
            },
            {
              id: 't3-p2-s5',
              en: "If everything was going so well, then why did over 17 million people vote for Brexit, despite the warnings about what it could do to their country's economic prospects?",
              segments: [
                { text: 'If everything was going so well, ', role: 'clause' },
                { text: 'then ', role: 'connector' },
                { text: 'why did over 17 million people vote for Brexit', role: 'main' },
                { text: ', ', role: 'normal' },
                { text: 'despite the warnings about ', role: 'modifier' },
                { text: "what it could do to their country's economic prospects?", role: 'clause' }
              ],
              zh: '如果一切都发展得如此顺利，那么为什么还有超过1700万人投票支持脱欧，不顾关于脱欧可能损害本国经济前景的警告呢？',
              isLongSentence: true,
              note: '反问句制造全文核心悬念，直接把脱欧归因为民众对“GDP繁荣”体感不佳。',
              analysis: {
                patternName: '条件状语从句与特殊疑问句叠加让步介词短语',
                backboneEn: 'Why did over 17 million people vote for Brexit?',
                backboneZh: '为什么有超过1700万人投票支持脱欧？',
                breakdown: [
                  { chunk: 'If everything was going so well', roleLabel: '条件状语从句', explanation: '承接前句的亮眼经济数据，形成反差前提。' },
                  { chunk: 'despite the warnings', roleLabel: '让步状语', explanation: '凸显选民宁可承担经济风险也要投下脱欧票。' },
                  { chunk: "about what it could do to their country's economic prospects", roleLabel: '介词宾语从句', explanation: '具体说明警告内容，it指代Brexit。' }
                ],
                translationTip: '把despite...放至句尾译为“不顾……警告”或提至主句前译为“尽管……警告，为什么还有……”。',
                examPoint: 'economic prospects指经济前景；Brexit是Britain与exit组成的合成词，指英国脱欧。'
              }
            }
          ]
        },
        {
          id: 't3-p3',
          label: '第三段',
          summary: '引入跨国年度研究揭示英国在将增长转化为福祉方面表现欠佳',
          sentences: [
            {
              id: 't3-p3-s1',
              en: 'A recent annual study of countries and their ability to convert growth into well-being sheds some light on that question.',
              segments: [
                { text: 'A recent annual study of countries and their ability ', role: 'main' },
                { text: 'to convert growth into well-being ', role: 'modifier' },
                { text: 'sheds some light on that question.', role: 'main' }
              ],
              zh: '最近一项针对各国及其将经济增长转化为民众福祉能力的年度研究，为解答这一问题提供了一些线索。',
              isLongSentence: false,
              note: 'shed light on是考研阅读极高频短语，意为“阐明、为……提供线索、帮助理解”。convert A into B意为“把A转化为B”。'
            },
            {
              id: 't3-p3-s2',
              en: 'Across the 163 countries measured, the UK is one of the poorest performers in ensuring that economic growth is translated into meaningful improvements for its citizens.',
              segments: [
                { text: 'Across the 163 countries measured, ', role: 'modifier' },
                { text: 'the UK is one of the poorest performers in ensuring ', role: 'main' },
                { text: 'that economic growth is translated into meaningful improvements for its citizens.', role: 'clause' }
              ],
              zh: '在被衡量的163个国家中，英国在确保经济增长转化为公民切实生活改善方面，是表现最差的国家之一。',
              isLongSentence: true,
              note: 'translate在此并非“翻译语言”，而是熟词僻义“转化为、落实为”，与上句convert形成同义复现。',
              analysis: {
                patternName: '范围状语与介词内嵌宾语从句',
                backboneEn: 'The UK is one of the poorest performers.',
                backboneZh: '英国是表现最差的国家之一。',
                breakdown: [
                  { chunk: 'Across the 163 countries measured', roleLabel: '范围状语', explanation: '交代样本规模，measured作后置定语修饰countries。' },
                  { chunk: 'in ensuring', roleLabel: '方面状语', explanation: '限定英国“表现最差”的具体领域。' },
                  { chunk: 'that economic growth is translated into meaningful improvements for its citizens', roleLabel: '宾语从句', explanation: '作ensuring的宾语，直指英国民众获得感不足的核心原因。' }
                ],
                translationTip: '把in ensuring后面的长宾语从句提前为“在确保……方面”，再落脚到主干“是表现最差的国家之一”。',
                examPoint: 'translate A into B在经济与社会类文章中常表示“将A转化为B”。'
              }
            },
            {
              id: 't3-p3-s3',
              en: 'Rather than just focusing on GDP, over 40 different sets of criteria from health, education and civil society engagement have been measured to get a more rounded assessment of how countries are performing.',
              segments: [
                { text: 'Rather than just focusing on GDP, ', role: 'modifier' },
                { text: 'over 40 different sets of criteria from health, education and civil society engagement ', role: 'main' },
                { text: 'have been measured ', role: 'main' },
                { text: 'to get a more rounded assessment of ', role: 'modifier' },
                { text: 'how countries are performing.', role: 'clause' }
              ],
              zh: '该研究并未仅仅聚焦于GDP，而是衡量了涵盖健康、教育和公民社会参与等领域的40多组不同标准，以更全面地评估各国的表现。',
              isLongSentence: true,
              note: 'rounded在此为熟词僻义“全面的、综合的”，不是“圆的”。rather than引导对比结构，凸显该研究方法的先进性。',
              analysis: {
                patternName: '对比状语与被动主句加目的状语',
                backboneEn: 'Over 40 different sets of criteria have been measured.',
                backboneZh: '超过40组不同的标准得到了衡量。',
                breakdown: [
                  { chunk: 'Rather than just focusing on GDP', roleLabel: '对比状语', explanation: '否定单一GDP视角，与后文的多元指标形成对照。' },
                  { chunk: 'from health, education and civil society engagement', roleLabel: '后置定语', explanation: '列举多元标准涵盖的具体维度。' },
                  { chunk: 'to get a more rounded assessment of how countries are performing', roleLabel: '目的状语', explanation: '说明采用多元指标是为了获得更全面的国家表现评估。' }
                ],
                translationTip: '英文被动语态have been measured可按中文习惯保留主动含义，补出逻辑主语“该研究”，读起来更自然。',
                examPoint: 'criteria是criterion的复数形式；rounded常作comprehensive的同义替换。'
              }
            }
          ]
        },
        {
          id: 't3-p4',
          label: '第四段',
          summary: '对比主要经济体与相对贫困欧洲国家的民生指标分化',
          sentences: [
            {
              id: 't3-p4-s1',
              en: 'While all of these countries face their own challenges, there are a number of consistent themes.',
              segments: [
                { text: 'While ', role: 'connector' },
                { text: 'all of these countries face their own challenges', role: 'clause' },
                { text: ', ', role: 'normal' },
                { text: 'there are a number of consistent themes.', role: 'main' }
              ],
              zh: '尽管所有这些国家都面临着各自的挑战，但也存在一些一贯的共性主题。',
              isLongSentence: false,
              note: 'While引导让步状语从句，consistent themes指跨国数据中反复显现的共同规律。'
            },
            {
              id: 't3-p4-s2',
              en: 'Yes, there has been a budding economic recovery since the 2008 global crash, but in key indicators in areas such as health and education, major economies have continued to decline.',
              segments: [
                { text: 'Yes, ', role: 'connector' },
                { text: 'there has been a budding economic recovery since the 2008 global crash', role: 'main' },
                { text: ', ', role: 'normal' },
                { text: 'but ', role: 'connector' },
                { text: 'in key indicators in areas such as health and education', role: 'modifier' },
                { text: ', ', role: 'normal' },
                { text: 'major economies have continued to decline.', role: 'main' }
              ],
              zh: '诚然，自2008年全球金融危机以来确实出现了初步的经济复苏，但在健康和教育等领域的关键指标上，主要经济体却在持续下滑。',
              isLongSentence: false,
              note: 'budding原意“发芽的”，此处引申为“萌芽阶段的、初步显现的”。Yes..., but...是经典的先让步后转折句式。'
            },
            {
              id: 't3-p4-s3',
              en: "Yet this isn't the case with all countries.",
              segments: [
                { text: 'Yet ', role: 'connector' },
                { text: "this isn't the case with all countries.", role: 'main' }
              ],
              zh: '然而，并非所有国家都是如此。',
              isLongSentence: false,
              note: 'be the case是高频表达，意为“情况属实、是这么回事”，此处引出反例。'
            },
            {
              id: 't3-p4-s4',
              en: 'Some relatively poor European countries have seen huge improvements across measures including civil society, income equality and the environment.',
              segments: [
                { text: 'Some relatively poor European countries have seen huge improvements', role: 'main' },
                { text: ' across measures ', role: 'modifier' },
                { text: 'including civil society, income equality and the environment.', role: 'modifier' }
              ],
              zh: '一些相对贫困的欧洲国家，在公民社会、收入平等和环境等指标上却实现了巨大改善。',
              isLongSentence: false,
              note: 'countries作主语配have seen是拟人化写法，意为“见证了、经历了”，中文宜顺译为“实现了”。'
            }
          ]
        },
        {
          id: 't3-p5',
          label: '第五段',
          summary: '点明富裕国家应吸取的教训即放弃将GDP视为唯一标尺',
          sentences: [
            {
              id: 't3-p5-s1',
              en: "This is a lesson that rich countries can learn: When GDP is no longer regarded as the sole measure of a country's success, the world looks very different.",
              segments: [
                { text: 'This is a lesson ', role: 'main' },
                { text: 'that rich countries can learn', role: 'clause' },
                { text: ': ', role: 'normal' },
                { text: 'When ', role: 'connector' },
                { text: "GDP is no longer regarded as the sole measure of a country's success", role: 'clause' },
                { text: ', ', role: 'normal' },
                { text: 'the world looks very different.', role: 'main' }
              ],
              zh: '这是富裕国家可以吸取的一个教训：当GDP不再被视为衡量国家成功的唯一标尺时，世界的面貌看起来就截然不同了。',
              isLongSentence: false,
              note: '独立成段起强调总结作用，sole意为“唯一的”，直接否定GDP独大的评价体系。'
            }
          ]
        },
        {
          id: 't3-p6',
          label: '第六段',
          summary: '回扣肯尼迪名言并具体列举GDP所忽略的福祉要素',
          sentences: [
            {
              id: 't3-p6-s1',
              en: 'So, what Kennedy was referring to was that while GDP has been the most common method for measuring the economic activity of nations, as a measure, it is no longer enough.',
              segments: [
                { text: 'So, ', role: 'connector' },
                { text: 'what Kennedy was referring to ', role: 'clause' },
                { text: 'was ', role: 'main' },
                { text: 'that ', role: 'normal' },
                { text: 'while GDP has been the most common method for measuring the economic activity of nations', role: 'clause' },
                { text: ', ', role: 'normal' },
                { text: 'as a measure, it is no longer enough.', role: 'main' }
              ],
              zh: '因此，肯尼迪所指的意思是：尽管GDP一直是衡量各国经济活动最常用的方法，但作为一种衡量指标，它已经不再足够了。',
              isLongSentence: true,
              note: 'what引导主语从句，that引导表语从句，从句内部又套了一个while让步状语从句，但语义非常清晰。',
              analysis: {
                patternName: '主语从句加表语从句嵌套让步从句',
                backboneEn: 'What Kennedy was referring to was that it is no longer enough.',
                backboneZh: '肯尼迪的意思是它已经不再足够了。',
                breakdown: [
                  { chunk: 'what Kennedy was referring to', roleLabel: '主语从句', explanation: '首尾呼应第一段引述的肯尼迪名言。' },
                  { chunk: 'while GDP has been the most common method for measuring the economic activity of nations', roleLabel: '让步状语从句', explanation: '客观承认GDP衡量经济活动的历史地位。' },
                  { chunk: 'as a measure, it is no longer enough', roleLabel: '表语从句核心', explanation: '给出最终判断：GDP已无法单独胜任国家评估。' }
                ],
                translationTip: '按中文逻辑将表语从句的while译为“尽管”，顺译即可清晰传递转折重心。',
                examPoint: 'measure作名词在此意为“衡量标准、指标”，而非“措施”。'
              }
            },
            {
              id: 't3-p6-s2',
              en: "It does not include important factors such as environmental quality or education outcomes—all things that contribute to a person's sense of well-being.",
              segments: [
                { text: 'It does not include important factors such as environmental quality or education outcomes', role: 'main' },
                { text: '—', role: 'normal' },
                { text: 'all things ', role: 'modifier' },
                { text: "that contribute to a person's sense of well-being.", role: 'clause' }
              ],
              zh: '它没有涵盖环境质量或教育成果等重要因素——而所有这些都是提升个人幸福感的关键要素。',
              isLongSentence: false,
              note: '破折号后的all things概括前面的environmental quality和education outcomes，后接定语从句说明它们与well-being的因果关系。'
            }
          ]
        },
        {
          id: 't3-p7',
          label: '第七段',
          summary: '建议决策者将重心转向改善民众福祉以应对经济放缓',
          sentences: [
            {
              id: 't3-p7-s1',
              en: 'The sharp hit to growth predicted around the world and in the UK could lead to a decline in the everyday services we depend on for our well-being and for growth.',
              segments: [
                { text: 'The sharp hit to growth ', role: 'main' },
                { text: 'predicted around the world and in the UK ', role: 'modifier' },
                { text: 'could lead to a decline in the everyday services ', role: 'main' },
                { text: 'we depend on for our well-being and for growth.', role: 'clause' }
              ],
              zh: '外界预测全球及英国经济增长将遭受重创，这可能会导致我们赖以维持福祉和促进增长的日常公共服务出现下滑。',
              isLongSentence: false,
              note: 'hit作名词意为“打击、冲击”。services后省略关系代词that/which，接定语从句。'
            },
            {
              id: 't3-p7-s2',
              en: 'But policymakers who refocus efforts on improving well-being rather than simply worrying about GDP figures could avoid the forecasted doom and may even see progress.',
              segments: [
                { text: 'But ', role: 'connector' },
                { text: 'policymakers ', role: 'main' },
                { text: 'who refocus efforts on improving well-being rather than simply worrying about GDP figures ', role: 'clause' },
                { text: 'could avoid the forecasted doom and may even see progress.', role: 'main' }
              ],
              zh: '但是，那些把工作重心重新放到改善民众福祉上、而不是一味担忧GDP数字的政策制定者，有望避开所预测的厄运，甚至可能看到真正的进步。',
              isLongSentence: false,
              note: 'refocus...on...意为“重新聚焦于……”，forecasted doom指“被预测的厄运/黯淡前景”，结尾给出积极乐观的政策展望。'
            }
          ]
        }
      ],
      vocab: [
        { id: '2017-t3-timely', word: 'timely', ipa: '/ˈtaɪmli/', pos: '形容词', meaning: '及时的，恰逢其时的', contextNote: '虽以ly结尾但为形容词，常修饰moment、reminder等', collocation: 'a timely moment（恰当的时机）' },
        { id: '2017-t3-flawed', word: 'flawed', ipa: '/flɔːd/', pos: '形容词', meaning: '有缺陷的，不完善的', contextNote: '学术与评论文章批判某理论或制度的高频词', collocation: 'a flawed concept（有缺陷的概念）' },
        { id: '2017-t3-prospect', word: 'prospect', ipa: '/ˈprɒspekt/', pos: '名词', meaning: '前景，展望，可能性', contextNote: '常用复数prospects表示经济或职业前景', collocation: 'economic prospects（经济前景）' },
        { id: '2017-t3-convert', word: 'convert', ipa: '/kənˈvɜːt/', pos: '动词', meaning: '转化，转变', contextNote: '本文中与translate形成近义替换', collocation: 'convert growth into well-being（将增长转化为福祉）' },
        { id: '2017-t3-shed-light', word: 'shed light on', ipa: '/ʃed laɪt ɒn/', pos: '动词短语', meaning: '阐明，为……提供线索', contextNote: '科研类与社会类阅读高频习语', collocation: 'shed some light on that question（为该问题提供线索）' },
        { id: '2017-t3-translate', word: 'translate', ipa: '/trænsˈleɪt/', pos: '动词', meaning: '转化为，落实为；翻译', contextNote: '非语言语境下的高频熟词僻义', collocation: 'be translated into improvements（转化为改善）' },
        { id: '2017-t3-criteria', word: 'criteria', ipa: '/kraɪˈtɪəriə/', pos: '名词', meaning: '标准，准则（criterion复数）', contextNote: '考试中注意辨识其单复数形式', collocation: 'sets of criteria（多组标准）' },
        { id: '2017-t3-rounded', word: 'rounded', ipa: '/ˈraʊndɪd/', pos: '形容词', meaning: '全面的，综合的', contextNote: '此处并非“圆形的”，而是指评估视角完整均衡', collocation: 'a more rounded assessment（更全面的评估）' },
        { id: '2017-t3-budding', word: 'budding', ipa: '/ˈbʌdɪŋ/', pos: '形容词', meaning: '萌芽中的，初步显现的', contextNote: '生动修饰刚起步的经济复苏', collocation: 'a budding economic recovery（初步的经济复苏）' },
        { id: '2017-t3-sole', word: 'sole', ipa: '/səʊl/', pos: '形容词', meaning: '唯一的，单独的', contextNote: '在观点题与细节题中常表绝对限定', collocation: 'the sole measure（唯一衡量标准）' },
        { id: '2017-t3-measure', word: 'measure', ipa: '/ˈmeʒə/', pos: '名词', meaning: '衡量标准，指标；措施', contextNote: '全文高频多义词，此处通篇指评估指标', collocation: 'as a measure（作为一种指标）' },
        { id: '2017-t3-doom', word: 'doom', ipa: '/duːm/', pos: '名词', meaning: '厄运，毁灭，黯淡前景', contextNote: '常与gloom连用，在经济评论中指悲观预测的结果', collocation: 'avoid the forecasted doom（避免所预测的厄运）' }
      ]
    },
    {
      id: '2017-text-4',
      indexLabel: '第四篇',
      title: '美国最高法院推翻前州长腐败定罪案',
      topicTag: '法律与政治',
      sourceInfo: '选自《基督教科学箴言报》（The Christian Science Monitor）社论，评析最高法院一致推翻弗吉尼亚州前州长腐败定罪及其对政治透明度的意义',
      overview: {
        mainIdea: '美国最高法院一致推翻了前州长罗伯特（Robert McDonnell）的腐败定罪，明确界定仅仅安排会面或牵线搭桥并不构成反贿赂法意义上的“公务行为”。作者一方面认为该裁决在法律上合理，保护了民选官员回应选民的正常履职；另一方面强调，这更提醒公民和立法者必须依靠完善的政府透明度法规来遏制政治偏袒，捍卫人人平等的民主前提。',
        authorAttitude: '作者对最高法院的裁决持审慎支持与肯定态度（称其legally sound、a step forward），同时对前州长收受豪礼的道德行为及“金钱买通接触渠道”的偏袒现象持鲜明批判立场。',
        examTips: '注意本文严格区分两个核心概念：corruption（法律意义上的受贿腐败）与favoritism（道德或政治层面不当但未必违法的偏袒）。第一至四段交代判决内容与法律标准，第五段肯定其法律合理性，第六、七段把重心转向公民、政府透明度及民主平等原则，第八段简短收尾。',
        structureFlow: [
          { para: '第一段', label: '播报重大裁决', detail: '说明最高法院一致推翻前州长腐败定罪，同时鄙弃其收受手表和法拉利等礼物的失德行为。' },
          { para: '第二段', label: '点出原审瑕疵', detail: '指出原审法官未能明确告知陪审团应仅考量其履行职责范围内的“公务行为”。' },
          { para: '第三段', label: '明确司法边界', detail: '法官认定仅仅帮送礼人接触其他官员而不加明确施压，并不构成腐败。' },
          { para: '第四段', label: '细化反贿赂标准', detail: '虽斥其做法丑陋，但强调反贿赂法要求提供合同审批等具体利益的证据，牵线不算公务行为。' },
          { para: '第五段', label: '肯定裁决合理性', detail: '赞同裁决在法律上站得住脚，并引述首席大法官话语说明民选官员须能安心回应支持者关切。' },
          { para: '第六段', label: '强调制度补位', detail: '指出应由公民和民选代表而非法院来确保平等接触政府，关键在于严格执行透明度法规。' },
          { para: '第七段', label: '升华民主原则', detail: '阐明偏袒虽未必等于腐败，但双重标准会破坏“政府面前人人平等”这一民主基本前提。' },
          { para: '第八段', label: '高度评价意义', detail: '独句收尾，评价该裁决是反对腐败与官方偏袒斗争中向前迈出的一步。' }
        ]
      },
      paragraphs: [
        {
          id: 't4-p1',
          label: '第一段',
          summary: '报道最高法院推翻前州长定罪但同时厌恶其道德行为',
          sentences: [
            {
              id: 't4-p1-s1',
              en: 'In a rare unanimous ruling, the US Supreme Court has overturned the corruption conviction of a former Virginia governor, Robert McDonnell.',
              segments: [
                { text: 'In a rare unanimous ruling, ', role: 'modifier' },
                { text: 'the US Supreme Court has overturned the corruption conviction of a former Virginia governor', role: 'main' },
                { text: ', ', role: 'normal' },
                { text: 'Robert McDonnell.', role: 'modifier' }
              ],
              zh: '在一项罕见的一致裁决中，美国最高法院推翻了弗吉尼亚州前州长罗伯特（Robert McDonnell）的腐败定罪。',
              isLongSentence: false,
              note: 'unanimous意为“全体一致的”，在意见常常分化的最高法院极为罕见。overturn在此作法律术语“推翻（原判）”。'
            },
            {
              id: 't4-p1-s2',
              en: 'But it did so while holding its nose at the ethics of his conduct, which included accepting gifts such as a Rolex watch and a Ferrari automobile from a company seeking access to government.',
              segments: [
                { text: 'But ', role: 'connector' },
                { text: 'it did so ', role: 'main' },
                { text: 'while holding its nose at the ethics of his conduct', role: 'modifier' },
                { text: ', ', role: 'normal' },
                { text: 'which included accepting gifts such as a Rolex watch and a Ferrari automobile from a company seeking access to government.', role: 'clause' }
              ],
              zh: '但法院作出这一裁决时，却对其行为道德嗤之以鼻——他的行为包括收受一家试图接触政府的公司所赠送的劳力士手表和法拉利汽车等礼物。',
              isLongSentence: true,
              note: 'hold one\'s nose at是极为生动的习语，字面义“捏着鼻子面对”，引申为“厌恶地、勉为其难地对待”。',
              analysis: {
                patternName: '时间伴随状语与非限制性定语从句',
                backboneEn: 'It did so while holding its nose at the ethics of his conduct.',
                backboneZh: '法院在厌恶其行为道德的同时作出了该裁决。',
                breakdown: [
                  { chunk: 'it did so', roleLabel: '主句核心', explanation: '指代前句“推翻腐败定罪”这一行动。' },
                  { chunk: 'while holding its nose at the ethics of his conduct', roleLabel: '伴随状语', explanation: '鲜明区分了“法律上不构成犯罪”与“道德上令人不齿”。' },
                  { chunk: 'which included accepting gifts such as a Rolex watch and a Ferrari automobile from a company seeking access to government', roleLabel: '非限制性定语从句', explanation: '具体说明令人厌恶的失德行为细节。' }
                ],
                translationTip: '将which引导的定语从句用破折号独立出来译为“他的行为包括……”，长句瞬间清爽易读。',
                examPoint: 'access to government是全文高频核心概念，指“接触、接近政府决策层的渠道”。'
              }
            }
          ]
        },
        {
          id: 't4-p2',
          label: '第二段',
          summary: '说明最高法院认定原审法官向陪审团所作指示存在缺陷',
          sentences: [
            {
              id: 't4-p2-s1',
              en: 'The high court\'s decision said the judge in Mr. McDonnell\'s trial failed to tell a jury that it must look only at his "official acts," or the former governor\'s decisions on "specific" and "unsettled" issues related to his duties.',
              segments: [
                { text: "The high court's decision said ", role: 'main' },
                { text: "the judge in Mr. McDonnell's trial failed to tell a jury ", role: 'clause' },
                { text: 'that it must look only at his "official acts," or the former governor\'s decisions on "specific" and "unsettled" issues related to his duties.', role: 'clause' }
              ],
              zh: '最高法院的裁决指出，在麦克唐纳案的审理中，主审法官未能告知陪审团：陪审团必须只审视他的“公务行为”，即这位前州长就与其职责相关的“具体”且“尚未解决”的事务作出的决定。',
              isLongSentence: true,
              note: 'said后接省略that的宾语从句，从句中tell a jury后又接that引导的宾语从句，or引导对official acts的同位解释。',
              analysis: {
                patternName: '双层宾语从句嵌套同位解释',
                backboneEn: 'The decision said the judge failed to tell a jury that it must look only at his "official acts."',
                backboneZh: '裁决指出法官未能告知陪审团只应审视其“公务行为”。',
                breakdown: [
                  { chunk: "the judge in Mr. McDonnell's trial failed to tell a jury", roleLabel: '第一层宾语从句', explanation: '点明导致原判被推翻的程序失误。' },
                  { chunk: 'that it must look only at his "official acts"', roleLabel: '第二层宾语从句', explanation: '交代法官本应传达的法定审查边界。' },
                  { chunk: 'or the former governor\'s decisions on "specific" and "unsettled" issues related to his duties', roleLabel: '同位解释', explanation: '界定“公务行为”必须同时满足具体、待决且与职责相关。' }
                ],
                translationTip: '英文中or此处表示“即、换句话说”，引出法律术语的精确定义，不要误译为“或者”。',
                examPoint: 'fail to do在法律与新闻语境下常表“未能履行……、没有做到……”。'
              }
            }
          ]
        },
        {
          id: 't4-p3',
          label: '第三段',
          summary: '阐明单纯帮送礼者接触其他官员不构成腐败',
          sentences: [
            {
              id: 't4-p3-s1',
              en: 'Merely helping a gift-giver gain access to other officials, unless done with clear intent to pressure those officials, is not corruption, the justices found.',
              segments: [
                { text: 'Merely helping a gift-giver gain access to other officials', role: 'main' },
                { text: ', ', role: 'normal' },
                { text: 'unless done with clear intent to pressure those officials', role: 'clause' },
                { text: ', ', role: 'normal' },
                { text: 'is not corruption', role: 'main' },
                { text: ', ', role: 'normal' },
                { text: 'the justices found.', role: 'main' }
              ],
              zh: '大法官们认定，仅仅帮助送礼人获得接触其他官员的机会，除非具有向那些官员施压的明确意图，否则不构成腐败。',
              isLongSentence: false,
              note: '动名词短语作主语，unless条件状语从句作为例外条件插入主谓之间。justices专指最高法院大法官。'
            }
          ]
        },
        {
          id: 't4-p4',
          label: '第四段',
          summary: '界定反贿赂法要求的实质证据与非公务行为',
          sentences: [
            {
              id: 't4-p4-s1',
              en: 'The court did suggest that accepting favors in return for opening doors is "distasteful" and "nasty."',
              segments: [
                { text: 'The court did suggest ', role: 'main' },
                { text: 'that accepting favors in return for opening doors is "distasteful" and "nasty."', role: 'clause' }
              ],
              zh: '法院确实表明，收受好处以换取打开方便之门的做法是“令人厌恶的”和“丑陋卑劣的”。',
              isLongSentence: false,
              note: 'did用于谓语动词前表强调。open doors形象指代“帮忙疏通关系、打开接近权力的门路”。'
            },
            {
              id: 't4-p4-s2',
              en: 'But under anti-bribery laws, proof must be made of concrete benefits, such as approval of a contract or regulation.',
              segments: [
                { text: 'But ', role: 'connector' },
                { text: 'under anti-bribery laws, ', role: 'modifier' },
                { text: 'proof must be made of concrete benefits', role: 'main' },
                { text: ', ', role: 'normal' },
                { text: 'such as approval of a contract or regulation.', role: 'modifier' }
              ],
              zh: '但在反贿赂法框架下，必须拿出构成具体利益的证据，例如批准某项合同或法规。',
              isLongSentence: false,
              note: 'proof...of...被谓语must be made隔开以保持句末平衡，阅读时应将proof of concrete benefits连起来理解。'
            },
            {
              id: 't4-p4-s3',
              en: 'Simply arranging a meeting, making a phone call, or hosting an event is not an "official act."',
              segments: [
                { text: 'Simply arranging a meeting, making a phone call, or hosting an event is not an "official act."', role: 'main' }
              ],
              zh: '仅仅安排一次会面、打一通电话或举办一场活动，并不属于“公务行为”。',
              isLongSentence: false,
              note: '三个并列动名词短语被视为同类的普通交际行为，因此谓语动词用单数is。'
            }
          ]
        },
        {
          id: 't4-p5',
          label: '第五段',
          summary: '肯定裁决的法律合理性及保护代议制正常互动的意义',
          sentences: [
            {
              id: 't4-p5-s1',
              en: "The court's ruling is legally sound in defining a kind of favoritism that is not criminal.",
              segments: [
                { text: "The court's ruling is legally sound ", role: 'main' },
                { text: 'in defining a kind of favoritism ', role: 'modifier' },
                { text: 'that is not criminal.', role: 'clause' }
              ],
              zh: '法院的这一裁决在界定一种不构成犯罪的偏袒行为方面，在法律上是站得住脚的。',
              isLongSentence: false,
              note: 'sound在此为考研高频熟词僻义“合理的、可靠的、站得住脚的”。作者在此明确亮出肯定裁决的态度。'
            },
            {
              id: 't4-p5-s2',
              en: 'Elected leaders must be allowed to help supporters deal with bureaucratic problems without fear of prosecution of bribery.',
              segments: [
                { text: 'Elected leaders must be allowed to help supporters deal with bureaucratic problems', role: 'main' },
                { text: ' without fear of prosecution of bribery.', role: 'modifier' }
              ],
              zh: '必须允许民选领导人帮助支持者处理官僚体制方面的难题，而不必担心遭到受贿起诉。',
              isLongSentence: false,
              note: 'bureaucratic problems指涉及繁琐行政手续或政府部门协调的日常问题；prosecution指“起诉、检控”。'
            },
            {
              id: 't4-p5-s3',
              en: '"The basic compact underlying representative government," wrote Chief Justice John Roberts for the court, "assumes that public officials will hear from their constituents and act on their concerns."',
              segments: [
                { text: '"The basic compact underlying representative government," ', role: 'main' },
                { text: 'wrote Chief Justice John Roberts for the court, ', role: 'modifier' },
                { text: '"assumes ', role: 'main' },
                { text: 'that public officials will hear from their constituents and act on their concerns."', role: 'clause' }
              ],
              zh: '首席大法官约翰（John Roberts）代表法院写道：“代议制政府所依据的基本契约假定，公职人员会倾听选民的声音，并针对他们的关切采取行动。”',
              isLongSentence: true,
              note: 'compact作名词意为“契约、协定”，并非形容词“紧凑的”。underlying意为“作为基础的、潜在的”。',
              analysis: {
                patternName: '引语插入谓语主语与宾语从句',
                backboneEn: 'The basic compact assumes that public officials will hear from their constituents.',
                backboneZh: '这一基本契约假定公职人员会倾听选民意见。',
                breakdown: [
                  { chunk: 'underlying representative government', roleLabel: '现在分词后置定语', explanation: '修饰compact，点明该契约是代议制得以运转的基石。' },
                  { chunk: 'wrote Chief Justice John Roberts for the court', roleLabel: '插入语', explanation: '交代引述来源为最高法院多数意见撰写人。' },
                  { chunk: 'that public officials will hear from their constituents and act on their concerns', roleLabel: '宾语从句', explanation: '具体阐明契约内容，为官员正常服务选民正名。' }
                ],
                translationTip: '把插入语提前到句首译为“首席大法官代表法院写道：……”，避免中文句子被硬生生切开。',
                examPoint: 'constituent在政治类文章中高频表示“选民”；act on意为“依据……采取行动”。'
              }
            }
          ]
        },
        {
          id: 't4-p6',
          label: '第六段',
          summary: '强调确保平等接触政府应依靠公民、民选代表及透明度法规',
          sentences: [
            {
              id: 't4-p6-s1',
              en: 'But the ruling reinforces the need for citizens and their elected representatives, not the courts, to ensure equality of access to government.',
              segments: [
                { text: 'But ', role: 'connector' },
                { text: 'the ruling reinforces the need ', role: 'main' },
                { text: 'for citizens and their elected representatives, not the courts, to ensure equality of access to government.', role: 'modifier' }
              ],
              zh: '但这一裁决强化了这样一种必要性：应该由公民及其民选代表，而不是由法院，来确保所有人拥有平等接触政府的机会。',
              isLongSentence: false,
              note: 'But将视线从司法界限转向政治责任。reinforce意为“加强、强化”，equality of access指平等的接触渠道。'
            },
            {
              id: 't4-p6-s2',
              en: 'Officials must not be allowed to play favorites in providing information or in arranging meetings simply because an individual or group provides a campaign donation or a personal gift.',
              segments: [
                { text: 'Officials must not be allowed to play favorites ', role: 'main' },
                { text: 'in providing information or in arranging meetings ', role: 'modifier' },
                { text: 'simply because ', role: 'connector' },
                { text: 'an individual or group provides a campaign donation or a personal gift.', role: 'clause' }
              ],
              zh: '绝不能允许官员仅因为某个人或团体提供了竞选捐款或私人礼物，就在提供信息或安排会面时偏袒一方。',
              isLongSentence: false,
              note: 'play favorites是地道习语，意为“偏袒、厚此薄彼、偏心”。campaign donation指竞选捐款。'
            },
            {
              id: 't4-p6-s3',
              en: "This type of integrity requires well-enforced laws in government transparency, such as records of official meetings, rules on lobbying, and information about each elected leader's source of wealth.",
              segments: [
                { text: 'This type of integrity requires well-enforced laws in government transparency', role: 'main' },
                { text: ', ', role: 'normal' },
                { text: 'such as records of official meetings, rules on lobbying, and information about each elected leader\'s source of wealth.', role: 'modifier' }
              ],
              zh: '这种正直廉洁需要严格执行的政府透明度法律，例如公务会面记录、游说规范，以及每位民选领导人的财富来源信息。',
              isLongSentence: false,
              note: 'integrity指“正直、廉洁”，transparency指“透明度”。such as后三项并列举措具体落实制度监督。'
            }
          ]
        },
        {
          id: 't4-p7',
          label: '第七段',
          summary: '阐述官方偏袒与双重标准如何损害民主平等根基',
          sentences: [
            {
              id: 't4-p7-s1',
              en: 'Favoritism in official access can fan public perceptions of corruption.',
              segments: [
                { text: 'Favoritism in official access can fan public perceptions of corruption.', role: 'main' }
              ],
              zh: '官方接触渠道中的偏袒行为，会助长公众对腐败的观感。',
              isLongSentence: false,
              note: 'fan作动词在此意为“煽动、助长、激起”，形象刻画公众怀疑情绪的蔓延。'
            },
            {
              id: 't4-p7-s2',
              en: 'But it is not always corruption.',
              segments: [
                { text: 'But ', role: 'connector' },
                { text: 'it is not always corruption.', role: 'main' }
              ],
              zh: '但它并不总是等于腐败。',
              isLongSentence: false,
              note: '短句呼应第五段，再次把偏袒与法律腐败区分开。'
            },
            {
              id: 't4-p7-s3',
              en: 'Rather officials must avoid double standards, or different types of access for average people and the wealthy.',
              segments: [
                { text: 'Rather ', role: 'connector' },
                { text: 'officials must avoid double standards', role: 'main' },
                { text: ', ', role: 'normal' },
                { text: 'or different types of access for average people and the wealthy.', role: 'modifier' }
              ],
              zh: '相反，官员必须避免双重标准，也就是针对普通民众和富裕阶层提供不同等级的接触渠道。',
              isLongSentence: false,
              note: 'Rather在此意为“相反、确切地说”。or再次作同位解释，界定double standards的具体表现。'
            },
            {
              id: 't4-p7-s4',
              en: 'If connections can be bought, a basic premise of democratic society—that all are equal in treatment by government—is undermined.',
              segments: [
                { text: 'If connections can be bought, ', role: 'clause' },
                { text: 'a basic premise of democratic society', role: 'main' },
                { text: '—', role: 'normal' },
                { text: 'that all are equal in treatment by government', role: 'clause' },
                { text: '—', role: 'normal' },
                { text: 'is undermined.', role: 'main' }
              ],
              zh: '如果人脉关系可以用金钱买到，那么民主社会的一条基本前提——所有人在接受政府对待上一律平等——就会受到破坏。',
              isLongSentence: true,
              note: '两个破折号夹住that同位语从句，解释a basic premise的具体内涵，主谓被拉远，阅读时需跨越破折号衔接is undermined。',
              analysis: {
                patternName: '条件状语从句加破折号同位语从句',
                backboneEn: 'A basic premise of democratic society is undermined.',
                backboneZh: '民主社会的一条基本前提遭到了破坏。',
                breakdown: [
                  { chunk: 'If connections can be bought', roleLabel: '条件状语从句', explanation: '直指金钱换取接触渠道的实质。' },
                  { chunk: 'that all are equal in treatment by government', roleLabel: '同位语从句', explanation: '置于双破折号内，清晰解释民主社会的基本前提。' },
                  { chunk: 'is undermined', roleLabel: '主句谓语', explanation: '承接a basic premise，点明后果严重。' }
                ],
                translationTip: '英文破折号内的同位语可直接保留中文双破折号，语气庄重有力，完美契合社论收束节奏。',
                examPoint: 'premise意为“前提、假定”；connections复数在此指“关系网、人脉”。'
              }
            },
            {
              id: 't4-p7-s5',
              en: 'Good governance rests on an understanding of the inherent worth of each individual.',
              segments: [
                { text: 'Good governance rests on an understanding of the inherent worth of each individual.', role: 'main' }
              ],
              zh: '良好的治理建立在对每个人固有价值的理解之上。',
              isLongSentence: false,
              note: 'rest on意为“取决于、建立在……之上”，inherent worth指“与生俱来的固有价值”，将议题升华至人文高度。'
            }
          ]
        },
        {
          id: 't4-p8',
          label: '第八段',
          summary: '高度肯定该裁决对反腐和治理官方偏袒的积极意义',
          sentences: [
            {
              id: 't4-p8-s1',
              en: "The court's ruling is a step forward in the struggle against both corruption and official favoritism.",
              segments: [
                { text: "The court's ruling is a step forward in the struggle against both corruption and official favoritism.", role: 'main' }
              ],
              zh: '法院的这一裁决，是在打击腐败与反对官方偏袒的斗争中向前迈出的一步。',
              isLongSentence: false,
              note: '独句收尾，直接以a step forward定格全文对最高法院裁决的正面评价。'
            }
          ]
        }
      ],
      vocab: [
        { id: '2017-t4-unanimous', word: 'unanimous', ipa: '/juːˈnænɪməs/', pos: '形容词', meaning: '全体一致的，无异议的', contextNote: '形容最高法院九位大法官意见完全统一', collocation: 'a rare unanimous ruling（罕见的一致裁决）' },
        { id: '2017-t4-overturn', word: 'overturn', ipa: '/ˌəʊvəˈtɜːn/', pos: '动词', meaning: '推翻（判决），颠覆', contextNote: '法律报道高频词，指上级法院撤销下级定罪', collocation: 'overturn the conviction（推翻定罪）' },
        { id: '2017-t4-conviction', word: 'conviction', ipa: '/kənˈvɪkʃən/', pos: '名词', meaning: '定罪，判罪；坚定的信念', contextNote: '考研常考双义词，本文取法律义项“定罪”', collocation: 'corruption conviction（腐败定罪）' },
        { id: '2017-t4-concrete', word: 'concrete', ipa: '/ˈkɒŋkriːt/', pos: '形容词', meaning: '具体的，实质性的', contextNote: '与abstract相对，在法律语境下指确凿的利益', collocation: 'concrete benefits（具体利益）' },
        { id: '2017-t4-sound', word: 'sound', ipa: '/saʊnd/', pos: '形容词', meaning: '合理的，可靠的，健全的', contextNote: '高频熟词僻义，修饰裁决、论证或经济状况', collocation: 'legally sound（在法律上站得住脚）' },
        { id: '2017-t4-favoritism', word: 'favoritism', ipa: '/ˈfeɪvərɪtɪzəm/', pos: '名词', meaning: '偏袒，徇私，厚此薄彼', contextNote: '全文核心主题词，与corruption构成对照', collocation: 'official favoritism（官方偏袒）' },
        { id: '2017-t4-prosecution', word: 'prosecution', ipa: '/ˌprɒsɪˈkjuːʃən/', pos: '名词', meaning: '起诉，检控', contextNote: '源自法律动词prosecute（起诉）', collocation: 'prosecution of bribery（受贿起诉）' },
        { id: '2017-t4-compact', word: 'compact', ipa: '/ˈkɒmpækt/', pos: '名词', meaning: '契约，协定；形容词：紧凑的', contextNote: '名词熟词僻义，常用于政治哲学语境', collocation: 'the basic compact（基本契约）' },
        { id: '2017-t4-constituent', word: 'constituent', ipa: '/kənˈstɪtʃuənt/', pos: '名词', meaning: '选民；组成部分', contextNote: '政治选举类文章中多指选区内的选民', collocation: 'hear from their constituents（倾听选民意见）' },
        { id: '2017-t4-integrity', word: 'integrity', ipa: '/ɪnˈteɡrəti/', pos: '名词', meaning: '正直，廉洁，诚实；完整性', contextNote: '评价公职人员和学术规范的核心褒义词', collocation: 'this type of integrity（这种正直廉洁）' },
        { id: '2017-t4-fan', word: 'fan', ipa: '/fæn/', pos: '动词', meaning: '助长，激起，煽动；扇风', contextNote: '动词熟词僻义，形容不良行为助长负面观感', collocation: 'fan public perceptions of corruption（助长公众对腐败的观感）' },
        { id: '2017-t4-premise', word: 'premise', ipa: '/ˈpremɪs/', pos: '名词', meaning: '前提，假定；营业场所', contextNote: '论证类文章高频词，复数premises有时指房产场地', collocation: 'a basic premise of democratic society（民主社会的基本前提）' }
      ]
    }
  ]
};

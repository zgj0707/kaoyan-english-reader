window.KAOYAN_DATA = window.KAOYAN_DATA || {};

window.KAOYAN_DATA[2018] = {
  year: 2018,
  title: '2018年考研英语一',
  passages: [
    {
      id: '2018-text-1',
      indexLabel: '第一篇',
      title: '自动化浪潮下中产阶层的危机与出路',
      topicTag: '经济与科技',
      sourceInfo: '讨论人工智能与自动化对美国中产阶层就业的冲击及应对政策，呼应《第二次机器革命》核心议题',
      overview: {
        mainIdea: '文章指出美国约半数工作面临自动化高风险，中产阶层首当其冲；虽然技术革新长期会提升生产率并创造新岗位，但中期内必须通过教育培训改革、重振商业活力与完善税收社保体系三项政策帮助劳动者平稳过渡。',
        authorAttitude: '作者对自动化冲击保持务实而理性的审视：既反对盲目乐观忽视中期阵痛，也坚决反对砸毁机器的极端态度（nuts），明确主张以积极的政策干预引导劳动者适应变革（indispensable）。',
        examTips: '全文呈“提出问题→分析长期与中期差异→给出三项对策→总结升华”的经典总分总结构。命题重点常落在牛津研究结论（中产阶层不成比例地受挤压）、卢德分子例证功能、以及第四至六段三项应对措施的细节匹配与主旨概括。',
        structureFlow: [
          { para: '第一段', label: '引出核心议题', detail: '以总统竞选中被忽视的棘手问题切入，抛出“机器人抢夺中产饭碗”的悬念。' },
          { para: '第二段', label: '数据佐证风险', detail: '援引牛津大学研究指出美国约半数岗位面临自动化高风险，且中产职业受冲击最重。' },
          { para: '第三段', label: '辩证看待影响', detail: '借工业革命与卢德分子的例子说明技术长期造福社会，但中期中产仍需帮助调适。' },
          { para: '第四段', label: '改革教育培训', detail: '提出第一项对策：重构基础教育、职业培训与在线教育，降低技能更新成本。' },
          { para: '第五段', label: '重振商业活力', detail: '提出第二项对策：放宽创业门槛，鼓励新企业发掘人机协作与新技术的最佳用途。' },
          { para: '第六段', label: '调整税收社保', detail: '提出第三项对策：降低低薪劳动税负并扩大工资补贴，缓解资本与劳动收入分化。' },
          { para: '第七段', label: '总结核心立场', detail: '重申技术进步无法直接安抚失业群体，抵制机器荒唐可笑，配套适应政策不可或缺。' }
        ]
      },
      paragraphs: [
        {
          id: 't1-p1',
          label: '第一段',
          summary: '以总统大选被忽视的挑战引出中产阶层面临的自动化危机',
          sentences: [
            {
              id: 't1-p1-s1',
              en: 'Among the annoying challenges facing the middle class is one that will probably go unmentioned in the next presidential campaign: What happens when the robots come for their jobs?',
              segments: [
                { text: 'Among the annoying challenges ', role: 'modifier' },
                { text: 'facing the middle class ', role: 'modifier' },
                { text: 'is one ', role: 'main' },
                { text: 'that will probably go unmentioned in the next presidential campaign', role: 'clause' },
                { text: ': What happens ', role: 'main' },
                { text: 'when the robots come for their jobs?', role: 'clause' }
              ],
              zh: '在中产阶层面临的诸多令人烦恼的挑战中，有一个问题在下一届总统竞选中很可能会被只字不提：当机器人来抢走他们的饭碗时，会发生什么？',
              isLongSentence: true,
              note: '典型介词短语置于句首引发的全部倒装句，正常语序为One that... is among the annoying challenges...。冒号后以设问点明全文核心。',
              analysis: {
                patternName: '介词短语前置全部倒装与定语从句',
                backboneEn: 'One is among the annoying challenges.',
                backboneZh: '有一个挑战就位列这些令人烦恼的挑战之中。',
                breakdown: [
                  { chunk: 'Among the annoying challenges facing the middle class', roleLabel: '表语前置', explanation: '介词短语位于句首作表语，导致主系表结构完全倒装；facing the middle class作后置定语。' },
                  { chunk: 'that will probably go unmentioned in the next presidential campaign', roleLabel: '定语从句', explanation: '修饰先行词one（即挑战之一），go unmentioned意为“未被提及”。' },
                  { chunk: 'What happens when the robots come for their jobs?', roleLabel: '解释性设问', explanation: '冒号后具体揭示该挑战的内容，come for意为“前来夺取”。' }
                ],
                translationTip: '英文倒装句译成中文时，顺着“在……挑战中，有一个是……”的语序最自然，冒号后保留设问语气以衔接下文。',
                examPoint: 'go+过去分词（如go unmentioned）表达“处于某种状态”，属于考研阅读高频系表搭配。'
              }
            }
          ]
        },
        {
          id: 't1-p2',
          label: '第二段',
          summary: '援引牛津研究说明自动化不成比例地挤压中产职业',
          sentences: [
            {
              id: 't1-p2-s1',
              en: 'Don\'t dismiss that possibility entirely.',
              segments: [
                { text: 'Don\'t dismiss that possibility entirely.', role: 'main' }
              ],
              zh: '不要完全否定这种可能性。',
              isLongSentence: false,
              note: '祈使句短促有力，起承上启下作用。dismiss意为“轻视、不予理会”。'
            },
            {
              id: 't1-p2-s2',
              en: 'About half of U.S. jobs are at high risk of being automated, according to a University of Oxford study, with the middle class disproportionately squeezed.',
              segments: [
                { text: 'About half of U.S. jobs are at high risk of being automated', role: 'main' },
                { text: ', ', role: 'normal' },
                { text: 'according to a University of Oxford study', role: 'modifier' },
                { text: ', ', role: 'normal' },
                { text: 'with the middle class disproportionately squeezed.', role: 'modifier' }
              ],
              zh: '根据牛津大学的一项研究，美国约有一半的工作岗位面临被自动化的高风险，其中中产阶层受到的挤压尤为不成比例。',
              isLongSentence: false,
              note: 'with+名词+过去分词构成的独立主格结构在句末表伴随结果。disproportionately意为“不成比例地、尤为严重地”。'
            },
            {
              id: 't1-p2-s3',
              en: 'Lower-income jobs like gardening or day care don\'t appeal to robots.',
              segments: [
                { text: 'Lower-income jobs like gardening or day care ', role: 'main' },
                { text: 'don\'t appeal to robots.', role: 'main' }
              ],
              zh: '园艺或日托等低收入工作对机器人并无吸引力。',
              isLongSentence: false,
              note: '拟人化表达，说明需灵活体力与情感互动的低薪岗位反而不易被机器替代。'
            },
            {
              id: 't1-p2-s4',
              en: 'But many middle-class occupations—trucking, financial advice, software engineering—have aroused their interest, or soon will.',
              segments: [
                { text: 'But ', role: 'connector' },
                { text: 'many middle-class occupations', role: 'main' },
                { text: '—trucking, financial advice, software engineering—', role: 'modifier' },
                { text: 'have aroused their interest, or soon will.', role: 'main' }
              ],
              zh: '但许多中产阶层职业——如卡车驾驶、财务咨询和软件工程——已经引起了它们的兴趣，或者很快就会引起它们的兴趣。',
              isLongSentence: false,
              note: '破折号内为同位语列举。句末soon will后省略了arouse their interest，避免重复。'
            },
            {
              id: 't1-p2-s5',
              en: 'The rich own the robots, so they will be fine.',
              segments: [
                { text: 'The rich own the robots', role: 'main' },
                { text: ', ', role: 'normal' },
                { text: 'so ', role: 'connector' },
                { text: 'they will be fine.', role: 'main' }
              ],
              zh: '富人拥有这些机器人，所以他们不会受到冲击。',
              isLongSentence: false,
              note: '与前两句形成鲜明对照：低收入难替代，富人掌握资本，唯独中产两头受压。'
            }
          ]
        },
        {
          id: 't1-p3',
          label: '第三段',
          summary: '回顾工业革命历史，区分自动化的长期利好与中期阵痛',
          sentences: [
            {
              id: 't1-p3-s1',
              en: 'This isn\'t to be alarmist.',
              segments: [
                { text: 'This isn\'t to be alarmist.', role: 'main' }
              ],
              zh: '这并非危言耸听。',
              isLongSentence: false,
              note: 'alarmist作形容词或名词，意为“耸人听闻的、杞人忧天的”，作者借此保持客观克制的语气。'
            },
            {
              id: 't1-p3-s2',
              en: 'Optimists point out that technological upheaval has benefited workers in the past.',
              segments: [
                { text: 'Optimists point out ', role: 'main' },
                { text: 'that technological upheaval has benefited workers in the past.', role: 'clause' }
              ],
              zh: '乐观主义者指出，过去的技术巨变曾让劳动者受益。',
              isLongSentence: false,
              note: 'upheaval意为“剧变、动荡”，此处指由技术革新引发的产业结构大调整。'
            },
            {
              id: 't1-p3-s3',
              en: 'The Industrial Revolution didn\'t go so well for Luddites whose jobs were displaced by mechanized looms, but it eventually raised living standards and created more jobs than it destroyed.',
              segments: [
                { text: 'The Industrial Revolution didn\'t go so well for Luddites ', role: 'main' },
                { text: 'whose jobs were displaced by mechanized looms', role: 'clause' },
                { text: ', ', role: 'normal' },
                { text: 'but ', role: 'connector' },
                { text: 'it eventually raised living standards and created more jobs than it destroyed.', role: 'main' }
              ],
              zh: '工业革命对那些饭碗被机械化织布机取代的卢德分子而言并不算友好，但它最终提高了生活水平，并创造了比它所摧毁的更多的就业岗位。',
              isLongSentence: true,
              note: 'Luddites指19世纪英国抗议机械化而破坏机器的纺织工人。displace意为“取代、排挤”。',
              analysis: {
                patternName: 'but并列转折复合句与whose定语从句',
                backboneEn: 'The Industrial Revolution didn\'t go so well for Luddites, but it raised living standards and created more jobs.',
                backboneZh: '工业革命对卢德分子不太顺利，但它提高了生活水平并创造了更多岗位。',
                breakdown: [
                  { chunk: 'whose jobs were displaced by mechanized looms', roleLabel: '定语从句', explanation: '修饰Luddites，解释他们抵制工业革命的直接原因是岗位被机械织机取代。' },
                  { chunk: 'eventually raised living standards and created more jobs', roleLabel: '并列谓语', explanation: 'but后转向长期宏观结果，肯定技术进步的总体收益。' },
                  { chunk: 'than it destroyed', roleLabel: '比较状语从句', explanation: '与more jobs呼应，强调新创造岗位数量超过被淘汰岗位。' }
                ],
                translationTip: '将than it destroyed译为“比它所摧毁的（更多）”并前置修饰“就业岗位”，更贴合中文表达习惯。',
                examPoint: '作者借用卢德分子例证常在例证题中设题，核心是论证技术变革长期有益但短期会冲击特定群体。'
              }
            },
            {
              id: 't1-p3-s4',
              en: 'Likewise, automation should eventually boost productivity, stimulate demand by driving down prices, and free workers from hard, boring work.',
              segments: [
                { text: 'Likewise, ', role: 'connector' },
                { text: 'automation should eventually boost productivity, stimulate demand ', role: 'main' },
                { text: 'by driving down prices', role: 'modifier' },
                { text: ', and free workers from hard, boring work.', role: 'main' }
              ],
              zh: '同样，自动化最终应该会提高生产率、通过压低价格来刺激需求，并将劳动者从繁重枯燥的工作中解放出来。',
              isLongSentence: false,
              note: '三个动宾短语boost...、stimulate...和free...构成平行并列，说明自动化的长期红利。'
            },
            {
              id: 't1-p3-s5',
              en: 'But in the medium term, middle-class workers may need a lot of help adjusting.',
              segments: [
                { text: 'But ', role: 'connector' },
                { text: 'in the medium term, ', role: 'modifier' },
                { text: 'middle-class workers may need a lot of help adjusting.', role: 'main' }
              ],
              zh: '但在中期内，中产阶层劳动者可能需要大量帮助来适应这一转变。',
              isLongSentence: false,
              note: '本句为全文承转枢纽，引出下文第四至六段的三项具体帮扶政策。'
            }
          ]
        },
        {
          id: 't1-p4',
          label: '第四段',
          summary: '提出第一项对策：重构教育与职业培训体系',
          sentences: [
            {
              id: 't1-p4-s1',
              en: 'The first step, as Erik Brynjolfsson and Andrew McAfee argue in The Second Machine Age, should be rethinking education and job training.',
              segments: [
                { text: 'The first step', role: 'main' },
                { text: ', ', role: 'normal' },
                { text: 'as Erik Brynjolfsson and Andrew McAfee argue in The Second Machine Age', role: 'clause' },
                { text: ', ', role: 'normal' },
                { text: 'should be rethinking education and job training.', role: 'main' }
              ],
              zh: '正如埃里克和安德鲁在《第二次机器革命》中所主张的那样，第一步应当是重新思考教育和职业培训。',
              isLongSentence: false,
              note: 'as引导非限制性定语从句插入主谓之间，引述权威著作以增强论证分量。'
            },
            {
              id: 't1-p4-s2',
              en: 'Curriculums—from grammar school to college—should evolve to focus less on memorizing facts and more on creativity and complex communication.',
              segments: [
                { text: 'Curriculums', role: 'main' },
                { text: '—from grammar school to college—', role: 'modifier' },
                { text: 'should evolve to focus less on memorizing facts and more on creativity and complex communication.', role: 'main' }
              ],
              zh: '从小学到大学的课程设置都应当演变，减少对事实记忆的侧重，更多关注创造力和复杂沟通能力。',
              isLongSentence: false,
              note: 'grammar school在美式英语中指小学。focus less on... and more on...明确教育转型方向。'
            },
            {
              id: 't1-p4-s3',
              en: 'Vocational schools should do a better job of fostering problem-solving skills and helping students work alongside robots.',
              segments: [
                { text: 'Vocational schools should do a better job of ', role: 'main' },
                { text: 'fostering problem-solving skills and helping students work alongside robots.', role: 'modifier' }
              ],
              zh: '职业学校应当更好地培养学生解决问题的能力，并帮助他们学会与机器人协同工作。',
              isLongSentence: false,
              note: 'foster意为“培养、促进”；work alongside robots体现“人机协作”而非单纯对抗的理念。'
            },
            {
              id: 't1-p4-s4',
              en: 'Online education can supplement the traditional kind.',
              segments: [
                { text: 'Online education can supplement the traditional kind.', role: 'main' }
              ],
              zh: '在线教育可以作为传统教育的补充。',
              isLongSentence: false,
              note: 'supplement意为“补充、增补”，the traditional kind指代前文的传统学校教育。'
            },
            {
              id: 't1-p4-s5',
              en: 'It could make extra training and instruction affordable.',
              segments: [
                { text: 'It could make extra training and instruction affordable.', role: 'main' }
              ],
              zh: '它能让额外的培训与指导变得令人负担得起。',
              isLongSentence: false,
              note: 'make+宾语+形容词作宾补。affordable意为“价格公道的、负担得起的”。'
            },
            {
              id: 't1-p4-s6',
              en: 'Professionals trying to acquire new skills will be able to do so without going into debt.',
              segments: [
                { text: 'Professionals ', role: 'main' },
                { text: 'trying to acquire new skills ', role: 'modifier' },
                { text: 'will be able to do so ', role: 'main' },
                { text: 'without going into debt.', role: 'modifier' }
              ],
              zh: '试图掌握新技能的职场专业人士将能够在不背负债务的情况下做到这一点。',
              isLongSentence: false,
              note: '现在分词短语trying to acquire new skills作后置定语修饰professionals；go into debt意为“陷入债务”。'
            }
          ]
        },
        {
          id: 't1-p5',
          label: '第五段',
          summary: '提出第二项对策：重振商业活力与鼓励新企业诞生',
          sentences: [
            {
              id: 't1-p5-s1',
              en: 'The challenge of coping with automation underlines the need for the U.S. to revive its fading business dynamism: Starting new companies must be made easier.',
              segments: [
                { text: 'The challenge of coping with automation ', role: 'main' },
                { text: 'underlines the need for the U.S. to revive its fading business dynamism', role: 'main' },
                { text: ': Starting new companies must be made easier.', role: 'main' }
              ],
              zh: '应对自动化的挑战凸显了美国重振日益衰退的商业活力的必要性：必须让创办新公司变得更加容易。',
              isLongSentence: false,
              note: 'underline作动词意为“强调、凸显”。冒号后直接点明重振商业活力的具体抓手。'
            },
            {
              id: 't1-p5-s2',
              en: 'In previous eras of drastic technological change, entrepreneurs smoothed the transition by dreaming up ways to combine labor and machines.',
              segments: [
                { text: 'In previous eras of drastic technological change, ', role: 'modifier' },
                { text: 'entrepreneurs smoothed the transition ', role: 'main' },
                { text: 'by dreaming up ways to combine labor and machines.', role: 'modifier' }
              ],
              zh: '在以往技术剧变的时代，企业家通过构想出将劳动力与机器结合的新方式，使转型过程更为平稳。',
              isLongSentence: false,
              note: 'smooth在此作动词，意为“使平顺、缓解”；dream up意为“构想出、发明出”。'
            },
            {
              id: 't1-p5-s3',
              en: 'The best uses of 3D printers and virtual reality haven\'t been invented yet.',
              segments: [
                { text: 'The best uses of 3D printers and virtual reality ', role: 'main' },
                { text: 'haven\'t been invented yet.', role: 'main' }
              ],
              zh: '3D打印机和虚拟现实的最佳用途尚未被发明出来。',
              isLongSentence: false,
              note: '以当下前沿技术为例，说明应用层面的创新空间依然巨大。'
            },
            {
              id: 't1-p5-s4',
              en: 'The U.S. needs the new companies that will invent them.',
              segments: [
                { text: 'The U.S. needs the new companies ', role: 'main' },
                { text: 'that will invent them.', role: 'clause' }
              ],
              zh: '美国需要那些能够发明出这些用途的新公司。',
              isLongSentence: false,
              note: 'them指代前句的the best uses，收束全段并呼应首句“创办新公司”。'
            }
          ]
        },
        {
          id: 't1-p6',
          label: '第六段',
          summary: '提出第三项对策：改革税收政策与扩大工资补贴',
          sentences: [
            {
              id: 't1-p6-s1',
              en: 'Finally, because automation threatens to widen the gap between capital income and labor income, taxes and the safety net will have to be rethought.',
              segments: [
                { text: 'Finally, ', role: 'connector' },
                { text: 'because automation threatens to widen the gap between capital income and labor income', role: 'clause' },
                { text: ', ', role: 'normal' },
                { text: 'taxes and the safety net will have to be rethought.', role: 'main' }
              ],
              zh: '最后，由于自动化有可能拉大资本收入与劳动收入之间的差距，税收制度和社会安全网也必须重新审视。',
              isLongSentence: false,
              note: 'threaten to do sth.在考研阅读中常不译为“威胁”，而译为“有可能导致（某种不利结果）”。safety net指“社会保障网”。'
            },
            {
              id: 't1-p6-s2',
              en: 'Taxes on low-wage labor need to be cut, and wage subsidies such as the earned income tax credit should be expanded: This would boost incomes, encourage work, reward companies for job creation, and reduce inequality.',
              segments: [
                { text: 'Taxes on low-wage labor need to be cut', role: 'main' },
                { text: ', and ', role: 'connector' },
                { text: 'wage subsidies such as the earned income tax credit should be expanded', role: 'main' },
                { text: ': This would boost incomes, encourage work, reward companies for job creation, and reduce inequality.', role: 'main' }
              ],
              zh: '针对低薪劳动力的税收需要削减，劳动所得税抵免等工资补贴则应当扩大：此举将提高收入、鼓励就业、激励企业创造岗位并缩小不平等。',
              isLongSentence: true,
              note: 'earned income tax credit（EITC）是美国一项针对中低收入在职家庭的税收抵免政策。',
              analysis: {
                patternName: '并列被动句与四连动宾排比',
                backboneEn: 'Taxes need to be cut, and wage subsidies should be expanded.',
                backboneZh: '税收需要削减，工资补贴应当扩大。',
                breakdown: [
                  { chunk: 'such as the earned income tax credit', roleLabel: '举例插入', explanation: '具体说明美国现有工资补贴的代表性制度。' },
                  { chunk: 'This would boost incomes, encourage work, reward companies for job creation, and reduce inequality', roleLabel: '结果排比', explanation: '冒号后用四个动宾结构集中展现减税与补贴的多重积极效应。' }
                ],
                translationTip: '将earned income tax credit准确译为“劳动所得税抵免”，四个并列动词短语保持四字格节奏更显流畅。',
                examPoint: '细节题常考减税与扩大补贴的预期结果，四项并列效应是高度集中的出题区。'
              }
            }
          ]
        },
        {
          id: 't1-p7',
          label: '第七段',
          summary: '总结全文：拒绝抵制技术，强调适应性政策不可或缺',
          sentences: [
            {
              id: 't1-p7-s1',
              en: 'Technology will improve society in ways big and small over the next few years, yet this will be little comfort to those who find their lives and careers upended by automation.',
              segments: [
                { text: 'Technology will improve society ', role: 'main' },
                { text: 'in ways big and small over the next few years', role: 'modifier' },
                { text: ', ', role: 'normal' },
                { text: 'yet ', role: 'connector' },
                { text: 'this will be little comfort to those ', role: 'main' },
                { text: 'who find their lives and careers upended by automation.', role: 'clause' }
              ],
              zh: '在未来几年里，技术将在大大小小的方面改善社会，但这对于那些生活和事业被自动化彻底颠覆的人而言，几乎算不上什么安慰。',
              isLongSentence: true,
              note: 'little表否定含义“几乎没有”。upend意为“颠覆、使陷入混乱”。',
              analysis: {
                patternName: 'yet转折复合句与find宾补结构',
                backboneEn: 'Technology will improve society, yet this will be little comfort to those.',
                backboneZh: '技术会改善社会，但这对此类人几乎没有安慰。',
                breakdown: [
                  { chunk: 'in ways big and small', roleLabel: '方式状语', explanation: '形象说明技术进步渗透至社会生活的方方面面。' },
                  { chunk: 'who find their lives and careers upended by automation', roleLabel: '定语从句', explanation: '修饰those；find+宾语+过去分词upended，表示“发现……被彻底颠覆”。' }
                ],
                translationTip: '把little comfort译为“几乎算不上什么安慰”，体现宏观进步与个体受损之间的落差。',
                examPoint: '作者在结尾仍保持双重视角，肯定技术却同情受损者，是态度题的典型落脚点。'
              }
            },
            {
              id: 't1-p7-s2',
              en: 'Destroying the machines that are coming for our jobs would be nuts.',
              segments: [
                { text: 'Destroying the machines ', role: 'main' },
                { text: 'that are coming for our jobs ', role: 'clause' },
                { text: 'would be nuts.', role: 'main' }
              ],
              zh: '摧毁那些抢走我们饭碗的机器无疑是疯了。',
              isLongSentence: false,
              note: '动名词短语Destroying...作主语。nuts为口语化形容词，意为“疯狂的、荒唐的”。'
            },
            {
              id: 't1-p7-s3',
              en: 'But policies to help workers adapt will be indispensable.',
              segments: [
                { text: 'But ', role: 'connector' },
                { text: 'policies to help workers adapt ', role: 'main' },
                { text: 'will be indispensable.', role: 'main' }
              ],
              zh: '但帮助劳动者适应变革的政策将不可或缺。',
              isLongSentence: false,
              note: '末句一锤定音，点明全文主旨：积极政策干预是应对自动化浪潮的必由之路。'
            }
          ]
        }
      ],
      vocab: [
        {
          id: '2018-t1-dismiss',
          word: 'dismiss',
          ipa: '/dɪsˈmɪs/',
          pos: '动词',
          meaning: '轻视，不予理会；解雇',
          contextNote: '在议论文中常指“驳回或轻视某种观点、可能性”',
          collocation: 'dismiss that possibility（否定那种可能性）'
        },
        {
          id: '2018-t1-disproportionately',
          word: 'disproportionately',
          ipa: '/ˌdɪsprəˈpɔːʃənətli/',
          pos: '副词',
          meaning: '不成比例地，过重地',
          contextNote: '常用来强调某一群体承受了超出其占比的冲击或红利',
          collocation: 'disproportionately squeezed（遭受过重挤压）'
        },
        {
          id: '2018-t1-alarmist',
          word: 'alarmist',
          ipa: '/əˈlɑːmɪst/',
          pos: '形容词',
          meaning: '危言耸听的，杞人忧天的',
          contextNote: '作者常用于自辩并非夸大风险',
          collocation: 'be alarmist（危言耸听）'
        },
        {
          id: '2018-t1-upheaval',
          word: 'upheaval',
          ipa: '/ʌpˈhiːvəl/',
          pos: '名词',
          meaning: '剧变，动荡',
          contextNote: '特指社会、经济或技术层面的根本性冲击',
          collocation: 'technological upheaval（技术剧变）'
        },
        {
          id: '2018-t1-displace',
          word: 'displace',
          ipa: '/dɪsˈpleɪs/',
          pos: '动词',
          meaning: '取代，排挤，使离职',
          contextNote: '考研科技就业类高频词，常与replace互换',
          collocation: 'be displaced by mechanized looms（被机械织布机取代）'
        },
        {
          id: '2018-t1-foster',
          word: 'foster',
          ipa: '/ˈfɒstə(r)/',
          pos: '动词',
          meaning: '培养，促进，助长',
          contextNote: '书面语高频词，相当于cultivate或promote',
          collocation: 'foster problem-solving skills（培养解决问题的能力）'
        },
        {
          id: '2018-t1-supplement',
          word: 'supplement',
          ipa: '/ˈsʌplɪment/',
          pos: '动词',
          meaning: '补充，增补',
          contextNote: '注意区分名词重音与动词语义，此处指在线教育作为补充',
          collocation: 'supplement the traditional kind（补充传统模式）'
        },
        {
          id: '2018-t1-dynamism',
          word: 'dynamism',
          ipa: '/ˈdaɪnəmɪzəm/',
          pos: '名词',
          meaning: '活力，动力',
          contextNote: '多用于描述经济或商业生态的创新与创业活跃度',
          collocation: 'business dynamism（商业活力）'
        },
        {
          id: '2018-t1-subsidy',
          word: 'subsidy',
          ipa: '/ˈsʌbsədi/',
          pos: '名词',
          meaning: '补贴，津贴',
          contextNote: '经济政策类高频核心词，复数为subsidies',
          collocation: 'wage subsidies（工资补贴）'
        },
        {
          id: '2018-t1-upend',
          word: 'upend',
          ipa: '/ʌpˈend/',
          pos: '动词',
          meaning: '颠覆，使倒转，扰乱',
          contextNote: '形容技术或危机对既有生活秩序造成的剧烈冲击',
          collocation: 'upend lives and careers（颠覆生活和事业）'
        },
        {
          id: '2018-t1-indispensable',
          word: 'indispensable',
          ipa: '/ˌɪndɪˈspensəbəl/',
          pos: '形容词',
          meaning: '不可或缺的，极其重要的',
          contextNote: '表达作者强烈肯定态度的压轴高频词',
          collocation: 'be indispensable（不可或缺）'
        }
      ]
    },
    {
      id: '2018-text-2',
      indexLabel: '第二篇',
      title: '年轻人的媒介素养与审慎分享',
      topicTag: '文化与媒体',
      sourceInfo: '结合哈佛大学、牛津大学、奈特基金会等多项调查，探讨美国年轻人对社交媒体信息真伪的辨别能力',
      overview: {
        mainIdea: '从多数美国年轻人反对特朗普过度使用推特这一现象出发，文章借助多项权威调查指出，在媒体信任度普遍下滑的背景下，“数字原住民”年轻一代正提升媒介素养，通过交叉核实信息与审慎转发来应对假新闻问题。',
        authorAttitude: '作者对年轻人在社交媒体时代展现出的批判性思维、核查意识及信息分享自律精神持明确赞赏与肯定态度（如skillful、active research、mental discipline）。',
        examTips: '全文以多项调查数据为骨架展开论证：第一段哈佛调查引出话题，第二段牛津与BuzzFeed揭示信任危机与假新闻泛滥，第三段奈特基金会提出“分布式信任”，第四段威斯康星大学指出政治参与提升，第五段巴纳研究强调“读者失误”与个人责任，第六段首尾呼应点题。注意区分各机构调查的具体结论，防止张冠李戴。',
        structureFlow: [
          { para: '第一段', label: '调查引出话题', detail: '哈佛调查显示超三分之二年轻美国人反对特朗普用推特直接发声，倾向经过过滤的新闻来源。' },
          { para: '第二段', label: '揭示信任危机', detail: '在民众对媒体普遍不信任且假新闻泛滥的当下，提升媒介素养已刻不容缓。' },
          { para: '第三段', label: '展现核查能力', detail: '奈特基金会调查表明数字原住民善用“分布式信任”，主动交叉比对多方观点。' },
          { para: '第四段', label: '衍生积极效应', detail: '威斯康星大学调查显示，年轻人依赖社交媒体反而促进了更高的政治参与度。' },
          { para: '第五段', label: '反思分享责任', detail: '巴纳调查指出假新闻主因常在于读者误解或夸大转发，强调个人在传播中的责任。' },
          { para: '第六段', label: '首尾呼应点题', detail: '总结年轻人批评总统过度发推所体现的思维纪律与审慎分享意识。' }
        ]
      },
      paragraphs: [
        {
          id: 't2-p1',
          label: '第一段',
          summary: '哈佛调查显示多数年轻人不赞成总统直接用推特发声',
          sentences: [
            {
              id: 't2-p1-s1',
              en: 'A new survey by Harvard University finds more than two-thirds of young Americans disapprove of President Trump\'s use of Twitter.',
              segments: [
                { text: 'A new survey by Harvard University finds ', role: 'main' },
                { text: 'more than two-thirds of young Americans disapprove of President Trump\'s use of Twitter.', role: 'clause' }
              ],
              zh: '哈佛大学的一项新调查发现，超过三分之二的美国年轻人不赞成特朗普总统使用推特。',
              isLongSentence: false,
              note: 'finds后为省略了that的宾语从句。disapprove of意为“反对、不赞成”。'
            },
            {
              id: 't2-p1-s2',
              en: 'The implication is that Millennials prefer news from the White House to be filtered through other sources, not a president\'s social media platform.',
              segments: [
                { text: 'The implication is ', role: 'main' },
                { text: 'that Millennials prefer news from the White House to be filtered through other sources, not a president\'s social media platform.', role: 'clause' }
              ],
              zh: '其言外之意是，千禧一代更希望来自白宫的新闻经过其他渠道筛选过滤，而不是直接来自总统的社交媒体平台。',
              isLongSentence: false,
              note: 'Millennials指千禧一代（通常指1980年代初至1990年代末出生人群）。filter意为“过滤、筛选”。'
            }
          ]
        },
        {
          id: 't2-p2',
          label: '第二段',
          summary: '说明媒体信任度下降与假新闻泛滥迫使人们提升媒介素养',
          sentences: [
            {
              id: 't2-p2-s1',
              en: 'Most Americans rely on social media to check daily headlines.',
              segments: [
                { text: 'Most Americans rely on social media ', role: 'main' },
                { text: 'to check daily headlines.', role: 'modifier' }
              ],
              zh: '大多数美国人依赖社交媒体查看每日头条新闻。',
              isLongSentence: false,
              note: 'rely on为高频短语“依赖”，headlines指新闻头条。'
            },
            {
              id: 't2-p2-s2',
              en: 'Yet as distrust has risen toward all media, people may be starting to beef up their media literacy skills.',
              segments: [
                { text: 'Yet ', role: 'connector' },
                { text: 'as distrust has risen toward all media', role: 'clause' },
                { text: ', ', role: 'normal' },
                { text: 'people may be starting to beef up their media literacy skills.', role: 'main' }
              ],
              zh: '然而，随着人们对所有媒体的不信任感上升，人们或许正开始强化自己的媒介素养技能。',
              isLongSentence: false,
              note: 'beef up为地道习语，意为“增强、强化”。media literacy指“媒介素养”。'
            },
            {
              id: 't2-p2-s3',
              en: 'Such a trend is badly needed.',
              segments: [
                { text: 'Such a trend is badly needed.', role: 'main' }
              ],
              zh: '这样的趋势十分必要。',
              isLongSentence: false,
              note: 'badly needed意为“迫切需要的”，badly在此加强程度。'
            },
            {
              id: 't2-p2-s4',
              en: 'During the 2016 presidential campaign, nearly a quarter of web content shared by Twitter users in the politically critical state of Michigan was fake news, according to the University of Oxford.',
              segments: [
                { text: 'During the 2016 presidential campaign, ', role: 'modifier' },
                { text: 'nearly a quarter of web content ', role: 'main' },
                { text: 'shared by Twitter users in the politically critical state of Michigan ', role: 'modifier' },
                { text: 'was fake news', role: 'main' },
                { text: ', ', role: 'normal' },
                { text: 'according to the University of Oxford.', role: 'modifier' }
              ],
              zh: '据牛津大学研究，在2016年总统竞选期间，政治关键州密歇根州的推特用户所分享的网络内容中，近四分之一是假新闻。',
              isLongSentence: true,
              note: '密歇根州是大选中的关键摇摆州。shared by...为过去分词短语作后置定语修饰web content。',
              analysis: {
                patternName: '过去分词长后置定语与消息来源倒置',
                backboneEn: 'Nearly a quarter of web content was fake news.',
                backboneZh: '近四分之一的网络内容是假新闻。',
                breakdown: [
                  { chunk: 'During the 2016 presidential campaign', roleLabel: '时间状语', explanation: '限定调查统计发生的大选周期。' },
                  { chunk: 'shared by Twitter users in the politically critical state of Michigan', roleLabel: '后置定语', explanation: '修饰web content，点明数据样本的平台和地域属性。' },
                  { chunk: 'according to the University of Oxford', roleLabel: '信息来源', explanation: '置于句末交代数据权威出处。' }
                ],
                translationTip: '按中文习惯先译时间与出处，再将长后置定语提前转化为“……的推特用户所分享的网络内容中”。',
                examPoint: '细节题常考比例（nearly a quarter即近25%）及涉及州名，切忌混淆牛津调查与BuzzFeed调查的数据。'
              }
            },
            {
              id: 't2-p2-s5',
              en: 'And a survey conducted for BuzzFeed News found 44 percent of Facebook users rarely or never trust news from the media giant.',
              segments: [
                { text: 'And ', role: 'connector' },
                { text: 'a survey ', role: 'main' },
                { text: 'conducted for BuzzFeed News ', role: 'modifier' },
                { text: 'found ', role: 'main' },
                { text: '44 percent of Facebook users rarely or never trust news from the media giant.', role: 'clause' }
              ],
              zh: '一项为BuzzFeed新闻网站进行的调查也发现，44%的脸书用户很少或从不信任这家媒体巨头上的新闻。',
              isLongSentence: false,
              note: 'the media giant回指Facebook。rarely or never trust强化了用户对单一平台的警惕。'
            }
          ]
        },
        {
          id: 't2-p3',
          label: '第三段',
          summary: '阐述年轻人如何利用“分布式信任”辨别网络真伪',
          sentences: [
            {
              id: 't2-p3-s1',
              en: 'Young people who are digital natives are indeed becoming more skillful at separating fact from fiction in cyberspace.',
              segments: [
                { text: 'Young people ', role: 'main' },
                { text: 'who are digital natives ', role: 'clause' },
                { text: 'are indeed becoming more skillful at separating fact from fiction in cyberspace.', role: 'main' }
              ],
              zh: '作为数字原住民的年轻人，在网络空间里辨别真伪的能力确实正变得越来越娴熟。',
              isLongSentence: false,
              note: 'digital natives指从小在数字环境中成长起来的一代人。separate fact from fiction意为“明辨真伪”。'
            },
            {
              id: 't2-p3-s2',
              en: 'A Knight Foundation focus-group survey of young people between ages 14 and 24 found they use "distributed trust" to verify stories.',
              segments: [
                { text: 'A Knight Foundation focus-group survey of young people between ages 14 and 24 found ', role: 'main' },
                { text: 'they use "distributed trust" to verify stories.', role: 'clause' }
              ],
              zh: '奈特基金会针对14至24岁年轻人开展的焦点小组调查发现，他们运用“分布式信任”来核实新闻报道。',
              isLongSentence: false,
              note: 'focus-group指焦点小组访谈。verify意为“核实、验证”，stories在新闻语境中指“报道”。'
            },
            {
              id: 't2-p3-s3',
              en: 'They cross-check sources and prefer news from different perspectives—especially those that are open about any bias.',
              segments: [
                { text: 'They cross-check sources and prefer news from different perspectives', role: 'main' },
                { text: '—especially those ', role: 'modifier' },
                { text: 'that are open about any bias.', role: 'clause' }
              ],
              zh: '他们会交叉核对信息来源，并倾向于阅读来自不同视角的新闻——尤其是那些坦诚自身立场的报道。',
              isLongSentence: false,
              note: 'cross-check意为“交叉核实”；be open about any bias意为“对潜在偏见坦诚公开”，体现透明性比伪装中立更易赢得信任。'
            },
            {
              id: 't2-p3-s4',
              en: '"Many young people assume a great deal of personal responsibility for educating themselves and actively seeking out opposing viewpoints," the survey concluded.',
              segments: [
                { text: '"Many young people assume a great deal of personal responsibility for educating themselves and actively seeking out opposing viewpoints," ', role: 'clause' },
                { text: 'the survey concluded.', role: 'main' }
              ],
              zh: '该调查总结道：“许多年轻人在自我教育和主动寻找对立观点方面承担起极大的个人责任。”',
              isLongSentence: false,
              note: 'assume responsibility for意为“承担……的责任”。seek out意为“刻意搜寻”。'
            }
          ]
        },
        {
          id: 't2-p4',
          label: '第四段',
          summary: '指出社交媒体依赖带来更高的政治参与度',
          sentences: [
            {
              id: 't2-p4-s1',
              en: 'Such active research can have another effect.',
              segments: [
                { text: 'Such active research can have another effect.', role: 'main' }
              ],
              zh: '这种主动查证还会带来另一个影响。',
              isLongSentence: false,
              note: '简洁的过渡段首句，引出另一积极结果。'
            },
            {
              id: 't2-p4-s2',
              en: 'A 2014 survey conducted in Australia, Britain, and the United States by the University of Wisconsin-Madison found that young people\'s reliance on social media led to greater political engagement.',
              segments: [
                { text: 'A 2014 survey ', role: 'main' },
                { text: 'conducted in Australia, Britain, and the United States by the University of Wisconsin-Madison ', role: 'modifier' },
                { text: 'found ', role: 'main' },
                { text: 'that young people\'s reliance on social media led to greater political engagement.', role: 'clause' }
              ],
              zh: '威斯康星大学麦迪逊分校2014年在澳大利亚、英国和美国开展的一项调查发现，年轻人对社交媒体的依赖带来了更高的政治参与度。',
              isLongSentence: true,
              note: 'engagement在此意为“参与度”，常与political、civic搭配。',
              analysis: {
                patternName: '过去分词定语与that宾语从句',
                backboneEn: 'A 2014 survey found that reliance led to greater political engagement.',
                backboneZh: '2014年的一项调查发现这种依赖带来了更高的政治参与度。',
                breakdown: [
                  { chunk: 'conducted in Australia, Britain, and the United States by the University of Wisconsin-Madison', roleLabel: '后置定语', explanation: '说明调查的时间、跨国地域与研究机构，凸显结论的普遍性。' },
                  { chunk: 'that young people\'s reliance on social media led to greater political engagement', roleLabel: '宾语从句', explanation: '揭示核心因果关系：依赖社交媒体促使年轻人更积极参与政治。' }
                ],
                translationTip: '把conducted引导的长定语移至survey前译为“某机构在三国开展的2014年调查”，句子骨架立刻清晰。',
                examPoint: '考生常易受刻板印象误导认为社交媒体导致政治冷漠，此处恰好相反，属于高频反常识考点。'
              }
            }
          ]
        },
        {
          id: 't2-p5',
          label: '第五段',
          summary: '揭示转发行为与读者误解是假新闻问题的症结',
          sentences: [
            {
              id: 't2-p5-s1',
              en: 'Social media allows users to experience news events more intimately and immediately while also permitting them to re-share news as a projection of their values and interests.',
              segments: [
                { text: 'Social media allows users to experience news events more intimately and immediately ', role: 'main' },
                { text: 'while also permitting them to re-share news as a projection of their values and interests.', role: 'clause' }
              ],
              zh: '社交媒体让用户能够更贴近、更即时地体验新闻事件，同时也允许他们将新闻再次分享出去，以此折射自己的价值观与兴趣。',
              isLongSentence: true,
              note: 'while在此表对比或并列“同时”。projection意为“投射、折射、体现”。',
              analysis: {
                patternName: 'allow...to结构与while分词并列',
                backboneEn: 'Social media allows users to experience news events while permitting them to re-share news.',
                backboneZh: '社交媒体让用户能体验新闻事件，同时允许他们再次分享。',
                breakdown: [
                  { chunk: 'more intimately and immediately', roleLabel: '方式状语', explanation: '修饰experience，体现社交媒体在贴近性与时效性上的优势。' },
                  { chunk: 'while also permitting them to re-share news', roleLabel: '并列状语', explanation: '补充社交媒体的二次传播属性。' },
                  { chunk: 'as a projection of their values and interests', roleLabel: '方式/身份状语', explanation: '说明用户转发行为往往带有自我表达与立场展示的目的。' }
                ],
                translationTip: 'as a projection of可灵活译为“以此折射/展现……”，比直译“作为……的投影”更流畅。',
                examPoint: '本句为后文“个人转发责任”做铺垫，projection在阅读中常考熟词僻义。'
              }
            },
            {
              id: 't2-p5-s2',
              en: 'This forces users to be more conscious of their role in passing along information.',
              segments: [
                { text: 'This forces users to be more conscious of their role ', role: 'main' },
                { text: 'in passing along information.', role: 'modifier' }
              ],
              zh: '这迫使用户更加意识到自己在传递信息过程中所扮演的角色。',
              isLongSentence: false,
              note: 'pass along意为“传递、转告”，相当于forward或share。'
            },
            {
              id: 't2-p5-s3',
              en: 'A survey by Barna research group found the top reason given by Americans for the fake news phenomenon is "reader error," more so than made-up stories or factual mistakes in reporting.',
              segments: [
                { text: 'A survey by Barna research group found ', role: 'main' },
                { text: 'the top reason ', role: 'clause' },
                { text: 'given by Americans for the fake news phenomenon ', role: 'modifier' },
                { text: 'is "reader error," ', role: 'clause' },
                { text: 'more so than made-up stories or factual mistakes in reporting.', role: 'modifier' }
              ],
              zh: '巴纳研究集团的一项调查发现，美国人认为假新闻现象的首要原因是“读者失误”，其比重甚至超过了捏造的故事或报道中的事实错误。',
              isLongSentence: true,
              note: 'more so than意为“比……更是如此”。made-up意为“编造的、虚构的”。',
              analysis: {
                patternName: '省略that的宾语从句与比较结构',
                backboneEn: 'A survey found the top reason is "reader error."',
                backboneZh: '一项调查发现首要原因是“读者失误”。',
                breakdown: [
                  { chunk: 'given by Americans for the fake news phenomenon', roleLabel: '后置定语', explanation: '修饰the top reason，交代归因主体与对象。' },
                  { chunk: 'more so than made-up stories or factual mistakes in reporting', roleLabel: '比较状语', explanation: '将“读者失误”与新闻生产端的两类问题对比，突出受众端因素更关键。' }
                ],
                translationTip: 'more so than可译为“其比重甚至超过了……”或“更甚于……”，清晰呈现主次关系。',
                examPoint: '巴纳研究将假新闻根源指向“读者端”，与常识归咎于媒体造假形成反差，是典型命题点。'
              }
            },
            {
              id: 't2-p5-s4',
              en: 'About a third say the problem of fake news lies in "misinterpretation or exaggeration of actual news" via social media.',
              segments: [
                { text: 'About a third say ', role: 'main' },
                { text: 'the problem of fake news lies in "misinterpretation or exaggeration of actual news" via social media.', role: 'clause' }
              ],
              zh: '约三分之一的人表示，假新闻问题在于人们通过社交媒体“误读或夸大了真实新闻”。',
              isLongSentence: false,
              note: 'lie in意为“在于”。misinterpretation意为“误解、曲解”，exaggeration意为“夸大”。'
            },
            {
              id: 't2-p5-s5',
              en: 'In other words, the choice to share news on social media may be the heart of the issue.',
              segments: [
                { text: 'In other words, ', role: 'connector' },
                { text: 'the choice to share news on social media may be the heart of the issue.', role: 'main' }
              ],
              zh: '换言之，在社交媒体上选择分享新闻这一行为，或许才是问题的核心所在。',
              isLongSentence: false,
              note: 'In other words引出作者对前文数据的提炼解释。the heart of the issue意为“问题的核心”。'
            },
            {
              id: 't2-p5-s6',
              en: '"This indicates there is a real personal responsibility in counteracting this problem," says Roxanne Stone, editor in chief at Barna Group.',
              segments: [
                { text: '"This indicates there is a real personal responsibility in counteracting this problem," ', role: 'clause' },
                { text: 'says Roxanne Stone, editor in chief at Barna Group.', role: 'main' }
              ],
              zh: '巴纳集团主编罗克珊表示：“这表明在应对这一问题时，确实存在个人责任。”',
              isLongSentence: false,
              note: 'counteract意为“抵消、对抗、遏制”。editor in chief意为“主编”。'
            }
          ]
        },
        {
          id: 't2-p6',
          label: '第六段',
          summary: '总结全文：呼应开头，肯定年轻人的思维自律与分享节制',
          sentences: [
            {
              id: 't2-p6-s1',
              en: 'So when young people are critical of an over-tweeting president, they reveal a mental discipline in thinking skills—and in their choices on when to share on social media.',
              segments: [
                { text: 'So ', role: 'connector' },
                { text: 'when young people are critical of an over-tweeting president', role: 'clause' },
                { text: ', ', role: 'normal' },
                { text: 'they reveal a mental discipline in thinking skills', role: 'main' },
                { text: '—and in their choices on when to share on social media.', role: 'modifier' }
              ],
              zh: '因此，当年轻人对一位过度发推的总统持批评态度时，他们展现出的是一种思维技能上的自律——以及在何时于社交媒体上进行分享方面的审慎抉择。',
              isLongSentence: false,
              note: '首尾呼应哈佛调查，a mental discipline指“思维纪律、心智自律”，高度赞扬年轻一代的媒介素质。'
            }
          ]
        }
      ],
      vocab: [
        {
          id: '2018-t2-disapprove',
          word: 'disapprove',
          ipa: '/ˌdɪsəˈpruːv/',
          pos: '动词',
          meaning: '不赞成，反对',
          contextNote: '表达否定态度的常用动词，常接介词of',
          collocation: 'disapprove of（不赞成）'
        },
        {
          id: '2018-t2-filter',
          word: 'filter',
          ipa: '/ˈfɪltə(r)/',
          pos: '动词',
          meaning: '过滤，筛选',
          contextNote: '在信息传播语境中指经由媒体机构把关核实',
          collocation: 'be filtered through other sources（经由其他渠道筛选）'
        },
        {
          id: '2018-t2-literacy',
          word: 'literacy',
          ipa: '/ˈlɪtərəsi/',
          pos: '名词',
          meaning: '素养，读写能力',
          contextNote: '与media、digital等词组合表示相应领域的辨识能力',
          collocation: 'media literacy skills（媒介素养技能）'
        },
        {
          id: '2018-t2-verify',
          word: 'verify',
          ipa: '/ˈverɪfaɪ/',
          pos: '动词',
          meaning: '核实，验证',
          contextNote: '新闻与科研类高频动词，指证实真伪',
          collocation: 'verify stories（核实新闻报道）'
        },
        {
          id: '2018-t2-perspective',
          word: 'perspective',
          ipa: '/pəˈspektɪv/',
          pos: '名词',
          meaning: '视角，观点',
          contextNote: '考研高频词，可与viewpoint、angle互换',
          collocation: 'from different perspectives（从不同视角）'
        },
        {
          id: '2018-t2-bias',
          word: 'bias',
          ipa: '/ˈbaɪəs/',
          pos: '名词',
          meaning: '偏见，倾向性',
          contextNote: '媒体与社会类高频词，形容词为biased',
          collocation: 'be open about any bias（坦诚任何立场倾向）'
        },
        {
          id: '2018-t2-engagement',
          word: 'engagement',
          ipa: '/ɪnˈɡeɪdʒmənt/',
          pos: '名词',
          meaning: '参与度，投入',
          contextNote: '熟词僻义重点，社会学语境多不指“订婚”而指积极参与',
          collocation: 'political engagement（政治参与）'
        },
        {
          id: '2018-t2-projection',
          word: 'projection',
          ipa: '/prəˈdʒekʃən/',
          pos: '名词',
          meaning: '折射，投射；预测',
          contextNote: '本文指价值观与兴趣在转发行为中的映射',
          collocation: 'a projection of their values（价值观的折射）'
        },
        {
          id: '2018-t2-exaggeration',
          word: 'exaggeration',
          ipa: '/ɪɡˌzædʒəˈreɪʃən/',
          pos: '名词',
          meaning: '夸大，夸张',
          contextNote: '对应动词exaggerate，常用于描述失实传播',
          collocation: 'exaggeration of actual news（对真实新闻的夸大）'
        },
        {
          id: '2018-t2-counteract',
          word: 'counteract',
          ipa: '/ˌkaʊntərˈækt/',
          pos: '动词',
          meaning: '抵消，遏制，对抗',
          contextNote: '比against更书面，常用于应对负面问题',
          collocation: 'counteract this problem（遏制这一问题）'
        },
        {
          id: '2018-t2-discipline',
          word: 'discipline',
          ipa: '/ˈdɪsəplɪn/',
          pos: '名词',
          meaning: '自律，纪律；学科',
          contextNote: '本文用a mental discipline赞许年轻人的理性克制',
          collocation: 'a mental discipline（思维自律）'
        }
      ]
    },
    {
      id: '2018-text-3',
      indexLabel: '第三篇',
      title: 'NHS与DeepMind数据交易背后的垄断隐忧',
      topicTag: '科技与伦理',
      sourceInfo: '聚焦英国国家医疗服务体系（NHS）向DeepMind移交160万份患者记录事件，剖析隐私法局限与数字封建主义风险',
      overview: {
        mainIdea: '围绕NHS与人工智能企业DeepMind的数据合作争议，文章指出英国信息专员仅从隐私保护角度问责NHS远远不够；真正的隐患在于数据聚合后的价值归属与科技巨头借助公共资源形成私人垄断，长此以往恐导致“数字封建主义”。',
        authorAttitude: '作者对双方“初衷良善”予以客观承认，但对现有隐私法框架能否遏制科技巨头表示质疑（slightly maladapted），对私人企业垄断公共数据算法表达深切忧虑，并认为信息专员的报告只是一个值得欢迎的开端。',
        examTips: '全文思维层层递进：由具体事件（第一段）→超越隐私视角（第二段）→揭示监控经济的数据价值机制（第三段）→警示私人垄断与数字封建主义（第四段）。重点关注强调句it is processing and aggregation...以及“big data之于big pharma”的类比推理题。',
        structureFlow: [
          { para: '第一段', label: '交代争议背景', detail: '客观指出NHS与DeepMind初衷皆好，但信息专员仍就160万患者数据移交案严厉批评NHS。' },
          { para: '第二段', label: '跳出隐私框架', detail: '指出隐私并非最重要角度，现有法律将“控制”与“处理”割裂，忽视了数据加工聚合才是价值来源。' },
          { para: '第三段', label: '剖析价值归属', detail: '点明核心问题是“谁应受益于数据分析”，指出隐私法基于个体受损的逻辑无法匹配监控经济。' },
          { para: '第四段', label: '警示数字垄断', detail: '借制药巨头类比大数据巨头，警告公共资源孕育私人垄断将招致数字封建主义，呼吁长期抗争。' }
        ]
      },
      paragraphs: [
        {
          id: 't3-p1',
          label: '第一段',
          summary: '交代NHS向DeepMind移交患者数据及遭到批评的背景',
          sentences: [
            {
              id: 't3-p1-s1',
              en: 'Any fair-minded assessment of the dangers of the deal between Britain\'s National Health Service (NHS) and DeepMind must start by acknowledging that both sides mean well.',
              segments: [
                { text: 'Any fair-minded assessment of the dangers of the deal between Britain\'s National Health Service (NHS) and DeepMind ', role: 'main' },
                { text: 'must start by acknowledging ', role: 'main' },
                { text: 'that both sides mean well.', role: 'clause' }
              ],
              zh: '对于英国国家医疗服务体系（NHS）与DeepMind之间这笔交易的风险，任何公正客观的评估都必须首先承认：双方的初衷都是好的。',
              isLongSentence: false,
              note: 'fair-minded意为“公正的、不带偏见的”；mean well意为“本意良好、出发点是好的”。'
            },
            {
              id: 't3-p1-s2',
              en: 'DeepMind is one of the leading artificial intelligence (AI) companies in the world.',
              segments: [
                { text: 'DeepMind is one of the leading artificial intelligence (AI) companies in the world.', role: 'main' }
              ],
              zh: 'DeepMind是全球领先的人工智能公司之一。',
              isLongSentence: false,
              note: '简要交代合作方的行业地位。'
            },
            {
              id: 't3-p1-s3',
              en: 'The potential of this work applied to healthcare is very great, but it could also lead to further concentration of power in the tech giants.',
              segments: [
                { text: 'The potential of this work ', role: 'main' },
                { text: 'applied to healthcare ', role: 'modifier' },
                { text: 'is very great', role: 'main' },
                { text: ', ', role: 'normal' },
                { text: 'but ', role: 'connector' },
                { text: 'it could also lead to further concentration of power in the tech giants.', role: 'main' }
              ],
              zh: '这项技术应用于医疗领域的潜力十分巨大，但也可能导致权力进一步集中在科技巨头手中。',
              isLongSentence: false,
              note: 'but转折揭示全文核心担忧：concentration of power（权力集中）。'
            },
            {
              id: 't3-p1-s4',
              en: 'It is against that background that the information commissioner, Elizabeth Denham, has issued her damning verdict against the Royal Free Hospital trust under the NHS, which handed over to DeepMind the records of 1.6 million patients in 2015 on the basis of a vague agreement which took far too little account of the patients\' rights and their expectations of privacy.',
              segments: [
                { text: 'It is against that background that ', role: 'connector' },
                { text: 'the information commissioner, Elizabeth Denham, has issued her damning verdict against the Royal Free Hospital trust under the NHS', role: 'main' },
                { text: ', ', role: 'normal' },
                { text: 'which handed over to DeepMind the records of 1.6 million patients in 2015 ', role: 'clause' },
                { text: 'on the basis of a vague agreement ', role: 'modifier' },
                { text: 'which took far too little account of the patients\' rights and their expectations of privacy.', role: 'clause' }
              ],
              zh: '正是在这一背景下，信息专员伊丽莎白针对NHS旗下的皇家自由医院信托基金发布了严厉的谴责裁决；该机构在2015年仅凭一份含糊不清的协议，就将160万份患者记录移交给了DeepMind，而该协议几乎没有充分考虑患者的权利和隐私预期。',
              isLongSentence: true,
              note: '全篇最长句，包含强调句+双层which定语从句。damning意为“严厉指责的、毁灭性的”，verdict指“裁决、结论”。',
              analysis: {
                patternName: '强调句嵌套双层定语从句',
                backboneEn: 'Elizabeth Denham has issued her damning verdict against the Royal Free Hospital trust.',
                backboneZh: '伊丽莎白对皇家自由医院信托基金发布了严厉的裁决。',
                breakdown: [
                  { chunk: 'It is against that background that...', roleLabel: '强调句框架', explanation: '强调信息专员作出裁决的时代与行业背景。' },
                  { chunk: 'which handed over to DeepMind the records of 1.6 million patients in 2015', roleLabel: '非限制性定语从句', explanation: '修饰the Royal Free Hospital trust，交代违规核心事实；宾语the records...因较长后置。' },
                  { chunk: 'which took far too little account of the patients\' rights and their expectations of privacy', roleLabel: '嵌套定语从句', explanation: '修饰a vague agreement，揭示协议存在严重缺陷。' }
                ],
                translationTip: '按时间与逻辑顺译，在“裁决”后用分号断开，再独立译出该医院移交数据及协议缺陷的经过，避免一句到底。',
                examPoint: 'take little account of意为“几乎不考虑”，注意far too加强否定意味，是判断裁决严厉原因的直接依据。'
              }
            }
          ]
        },
        {
          id: 't3-p2',
          label: '第二段',
          summary: '指出隐私并非唯一核心，现有法律忽视了数据聚合的价值',
          sentences: [
            {
              id: 't3-p2-s1',
              en: 'DeepMind has almost apologized.',
              segments: [
                { text: 'DeepMind has almost apologized.', role: 'main' }
              ],
              zh: 'DeepMind几乎已经道歉了。',
              isLongSentence: false,
              note: 'almost一词微妙地带有克制的讽刺意味，暗示其道歉并不彻底。'
            },
            {
              id: 't3-p2-s2',
              en: 'The NHS trust has mended its ways.',
              segments: [
                { text: 'The NHS trust has mended its ways.', role: 'main' }
              ],
              zh: '该NHS信托基金也已改过自新。',
              isLongSentence: false,
              note: 'mend one\'s ways为习语，意为“改正错误、改进做法”。'
            },
            {
              id: 't3-p2-s3',
              en: 'Further arrangements—and there may be many—between the NHS and DeepMind will be carefully scrutinised to ensure that all necessary permissions have been asked of patients and all unnecessary data has been cleaned.',
              segments: [
                { text: 'Further arrangements', role: 'main' },
                { text: '—and there may be many—', role: 'modifier' },
                { text: 'between the NHS and DeepMind will be carefully scrutinised ', role: 'main' },
                { text: 'to ensure ', role: 'modifier' },
                { text: 'that all necessary permissions have been asked of patients and all unnecessary data has been cleaned.', role: 'clause' }
              ],
              zh: 'NHS与DeepMind之间未来的合作安排——而且可能还有许多——都将受到严格审查，以确保已向患者征得所有必要许可，并已清理所有不必要的数据。',
              isLongSentence: true,
              note: 'scrutinised为英式拼写，美式为scrutinized，意为“仔细审查”。',
              analysis: {
                patternName: '插入语破折号与并列宾语从句',
                backboneEn: 'Further arrangements will be carefully scrutinised to ensure that...',
                backboneZh: '未来的安排都将受到严格审查以确保……',
                breakdown: [
                  { chunk: '—and there may be many—', roleLabel: '破折号插入语', explanation: '提示双方未来的数据合作规模可能很大。' },
                  { chunk: 'that all necessary permissions have been asked of patients and all unnecessary data has been cleaned', roleLabel: '并列宾语从句', explanation: '说明严格审查的两项核心合规要求。' }
                ],
                translationTip: 'ask permission of sb.意为“向某人征得许可”，被动语态译为中文时省略施动者更自然。',
                examPoint: '作者先承认整改措施已启动，为后文转折提出更深层担忧做好铺垫。'
              }
            },
            {
              id: 't3-p2-s4',
              en: 'There are lessons about informed patient consent to learn.',
              segments: [
                { text: 'There are lessons about informed patient consent to learn.', role: 'main' }
              ],
              zh: '在患者知情同意方面，确实有教训需要汲取。',
              isLongSentence: false,
              note: 'informed consent是医学与伦理领域专有词“知情同意”。'
            },
            {
              id: 't3-p2-s5',
              en: 'But privacy is not the only angle in this case and not even the most important.',
              segments: [
                { text: 'But ', role: 'connector' },
                { text: 'privacy is not the only angle in this case and not even the most important.', role: 'main' }
              ],
              zh: '但隐私并非此案的唯一视角，甚至不是最重要的视角。',
              isLongSentence: false,
              note: '转折开启全文核心论点，引导读者跳出单一隐私视角。'
            },
            {
              id: 't3-p2-s6',
              en: 'Ms Denham chose to concentrate the blame on the NHS trust, since under existing law it "controlled" the data and DeepMind merely "processed" it.',
              segments: [
                { text: 'Ms Denham chose to concentrate the blame on the NHS trust', role: 'main' },
                { text: ', ', role: 'normal' },
                { text: 'since under existing law it "controlled" the data and DeepMind merely "processed" it.', role: 'clause' }
              ],
              zh: '丹纳姆女士选择将责任集中归咎于NHS信托基金，因为按照现行法律，它“控制”了数据，而DeepMind只是“处理”了数据。',
              isLongSentence: false,
              note: '引号标示法律术语的僵化界定，为下句批评埋下伏笔。'
            },
            {
              id: 't3-p2-s7',
              en: 'But this distinction misses the point that it is processing and aggregation, not the mere possession of bits, that gives the data value.',
              segments: [
                { text: 'But ', role: 'connector' },
                { text: 'this distinction misses the point ', role: 'main' },
                { text: 'that it is processing and aggregation, not the mere possession of bits, that gives the data value.', role: 'clause' }
              ],
              zh: '但这种区分忽略了关键所在：赋予数据价值的正是加工与聚合本身，而非单纯拥有这些二进制比特。',
              isLongSentence: true,
              note: 'miss the point意为“没有抓住重点”。that引导同位语从句解释the point，其内部嵌套it is...that...强调句。',
              analysis: {
                patternName: '同位语从句嵌套强调句',
                backboneEn: 'This distinction misses the point.',
                backboneZh: '这种区分忽略了关键所在。',
                breakdown: [
                  { chunk: 'it is processing and aggregation', roleLabel: '强调句核心', explanation: '突出赋予数据价值的真正来源在于加工与聚合（aggregation）。' },
                  { chunk: 'not the mere possession of bits, that gives the data value', roleLabel: '对比与强调句尾', explanation: '与前文形成鲜明对比，否定单纯占有原始比特数据本身就能产生价值。' }
                ],
                translationTip: '用冒号引出强调句内容，将not the mere possession of bits顺译为“而非单纯拥有这些比特数据”，语气铿锵有力。',
                examPoint: '本句为全文理论基石，直接解释了为何仅仅问责“数据控制方”远远不够。'
              }
            }
          ]
        },
        {
          id: 't3-p3',
          label: '第三段',
          summary: '揭示监控经济运作逻辑：个体数据只有海量汇集才产生价值',
          sentences: [
            {
              id: 't3-p3-s1',
              en: 'The great question is who should benefit from the analysis of all the data that our lives now generate.',
              segments: [
                { text: 'The great question is ', role: 'main' },
                { text: 'who should benefit from the analysis of all the data ', role: 'clause' },
                { text: 'that our lives now generate.', role: 'clause' }
              ],
              zh: '最重大的问题在于：谁应当从对我们日常生活所产生的所有数据的分析中获益。',
              isLongSentence: false,
              note: '表语从句中嵌套定语从句，直击数据利益分配的本质问题。'
            },
            {
              id: 't3-p3-s2',
              en: 'Privacy law builds on the concept of damage to an individual from identifiable knowledge about them.',
              segments: [
                { text: 'Privacy law builds on the concept of damage to an individual ', role: 'main' },
                { text: 'from identifiable knowledge about them.', role: 'modifier' }
              ],
              zh: '隐私法建立在这样一种理念之上：关于某人的可识别信息可能会对该个体造成损害。',
              isLongSentence: false,
              note: 'identifiable意为“可识别的”，揭示传统隐私法的个人主义局限。'
            },
            {
              id: 't3-p3-s3',
              en: 'That misses the way the surveillance economy works.',
              segments: [
                { text: 'That misses the way ', role: 'main' },
                { text: 'the surveillance economy works.', role: 'clause' }
              ],
              zh: '但这忽略了监控经济的运作方式。',
              isLongSentence: false,
              note: 'the surveillance economy指“监控经济/数据追踪经济”，是数字时代批评科技巨头的核心概念。'
            },
            {
              id: 't3-p3-s4',
              en: 'The data of an individual there gains its value only when it is compared with the data of countless millions more.',
              segments: [
                { text: 'The data of an individual there gains its value ', role: 'main' },
                { text: 'only when it is compared with the data of countless millions more.', role: 'clause' }
              ],
              zh: '在那里，个体数据只有在与数百万其他人的数据进行比对时，才能获得其价值。',
              isLongSentence: false,
              note: 'there回指the surveillance economy。only when强调大规模数据聚合的决定性作用。'
            }
          ]
        },
        {
          id: 't3-p4',
          label: '第四段',
          summary: '警示公共资源滋养私人垄断，呼吁防范数字封建主义',
          sentences: [
            {
              id: 't3-p4-s1',
              en: 'The use of privacy law to curb the tech giants in this instance feels slightly maladapted.',
              segments: [
                { text: 'The use of privacy law to curb the tech giants in this instance ', role: 'main' },
                { text: 'feels slightly maladapted.', role: 'main' }
              ],
              zh: '在此案例中，动用隐私法来遏制科技巨头显得有些水土不服。',
              isLongSentence: false,
              note: 'curb意为“遏制、约束”；maladapted意为“不适应的、不恰当的”。'
            },
            {
              id: 't3-p4-s2',
              en: 'This practice does not address the real worry.',
              segments: [
                { text: 'This practice does not address the real worry.', role: 'main' }
              ],
              zh: '这种做法并未解决真正的隐忧。',
              isLongSentence: false,
              note: 'address作动词意为“处理、解决”，常与problem、concern、worry搭配。'
            },
            {
              id: 't3-p4-s3',
              en: 'It is not enough to say that the algorithms DeepMind develops will benefit patients and save lives.',
              segments: [
                { text: 'It is not enough to say ', role: 'main' },
                { text: 'that the algorithms DeepMind develops will benefit patients and save lives.', role: 'clause' }
              ],
              zh: '仅仅说DeepMind开发的算法将造福患者、拯救生命，是远远不够的。',
              isLongSentence: false,
              note: 'It为形式主语，真正主语为to say...不定式短语。'
            },
            {
              id: 't3-p4-s4',
              en: 'What matters is that they will belong to a private monopoly which developed them using public resources.',
              segments: [
                { text: 'What matters is ', role: 'main' },
                { text: 'that they will belong to a private monopoly ', role: 'clause' },
                { text: 'which developed them using public resources.', role: 'clause' }
              ],
              zh: '真正重要的是，这些算法将归属于一家利用公共资源开发出它们的私人垄断企业。',
              isLongSentence: false,
              note: '主语从句What matters引出全文最核心的价值判断：公共资源成果私有化。'
            },
            {
              id: 't3-p4-s5',
              en: 'If software promises to save lives on the scale that drugs now can, big data may be expected to behave as big pharma has done.',
              segments: [
                { text: 'If software promises to save lives on the scale ', role: 'clause' },
                { text: 'that drugs now can', role: 'clause' },
                { text: ', ', role: 'normal' },
                { text: 'big data may be expected to behave ', role: 'main' },
                { text: 'as big pharma has done.', role: 'clause' }
              ],
              zh: '如果软件有望像如今的药物那样大规模拯救生命，那么我们完全可以预料，大数据巨头也会像大型制药公司那样行事。',
              isLongSentence: true,
              note: 'big pharma指“大型制药巨头”，隐喻其高定价、专利壁垒与逐利本质。',
              analysis: {
                patternName: '条件状语从句与类比推理',
                backboneEn: 'Big data may be expected to behave as big pharma has done.',
                backboneZh: '大数据巨头预计会像大型制药巨头那样行事。',
                breakdown: [
                  { chunk: 'If software promises to save lives on the scale that drugs now can', roleLabel: '条件从句', explanation: '设定软件医疗价值堪比药品的前提。' },
                  { chunk: 'as big pharma has done', roleLabel: '方式状语从句', explanation: '借制药行业逐利垄断的历史经验类比推测大数据企业的未来行为。' }
                ],
                translationTip: '将on the scale that drugs now can意译为“像如今的药物那样大规模”，更符合中文逻辑。',
                examPoint: '类比big data与big pharma是第四段最高频命题点，考题常问作者借此暗示大数据企业可能追求垄断暴利。'
              }
            },
            {
              id: 't3-p4-s6',
              en: 'We are still at the beginning of this revolution and small choices now may turn out to have gigantic consequences later.',
              segments: [
                { text: 'We are still at the beginning of this revolution ', role: 'main' },
                { text: 'and ', role: 'connector' },
                { text: 'small choices now may turn out to have gigantic consequences later.', role: 'main' }
              ],
              zh: '我们仍处在这场变革的开端，当下看似微小的抉择日后可能会产生巨大的后果。',
              isLongSentence: false,
              note: 'gigantic意为“巨大的、庞大的”，强调当下制度选择的深远影响。'
            },
            {
              id: 't3-p4-s7',
              en: 'A long struggle will be needed to avoid a future of digital feudalism.',
              segments: [
                { text: 'A long struggle will be needed ', role: 'main' },
                { text: 'to avoid a future of digital feudalism.', role: 'modifier' }
              ],
              zh: '要避免滑向数字封建主义的未来，尚需一场长期的斗争。',
              isLongSentence: false,
              note: 'digital feudalism指“数字封建主义”，形象比喻少数科技巨头独占数据领地、公众沦为附庸的失衡格局。'
            },
            {
              id: 't3-p4-s8',
              en: 'Ms Denham\'s report is a welcome start.',
              segments: [
                { text: 'Ms Denham\'s report is a welcome start.', role: 'main' }
              ],
              zh: '丹纳姆女士的报告是一个值得欢迎的开端。',
              isLongSentence: false,
              note: '尾句简洁收束，体现作者对这份报告既肯定其起步意义、又认为任重道远的平衡态度。'
            }
          ]
        }
      ],
      vocab: [
        {
          id: '2018-t3-fair-minded',
          word: 'fair-minded',
          ipa: '/ˌfeəˈmaɪndɪd/',
          pos: '形容词',
          meaning: '公正的，客观的',
          contextNote: '表达理性和不偏不倚的评价立场',
          collocation: 'fair-minded assessment（公正评估）'
        },
        {
          id: '2018-t3-damning',
          word: 'damning',
          ipa: '/ˈdæmɪŋ/',
          pos: '形容词',
          meaning: '严厉谴责的，毁灭性的',
          contextNote: '常修饰verdict、report、criticism等词',
          collocation: 'damning verdict（严厉裁决）'
        },
        {
          id: '2018-t3-vague',
          word: 'vague',
          ipa: '/veɪɡ/',
          pos: '形容词',
          meaning: '模糊的，含糊不清的',
          contextNote: '常用来批评法律条文或协议不够明确',
          collocation: 'a vague agreement（含糊不清的协议）'
        },
        {
          id: '2018-t3-scrutinise',
          word: 'scrutinise',
          ipa: '/ˈskruːtənaɪz/',
          pos: '动词',
          meaning: '仔细审查，详察',
          contextNote: '英式拼写，美式为scrutinize，高频监管类词汇',
          collocation: 'be carefully scrutinised（受到严格审查）'
        },
        {
          id: '2018-t3-consent',
          word: 'consent',
          ipa: '/kənˈsent/',
          pos: '名词',
          meaning: '同意，准许',
          contextNote: '医疗与隐私法律核心高频词',
          collocation: 'informed patient consent（患者知情同意）'
        },
        {
          id: '2018-t3-aggregation',
          word: 'aggregation',
          ipa: '/ˌæɡrɪˈɡeɪʃən/',
          pos: '名词',
          meaning: '聚合，汇聚，汇总',
          contextNote: '大数据语境核心词，指海量零散数据的整合',
          collocation: 'processing and aggregation（加工与聚合）'
        },
        {
          id: '2018-t3-surveillance',
          word: 'surveillance',
          ipa: '/sɜːˈveɪləns/',
          pos: '名词',
          meaning: '监控，监视',
          contextNote: '科技伦理高频词，指持续的数据追踪与观察',
          collocation: 'the surveillance economy（监控经济）'
        },
        {
          id: '2018-t3-curb',
          word: 'curb',
          ipa: '/kɜːb/',
          pos: '动词',
          meaning: '遏制，约束，控制',
          contextNote: '常用于政府监管限制巨头或不良趋势',
          collocation: 'curb the tech giants（约束科技巨头）'
        },
        {
          id: '2018-t3-maladapted',
          word: 'maladapted',
          ipa: '/ˌmæləˈdæptɪd/',
          pos: '形容词',
          meaning: '不适应的，不相称的',
          contextNote: '前缀mal-表示“坏、不当”，指制度滞后于现实',
          collocation: 'feel slightly maladapted（显得有些不合时宜）'
        },
        {
          id: '2018-t3-monopoly',
          word: 'monopoly',
          ipa: '/məˈnɒpəli/',
          pos: '名词',
          meaning: '垄断，垄断企业',
          contextNote: '反垄断与数字经济类核心关键词',
          collocation: 'a private monopoly（私人垄断企业）'
        },
        {
          id: '2018-t3-feudalism',
          word: 'feudalism',
          ipa: '/ˈfjuːdəlɪzəm/',
          pos: '名词',
          meaning: '封建主义，封建制度',
          contextNote: '本文用作隐喻，警示科技巨头对数据资源的独占',
          collocation: 'digital feudalism（数字封建主义）'
        }
      ]
    },
    {
      id: '2018-text-4',
      indexLabel: '第四篇',
      title: '美国邮政改革法案的妥协与局限',
      topicTag: '经济与政治',
      sourceInfo: '剖析美国邮政局（USPS）连年巨亏与僵化体制的根源，评述众议院改革法案的治标不治本',
      overview: {
        mainIdea: '美国邮政局受困于技术变革与监管僵化，加上利益集团阻挠而连年亏损；尽管国会众议院正推进一项预计五年节省286亿美元的救市法案，但该法案避开了集体谈判与取消周六送信等深层改革，仅仅是防止短期崩盘的最低限度权宜之计。',
        authorAttitude: '作者对最新改革法案持明确批评与怀疑态度，认为立法者只是害怕短期政治尴尬（frightened about a politically embarrassing short-term collapse），并未真正着手将邮政系统转型为适应21世纪的现代机构（not comprehensive reform）。',
        examTips: '全文脉络极其清晰：第一段交代亏损数据与双重挤压根源，第二段剖析利益集团阻碍改革，第三段介绍众议院救市法案内容，第四段犀利揭露法案两大致命遗漏（集体谈判与取消周六送信）。注意熟词僻义bleed red ink、bread-and-butter、afloat及bare minimum。',
        structureFlow: [
          { para: '第一段', label: '揭示巨亏根源', detail: '列举亏损与债务数据，指出USPS受技术变革需求萎缩与僵化监管的双重挤压。' },
          { para: '第二段', label: '点明改革阻力', detail: '工会与贺卡商等利益集团向国会施压维持现状，导致改革屡屡搁浅、现代化被迫推迟。' },
          { para: '第三段', label: '介绍折中方案', detail: '众议院法案拟通过每封信涨价一美分及将退休人员转入联邦医保，五年节省286亿美元。' },
          { para: '第四段', label: '批评审慎局限', detail: '批判法案避开集体谈判与取消周六送信两大核心议题，只是防崩盘的最低限度止血措施。' }
        ]
      },
      paragraphs: [
        {
          id: 't4-p1',
          label: '第一段',
          summary: '交代美国邮政局严重亏损现状及技术与监管的双重挤压',
          sentences: [
            {
              id: 't4-p1-s1',
              en: 'The U.S. Postal Service (USPS) continues to bleed red ink.',
              segments: [
                { text: 'The U.S. Postal Service (USPS) continues to bleed red ink.', role: 'main' }
              ],
              zh: '美国邮政局（USPS）仍在持续严重亏损。',
              isLongSentence: false,
              note: 'bleed red ink是财经新闻形象习语，因账本赤字用红墨水记录，故指“持续大幅亏损”。'
            },
            {
              id: 't4-p1-s2',
              en: 'It reported a net loss of $5.6 billion for fiscal 2016, the 10th straight year its expenses have exceeded revenue.',
              segments: [
                { text: 'It reported a net loss of $5.6 billion for fiscal 2016', role: 'main' },
                { text: ', ', role: 'normal' },
                { text: 'the 10th straight year ', role: 'modifier' },
                { text: 'its expenses have exceeded revenue.', role: 'clause' }
              ],
              zh: '它公布2016财年净亏损56亿美元，这已是其支出连续第10年超过收入。',
              isLongSentence: false,
              note: 'straight在此意为“连续的”，相当于consecutive。exceed revenue意为“超出收入”。'
            },
            {
              id: 't4-p1-s3',
              en: 'Meanwhile, it has more than $120 billion in unfunded liabilities, mostly for employee health and retirement costs.',
              segments: [
                { text: 'Meanwhile, ', role: 'connector' },
                { text: 'it has more than $120 billion in unfunded liabilities', role: 'main' },
                { text: ', ', role: 'normal' },
                { text: 'mostly for employee health and retirement costs.', role: 'modifier' }
              ],
              zh: '与此同时，它还背负着超过1200亿美元的未备资金负债，主要用于员工医疗和退休成本。',
              isLongSentence: false,
              note: 'unfunded liabilities是财务专有词，指尚未留出相应资金储备的未来负债。'
            },
            {
              id: 't4-p1-s4',
              en: 'There are many reasons this formerly stable federal institution finds itself on the verge of bankruptcy.',
              segments: [
                { text: 'There are many reasons ', role: 'main' },
                { text: 'this formerly stable federal institution finds itself on the verge of bankruptcy.', role: 'clause' }
              ],
              zh: '这家昔日稳健的联邦机构之所以发现自己正处于破产边缘，原因是多方面的。',
              isLongSentence: false,
              note: 'on the verge of意为“濒临……边缘”。reasons后省略了关系副词why。'
            },
            {
              id: 't4-p1-s5',
              en: 'Fundamentally, the USPS is in a historic squeeze between technological change that has permanently decreased demand for its bread-and-butter product, first-class mail, and a regulatory structure that denies management the flexibility to adjust its operations to the new reality.',
              segments: [
                { text: 'Fundamentally, ', role: 'connector' },
                { text: 'the USPS is in a historic squeeze ', role: 'main' },
                { text: 'between technological change ', role: 'modifier' },
                { text: 'that has permanently decreased demand for its bread-and-butter product, first-class mail', role: 'clause' },
                { text: ', and a regulatory structure ', role: 'modifier' },
                { text: 'that denies management the flexibility to adjust its operations to the new reality.', role: 'clause' }
              ],
              zh: '从根本上讲，美国邮政局正陷入一场历史性的双重挤压之中：一方面，技术变革永久性地削弱了市场对其核心支柱产品——普通信件——的需求；另一方面，僵化的监管体制剥夺了管理层根据新现实调整运营的灵活性。',
              isLongSentence: true,
              note: 'bread-and-butter意为“赖以生存的、核心支柱的”；first-class mail指常规普通邮件。between...and...构建清晰的二元归因。',
              analysis: {
                patternName: 'between...and...并列结构与双定语从句',
                backboneEn: 'The USPS is in a historic squeeze between technological change and a regulatory structure.',
                backboneZh: '美国邮政局正处于技术变革与监管体制之间的历史性挤压中。',
                breakdown: [
                  { chunk: 'that has permanently decreased demand for its bread-and-butter product, first-class mail', roleLabel: '定语从句', explanation: '修饰technological change，说明电子邮件等技术永久取代了传统信函。' },
                  { chunk: 'that denies management the flexibility to adjust its operations to the new reality', roleLabel: '定语从句', explanation: '修饰a regulatory structure，指出监管束缚导致管理层无法灵活应变。' }
                ],
                translationTip: '英文一长句包含对称的between A and B结构时，中文借用“一方面……另一方面……”拆开翻译最清晰易读。',
                examPoint: '细节题常考USPS陷入困境的根本原因，注意两重因素缺一不可：技术导致需求降，监管剥夺灵活性。'
              }
            }
          ]
        },
        {
          id: 't4-p2',
          label: '第二段',
          summary: '剖析利益集团向国会施压阻挠邮政改革的恶性循环',
          sentences: [
            {
              id: 't4-p2-s1',
              en: 'And interest groups ranging from postal unions to greeting-card makers exert self-interested pressure on the USPS\'s ultimate overseer—Congress—insisting that whatever else happens to the Postal Service, aspects of the status quo they depend on get protected.',
              segments: [
                { text: 'And ', role: 'connector' },
                { text: 'interest groups ', role: 'main' },
                { text: 'ranging from postal unions to greeting-card makers ', role: 'modifier' },
                { text: 'exert self-interested pressure on the USPS\'s ultimate overseer', role: 'main' },
                { text: '—Congress—', role: 'modifier' },
                { text: 'insisting ', role: 'modifier' },
                { text: 'that whatever else happens to the Postal Service, aspects of the status quo they depend on get protected.', role: 'clause' }
              ],
              zh: '从邮政工会到贺卡制造商，形形色色的利益集团都向美国邮政局的最终监管者——国会——施加利己压力，坚持要求无论邮政局日后遭遇什么变故，他们所依赖的那些现状方面都必须受到保护。',
              isLongSentence: true,
              note: 'status quo意为“现状”。insist后的that宾语从句使用虚拟语气（should）get protected，省略了should。',
              analysis: {
                patternName: '分词伴随状语与insist虚拟宾语从句',
                backboneEn: 'Interest groups exert self-interested pressure on Congress.',
                backboneZh: '利益集团向国会施加利己压力。',
                breakdown: [
                  { chunk: 'ranging from postal unions to greeting-card makers', roleLabel: '后置定语', explanation: '举例说明利益集团的广泛构成。' },
                  { chunk: '—Congress—', roleLabel: '同位语', explanation: '明确USPS的最终监管者是美国国会。' },
                  { chunk: 'insisting that whatever else happens..., aspects of the status quo they depend on get protected', roleLabel: '伴随状语与虚拟从句', explanation: '揭示利益集团阻挠改革的核心诉求——保护既得利益。' }
                ],
                translationTip: '先译利益集团施压国会的动作，再在逗号后补上“坚持要求无论如何……都必须得到保护”。',
                examPoint: 'greeting-card makers等下游行业也依赖廉价邮政服务维持现状，是解题时容易忽略的阻力主体。'
              }
            },
            {
              id: 't4-p2-s2',
              en: 'This is why repeated attempts at reform legislation have failed in recent years, leaving the Postal Service unable to pay its bills except by deferring vital modernization.',
              segments: [
                { text: 'This is why ', role: 'connector' },
                { text: 'repeated attempts at reform legislation have failed in recent years', role: 'clause' },
                { text: ', ', role: 'normal' },
                { text: 'leaving the Postal Service unable to pay its bills except by deferring vital modernization.', role: 'modifier' }
              ],
              zh: '这就是近年来多次改革立法的尝试均告失败的原因，这使得邮政局除了推迟至关重要的现代化改造外，根本无力支付账单。',
              isLongSentence: false,
              note: 'defer意为“推迟、延期”。leaving...为现在分词作结果状语。'
            }
          ]
        },
        {
          id: 't4-p3',
          label: '第三段',
          summary: '介绍各方达成妥协的众议院邮政救市法案核心内容',
          sentences: [
            {
              id: 't4-p3-s1',
              en: 'Now comes word that everyone involved—Democrats, Republicans, the Postal Service, the unions and the system\'s heaviest users—has finally agreed on a plan to fix the system.',
              segments: [
                { text: 'Now comes word ', role: 'main' },
                { text: 'that everyone involved', role: 'clause' },
                { text: '—Democrats, Republicans, the Postal Service, the unions and the system\'s heaviest users—', role: 'modifier' },
                { text: 'has finally agreed on a plan to fix the system.', role: 'clause' }
              ],
              zh: '如今传来消息，所有相关方——民主党、共和党、邮政局、工会以及该系统的最大用户——终于就一项修复该系统的方案达成一致。',
              isLongSentence: false,
              note: 'Now comes word...为倒装句，that引导同位语从句解释word（消息）的具体内容。'
            },
            {
              id: 't4-p3-s2',
              en: 'Legislation is moving through the House that would save USPS an estimated $28.6 billion over five years, which could help pay for new vehicles, among other survival measures.',
              segments: [
                { text: 'Legislation is moving through the House ', role: 'main' },
                { text: 'that would save USPS an estimated $28.6 billion over five years', role: 'clause' },
                { text: ', ', role: 'normal' },
                { text: 'which could help pay for new vehicles, among other survival measures.', role: 'clause' }
              ],
              zh: '一项正在众议院审议推进的法案预计将在五年内为美国邮政局节省286亿美元，这笔资金有助于在其他求生措施之外，支付购置新车辆的费用。',
              isLongSentence: true,
              note: 'that定语从句被谓语is moving through the House分隔，先行词是Legislation。',
              analysis: {
                patternName: '分隔式定语从句与非限制性定语从句',
                backboneEn: 'Legislation is moving through the House.',
                backboneZh: '一项法案正在众议院推进。',
                breakdown: [
                  { chunk: 'that would save USPS an estimated $28.6 billion over five years', roleLabel: '分隔式定语从句', explanation: '跨越谓语修饰主语Legislation，量化法案的预计节流规模。' },
                  { chunk: 'which could help pay for new vehicles, among other survival measures', roleLabel: '非限制性定语从句', explanation: '说明节省资金的具体用途，among other...意为“除此之外还有”。' }
                ],
                translationTip: '识别出that从句实际修饰句首Legislation后，中文直接译作“一项预计……的法案正在众议院推进”。',
                examPoint: 'House专指美国国会众议院（House of Representatives），Senate指参议院，切勿混淆。'
              }
            },
            {
              id: 't4-p3-s3',
              en: 'Most of the money would come from a penny-per-letter permanent rate increase and from shifting postal retirees into Medicare.',
              segments: [
                { text: 'Most of the money would come from ', role: 'main' },
                { text: 'a penny-per-letter permanent rate increase and from shifting postal retirees into Medicare.', role: 'modifier' }
              ],
              zh: '大部分资金将来自每封信永久性涨价一美分，以及将邮政退休人员转入联邦医疗保险体系。',
              isLongSentence: false,
              note: '两个介词短语交代资金两大来源。Medicare是美国面向老年人的联邦医疗保险计划。'
            },
            {
              id: 't4-p3-s4',
              en: 'The latter step would largely offset the financial burden of annually pre-funding retiree health care, thus addressing a long-standing complaint by the USPS and its unions.',
              segments: [
                { text: 'The latter step would largely offset the financial burden ', role: 'main' },
                { text: 'of annually pre-funding retiree health care', role: 'modifier' },
                { text: ', ', role: 'normal' },
                { text: 'thus addressing a long-standing complaint by the USPS and its unions.', role: 'modifier' }
              ],
              zh: '后一项措施将在很大程度上抵消每年为退休人员预付医疗保险资金的财务负担，从而回应了美国邮政局及其工会长期以来的不满。',
              isLongSentence: false,
              note: 'offset意为“抵消、弥补”；pre-fund意为“提前预付筹资”。long-standing意为“长期存在的”。'
            }
          ]
        },
        {
          id: 't4-p4',
          label: '第四段',
          summary: '批评法案回避核心改革，仅为防止短期崩盘的政治止血',
          sentences: [
            {
              id: 't4-p4-s1',
              en: 'If it clears the House, this measure would still have to get through the Senate—where someone is bound to point out that it amounts to the bare, bare minimum necessary to keep the Postal Service afloat, not comprehensive reform.',
              segments: [
                { text: 'If it clears the House', role: 'clause' },
                { text: ', ', role: 'normal' },
                { text: 'this measure would still have to get through the Senate', role: 'main' },
                { text: '—where someone is bound to point out ', role: 'clause' },
                { text: 'that it amounts to the bare, bare minimum necessary to keep the Postal Service afloat, not comprehensive reform.', role: 'clause' }
              ],
              zh: '即便在众议院获得通过，这项措施仍须过参议院那一关——在那里，肯定会有人指出，它充其量只是维持邮政局勉强生存下去的最低限度之举，根本算不上全面改革。',
              isLongSentence: true,
              note: 'clear作动词在立法语境中意为“获……通过”。keep...afloat意为“使……维持运转、免于破产”。',
              analysis: {
                patternName: '条件从句、非限制性定语从句与宾语从句嵌套',
                backboneEn: 'This measure would still have to get through the Senate.',
                backboneZh: '这项措施仍需获得参议院通过。',
                breakdown: [
                  { chunk: 'If it clears the House', roleLabel: '条件从句', explanation: '说明参议院审议的前提是众议院先放行。' },
                  { chunk: 'where someone is bound to point out', roleLabel: '定语从句', explanation: '修饰the Senate，be bound to意为“必定、肯定”。' },
                  { chunk: 'that it amounts to the bare, bare minimum necessary to keep the Postal Service afloat, not comprehensive reform', roleLabel: '宾语从句', explanation: '两个bare叠加极大强化了“仅仅是最低限度”的批判语气。' }
                ],
                translationTip: '把the bare, bare minimum译为“最低限度之举”，keep...afloat译为“勉强维持运转”，生动还原作者态度。',
                examPoint: '本句清晰界定了作者对法案的定性：治标不治本，非全面改革。'
              }
            },
            {
              id: 't4-p4-s2',
              en: 'There\'s no change to collective bargaining at the USPS, a major omission considering that personnel accounts for 80 percent of the agency\'s costs.',
              segments: [
                { text: 'There\'s no change to collective bargaining at the USPS', role: 'main' },
                { text: ', ', role: 'normal' },
                { text: 'a major omission ', role: 'modifier' },
                { text: 'considering that personnel accounts for 80 percent of the agency\'s costs.', role: 'clause' }
              ],
              zh: '美国邮政局的集体谈判制度没有任何改变，考虑到人力成本占该机构总成本的80%，这是一个重大遗漏。',
              isLongSentence: false,
              note: 'collective bargaining指工会代表员工与资方进行的“集体谈判”。omission意为“遗漏、疏忽”。'
            },
            {
              id: 't4-p4-s3',
              en: 'Also missing is any discussion of eliminating Saturday letter delivery.',
              segments: [
                { text: 'Also missing is ', role: 'main' },
                { text: 'any discussion of eliminating Saturday letter delivery.', role: 'main' }
              ],
              zh: '同样缺失的，还有关于取消周六送信服务的任何讨论。',
              isLongSentence: false,
              note: '倒装句与上句衔接紧凑，列出第二项重大遗漏。'
            },
            {
              id: 't4-p4-s4',
              en: 'That common-sense change enjoys wide public support and would save the USPS $2 billion per year.',
              segments: [
                { text: 'That common-sense change enjoys wide public support and would save the USPS $2 billion per year.', role: 'main' }
              ],
              zh: '这项合乎情理的调整享有广泛的公众支持，并且每年能为美国邮政局节省20亿美元。',
              isLongSentence: false,
              note: 'common-sense作定语意为“合乎情理的、符合常识的”。'
            },
            {
              id: 't4-p4-s5',
              en: 'But postal special-interest groups seem to have killed it, at least in the House.',
              segments: [
                { text: 'But ', role: 'connector' },
                { text: 'postal special-interest groups seem to have killed it', role: 'main' },
                { text: ', ', role: 'normal' },
                { text: 'at least in the House.', role: 'modifier' }
              ],
              zh: '但邮政特殊利益集团似乎已经扼杀了这一提议，至少在众议院是如此。',
              isLongSentence: false,
              note: 'kill在立法语境中意为“否决、扼杀（议案或提议）”。'
            },
            {
              id: 't4-p4-s6',
              en: 'The emerging consensus around the bill is a sign that legislators are getting frightened about a politically embarrassing short-term collapse at the USPS.',
              segments: [
                { text: 'The emerging consensus around the bill is a sign ', role: 'main' },
                { text: 'that legislators are getting frightened about a politically embarrassing short-term collapse at the USPS.', role: 'clause' }
              ],
              zh: '围绕该法案逐渐形成的共识表明，立法者们正日益担忧美国邮政局会出现令他们在政治上尴尬的短期崩盘。',
              isLongSentence: false,
              note: 'that引导同位语从句解释a sign。一针见血揭露议员妥协的真实动机。'
            },
            {
              id: 't4-p4-s7',
              en: 'It is not, however, a sign that they\'re getting serious about transforming the postal system for the 21st century.',
              segments: [
                { text: 'It is not, however, a sign ', role: 'main' },
                { text: 'that they\'re getting serious about transforming the postal system for the 21st century.', role: 'clause' }
              ],
              zh: '然而，这绝不表明他们正在认真考虑将这一邮政系统转型以适应21世纪。',
              isLongSentence: false,
              note: '与前句形成鲜明对仗（is a sign... / is not a sign...），有力收束全文。'
            }
          ]
        }
      ],
      vocab: [
        {
          id: '2018-t4-liability',
          word: 'liability',
          ipa: '/ˌlaɪəˈbɪləti/',
          pos: '名词',
          meaning: '负债，债务；责任',
          contextNote: '复数形式liabilities在财报语境常指各项债务',
          collocation: 'unfunded liabilities（未备资金负债）'
        },
        {
          id: '2018-t4-verge',
          word: 'verge',
          ipa: '/vɜːdʒ/',
          pos: '名词',
          meaning: '边缘，临界点',
          contextNote: '多用于危机即将爆发的固定短语中',
          collocation: 'on the verge of bankruptcy（濒临破产）'
        },
        {
          id: '2018-t4-regulatory',
          word: 'regulatory',
          ipa: '/ˈreɡjələtəri/',
          pos: '形容词',
          meaning: '监管的，管理的',
          contextNote: '常与structure、agency、burden等词搭配',
          collocation: 'a regulatory structure（监管体制）'
        },
        {
          id: '2018-t4-overseer',
          word: 'overseer',
          ipa: '/ˈəʊvəsɪə(r)/',
          pos: '名词',
          meaning: '监管者，监督人',
          contextNote: '本文指对USPS拥有最终监管权的美国国会',
          collocation: 'ultimate overseer（最终监管者）'
        },
        {
          id: '2018-t4-status-quo',
          word: 'status quo',
          ipa: '/ˌsteɪtəs ˈkwəʊ/',
          pos: '名词短语',
          meaning: '现状',
          contextNote: '源于拉丁语的高频书面语词组',
          collocation: 'protect the status quo（维持现状）'
        },
        {
          id: '2018-t4-defer',
          word: 'defer',
          ipa: '/dɪˈfɜː(r)/',
          pos: '动词',
          meaning: '推迟，延期',
          contextNote: '相当于postpone，但更书面正式',
          collocation: 'defer vital modernization（推迟关键现代化改造）'
        },
        {
          id: '2018-t4-offset',
          word: 'offset',
          ipa: '/ˌɒfˈset/',
          pos: '动词',
          meaning: '抵消，弥补',
          contextNote: '经济学与政策分析类高频核心动词',
          collocation: 'offset the financial burden（抵消财务负担）'
        },
        {
          id: '2018-t4-afloat',
          word: 'afloat',
          ipa: '/əˈfləʊt/',
          pos: '形容词',
          meaning: '维持运转的，不致破产的',
          contextNote: '熟词僻义高频词，商业语境引申自“漂浮在水面”',
          collocation: 'keep the Postal Service afloat（维持邮政局运转）'
        },
        {
          id: '2018-t4-omission',
          word: 'omission',
          ipa: '/əˈmɪʃən/',
          pos: '名词',
          meaning: '遗漏，疏忽',
          contextNote: '对应动词omit，常指方案或法案中缺失关键条款',
          collocation: 'a major omission（重大遗漏）'
        },
        {
          id: '2018-t4-eliminate',
          word: 'eliminate',
          ipa: '/ɪˈlɪmɪneɪt/',
          pos: '动词',
          meaning: '取消，消除，淘汰',
          contextNote: '常用高频动词，指彻底去掉某项服务或因素',
          collocation: 'eliminate Saturday letter delivery（取消周六送信）'
        },
        {
          id: '2018-t4-consensus',
          word: 'consensus',
          ipa: '/kənˈsensəs/',
          pos: '名词',
          meaning: '共识，一致意见',
          contextNote: '政治与社会议论文高频词，常与reach/emerging搭配',
          collocation: 'emerging consensus（逐渐形成的共识）'
        }
      ]
    }
  ]
};

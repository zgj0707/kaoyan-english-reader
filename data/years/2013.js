window.KAOYAN_DATA = window.KAOYAN_DATA || {};

window.KAOYAN_DATA[2013] = {
  year: 2013,
  title: '2013年考研英语一',
  passages: [
    {
      id: '2013-text-1',
      indexLabel: '第一篇',
      title: '快时尚颠覆传统服饰业与可持续困境',
      topicTag: '商业与消费',
      sourceInfo: '选自《华尔街日报》书评，评述伊丽莎白（Elizabeth Cline）著作《过度着装》（Overdressed）对快时尚产业的剖析',
      overview: {
        mainIdea: '文章借电影《穿普拉达的女王》引出传统“自上而下”的时尚观，随即指出Zara、H&M等“快时尚”品牌依托技术变革重构了产业周期，却带来海外廉价劳工、资源消耗、化学污染与过度消费浪费等问题；最后指出作者克莱恩所寄望的“消费者自觉”理想色彩过浓，可持续消费仍面临人性虚荣与成本现实的考验。',
        authorAttitude: '作者对克莱恩书中所揭示的快时尚弊端持认同和客观转述立场，但在末段对其“依靠消费者推动持久改变”的主张流露出温和而清醒的怀疑（从idealism、Vanity is a constant、when they can\'t afford not to可见端倪）。',
        examTips: '阅读本题要抓准三层逻辑转折：一是“电影中的自上而下”被“快时尚”彻底颠覆；二是“victims not limited to designers”把视线从设计师拉向劳工与环境；三是结尾用理想主义者与现实人性作对照。命题常考查例证目的（电影开篇、萨拉手作衣物）及末段对克莱恩观点的态度推断。',
        structureFlow: [
          { para: '第一段', label: '电影引入旧模式', detail: '以《穿普拉达的女王》台词展示传统“自上而下”逐层下沉的时尚观念。' },
          { para: '第二段', label: '快时尚颠覆周期', detail: '指出旧观念早已过时，技术让快时尚品牌加快周转、压低价格并劫持时尚周期。' },
          { para: '第三段', label: '揭示生产端代价', detail: '说明超低价商品的背后是对海外低薪劳工的依赖以及对自然资源与环境的破坏。' },
          { para: '第四段', label: '批判消费端浪费', detail: '类比快餐工业，用美国人人均年购64件衣服的数据论证过度消费造成严重浪费。' },
          { para: '第五段', label: '理想榜样难复制', detail: '介绍全手工自制衣物的布鲁克林女性，但指出其技艺耗时数十年，无法大规模复制。' },
          { para: '第六段', label: '点出可持续局限', detail: '指出克莱恩寄望于消费者推动变革略显理想化，唯有在经济上被迫如此时，人们才会转向可持续消费。' }
        ]
      },
      paragraphs: [
        {
          id: 't1-p1',
          label: '第一段',
          summary: '以电影情节引出传统自上而下的时尚观念',
          sentences: [
            {
              id: 't1-p1-s1',
              en: "In the 2006 film version of The Devil Wears Prada, Miranda Priestly, played by Meryl Streep, scolds her unattractive assistant for imagining that high fashion doesn't affect her.",
              segments: [
                { text: 'In the 2006 film version of The Devil Wears Prada, ', role: 'modifier' },
                { text: 'Miranda Priestly', role: 'main' },
                { text: ', ', role: 'normal' },
                { text: 'played by Meryl Streep', role: 'modifier' },
                { text: ', ', role: 'normal' },
                { text: 'scolds her unattractive assistant for imagining ', role: 'main' },
                { text: "that high fashion doesn't affect her.", role: 'clause' }
              ],
              zh: '在2006年电影版《穿普拉达的女王》中，由梅丽尔扮演的米兰达责备她那位毫不起眼的助理，嘲笑她竟然以为高级时尚与自己毫无关系。',
              isLongSentence: false,
              note: 'played by Meryl Streep作插入式过去分词短语修饰主语。scold someone for doing something意为“因某事责备某人”。'
            },
            {
              id: 't1-p1-s2',
              en: "Priestly explains how the deep blue color of the assistant's sweater descended over the years from fashion shows to department stores and to the bargain bin in which the poor girl doubtless found her garment.",
              segments: [
                { text: 'Priestly explains ', role: 'main' },
                { text: "how the deep blue color of the assistant's sweater descended over the years from fashion shows to department stores and to the bargain bin ", role: 'clause' },
                { text: 'in which the poor girl doubtless found her garment.', role: 'clause' }
              ],
              zh: '米兰达解释道，助理毛衣上的深蓝色是如何历经数年，从时装秀场流转到百货商店，最终落入那个可怜姑娘无疑淘到这件衣服的特价清仓筐里的。',
              isLongSentence: true,
              note: '典型“宾语从句+介词提前定语从句”结构，生动呈现传统时尚自上而下传导的链条。',
              analysis: {
                patternName: '方式宾语从句嵌套介词提前定语从句',
                backboneEn: 'Priestly explains how the color descended from fashion shows to department stores and to the bargain bin.',
                backboneZh: '米兰达解释那种颜色是如何从秀场流转到百货商店再落入特价筐的。',
                breakdown: [
                  { chunk: "how the deep blue color of the assistant's sweater descended over the years", roleLabel: '宾语从句主干', explanation: 'how引导宾语从句作explains的宾语，descend在此形象描绘潮流从高端向平价下沉。' },
                  { chunk: 'from fashion shows to department stores and to the bargain bin', roleLabel: '路径状语', explanation: 'from...to...and to...构成三段递降链条，清晰体现自上而下的流动路径。' },
                  { chunk: 'in which the poor girl doubtless found her garment', roleLabel: '定语从句', explanation: '修饰the bargain bin，说明助理购衣的最终地点，doubtless带有一丝戏谑口吻。' }
                ],
                translationTip: '按时间与空间流转顺译三个环节，再将in which定语从句自然融入“特价清仓筐”之前。',
                examPoint: '首段电影情节属典型引子，后文立刻用out of date否定这一旧模型，命题常考引例作用。'
              }
            }
          ]
        },
        {
          id: 't1-p2',
          label: '第二段',
          summary: '阐释快时尚品牌如何依托技术颠覆传统时尚周期',
          sentences: [
            {
              id: 't1-p2-s1',
              en: 'This top-down conception of the fashion business couldn\'t be more out of date or at odds with the feverish world described in Overdressed, Elizabeth Cline\'s three-year indictment of "fast fashion".',
              segments: [
                { text: 'This top-down conception of the fashion business ', role: 'main' },
                { text: "couldn't be more out of date or at odds with the feverish world", role: 'main' },
                { text: ' described in Overdressed, ', role: 'modifier' },
                { text: 'Elizabeth Cline\'s three-year indictment of "fast fashion".', role: 'modifier' }
              ],
              zh: '这种自上而下的时尚业观念再过时不过了，也与《过度着装》中所描绘的狂热世界格格不入——那是伊丽莎白历时三年对“快时尚”发起的控诉。',
              isLongSentence: false,
              note: "couldn't be more...为否定词加比较级表达最高级含义，意为“再……不过了”。at odds with意为“与……不一致、相冲突”。"
            },
            {
              id: 't1-p2-s2',
              en: 'In the last decade or so, advances in technology have allowed mass-market labels such as Zara, H&M, and Uniqlo to react to trends more quickly and anticipate demand more precisely.',
              segments: [
                { text: 'In the last decade or so, ', role: 'modifier' },
                { text: 'advances in technology have allowed mass-market labels', role: 'main' },
                { text: ' such as Zara, H&M, and Uniqlo ', role: 'modifier' },
                { text: 'to react to trends more quickly and anticipate demand more precisely.', role: 'main' }
              ],
              zh: '在过去大约十年里，技术进步使得Zara、H&M和优衣库等大众市场品牌能够更迅速地应对潮流趋势，并更精准地预判市场需求。',
              isLongSentence: false,
              note: 'label在时尚与商业语境中常指“品牌、商标”，mass-market labels指面向大众的平价快时尚品牌。'
            },
            {
              id: 't1-p2-s3',
              en: 'Quicker turnarounds mean less wasted inventory, more frequent releases, and more profit.',
              segments: [
                { text: 'Quicker turnarounds mean ', role: 'main' },
                { text: 'less wasted inventory, more frequent releases, and more profit.', role: 'main' }
              ],
              zh: '更快的周转速度意味着更少的库存浪费、更高频的新品发布以及更丰厚的利润。',
              isLongSentence: false,
              note: 'turnaround在商业文中指从设计生产到上架销售的“周转周期”，三组比较级并列强化效率优势。'
            },
            {
              id: 't1-p2-s4',
              en: "These labels encourage style-conscious consumers to see clothes as disposable—meant to last only a wash or two, although they don't advertise that—and to renew their wardrobe every few weeks.",
              segments: [
                { text: 'These labels encourage style-conscious consumers to see clothes as disposable', role: 'main' },
                { text: '—', role: 'normal' },
                { text: 'meant to last only a wash or two', role: 'modifier' },
                { text: ', ', role: 'normal' },
                { text: "although they don't advertise that", role: 'clause' },
                { text: '—', role: 'normal' },
                { text: 'and ', role: 'connector' },
                { text: 'to renew their wardrobe every few weeks.', role: 'main' }
              ],
              zh: '这些品牌鼓励追求时尚的消费者把衣服视为一次性用品——尽管它们不会公开宣扬，这些衣服本就只耐洗一两次——并每隔几周就更新一次衣橱。',
              isLongSentence: true,
              note: '破折号内夹入分词短语和让步状语从句，把主干两个并列不定式to see...and to renew...隔开。',
              analysis: {
                patternName: '破折号插入结构与并列宾语补足语',
                backboneEn: 'These labels encourage consumers to see clothes as disposable and to renew their wardrobe.',
                backboneZh: '这些品牌鼓励消费者把衣服当作一次性用品并更新衣橱。',
                breakdown: [
                  { chunk: 'to see clothes as disposable', roleLabel: '宾补一', explanation: 'see A as B意为“将A视为B”，disposable直击快时尚“即穿即弃”的特征。' },
                  { chunk: "—meant to last only a wash or two, although they don't advertise that—", roleLabel: '插入补充说明', explanation: '解释disposable的具体含义，同时用although揭露商家隐瞒低耐久度的现实。' },
                  { chunk: 'and to renew their wardrobe every few weeks', roleLabel: '宾补二', explanation: '与前面的to see并列，均受encourage consumers支配，描绘高频换季消费模式。' }
                ],
                translationTip: '先译完破折号前主干，用双破折号保留插入讽刺效果，再把although前置于插入语开头更符合中文语序。',
                examPoint: '双破折号常在考研阅读中承载作者对某一概念的关键界定或讽刺评价，切忌跳过。'
              }
            },
            {
              id: 't1-p2-s5',
              en: 'By offering on-trend items at dirt-cheap prices, Cline argues, these brands have hijacked fashion cycles, shaking an industry long accustomed to a seasonal pace.',
              segments: [
                { text: 'By offering on-trend items at dirt-cheap prices, ', role: 'modifier' },
                { text: 'Cline argues, ', role: 'normal' },
                { text: 'these brands have hijacked fashion cycles', role: 'main' },
                { text: ', ', role: 'normal' },
                { text: 'shaking an industry long accustomed to a seasonal pace.', role: 'modifier' }
              ],
              zh: '克莱恩指出，这些品牌通过以极低的价格推出时髦单品，劫持了时尚周期，动摇了一个长期习惯于按季更替的行业。',
              isLongSentence: false,
              note: 'hijack原指“劫机”，此处比喻“强行掌控、颠覆”。句末shaking引导现在分词作结果状语。'
            }
          ]
        },
        {
          id: 't1-p3',
          label: '第三段',
          summary: '揭示快时尚低价背后在劳工与环境上的代价',
          sentences: [
            {
              id: 't1-p3-s1',
              en: 'The victims of this revolution, of course, are not limited to designers.',
              segments: [
                { text: 'The victims of this revolution, ', role: 'main' },
                { text: 'of course, ', role: 'connector' },
                { text: 'are not limited to designers.', role: 'main' }
              ],
              zh: '当然，这场变革的受害者并不仅限于设计师。',
              isLongSentence: false,
              note: '承上启下的过渡句，把批判视野从时尚设计行业本身拓展至供应链与生态环境。'
            },
            {
              id: 't1-p3-s2',
              en: 'For H&M to offer a $5.95 knit miniskirt in all its 2,300-plus stores around the world, it must rely on low-wage overseas labor, order in volumes that strain natural resources, and use massive amounts of harmful chemicals.',
              segments: [
                { text: 'For H&M to offer a $5.95 knit miniskirt in all its 2,300-plus stores around the world, ', role: 'modifier' },
                { text: 'it must rely on low-wage overseas labor, order in volumes ', role: 'main' },
                { text: 'that strain natural resources', role: 'clause' },
                { text: ', and ', role: 'connector' },
                { text: 'use massive amounts of harmful chemicals.', role: 'main' }
              ],
              zh: '为了让H&M在全球2300多家门店里都能上架售价仅5.95美元的针织迷你裙，它必须依赖海外低薪劳动力、下达令自然资源不堪重负的巨量订单，并使用大量有害化学物质。',
              isLongSentence: true,
              note: '三个并列谓语动词rely on、order、use一气呵成，层层揭示低价快时尚的隐性社会与环境成本。',
              analysis: {
                patternName: '目的状语前置与三项并列谓语',
                backboneEn: 'It must rely on labor, order in volumes, and use chemicals.',
                backboneZh: '它必须依赖劳动力、大批量订购并使用化学物质。',
                breakdown: [
                  { chunk: 'For H&M to offer a $5.95 knit miniskirt in all its 2,300-plus stores around the world', roleLabel: '目的状语', explanation: 'for sb. to do结构置于句首，以极具体的数据($5.95与2,300-plus)制造强烈反差。' },
                  { chunk: 'rely on low-wage overseas labor', roleLabel: '并列谓语一', explanation: '点出供应链劳工剥削问题。' },
                  { chunk: 'order in volumes that strain natural resources', roleLabel: '并列谓语二及定语从句', explanation: 'strain作动词意为“过度消耗、使不堪重负”，说明规模化生产对资源的压力。' },
                  { chunk: 'and use massive amounts of harmful chemicals', roleLabel: '并列谓语三', explanation: '收束到纺织印染环节的化学污染。' }
                ],
                translationTip: '将“为了……”放在句首，后半句三个动词短语用顿号清晰并列，紧凑有力。',
                examPoint: 'strain在考研阅读中常作动词考“使紧张、过度消耗”，需与名词“压力、拉伤”区分。'
              }
            }
          ]
        },
        {
          id: 't1-p4',
          label: '第四段',
          summary: '将快时尚类比快餐工业并指出过度消费导致的浪费',
          sentences: [
            {
              id: 't1-p4-s1',
              en: "Overdressed is the fashion world's answer to consumer-activist bestsellers like Michael Pollan's The Omnivore's Dilemma.",
              segments: [
                { text: "Overdressed is the fashion world's answer to consumer-activist bestsellers ", role: 'main' },
                { text: "like Michael Pollan's The Omnivore's Dilemma.", role: 'modifier' }
              ],
              zh: '《过度着装》堪称时尚界对迈克尔所著《杂食者的两难》这类消费者维权畅销书的回应。',
              isLongSentence: false,
              note: "be one's answer to...意为“相当于某领域中的同类代表作”。"
            },
            {
              id: 't1-p4-s2',
              en: '"Mass-produced clothing, like fast food, fills a hunger and need, yet is non-durable and wasteful," Cline argues.',
              segments: [
                { text: '"Mass-produced clothing', role: 'main' },
                { text: ', like fast food, ', role: 'modifier' },
                { text: 'fills a hunger and need', role: 'main' },
                { text: ', ', role: 'normal' },
                { text: 'yet ', role: 'connector' },
                { text: 'is non-durable and wasteful," ', role: 'main' },
                { text: 'Cline argues.', role: 'normal' }
              ],
              zh: '“大规模生产的服装就像快餐一样，虽然填补了人们的渴望与需求，却既不耐穿又造成浪费。”克莱恩论证道。',
              isLongSentence: false,
              note: 'like fast food精准点出快时尚“快速满足、低质浪费”的本质特征。'
            },
            {
              id: 't1-p4-s3',
              en: 'Americans, she finds, buy roughly 20 billion garments a year—about 64 items per person—and no matter how much they give away, this excess leads to waste.',
              segments: [
                { text: 'Americans', role: 'main' },
                { text: ', she finds, ', role: 'normal' },
                { text: 'buy roughly 20 billion garments a year', role: 'main' },
                { text: '—about 64 items per person—', role: 'modifier' },
                { text: 'and ', role: 'connector' },
                { text: 'no matter how much they give away, ', role: 'clause' },
                { text: 'this excess leads to waste.', role: 'main' }
              ],
              zh: '她发现，美国人每年大约购买200亿件衣物——人均约64件——无论他们捐出多少，这种过度消费最终都会导致浪费。',
              isLongSentence: false,
              note: 'give away指“免费赠送、捐赠”，no matter how引导让步状语从句，说明二手捐赠也难以消化过度购买。'
            }
          ]
        },
        {
          id: 't1-p5',
          label: '第五段',
          summary: '举出全手工制衣女性的例子并指出其不可复制性',
          sentences: [
            {
              id: 't1-p5-s1',
              en: 'Towards the end of Overdressed, Cline introduced her ideal, a Brooklyn woman named Sarah Kate Beaumont, who since 2008 has made all of her own clothes—and beautifully.',
              segments: [
                { text: 'Towards the end of Overdressed, ', role: 'modifier' },
                { text: 'Cline introduced her ideal', role: 'main' },
                { text: ', ', role: 'normal' },
                { text: 'a Brooklyn woman named Sarah Kate Beaumont', role: 'modifier' },
                { text: ', ', role: 'normal' },
                { text: 'who since 2008 has made all of her own clothes—and beautifully.', role: 'clause' }
              ],
              zh: '在《过度着装》的尾声部分，克莱恩介绍了她心目中的理想典范——一位名叫萨拉的布鲁克林女性，她自2008年以来亲手制作了自己的所有衣物，而且做工精美。',
              isLongSentence: false,
              note: 'and beautifully承前省略made them，简短有力地强调手工成衣的品质。'
            },
            {
              id: 't1-p5-s2',
              en: "But as Cline is the first to note, it took Beaumont decades to perfect her craft; her example can't be knocked off.",
              segments: [
                { text: 'But ', role: 'connector' },
                { text: 'as Cline is the first to note, ', role: 'clause' },
                { text: 'it took Beaumont decades to perfect her craft', role: 'main' },
                { text: '; ', role: 'normal' },
                { text: "her example can't be knocked off.", role: 'main' }
              ],
              zh: '但正如克莱恩自己最先指出的那样，萨拉花了数十年时间才将这门手艺锤炼至臻；她的榜样根本无法被复制。',
              isLongSentence: false,
              note: 'knock off在服装业本意是“仿制、山寨名牌款”，此处一语双关，指萨拉的模式难以被效仿或大规模复制。'
            }
          ]
        },
        {
          id: 't1-p6',
          label: '第六段',
          summary: '评价克莱恩的可持续主张并点出消费现实的约束',
          sentences: [
            {
              id: 't1-p6-s1',
              en: 'Though several fast-fashion companies have made efforts to curb their impact on labor and the environment—including H&M, with its green Conscious Collection line—Cline believes lasting change can only be effected by the customer.',
              segments: [
                { text: 'Though several fast-fashion companies have made efforts to curb their impact on labor and the environment', role: 'clause' },
                { text: '—including H&M, with its green Conscious Collection line—', role: 'modifier' },
                { text: 'Cline believes ', role: 'main' },
                { text: 'lasting change can only be effected by the customer.', role: 'clause' }
              ],
              zh: '尽管多家快时尚公司已努力遏制自身对劳工与环境的影响——包括推出绿色环保“自觉系列”的H&M——克莱恩认为，持久的改变唯有靠消费者才能实现。',
              isLongSentence: true,
              note: '注意熟词僻义effected，作动词意为“促成、实现”，不要与affected混淆。',
              analysis: {
                patternName: '让步状语从句插入破折号例证',
                backboneEn: 'Cline believes lasting change can only be effected by the customer.',
                backboneZh: '克莱恩认为持久的改变只能由消费者促成。',
                breakdown: [
                  { chunk: 'Though several fast-fashion companies have made efforts to curb their impact on labor and the environment', roleLabel: '让步状语从句', explanation: 'curb意为“控制、遏制”，先承认企业侧已有部分改良动作。' },
                  { chunk: '—including H&M, with its green Conscious Collection line—', roleLabel: '插入举例', explanation: '用H&M的具体环保产品线佐证企业的自救尝试。' },
                  { chunk: 'lasting change can only be effected by the customer', roleLabel: '宾语从句核心', explanation: 'only凸显唯一性，将推动转型的根本责任归于消费端。' }
                ],
                translationTip: '将Though从句译为“尽管……”，破折号内保留作为H&M的补充举例，主句突出“唯有……才能”。',
                examPoint: 'effect作动词意为“实现、导致、促成”，是考研高频熟词僻义考点。'
              }
            },
            {
              id: 't1-p6-s2',
              en: 'She exhibits the idealism common to many advocates of sustainability, be it in food or in energy.',
              segments: [
                { text: 'She exhibits the idealism ', role: 'main' },
                { text: 'common to many advocates of sustainability', role: 'modifier' },
                { text: ', ', role: 'normal' },
                { text: 'be it in food or in energy.', role: 'clause' }
              ],
              zh: '她展现出许多可持续发展倡导者共有的理想主义色彩，无论是在食品领域还是能源领域皆是如此。',
              isLongSentence: false,
              note: 'be it...or...为虚拟倒装让步结构，等价于whether it is...or...。idealism一词隐含作者的保留态度。'
            },
            {
              id: 't1-p6-s3',
              en: "Vanity is a constant; people will only start shopping more sustainably when they can't afford not to.",
              segments: [
                { text: 'Vanity is a constant', role: 'main' },
                { text: '; ', role: 'normal' },
                { text: 'people will only start shopping more sustainably ', role: 'main' },
                { text: "when they can't afford not to.", role: 'clause' }
              ],
              zh: '虚荣心是永恒不变的；人们唯有在无法负担继续浪费下去的代价时，才会开始转向更可持续的购物方式。',
              isLongSentence: false,
              note: "when they can't afford not to承前省略shop more sustainably，意指只有当不环保消费的成本高到难以承受时，行为改变才会真正发生。"
            }
          ]
        }
      ],
      vocab: [
        { id: '2013-t1-indictment', word: 'indictment', ipa: '/ɪnˈdaɪtmənt/', pos: '名词', meaning: '控诉，谴责；起诉书', contextNote: '在书评语境中指作者对某一行业乱象的系统性批判', collocation: 'a three-year indictment of fast fashion（历时三年对快时尚的控诉）' },
        { id: '2013-t1-turnaround', word: 'turnaround', ipa: '/ˈtɜːnəraʊnd/', pos: '名词', meaning: '周转周期；好转，扭转', contextNote: '快时尚语境下指从设计生产到上架的快速流转', collocation: 'quicker turnarounds（更快的周转）' },
        { id: '2013-t1-disposable', word: 'disposable', ipa: '/dɪˈspəʊzəbəl/', pos: '形容词', meaning: '一次性的；可自由支配的', contextNote: '形容衣物廉价不耐穿，也常搭配income指“可支配收入”', collocation: 'see clothes as disposable（把衣服视作一次性用品）' },
        { id: '2013-t1-hijack', word: 'hijack', ipa: '/ˈhaɪdʒæk/', pos: '动词', meaning: '劫持；强行操控', contextNote: '文中用比喻手法指快时尚品牌打破了传统按季上新的节奏', collocation: 'hijack fashion cycles（劫持时尚周期）' },
        { id: '2013-t1-strain', word: 'strain', ipa: '/streɪn/', pos: '动词', meaning: '过度消耗，使不堪重负', contextNote: '熟词僻义重点，区别于名词“压力、拉伤”', collocation: 'strain natural resources（令自然资源不堪重负）' },
        { id: '2013-t1-excess', word: 'excess', ipa: '/ɪkˈses/', pos: '名词', meaning: '过量，过度，无节制', contextNote: '与前文20 billion garments形成直接指代回指', collocation: 'this excess leads to waste（这种过度导致浪费）' },
        { id: '2013-t1-curb', word: 'curb', ipa: '/kɜːb/', pos: '动词', meaning: '控制，遏制，限制', contextNote: '高频替换control，多用于负面影响、开支或通胀', collocation: 'curb their impact on the environment（遏制对环境的影响）' },
        { id: '2013-t1-effect', word: 'effect', ipa: '/ɪˈfekt/', pos: '动词', meaning: '促成，实现，导致', contextNote: '极其重要的考研熟词僻义，切忌与affect混淆', collocation: 'effect lasting change（促成持久改变）' },
        { id: '2013-t1-idealism', word: 'idealism', ipa: '/aɪˈdɪəlɪzəm/', pos: '名词', meaning: '理想主义', contextNote: '在议论文评价中往往暗含“不够切合现实”的保留语气', collocation: 'exhibit the idealism（展现出理想主义）' },
        { id: '2013-t1-vanity', word: 'vanity', ipa: '/ˈvænəti/', pos: '名词', meaning: '虚荣心，自负', contextNote: '末段收束全文，揭示人性对时尚消费的驱动力', collocation: 'vanity is a constant（虚荣是恒久不变的）' },
        { id: '2013-t1-knock-off', word: 'knock off', ipa: '/nɒk ɒf/', pos: '短语动词', meaning: '仿制，复制；下班', contextNote: '文中双关服饰“仿款”义项，指萨拉的手艺无法轻易模仿', collocation: "can't be knocked off（无法被复制）" }
      ]
    },
    {
      id: '2013-text-2',
      indexLabel: '第二篇',
      title: '微软默认开启禁止追踪引发广告业风波',
      topicTag: '科技与商业',
      sourceInfo: '选自《经济学人》，探讨互联网浏览器“禁止追踪”默认设置引发的隐私保护与精准广告之争',
      overview: {
        mainIdea: '围绕微软宣布在IE10浏览器中默认开启“禁止追踪”（DNT）功能引发的风波，文章说明该举措令高度依赖行为定向广告的广告商深感恐慌，并分析行业内响应意愿不明以及微软此举背后的真正动机——是否真是为了赋予消费者控制权，还是意在间接打击竞争对手谷歌。',
        authorAttitude: '作者整体保持新闻分析式的客观与审慎观察态度，既不盲目为广告商辩护，也对微软官方“一切为了消费者控制权”的说法抱有微妙的质疑（结尾反问句Could it really be that simple?点破）。',
        examTips: '注意抓住两条核心线索：一是“默许追踪（默认开启DNT）”与“明确授权”的制度分歧；二是微软自身也有广告业务，因此其单方面推进默认DNT显得耐人寻味。命题常考查细节定位、词汇释义（如get cracking、row）和末段反问句隐含的态度。',
        structureFlow: [
          { para: '第一段', label: '引出行为广告背景', detail: '借广告费一半浪费的格言说明互联网时代可通过追踪上网行为精准投放。' },
          { para: '第二段', label: '抛出核心争议', detail: '提出近期争论焦点：广告商应默认用户乐意被追踪，还是必须征得明确许可。' },
          { para: '第三段', label: '交代DNT政策演进', detail: '梳理美国联邦贸易委员会提出DNT选项、主流浏览器跟进及行业达成协议的过程。' },
          { para: '第四段', label: '微软点燃导火索', detail: '点明5月31日微软宣布新版浏览器IE10将DNT设为默认开启，直接引爆争端。' },
          { para: '第五段', label: '广告商强烈反对', detail: '指出多数用户不会改动默认设置，广告业代表警告消费者反而会收到更无意义的广告。' },
          { para: '第六段', label: '行业响应前景不明', detail: '说明DNT并不具强制力，部分企业可能无视微软默认发出的信号继续追踪。' },
          { para: '第七段', label: '追问微软真正动机', detail: '分析微软单干是否旨在牵制谷歌，并对“只为给消费者更多控制权”的说辞表示怀疑。' }
        ]
      },
      paragraphs: [
        {
          id: 't2-p1',
          label: '第一段',
          summary: '以传统广告名言引出互联网行为定向广告',
          sentences: [
            {
              id: 't2-p1-s1',
              en: 'An old saying has it that half of all advertising budgets are wasted—the trouble is, no one knows which half.',
              segments: [
                { text: 'An old saying has it ', role: 'main' },
                { text: 'that half of all advertising budgets are wasted', role: 'clause' },
                { text: '—', role: 'normal' },
                { text: 'the trouble is, ', role: 'main' },
                { text: 'no one knows which half.', role: 'clause' }
              ],
              zh: '有句老话说，所有广告预算中有一半是被浪费掉的——麻烦的是，没人知道究竟是哪一半。',
              isLongSentence: false,
              note: 'have it that...是固定表达，意为“据说、认为……”，常见主语为saying、rumor、legend等。'
            },
            {
              id: 't2-p1-s2',
              en: 'In the internet age, at least in theory, this fraction can be much reduced.',
              segments: [
                { text: 'In the internet age, ', role: 'modifier' },
                { text: 'at least in theory, ', role: 'modifier' },
                { text: 'this fraction can be much reduced.', role: 'main' }
              ],
              zh: '在互联网时代，至少在理论上，这一浪费比例可以大幅降低。',
              isLongSentence: false,
              note: 'fraction在此指“比例、份额”，回指上句的half。'
            },
            {
              id: 't2-p1-s3',
              en: 'By watching what people search for, click on and say online, companies can aim "behavioral" ads at those most likely to buy.',
              segments: [
                { text: 'By watching ', role: 'modifier' },
                { text: 'what people search for, click on and say online', role: 'clause' },
                { text: ', ', role: 'normal' },
                { text: 'companies can aim "behavioral" ads at those ', role: 'main' },
                { text: 'most likely to buy.', role: 'modifier' }
              ],
              zh: '通过观察人们在网上搜索、点击和发表的内容，企业可以将“行为”广告精准投向最有可能购买的群体。',
              isLongSentence: false,
              note: 'those指代people，most likely to buy作后置定语。'
            }
          ]
        },
        {
          id: 't2-p2',
          label: '第二段',
          summary: '提出是否应当默认追踪用户行为的争议',
          sentences: [
            {
              id: 't2-p2-s1',
              en: 'In the past couple of weeks a quarrel has illustrated the value to advertisers of such fine-grained information: Should advertisers assume that people are happy to be tracked and sent behavioral ads?',
              segments: [
                { text: 'In the past couple of weeks ', role: 'modifier' },
                { text: 'a quarrel has illustrated the value to advertisers of such fine-grained information: ', role: 'main' },
                { text: 'Should advertisers assume ', role: 'main' },
                { text: 'that people are happy to be tracked and sent behavioral ads?', role: 'clause' }
              ],
              zh: '在过去几周里，一场争吵凸显了这种精细化信息对广告商的价值：广告商是否应当假定人们乐意被追踪并接收行为广告？',
              isLongSentence: false,
              note: 'fine-grained原指“纹理细腻的”，此处指收集到的用户偏好数据“颗粒度极细、高度精准”。'
            },
            {
              id: 't2-p2-s2',
              en: 'Or should they have explicit permission?',
              segments: [
                { text: 'Or ', role: 'connector' },
                { text: 'should they have explicit permission?', role: 'main' }
              ],
              zh: '还是他们必须先取得用户的明确许可？',
              isLongSentence: false,
              note: '简短问句与上一句构成非此即彼的核心争点，explicit意为“明确的、清楚无误的”。'
            }
          ]
        },
        {
          id: 't2-p3',
          label: '第三段',
          summary: '梳理美国联邦贸易委员会推动DNT选项的背景',
          sentences: [
            {
              id: 't2-p3-s1',
              en: 'In December 2010 America\'s Federal Trade Commission (FTC) proposed adding a "do not track" (DNT) option to internet browsers, so that users could tell advertisers that they did not want to be followed.',
              segments: [
                { text: "In December 2010 America's Federal Trade Commission (FTC) proposed ", role: 'main' },
                { text: 'adding a "do not track" (DNT) option to internet browsers', role: 'main' },
                { text: ', ', role: 'normal' },
                { text: 'so that ', role: 'connector' },
                { text: 'users could tell advertisers ', role: 'clause' },
                { text: 'that they did not want to be followed.', role: 'clause' }
              ],
              zh: '2010年12月，美国联邦贸易委员会提议在网络浏览器中加入“禁止追踪”选项，以便用户告知广告商自己不愿被跟踪。',
              isLongSentence: true,
              note: 'propose doing sth.接动名词作宾语；so that引导目的状语从句，内嵌that宾语从句。',
              analysis: {
                patternName: '目的状语从句嵌套宾语从句',
                backboneEn: 'The FTC proposed adding a DNT option so that users could tell advertisers they did not want to be followed.',
                backboneZh: '联邦贸易委员会提议加入禁止追踪选项，以便用户告知广告商不愿被跟踪。',
                breakdown: [
                  { chunk: "America's Federal Trade Commission (FTC) proposed adding a \"do not track\" (DNT) option to internet browsers", roleLabel: '主干核心', explanation: 'propose后接动名词adding，交代政策倡议的提出方与具体方案。' },
                  { chunk: 'so that users could tell advertisers', roleLabel: '目的状语从句', explanation: '说明在浏览器中增设该功能的直接意图是赋予用户拒斥途径。' },
                  { chunk: 'that they did not want to be followed', roleLabel: '宾语从句', explanation: '作tell的直接宾语，follow在此作track的同义替换，避免重复。' }
                ],
                translationTip: '按时间与主谓顺译，so that译为“以便”或“好让”，使政策逻辑清晰连贯。',
                examPoint: '注意英文行文常用同义词替换避免重复：track与follow均指“追踪用户上网行为”。'
              }
            },
            {
              id: 't2-p3-s2',
              en: "Microsoft's Internet Explorer and Apple's Safari both offer DNT; Google's Chrome is due to do so this year.",
              segments: [
                { text: "Microsoft's Internet Explorer and Apple's Safari both offer DNT", role: 'main' },
                { text: '; ', role: 'normal' },
                { text: "Google's Chrome is due to do so this year.", role: 'main' }
              ],
              zh: '微软的IE浏览器和苹果的Safari都已提供DNT功能；谷歌的Chrome也预计于今年跟进。',
              isLongSentence: false,
              note: 'be due to do sth.意为“预定、预计做某事”。'
            },
            {
              id: 't2-p3-s3',
              en: 'In February the FTC and Digital Advertising Alliance (DAA) agreed that the industry would get cracking on responding to DNT requests.',
              segments: [
                { text: 'In February ', role: 'modifier' },
                { text: 'the FTC and Digital Advertising Alliance (DAA) agreed ', role: 'main' },
                { text: 'that the industry would get cracking on responding to DNT requests.', role: 'clause' }
              ],
              zh: '今年2月，联邦贸易委员会与数字广告联盟达成一致，行业将抓紧着手响应用户的DNT请求。',
              isLongSentence: false,
              note: 'get cracking是地道口语化习语，意为“立刻行动、抓紧开始做某事”，符合《经济学人》行文风格。'
            }
          ]
        },
        {
          id: 't2-p4',
          label: '第四段',
          summary: '交代微软默认开启DNT引爆争端的关键事件',
          sentences: [
            {
              id: 't2-p4-s1',
              en: 'On May 31st Microsoft set off the row.',
              segments: [
                { text: 'On May 31st ', role: 'modifier' },
                { text: 'Microsoft set off the row.', role: 'main' }
              ],
              zh: '5月31日，微软引爆了这场争端。',
              isLongSentence: false,
              note: '注意row在此读作/raʊ/，意为“激烈争吵、风波”，与“一排、划船”读音和词义均不同。'
            },
            {
              id: 't2-p4-s2',
              en: 'It said that Internet Explorer 10, the version due to appear with Windows 8, would have DNT as a default.',
              segments: [
                { text: 'It said ', role: 'main' },
                { text: 'that Internet Explorer 10', role: 'clause' },
                { text: ', ', role: 'normal' },
                { text: 'the version due to appear with Windows 8', role: 'modifier' },
                { text: ', ', role: 'normal' },
                { text: 'would have DNT as a default.', role: 'clause' }
              ],
              zh: '微软宣布，将随Windows 8一同推出的IE10浏览器会把DNT设为默认选项。',
              isLongSentence: false,
              note: 'as a default意为“作为默认设置”，这正是区别于其他浏览器的关键引爆点。'
            }
          ]
        },
        {
          id: 't2-p5',
          label: '第五段',
          summary: '展现广告商的恐慌与反对理由',
          sentences: [
            {
              id: 't2-p5-s1',
              en: 'Advertisers are horrified.',
              segments: [
                { text: 'Advertisers are horrified.', role: 'main' }
              ],
              zh: '广告商们大为震惊。',
              isLongSentence: false,
              note: '短句单独成句，制造强烈情绪冲击，引出下文原因剖析。'
            },
            {
              id: 't2-p5-s2',
              en: 'Human nature being what it is, most people stick with default settings.',
              segments: [
                { text: 'Human nature being what it is, ', role: 'modifier' },
                { text: 'most people stick with default settings.', role: 'main' }
              ],
              zh: '人性本就如此，大多数人都会沿用默认设置。',
              isLongSentence: false,
              note: 'Human nature being what it is为独立主格结构，常译作“鉴于人性如此”。stick with意为“坚持、维持不改”。'
            },
            {
              id: 't2-p5-s3',
              en: 'Few switch DNT on now, but if tracking is off it will stay off.',
              segments: [
                { text: 'Few switch DNT on now', role: 'main' },
                { text: ', ', role: 'normal' },
                { text: 'but ', role: 'connector' },
                { text: 'if tracking is off ', role: 'clause' },
                { text: 'it will stay off.', role: 'main' }
              ],
              zh: '如今很少有人会主动开启DNT，但如果追踪功能默认关闭，它就会一直保持关闭状态。',
              isLongSentence: false,
              note: 'few含否定意味，对比stay off精准点明默认值对用户行为的巨大惯性影响。'
            },
            {
              id: 't2-p5-s4',
              en: 'Bob Liodice, the chief executive of the Association of National Advertisers, says consumers will be worse off if the industry cannot collect information about their preferences.',
              segments: [
                { text: 'Bob Liodice', role: 'main' },
                { text: ', ', role: 'normal' },
                { text: 'the chief executive of the Association of National Advertisers', role: 'modifier' },
                { text: ', ', role: 'normal' },
                { text: 'says ', role: 'main' },
                { text: 'consumers will be worse off ', role: 'clause' },
                { text: 'if the industry cannot collect information about their preferences.', role: 'clause' }
              ],
              zh: '美国全国广告商协会首席执行官鲍勃表示，如果广告业无法收集消费者偏好信息，消费者的处境反而会更糟。',
              isLongSentence: true,
              note: '同位语介绍说话人身份，宾语从句中嵌套条件状语从句。be worse off意为“处境更差、利益受损”。',
              analysis: {
                patternName: '同位语插入与宾语从句嵌套条件从句',
                backboneEn: 'Bob Liodice says consumers will be worse off if the industry cannot collect information.',
                backboneZh: '鲍勃说，如果行业无法收集信息，消费者处境会更糟。',
                breakdown: [
                  { chunk: 'the chief executive of the Association of National Advertisers', roleLabel: '职务同位语', explanation: '说明其代表广告行业利益集团的立场，提示读者理性看待其言论。' },
                  { chunk: 'consumers will be worse off', roleLabel: '宾语从句结果', explanation: 'worse off与better off相对，这里用来为行业采集数据做辩护。' },
                  { chunk: 'if the industry cannot collect information about their preferences', roleLabel: '条件状语从句', explanation: '将无法追踪数据与损害用户体验直接挂钩。' }
                ],
                translationTip: '将同位语前置作定语修饰“鲍勃”，再把if条件句放在宾语从句结果之前更显自然。',
                examPoint: '阅读中代表特定行业协会高管的观点往往带有鲜明利益诉求，需与作者立场区分。'
              }
            },
            {
              id: 't2-p5-s5',
              en: 'People will not get fewer ads, he says, "they\'ll get less meaningful, less targeted ads."',
              segments: [
                { text: 'People will not get fewer ads, ', role: 'main' },
                { text: 'he says, ', role: 'normal' },
                { text: '"they\'ll get less meaningful, less targeted ads."', role: 'main' }
              ],
              zh: '他说，人们看到的广告并不会减少，“他们只会收到更无意义、针对性更差的广告。”',
              isLongSentence: false,
              note: '直接引语用less meaningful和less targeted补充说明上句的worse off。'
            }
          ]
        },
        {
          id: 't2-p6',
          label: '第六段',
          summary: '分析广告商是否会真正遵守DNT信号',
          sentences: [
            {
              id: 't2-p6-s1',
              en: 'It is not yet clear how advertisers will respond.',
              segments: [
                { text: 'It is not yet clear ', role: 'main' },
                { text: 'how advertisers will respond.', role: 'clause' }
              ],
              zh: '目前尚不清楚广告商们将作何回应。',
              isLongSentence: false,
              note: 'it为形式主语，真正主语是how引导的主语从句。'
            },
            {
              id: 't2-p6-s2',
              en: 'Getting a DNT signal does not oblige anyone to stop tracking, although some companies have promised to do so.',
              segments: [
                { text: 'Getting a DNT signal does not oblige anyone to stop tracking', role: 'main' },
                { text: ', ', role: 'normal' },
                { text: 'although ', role: 'connector' },
                { text: 'some companies have promised to do so.', role: 'clause' }
              ],
              zh: '收到DNT信号并不具有迫使任何人停止追踪的约束力，尽管部分企业已承诺会这样做。',
              isLongSentence: false,
              note: 'oblige sb. to do sth.意为“强迫、约束某人做某事”，揭示DNT缺乏法律强制力。'
            },
            {
              id: 't2-p6-s3',
              en: "Unable to tell whether someone really objects to behavioral ads or whether they are sticking with Microsoft's default, some may ignore a DNT signal and press on anyway.",
              segments: [
                { text: 'Unable to tell ', role: 'modifier' },
                { text: "whether someone really objects to behavioral ads or whether they are sticking with Microsoft's default", role: 'clause' },
                { text: ', ', role: 'normal' },
                { text: 'some may ignore a DNT signal and press on anyway.', role: 'main' }
              ],
              zh: '由于无法判断用户究竟是真的反感行为广告，还是仅仅沿用了微软的默认设置，一些企业可能会直接无视DNT信号，照常继续追踪。',
              isLongSentence: true,
              note: '形容词短语作原因状语前置，内嵌whether...or whether...选择性宾语从句，逻辑清晰紧凑。',
              analysis: {
                patternName: '形容词短语前置作原因状语',
                backboneEn: 'Some may ignore a DNT signal and press on anyway.',
                backboneZh: '一些企业可能会忽视DNT信号并照常继续。',
                breakdown: [
                  { chunk: 'Unable to tell', roleLabel: '原因状语起点', explanation: '相当于Because they are unable to tell，tell在此意为“分辨、判断”。' },
                  { chunk: "whether someone really objects to behavioral ads or whether they are sticking with Microsoft's default", roleLabel: '并列宾语从句', explanation: '指出默认设置反而削弱了DNT信号的真实表达效力。' },
                  { chunk: 'press on anyway', roleLabel: '并列谓语', explanation: 'press on意为“坚持下去、继续推进”，anyway强化无视态度的坚决。' }
                ],
                translationTip: '把Unable to tell译为“由于无法判断……”，两个whether并列译为“究竟是……还是……”。',
                examPoint: 'tell在考研阅读中高频考“辨别、区分”；press on为阅读常见动词短语。'
              }
            }
          ]
        },
        {
          id: 't2-p7',
          label: '第七段',
          summary: '探讨微软单方面行动的真实商业动机',
          sentences: [
            {
              id: 't2-p7-s1',
              en: 'Also unclear is why Microsoft has gone it alone.',
              segments: [
                { text: 'Also unclear is ', role: 'main' },
                { text: 'why Microsoft has gone it alone.', role: 'clause' }
              ],
              zh: '同样尚不明朗的是，微软为何要单打独斗走这一步。',
              isLongSentence: false,
              note: '全部倒装句，表语Also unclear前置与上段首句It is not yet clear形成衔接。go it alone意为“独自行动”。'
            },
            {
              id: 't2-p7-s2',
              en: 'After all, it has an ad business too, which it says will comply with DNT requests, though it is still working out how.',
              segments: [
                { text: 'After all, ', role: 'connector' },
                { text: 'it has an ad business too', role: 'main' },
                { text: ', ', role: 'normal' },
                { text: 'which it says will comply with DNT requests', role: 'clause' },
                { text: ', ', role: 'normal' },
                { text: 'though it is still working out how.', role: 'clause' }
              ],
              zh: '毕竟，微软自己也拥有广告业务，它声称该业务将遵守DNT请求，尽管目前仍在研究具体如何落实。',
              isLongSentence: false,
              note: 'comply with意为“遵守、符合”，work out意为“拟定出、弄清楚”。'
            },
            {
              id: 't2-p7-s3',
              en: 'If it is trying to upset Google, which relies almost wholly on advertising, it has chosen an indirect method: There is no guarantee that DNT by default will become the norm.',
              segments: [
                { text: 'If it is trying to upset Google', role: 'clause' },
                { text: ', ', role: 'normal' },
                { text: 'which relies almost wholly on advertising', role: 'clause' },
                { text: ', ', role: 'normal' },
                { text: 'it has chosen an indirect method: ', role: 'main' },
                { text: 'There is no guarantee ', role: 'main' },
                { text: 'that DNT by default will become the norm.', role: 'clause' }
              ],
              zh: '如果微软是想给几乎完全依赖广告的谷歌添堵，那它选择的手段也相当迂回：根本没有保证说默认开启DNT会成为行业规范。',
              isLongSentence: true,
              note: '冒号后用There is no guarantee that同位语从句解释为何手段是indirect的。',
              analysis: {
                patternName: '条件句嵌套定语从句与冒号解释',
                backboneEn: 'It has chosen an indirect method: there is no guarantee that DNT will become the norm.',
                backboneZh: '它选择了一种间接方法：没有保证DNT会成为规范。',
                breakdown: [
                  { chunk: 'If it is trying to upset Google, which relies almost wholly on advertising', roleLabel: '条件从句与定语从句', explanation: '点出潜在商业博弈对象谷歌，wholly强调广告是谷歌命脉。' },
                  { chunk: 'it has chosen an indirect method', roleLabel: '主句判断', explanation: 'indirect暗示该策略未必能直接奏效。' },
                  { chunk: 'that DNT by default will become the norm', roleLabel: '同位语从句', explanation: '解释说明guarantee的内容，the norm指“行业常态、通行标准”。' }
                ],
                translationTip: '冒号前译清“如果……那么……”，冒号后顺译说明间接原因，整句逻辑紧凑有力。',
                examPoint: 'upset此处意为“扰乱、打乱、给……添麻烦”，不要简单译成“使难过”。'
              }
            },
            {
              id: 't2-p7-s4',
              en: "DNT does not seem an obviously huge selling point for Windows 8—though the firm has compared some of its other products favorably with Google's on that count before.",
              segments: [
                { text: 'DNT does not seem an obviously huge selling point for Windows 8', role: 'main' },
                { text: '—', role: 'normal' },
                { text: 'though ', role: 'connector' },
                { text: "the firm has compared some of its other products favorably with Google's on that count before.", role: 'clause' }
              ],
              zh: 'DNT似乎算不上Windows 8什么显而易见的巨大卖点——尽管微软此前曾在隐私这一点上拿自家其他产品与谷歌作过有利于己方的对比。',
              isLongSentence: false,
              note: 'on that count意为“在这一点上、就那一方面而言”，回指隐私保护维度。'
            },
            {
              id: 't2-p7-s5',
              en: 'Brendon Lynch, Microsoft\'s chief privacy officer, blogged: "we believe consumers should have more control."',
              segments: [
                { text: 'Brendon Lynch', role: 'main' },
                { text: ', ', role: 'normal' },
                { text: "Microsoft's chief privacy officer", role: 'modifier' },
                { text: ', ', role: 'normal' },
                { text: 'blogged: ', role: 'main' },
                { text: '"we believe consumers should have more control."', role: 'clause' }
              ],
              zh: '微软首席隐私官布兰登在博客中写道：“我们认为消费者应当拥有更多控制权。”',
              isLongSentence: false,
              note: '引用微软官方冠冕堂皇的声明，为结尾反问作铺垫。'
            },
            {
              id: 't2-p7-s6',
              en: 'Could it really be that simple?',
              segments: [
                { text: 'Could it really be that simple?', role: 'main' }
              ],
              zh: '事情真的会那么简单吗？',
              isLongSentence: false,
              note: '全篇收束反问，言外之意是微软动机绝非“只为消费者着想”如此单纯，典型的《经济学人》含蓄讽刺收尾。'
            }
          ]
        }
      ],
      vocab: [
        { id: '2013-t2-fraction', word: 'fraction', ipa: '/ˈfrækʃən/', pos: '名词', meaning: '比例，小部分；分数', contextNote: '在经济与数据报道中常指整体中的一部分比例', collocation: 'this fraction can be much reduced（这一比例可大幅降低）' },
        { id: '2013-t2-fine-grained', word: 'fine-grained', ipa: '/ˌfaɪnˈɡreɪnd/', pos: '形容词', meaning: '精细化的，颗粒度细的', contextNote: '科技报道高频词，指细致入微的数据或分析', collocation: 'fine-grained information（精细化信息）' },
        { id: '2013-t2-explicit', word: 'explicit', ipa: '/ɪkˈsplɪsɪt/', pos: '形容词', meaning: '明确的，清楚的', contextNote: '与implicit（隐含的、默认的）互为反义词', collocation: 'explicit permission（明确许可）' },
        { id: '2013-t2-get-cracking', word: 'get cracking', ipa: '/ɡet ˈkrækɪŋ/', pos: '短语动词', meaning: '立即行动，抓紧动手', contextNote: '英媒常见生动习语，真题考查过其语境同义替换', collocation: 'get cracking on responding（抓紧着手回应）' },
        { id: '2013-t2-row', word: 'row', ipa: '/raʊ/', pos: '名词', meaning: '争吵，风波，争端', contextNote: '熟词僻义及多音字考点，此处读/raʊ/而非/rəʊ/', collocation: 'set off the row（引发争端）' },
        { id: '2013-t2-default', word: 'default', ipa: '/dɪˈfɔːlt/', pos: '名词', meaning: '默认设置；违约', contextNote: '互联网与金融双栖高频词，本文指软件初始默认状态', collocation: 'stick with default settings（沿用默认设置）' },
        { id: '2013-t2-worse-off', word: 'worse off', ipa: '/ˌwɜːs ˈɒf/', pos: '形容词短语', meaning: '处境更差，经济或利益受损', contextNote: '常与better off对比使用', collocation: 'consumers will be worse off（消费者处境会更糟）' },
        { id: '2013-t2-oblige', word: 'oblige', ipa: '/əˈblaɪdʒ/', pos: '动词', meaning: '强迫，约束，使承担义务', contextNote: '常见搭配be obliged to do sth.（被迫或有义务做某事）', collocation: 'oblige anyone to stop tracking（迫使任何人停止追踪）' },
        { id: '2013-t2-press-on', word: 'press on', ipa: '/pres ɒn/', pos: '短语动词', meaning: '继续推进，坚持进行', contextNote: '表达在阻力或不确定中依然不改做法', collocation: 'ignore a signal and press on（无视信号继续进行）' },
        { id: '2013-t2-comply', word: 'comply', ipa: '/kəmˈplaɪ/', pos: '动词', meaning: '遵守，服从，遵循', contextNote: '法律与商业核心词，固定搭配介词with', collocation: 'comply with DNT requests（遵守DNT请求）' },
        { id: '2013-t2-norm', word: 'norm', ipa: '/nɔːm/', pos: '名词', meaning: '规范，常态，通行标准', contextNote: '常见于制度与社会趋势讨论', collocation: 'become the norm（成为常态）' }
      ]
    },
    {
      id: '2013-text-3',
      indexLabel: '第三篇',
      title: '从长远尺度重估人类未来前景',
      topicTag: '科学与社会',
      sourceInfo: '选自《新科学家》，探讨以地质与物种演化时间尺度审视人类未来，反驳当代盛行的末世悲观论',
      overview: {
        mainIdea: '文章先对比过去对未来的乐观想象与当下笼罩全球的末世忧虑，随即指出这种悲观情绪实属多余。基于化石记录、世界自然保护联盟对智人的评级以及长远历史规律，人类拥有极大机会延续数十万年。相比难以预测的近期科技剧变，长远视角让我们更有把握预见并改善后代境遇。',
        authorAttitude: '作者对人类长远未来持理性乐观的态度（但并非盲目乐天，如末段所言To be sure, the future is not all rosy），明确反驳当下流行的悲观主义（gloominess is misplaced、a passing fad）。',
        examTips: '抓准全文“时间尺度对比”主线：前半部分纠偏“当下悲观”；第五、六段对比“短期未来（难以预测）”与“长期未来（有规律可循）”。命题常在细节题中考查IUCN报告含义、Long Now Foundation举例意图以及作者为何认为短期反而更难思考。',
        structureFlow: [
          { para: '第一段', label: '回顾昔日乐观愿景', detail: '指出几十年前人们普遍笃信科技将治愈人类一切疾苦。' },
          { para: '第二段', label: '呈现当下悲观氛围', detail: '列举小行星撞击、流感与气候变化，说明乌托邦已然失宠。' },
          { para: '第三段', label: '化石与评级反驳悲观', detail: '引用化石记录和IUCN“无危”评级，论证人类延续数十万年几率极高。' },
          { para: '第四段', label: '学界关注深远未来', detail: '以“长今基金会”万年机械钟为例，说明越来越多人开始严肃思考深远未来。' },
          { para: '第五段', label: '辨析近期预测之难', detail: '指出相比超长尺度，近期科技演变及其社会后果反而错综复杂、难以预测。' },
          { para: '第六段', label: '强调长期规律可循', detail: '提出以史为鉴，凭借已知长期模式可以对后代处境作出有据可依的预测。' },
          { para: '第七段', label: '理性乐观收束全文', detail: '定性悲观论不过是一时风尚，人类已足够博学去降低风险并改善后人命运。' }
        ]
      },
      paragraphs: [
        {
          id: 't3-p1',
          label: '第一段',
          summary: '回顾几十年前人们对科技与未来的乐观期待',
          sentences: [
            {
              id: 't3-p1-s1',
              en: 'Up until a few decades ago, our visions of the future were largely—though by no means uniformly—glowingly positive.',
              segments: [
                { text: 'Up until a few decades ago, ', role: 'modifier' },
                { text: 'our visions of the future were largely', role: 'main' },
                { text: '—though by no means uniformly—', role: 'clause' },
                { text: 'glowingly positive.', role: 'main' }
              ],
              zh: '直到几十年前，我们对未来的愿景大体上——尽管绝非千篇一律——仍是无比光明的。',
              isLongSentence: false,
              note: 'by no means意为“绝不、决非”，插入双破折号内起到严谨限定作用。'
            },
            {
              id: 't3-p1-s2',
              en: 'Science and technology would cure all the ills of humanity, leading to lives of fulfillment and opportunity for all.',
              segments: [
                { text: 'Science and technology would cure all the ills of humanity', role: 'main' },
                { text: ', ', role: 'normal' },
                { text: 'leading to lives of fulfillment and opportunity for all.', role: 'modifier' }
              ],
              zh: '人们相信科学技术将治愈人类的一切疾苦，为所有人带来充满成就感与机遇的生活。',
              isLongSentence: false,
              note: 'ill作名词复数指“弊病、疾苦、不幸”；leading to现在分词短语作自然结果状语。'
            }
          ]
        },
        {
          id: 't3-p2',
          label: '第二段',
          summary: '描绘当下乌托邦失宠与末世威胁感蔓延的现状',
          sentences: [
            {
              id: 't3-p2-s1',
              en: 'Now utopia has grown unfashionable, as we have gained a deeper appreciation of the range of threats facing us, from asteroid strike to epidemic flu to climate change.',
              segments: [
                { text: 'Now utopia has grown unfashionable', role: 'main' },
                { text: ', ', role: 'normal' },
                { text: 'as ', role: 'connector' },
                { text: 'we have gained a deeper appreciation of the range of threats ', role: 'clause' },
                { text: 'facing us', role: 'modifier' },
                { text: ', ', role: 'normal' },
                { text: 'from asteroid strike to epidemic flu to climate change.', role: 'modifier' }
              ],
              zh: '如今，乌托邦式幻想已经不再流行，因为我们对自身面临的种种威胁有了更深的认识，从小行星撞击、流行性感冒到气候变化皆在其列。',
              isLongSentence: false,
              note: 'appreciation此处意为“深刻认识、理解”，而非“感激、欣赏”。'
            },
            {
              id: 't3-p2-s2',
              en: 'You might even be tempted to assume that humanity has little future to look forward to.',
              segments: [
                { text: 'You might even be tempted to assume ', role: 'main' },
                { text: 'that humanity has little future to look forward to.', role: 'clause' }
              ],
              zh: '你甚至可能忍不住认为，人类几乎没有什么值得期待的未来了。',
              isLongSentence: false,
              note: 'be tempted to do sth.意为“忍不住想做某事”；little表否定，直击当下悲观心理。'
            }
          ]
        },
        {
          id: 't3-p3',
          label: '第三段',
          summary: '用化石记录和IUCN评级反驳人类的悲观论调',
          sentences: [
            {
              id: 't3-p3-s1',
              en: 'But such gloominess is misplaced.',
              segments: [
                { text: 'But ', role: 'connector' },
                { text: 'such gloominess is misplaced.', role: 'main' }
              ],
              zh: '但这种悲观情绪实属放错了地方。',
              isLongSentence: false,
              note: '全文核心转折句，直截了当反驳前两段铺陈的末世情绪。misplaced意为“不合时宜的、错误的”。'
            },
            {
              id: 't3-p3-s2',
              en: "The fossil record shows that many species have endured for millions of years—so why shouldn't we?",
              segments: [
                { text: 'The fossil record shows ', role: 'main' },
                { text: 'that many species have endured for millions of years', role: 'clause' },
                { text: '—', role: 'normal' },
                { text: 'so ', role: 'connector' },
                { text: "why shouldn't we?", role: 'main' }
              ],
              zh: '化石记录表明，许多物种都已延续了数百万年——那我们又为何不能呢？',
              isLongSentence: false,
              note: 'endure作不及物动词意为“持续存在、延续”；破折号后反问强化类比逻辑。'
            },
            {
              id: 't3-p3-s3',
              en: "Take a broader look at our species' place in the universe, and it becomes clear that we have an excellent chance of surviving for tens, if not hundreds, of thousands of years.",
              segments: [
                { text: "Take a broader look at our species' place in the universe", role: 'main' },
                { text: ', ', role: 'normal' },
                { text: 'and ', role: 'connector' },
                { text: 'it becomes clear ', role: 'main' },
                { text: 'that we have an excellent chance of surviving for tens, if not hundreds, of thousands of years.', role: 'clause' }
              ],
              zh: '以更宏阔的眼光审视我们这一物种在宇宙中的位置，便不难发现：我们极有可能延续数万年，甚至数十万年。',
              isLongSentence: true,
              note: '“祈使句+and+陈述句”表达条件与结果；tens, if not hundreds, of thousands of years为地道英文插入修辞。',
              analysis: {
                patternName: '祈使条件句与形式主语从句',
                backboneEn: 'Take a broader look, and it becomes clear that we have an excellent chance of surviving.',
                backboneZh: '放眼更宏阔的视角，显然我们有极大机会存活下来。',
                breakdown: [
                  { chunk: "Take a broader look at our species' place in the universe", roleLabel: '祈使条件分句', explanation: '等价于If we take a broader look，引导读者切换宏观宇宙时间视角。' },
                  { chunk: 'it becomes clear that...', roleLabel: '形式主语结构', explanation: 'it指代后面的that主语从句，突出结论的显而易见。' },
                  { chunk: 'for tens, if not hundreds, of thousands of years', roleLabel: '时间范围状语', explanation: 'if not插入语表递进强化，意为“数万年，就算不是数十万年”。' }
                ],
                translationTip: '把if not译成“就算不是……也至少……”或简洁译为“数万年乃至数十万年”，节奏更明快。',
                examPoint: 'if not作为插入语在议论文中通常用于修正并抬高或压低数量级，需准确辨识方向。'
              }
            },
            {
              id: 't3-p3-s4',
              en: 'Look up Homo sapiens in the "Red List" of threatened species of the International Union for the Conservation of Nature (IUCN), and you will read: "Listed as Least Concern as the species is very widely distributed, adaptable, currently increasing, and there are no major threats resulting in an overall population decline."',
              segments: [
                { text: 'Look up Homo sapiens in the "Red List" of threatened species of the International Union for the Conservation of Nature (IUCN)', role: 'main' },
                { text: ', ', role: 'normal' },
                { text: 'and ', role: 'connector' },
                { text: 'you will read: ', role: 'main' },
                { text: '"Listed as Least Concern ', role: 'clause' },
                { text: 'as ', role: 'connector' },
                { text: 'the species is very widely distributed, adaptable, currently increasing, and there are no major threats resulting in an overall population decline."', role: 'clause' }
              ],
              zh: '在世界自然保护联盟的受威胁物种“红色名录”中查阅智人词条，你会看到这样一句话：“被列为无危物种，因该物种分布极为广泛、适应力强、种群数量目前仍在增长，且不存在导致整体数量下降的重大威胁。”',
              isLongSentence: true,
              note: 'Homo sapiens指生物学上的“智人”；Least Concern是IUCN濒危等级中的最低级“无危”。',
              analysis: {
                patternName: '祈使句衔接权威名录引语',
                backboneEn: 'Look up Homo sapiens, and you will read: "Listed as Least Concern..."',
                backboneZh: '查阅智人词条，你会读到：“列为无危物种……”',
                breakdown: [
                  { chunk: 'Look up Homo sapiens in the "Red List"...', roleLabel: '祈使引导', explanation: '增强画面感与论证权威性，仿佛带读者亲手翻阅科学档案。' },
                  { chunk: 'as the species is very widely distributed, adaptable, currently increasing', roleLabel: '原因状语一至三', explanation: '三个正面生态特征直接支撑“无危”评级。' },
                  { chunk: 'and there are no major threats resulting in an overall population decline', roleLabel: '原因状语四及分词定语', explanation: 'resulting in作后置定语修饰threats，进一步否定灭绝风险。' }
                ],
                translationTip: '引号内按“结论（列为无危）+理由（因……）”顺序译出，符合官方百科条目行文习惯。',
                examPoint: '作者借权威机构对智人的冷峻生态评级制造轻松幽默感，间接瓦解末世恐慌。'
              }
            }
          ]
        },
        {
          id: 't3-p4',
          label: '第四段',
          summary: '举例说明研究机构开始认真思考深远未来',
          sentences: [
            {
              id: 't3-p4-s1',
              en: 'So what does our deep future hold?',
              segments: [
                { text: 'So ', role: 'connector' },
                { text: 'what does our deep future hold?', role: 'main' }
              ],
              zh: '那么，我们深远的未来究竟蕴藏着什么呢？',
              isLongSentence: false,
              note: '设问句顺势承接前段“延续数十万年”的判断，开启对“深远未来”探索的介绍。'
            },
            {
              id: 't3-p4-s2',
              en: 'A growing number of researchers and organizations are now thinking seriously about that question.',
              segments: [
                { text: 'A growing number of researchers and organizations ', role: 'main' },
                { text: 'are now thinking seriously about that question.', role: 'main' }
              ],
              zh: '如今，越来越多的研究者与机构正在认真思考这一问题。',
              isLongSentence: false,
              note: '总起介绍学界动向，为下文具体实例作铺垫。'
            },
            {
              id: 't3-p4-s3',
              en: 'For example, the Long Now Foundation has as its flagship project a mechanical clock that is designed to still be marking time thousands of years hence.',
              segments: [
                { text: 'For example, ', role: 'connector' },
                { text: 'the Long Now Foundation has as its flagship project a mechanical clock ', role: 'main' },
                { text: 'that is designed to still be marking time thousands of years hence.', role: 'clause' }
              ],
              zh: '例如，“长今基金会”的旗舰项目就是一座机械钟，其设计目标是数千年后依然能够精准走时。',
              isLongSentence: false,
              note: 'have as its flagship project A是宾语后置结构，正常语序为have a mechanical clock as its flagship project；hence在此作副词，意为“从今以后”。'
            }
          ]
        },
        {
          id: 't3-p5',
          label: '第五段',
          summary: '指出思考近期科技与社会演变反而更加复杂困难',
          sentences: [
            {
              id: 't3-p5-s1',
              en: 'Perhaps willfully, it may be easier to think about such lengthy timescales than about the more immediate future.',
              segments: [
                { text: 'Perhaps willfully, ', role: 'modifier' },
                { text: 'it may be easier to think about such lengthy timescales ', role: 'main' },
                { text: 'than about the more immediate future.', role: 'modifier' }
              ],
              zh: '或许带点一厢情愿的成分，思考如此漫长的时间尺度，可能反而比思考眼前的近期未来更容易。',
              isLongSentence: false,
              note: 'it作形式主语，比较对象是lengthy timescales与the more immediate future，形成出人意料的反差。'
            },
            {
              id: 't3-p5-s2',
              en: "The potential evolution of today's technology, and its social consequences, is dazzlingly complicated, and it's perhaps best left to science fiction writers and futurologists to explore the many possibilities we can envisage.",
              segments: [
                { text: "The potential evolution of today's technology, and its social consequences, is dazzlingly complicated", role: 'main' },
                { text: ', ', role: 'normal' },
                { text: 'and ', role: 'connector' },
                { text: "it's perhaps best left to science fiction writers and futurologists to explore the many possibilities ", role: 'main' },
                { text: 'we can envisage.', role: 'clause' }
              ],
              zh: '当今技术的潜在演变及其社会后果错综复杂得令人眼花缭乱，探索我们所能设想的种种可能性，或许还是交给科幻作家和未来学家更为合适。',
              isLongSentence: true,
              note: '两个并列主句，后半句it作形式主语指代不定式to explore...，we can envisage作省略关系词的定语从句。',
              analysis: {
                patternName: '并列复合句嵌套形式主语与定语从句',
                backboneEn: 'The potential evolution is complicated, and it is best left to writers to explore the possibilities.',
                backboneZh: '潜在演变极其复杂，最好留给作家们去探索各种可能性。',
                breakdown: [
                  { chunk: "The potential evolution of today's technology, and its social consequences, is dazzlingly complicated", roleLabel: '并列分句一', explanation: 'dazzlingly（令人目眩地）强化近期科技前景的不可预测性。' },
                  { chunk: "it's perhaps best left to science fiction writers and futurologists", roleLabel: '并列分句二核心', explanation: 'leave sth. to sb.改为被动，指专业分工上更适合交给想象力丰富的人群。' },
                  { chunk: 'to explore the many possibilities we can envisage', roleLabel: '真正主语及定语从句', explanation: 'envisage意为“设想、展望”，与前文vision呼应。' }
                ],
                translationTip: '将后半句的真正主语“探索我们所能设想的种种可能性”提前，读起来更符合中文表达习惯。',
                examPoint: '注意主谓一致：evolution与and its social consequences在此被视为一个整体概念，故用单数is。'
              }
            },
            {
              id: 't3-p5-s3',
              en: "That's one reason why we have launched Arc, a new publication dedicated to the near future.",
              segments: [
                { text: "That's one reason ", role: 'main' },
                { text: 'why we have launched Arc', role: 'clause' },
                { text: ', ', role: 'normal' },
                { text: 'a new publication dedicated to the near future.', role: 'modifier' }
              ],
              zh: '这也是我们创办《弧》（Arc）的原因之一——这是一本专注于探讨近期未来的新刊物。',
              isLongSentence: false,
              note: 'a new publication作Arc的同位语，dedicated to意为“致力于、专注于”。'
            }
          ]
        },
        {
          id: 't3-p6',
          label: '第六段',
          summary: '阐述从长远视角把握历史规律并作出有据预测的可能性',
          sentences: [
            {
              id: 't3-p6-s1',
              en: 'But take a longer view and there is a surprising amount that we can say with considerable assurance.',
              segments: [
                { text: 'But ', role: 'connector' },
                { text: 'take a longer view ', role: 'main' },
                { text: 'and ', role: 'connector' },
                { text: 'there is a surprising amount ', role: 'main' },
                { text: 'that we can say with considerable assurance.', role: 'clause' }
              ],
              zh: '但只要把眼光放长远，我们就能相当有把握地说出数量惊人的判断。',
              isLongSentence: false,
              note: '再次使用“祈使句+and”句型，与第三段结构形成巧妙呼应；with considerable assurance意为“颇有把握地”。'
            },
            {
              id: 't3-p6-s2',
              en: 'As so often, the past holds the key to the future: we have now identified enough of the long-term patterns shaping the history of the planet, and our species, to make evidence-based forecasts about the situations in which our descendants will find themselves.',
              segments: [
                { text: 'As so often, ', role: 'modifier' },
                { text: 'the past holds the key to the future: ', role: 'main' },
                { text: 'we have now identified enough of the long-term patterns ', role: 'main' },
                { text: 'shaping the history of the planet, and our species', role: 'modifier' },
                { text: ', ', role: 'normal' },
                { text: 'to make evidence-based forecasts about the situations ', role: 'modifier' },
                { text: 'in which our descendants will find themselves.', role: 'clause' }
              ],
              zh: '一如既往，过去掌握着通往未来的钥匙：我们如今已经识别出足够多塑造地球与人类历史的长期模式，足以对后代将置身其中的处境作出有据可依的预测。',
              isLongSentence: true,
              note: '冒号后是“enough...to...”结果结构，内嵌现在分词定语和介词提前定语从句，是典型考研长难句。',
              analysis: {
                patternName: '冒号解释与enough...to嵌套定语从句',
                backboneEn: 'We have identified enough of the long-term patterns to make evidence-based forecasts.',
                backboneZh: '我们已经识别出足够多的长期模式，足以作出基于证据的预测。',
                breakdown: [
                  { chunk: 'shaping the history of the planet, and our species', roleLabel: '现在分词后置定语', explanation: '修饰long-term patterns，界定这些规律的作用对象。' },
                  { chunk: 'to make evidence-based forecasts about the situations', roleLabel: '结果不定式', explanation: '与enough呼应，evidence-based体现科学理性的预测方法。' },
                  { chunk: 'in which our descendants will find themselves', roleLabel: '定语从句', explanation: '修饰situations，find oneself in a situation为固定搭配。' }
                ],
                translationTip: '按“已识别出足够多……的长期模式，足以对……作出有据预测”顺译，层级清晰。',
                examPoint: 'evidence-based（基于证据的）与前文科幻作家式的想象形成对比，凸显长期规律预测的严谨性。'
              }
            }
          ]
        },
        {
          id: 't3-p7',
          label: '第七段',
          summary: '定性悲观论只是一时风尚并收束于理性乐观',
          sentences: [
            {
              id: 't3-p7-s1',
              en: 'This long perspective makes the pessimistic view of our prospects seem more likely to be a passing fad.',
              segments: [
                { text: 'This long perspective makes the pessimistic view of our prospects seem ', role: 'main' },
                { text: 'more likely to be a passing fad.', role: 'main' }
              ],
              zh: '这种长远视角让我们对自身前景的悲观论调看起来更像是一阵转瞬即逝的风尚。',
              isLongSentence: false,
              note: 'passing fad意为“过眼云烟般的时尚、一时潮流”，与第一段unfashionable首尾呼应。'
            },
            {
              id: 't3-p7-s2',
              en: 'To be sure, the future is not all rosy.',
              segments: [
                { text: 'To be sure, ', role: 'connector' },
                { text: 'the future is not all rosy.', role: 'main' }
              ],
              zh: '诚然，未来并非一片美好光明。',
              isLongSentence: false,
              note: 'to be sure引出让步缓冲，体现作者论述的客观与克制；not all为部分否定。'
            },
            {
              id: 't3-p7-s3',
              en: 'But we are now knowledgeable enough to reduce many of the risks that threatened the existence of earlier humans, and to improve the lot of those to come.',
              segments: [
                { text: 'But ', role: 'connector' },
                { text: 'we are now knowledgeable enough to reduce many of the risks ', role: 'main' },
                { text: 'that threatened the existence of earlier humans', role: 'clause' },
                { text: ', and ', role: 'connector' },
                { text: 'to improve the lot of those to come.', role: 'main' }
              ],
              zh: '但我们如今已具备足够的知识，既能降低许多曾威胁早期人类生存的风险，又能改善后来者的命运。',
              isLongSentence: false,
              note: 'the lot此处是高频熟词僻义，意为“命运、境遇”，those to come指未来的子孙后代。'
            }
          ]
        }
      ],
      vocab: [
        { id: '2013-t3-vision', word: 'vision', ipa: '/ˈvɪʒən/', pos: '名词', meaning: '愿景，构想；视力', contextNote: '在未来学和商业语境中多指对未来的长远想象', collocation: 'visions of the future（对未来的愿景）' },
        { id: '2013-t3-appreciation', word: 'appreciation', ipa: '/əˌpriːʃiˈeɪʃən/', pos: '名词', meaning: '深刻认识，理解；欣赏；感激', contextNote: '搭配of threats等负面词时只能译为“认识、察觉”', collocation: 'gain a deeper appreciation of threats（更深入认识威胁）' },
        { id: '2013-t3-gloominess', word: 'gloominess', ipa: '/ˈɡluːminəs/', pos: '名词', meaning: '悲观情绪，阴郁，沮丧', contextNote: '由gloom派生，与后文pessimistic view同义呼应', collocation: 'such gloominess is misplaced（这种悲观实属多余）' },
        { id: '2013-t3-misplaced', word: 'misplaced', ipa: '/ˌmɪsˈpleɪst/', pos: '形容词', meaning: '错误的，不合时宜的，放错地方的', contextNote: '评价态度、信任或忧虑毫无根据时的常用词', collocation: 'misplaced optimism（盲目不合时宜的乐观）' },
        { id: '2013-t3-endure', word: 'endure', ipa: '/ɪnˈdjʊə/', pos: '动词', meaning: '持续存在，延续；忍受', contextNote: '本文作不及物动词强调物种在漫长地质时期内的存续', collocation: 'endure for millions of years（延续数百万年）' },
        { id: '2013-t3-flagship', word: 'flagship', ipa: '/ˈflæɡʃɪp/', pos: '名词', meaning: '旗舰，核心招牌项目', contextNote: '原指旗舰战舰，现代常作定语修饰核心产品或项目', collocation: 'flagship project（旗舰项目）' },
        { id: '2013-t3-hence', word: 'hence', ipa: '/hens/', pos: '副词', meaning: '从今以后；因此', contextNote: '跟在时间段之后表示“……年之后”，是考研阅读少见熟词僻义', collocation: 'thousands of years hence（数千年后）' },
        { id: '2013-t3-envisage', word: 'envisage', ipa: '/ɪnˈvɪzɪdʒ/', pos: '动词', meaning: '设想，展望，预见', contextNote: '比imagine更正式，常用于规划与未来预测文本', collocation: 'possibilities we can envisage（我们能设想的可能性）' },
        { id: '2013-t3-assurance', word: 'assurance', ipa: '/əˈʃʊərəns/', pos: '名词', meaning: '把握，确信；保证', contextNote: '表达判断可靠度时常搭配介词with', collocation: 'with considerable assurance（颇有把握地）' },
        { id: '2013-t3-fad', word: 'fad', ipa: '/fæd/', pos: '名词', meaning: '一时的风尚，短暂流行', contextNote: '带有“缺乏持久性、不久便会过时”的评价色彩', collocation: 'a passing fad（一阵转瞬即逝的风尚）' },
        { id: '2013-t3-lot', word: 'lot', ipa: '/lɒt/', pos: '名词', meaning: '命运，境遇；许多', contextNote: '熟词僻义重点，搭配improve/share常指生活命运', collocation: 'improve the lot of those to come（改善后人境遇）' }
      ]
    },
    {
      id: '2013-text-4',
      indexLabel: '第四篇',
      title: '最高法院裁定亚利桑那州移民法与联邦分权',
      topicTag: '政治与法律',
      sourceInfo: '选自《华尔街日报》社论，评析2012年美国最高法院就“亚利桑那州诉美国政府案”作出的里程碑裁决',
      overview: {
        mainIdea: '围绕美国最高法院对亚利桑那州移民法的裁决，文章清晰区分了“政策胜负”与“宪法胜负”两个层面：法院以5比3推翻了亚利桑那州四项争议条款中的三项，给奥巴马政府带来温和政策胜利；但在更核心的宪法问题上，全体8位大法官一致否决了白宫试图以自身执法优先级推翻合法州法律的越权主张，维护了联邦与州之间的宪法分权平衡。',
        authorAttitude: '作者立场鲜明偏向维护宪法分权与限制联邦行政越权，认为8比0一致驳回奥巴马政府的主张是完全正确的（由a shocking assertion、rightly rejected、remarkable claim等词直接印证）。',
        examTips: '法政文章最忌混淆“谁对谁错”和“哪几项条款”。读懂全文只要牢牢咬住两个比分：5比3（仅针对亚利桑那州部分具体条款，涉及联邦是否“占据立法领域”）与8比0（针对奥巴马政府试图凭行政偏好废止州法的越权主张）。',
        structureFlow: [
          { para: '第一段', label: '点明双重裁决结果', detail: '开篇抛出5比3的政策小胜与8比0的宪法惨败，定下全文评论基调。' },
          { para: '第二段', label: '概述案件争议条款', detail: '说明多数派推翻四项条款中的三项，并重申联邦享有归化立法与法律优先地位的宪法原则。' },
          { para: '第三段', label: '解释推翻三项之理', detail: '引述肯尼迪大法官意见，指出国会已“占据该领域”，亚利桑那州越界侵入联邦特权。' },
          { para: '第四段', label: '保留核查身份条款', detail: '说明法院允许州警察核查接触执法人员的合法身份，这符合国会倡导的联邦与州合作框架。' },
          { para: '第五段', label: '交代反对派分歧', detail: '区分阿利托、托马斯的局部异议与斯卡利亚对州权的更强硬辩护。' },
          { para: '第六段', label: '剖析白宫行政越权', detail: '指出8比0一致否决的核心在于白宫声称可凭自身执法优先级废除合宪合法的州法律。' },
          { para: '第七段', label: '总结分权法理底线', detail: '重申国会从未禁止州核查移民身份，白宫妄图以自身消极执法绑架各州，遭全体法官理所当然地驳回。' }
        ]
      },
      paragraphs: [
        {
          id: 't4-p1',
          label: '第一段',
          summary: '开篇对比5比3政策小胜与8比0宪法惨败',
          sentences: [
            {
              id: 't4-p1-s1',
              en: "On a five to three vote, the Supreme Court knocked out much of Arizona's immigration law Monday—a modest policy victory for the Obama Administration.",
              segments: [
                { text: 'On a five to three vote, ', role: 'modifier' },
                { text: "the Supreme Court knocked out much of Arizona's immigration law Monday", role: 'main' },
                { text: '—', role: 'normal' },
                { text: 'a modest policy victory for the Obama Administration.', role: 'modifier' }
              ],
              zh: '周一，美国最高法院以五比三的表决结果推翻了亚利桑那州移民法的大部分条款——这对奥巴马政府而言是一场温和的政策胜利。',
              isLongSentence: false,
              note: 'knock out在法律语境下意为“驳回、推翻、宣告无效”。破折号后名词短语对整件事作出定性评价。'
            },
            {
              id: 't4-p1-s2',
              en: "But on the more important matter of the Constitution, the decision was an 8-0 defeat for the Administration's effort to upset the balance of power between the federal government and the states.",
              segments: [
                { text: 'But ', role: 'connector' },
                { text: 'on the more important matter of the Constitution, ', role: 'modifier' },
                { text: 'the decision was an 8-0 defeat ', role: 'main' },
                { text: "for the Administration's effort to upset the balance of power between the federal government and the states.", role: 'modifier' }
              ],
              zh: '但在更为重要的宪法层面上，这一裁决却标志着奥巴马政府试图打破联邦政府与各州之间权力平衡的图谋以八比零惨败。',
              isLongSentence: false,
              note: 'upset the balance of power意为“打破权力平衡”；8-0表明保守派与自由派大法官达成罕见一致。'
            }
          ]
        },
        {
          id: 't4-p2',
          label: '第二段',
          summary: '介绍案件涉及的四项条款及公认的宪法原则',
          sentences: [
            {
              id: 't4-p2-s1',
              en: "In Arizona v. United States, the majority overturned three of the four contested provisions of Arizona's controversial plan to have state and local police enforce federal immigration law.",
              segments: [
                { text: 'In Arizona v. United States, ', role: 'modifier' },
                { text: 'the majority overturned three of the four contested provisions ', role: 'main' },
                { text: "of Arizona's controversial plan to have state and local police enforce federal immigration law.", role: 'modifier' }
              ],
              zh: '在“亚利桑那州诉美国政府案”中，多数派大法官推翻了该州极具争议方案中四项受质疑条款里的三项，该方案原本旨在让州和地方警察执行联邦移民法。',
              isLongSentence: false,
              note: 'overturn意为“推翻（法律或裁决）”，provision作法律术语指“条款、规定”。'
            },
            {
              id: 't4-p2-s2',
              en: 'The Constitutional principles that Washington alone has the power to "establish a uniform Rule of Naturalization" and that federal laws precede state laws are noncontroversial.',
              segments: [
                { text: 'The Constitutional principles ', role: 'main' },
                { text: 'that Washington alone has the power to "establish a uniform Rule of Naturalization" ', role: 'clause' },
                { text: 'and ', role: 'connector' },
                { text: 'that federal laws precede state laws ', role: 'clause' },
                { text: 'are noncontroversial.', role: 'main' }
              ],
              zh: '唯有华盛顿拥有“制定统一归化规则”的权力，以及联邦法律优先于州法律，这两项宪法原则是毫无争议的。',
              isLongSentence: true,
              note: '两个并列that同位语从句解释The Constitutional principles，将主语拉长后接系表结构are noncontroversial。',
              analysis: {
                patternName: '双重并列同位语从句分隔主谓',
                backboneEn: 'The Constitutional principles are noncontroversial.',
                backboneZh: '这些宪法原则是毫无争议的。',
                breakdown: [
                  { chunk: 'that Washington alone has the power to "establish a uniform Rule of Naturalization"', roleLabel: '同位语从句一', explanation: 'Washington代指联邦政府；Naturalization指“归化、入籍”。' },
                  { chunk: 'and that federal laws precede state laws', roleLabel: '同位语从句二', explanation: 'precede意为“优先于、高于”，点明联邦法律最高效力原则。' },
                  { chunk: 'are noncontroversial', roleLabel: '系表谓语', explanation: '因有两个并列从句修饰复数principles，收束短促有力。' }
                ],
                translationTip: '英文主语头重脚轻，中文可将两个同位语从句先完整译出，再接“这两项宪法原则毫无争议”。',
                examPoint: 'reading长主语识别技巧：找到第二个that并列结构并一路扫到谓语动词are，瞬间看清主干。'
              }
            },
            {
              id: 't4-p2-s3',
              en: 'Arizona had attempted to fashion state policies that ran parallel to the existing federal ones.',
              segments: [
                { text: 'Arizona had attempted to fashion state policies ', role: 'main' },
                { text: 'that ran parallel to the existing federal ones.', role: 'clause' }
              ],
              zh: '亚利桑那州此前试图制定一套与现行联邦政策并行不悖的州级政策。',
              isLongSentence: false,
              note: 'fashion作动词意为“制定、打造”；run parallel to意为“与……平行、并行不悖”。'
            }
          ]
        },
        {
          id: 't4-p3',
          label: '第三段',
          summary: '阐述多数派推翻三项条款的核心法理依据',
          sentences: [
            {
              id: 't4-p3-s1',
              en: "Justice Anthony Kennedy, joined by Chief Justice John Roberts and the Court's liberals, ruled that the state flew too close to the federal sun.",
              segments: [
                { text: 'Justice Anthony Kennedy', role: 'main' },
                { text: ', ', role: 'normal' },
                { text: "joined by Chief Justice John Roberts and the Court's liberals", role: 'modifier' },
                { text: ', ', role: 'normal' },
                { text: 'ruled ', role: 'main' },
                { text: 'that the state flew too close to the federal sun.', role: 'clause' }
              ],
              zh: '大法官安东尼在首席大法官约翰及院内自由派法官的支持下裁定，该州的做法飞得离“联邦太阳”太近了。',
              isLongSentence: false,
              note: 'flew too close to the federal sun化用希腊神话伊卡洛斯典故，形象比喻亚利桑那州越界侵犯了联邦专属权力。'
            },
            {
              id: 't4-p3-s2',
              en: 'On the overturned provisions the majority held that Congress had deliberately "occupied the field" and Arizona has thus intruded on the federal\'s privileged powers.',
              segments: [
                { text: 'On the overturned provisions ', role: 'modifier' },
                { text: 'the majority held ', role: 'main' },
                { text: 'that Congress had deliberately "occupied the field" ', role: 'clause' },
                { text: 'and ', role: 'connector' },
                { text: "Arizona has thus intruded on the federal's privileged powers.", role: 'clause' }
              ],
              zh: '针对被推翻的三项条款，多数派认为国会早已蓄意“占据了该立法领域”，因此亚利桑那州侵入了联邦的特权范围。',
              isLongSentence: false,
              note: 'hold在法律报道中常作“裁定、认定”解；intrude on意为“侵犯、侵占”。'
            }
          ]
        },
        {
          id: 't4-p4',
          label: '第四段',
          summary: '说明最高法院保留了州警察核查移民身份的条款',
          sentences: [
            {
              id: 't4-p4-s1',
              en: 'However, the Justices said that Arizona police would be allowed to verify the legal status of people who come in contact with law enforcement.',
              segments: [
                { text: 'However, ', role: 'connector' },
                { text: 'the Justices said ', role: 'main' },
                { text: 'that Arizona police would be allowed to verify the legal status of people ', role: 'clause' },
                { text: 'who come in contact with law enforcement.', role: 'clause' }
              ],
              zh: '然而，大法官们表示，亚利桑那州警方将被允许核实那些与执法部门发生接触的人员的合法身份。',
              isLongSentence: false,
              note: 'verify意为“核实、查证”；law enforcement在此指执法机关或执法人员。'
            },
            {
              id: 't4-p4-s2',
              en: "That's because Congress has always envisioned joint federal-state immigration enforcement and explicitly encourages state officers to share information and cooperate with federal colleagues.",
              segments: [
                { text: "That's because ", role: 'connector' },
                { text: 'Congress has always envisioned joint federal-state immigration enforcement ', role: 'clause' },
                { text: 'and ', role: 'connector' },
                { text: 'explicitly encourages state officers to share information and cooperate with federal colleagues.', role: 'clause' }
              ],
              zh: '这是因为国会一贯设想由联邦与州联合执行移民法，并明确鼓励州执法人员与联邦同僚共享信息、通力合作。',
              isLongSentence: false,
              note: 'envision意为“设想、展望”；explicitly对应前文clearly，说明联邦法从未排斥地方合作。'
            }
          ]
        },
        {
          id: 't4-p5',
          label: '第五段',
          summary: '区分三位异议大法官的不同法理立场',
          sentences: [
            {
              id: 't4-p5-s1',
              en: 'Two of the three objecting Justices—Samuel Alito and Clarence Thomas—agreed with this Constitutional logic but disagreed about which Arizona rules conflicted with the federal statute.',
              segments: [
                { text: 'Two of the three objecting Justices', role: 'main' },
                { text: '—Samuel Alito and Clarence Thomas—', role: 'modifier' },
                { text: 'agreed with this Constitutional logic ', role: 'main' },
                { text: 'but ', role: 'connector' },
                { text: 'disagreed about ', role: 'main' },
                { text: 'which Arizona rules conflicted with the federal statute.', role: 'clause' }
              ],
              zh: '三位持反对意见的大法官中有两位——塞缪尔和克拉伦斯——认同这一宪法逻辑，但在亚利桑那州究竟哪些规定与联邦成文法相冲突的问题上持有异议。',
              isLongSentence: true,
              note: 'statute指经立法机关通过的“成文法、法规”；注意两位法官认同大框架，仅对具体条款归属有分歧。',
              analysis: {
                patternName: '破折号同位语与转折并列谓语嵌套宾语从句',
                backboneEn: 'Two Justices agreed with this logic but disagreed about which rules conflicted with the statute.',
                backboneZh: '两位大法官认同这一逻辑，但对哪些规定与联邦法冲突持异议。',
                breakdown: [
                  { chunk: '—Samuel Alito and Clarence Thomas—', roleLabel: '同位语插入', explanation: '明确指代三位反对派大法官中的具体两位，与下句斯卡利亚形成区分。' },
                  { chunk: 'agreed with this Constitutional logic but disagreed about...', roleLabel: '转折并列谓语', explanation: '先让步肯定共识，再用but精准锁定分歧点在于执行边界而非宪法原则。' },
                  { chunk: 'which Arizona rules conflicted with the federal statute', roleLabel: '宾语从句', explanation: '作介词about的宾语，conflict with意为“与……相冲突”。' }
                ],
                translationTip: '破折号内保留姓名插入说明，后半句转折译清“认同……但在……问题上持有异议”。',
                examPoint: '阅读理解题常混淆多位法官的立场，注意区分“局部规则分歧”与“原则性反对”。'
              }
            },
            {
              id: 't4-p5-s2',
              en: 'The only major objection came from Justice Antonin Scalia, who offered an even more robust defense of state privileges going back to the Alien and Sedition Acts.',
              segments: [
                { text: 'The only major objection came from Justice Antonin Scalia', role: 'main' },
                { text: ', ', role: 'normal' },
                { text: 'who offered an even more robust defense of state privileges ', role: 'clause' },
                { text: 'going back to the Alien and Sedition Acts.', role: 'modifier' }
              ],
              zh: '唯一重大的原则性反对来自安东尼大法官，他援引可追溯至《外侨和煽动叛乱法案》的历史渊源，为州特权作出了更加强硬的辩护。',
              isLongSentence: false,
              note: 'robust意为“强有力的、强健的”；go back to指历史法律渊源“追溯至”。'
            }
          ]
        },
        {
          id: 't4-p6',
          label: '第六段',
          summary: '揭露白宫试图凭行政优先级废止州法的越权主张',
          sentences: [
            {
              id: 't4-p6-s1',
              en: 'The 8-0 objection to President Obama turns on what Justice Samuel Alito describes in his objection as "a shocking assertion of federal executive power".',
              segments: [
                { text: 'The 8-0 objection to President Obama turns on ', role: 'main' },
                { text: 'what Justice Samuel Alito describes in his objection as "a shocking assertion of federal executive power".', role: 'clause' }
              ],
              zh: '全体大法官以八比零一致驳回奥巴马总统，其关键症结在于塞缪尔大法官在反对意见中所斥责的“对联邦行政权力的惊人宣示”。',
              isLongSentence: true,
              note: 'turn on在此是核心短语，意为“取决于、围绕着……这一关键点”。what引导宾语从句。',
              analysis: {
                patternName: '核心短语搭配what宾语从句',
                backboneEn: 'The 8-0 objection turns on what Justice Alito describes as "a shocking assertion".',
                backboneZh: '八比零的反对取决于阿利托大法官所称的“惊人宣示”。',
                breakdown: [
                  { chunk: 'The 8-0 objection to President Obama', roleLabel: '主语', explanation: '呼应首段8-0 defeat，将视角切回全文真正的重点宪法议题。' },
                  { chunk: 'turns on', roleLabel: '核心谓语动词', explanation: '考研阅读熟词僻义重点，相当于depends on/hinges on。' },
                  { chunk: 'what Justice Samuel Alito describes in his objection as "a shocking assertion of federal executive power"', roleLabel: '宾语从句', explanation: 'describe A as B结构，shocking一词高度契合社论批判白宫越权的立场。' }
                ],
                translationTip: '把turns on灵活译为“其关键在于”或“聚焦于”，再顺译宾语从句内的评价引语。',
                examPoint: 'turn on在考研真题中多次考查“取决于”，与“打开开关”截然不同。'
              }
            },
            {
              id: 't4-p6-s2',
              en: "The White House argued that Arizona's laws conflicted with its enforcement priorities, even if state laws complied with federal statutes to the letter.",
              segments: [
                { text: 'The White House argued ', role: 'main' },
                { text: "that Arizona's laws conflicted with its enforcement priorities", role: 'clause' },
                { text: ', ', role: 'normal' },
                { text: 'even if ', role: 'connector' },
                { text: 'state laws complied with federal statutes to the letter.', role: 'clause' }
              ],
              zh: '白宫辩称，即使州法律一字不差地遵循了联邦成文法，它们仍与白宫的执法优先事项相冲突。',
              isLongSentence: false,
              note: 'to the letter为固定习语，意为“一字不差地、严格地照字面”。'
            },
            {
              id: 't4-p6-s3',
              en: 'In effect, the White House claimed that it could invalidate any otherwise legitimate state law that it disagrees with.',
              segments: [
                { text: 'In effect, ', role: 'connector' },
                { text: 'the White House claimed ', role: 'main' },
                { text: 'that it could invalidate any otherwise legitimate state law ', role: 'clause' },
                { text: 'that it disagrees with.', role: 'clause' }
              ],
              zh: '实际上，白宫是在宣称自己可以废除任何原本合法、只是不合其意的州法律。',
              isLongSentence: false,
              note: 'invalidate意为“使无效、废除”；otherwise在此意为“在其他方面、原本”。'
            }
          ]
        },
        {
          id: 't4-p7',
          label: '第七段',
          summary: '总结联邦与州权边界并肯定全体法官驳回行政越权',
          sentences: [
            {
              id: 't4-p7-s1',
              en: 'Some powers do belong exclusively to the federal government, and control of citizenship and the borders is among them.',
              segments: [
                { text: 'Some powers do belong exclusively to the federal government', role: 'main' },
                { text: ', ', role: 'normal' },
                { text: 'and ', role: 'connector' },
                { text: 'control of citizenship and the borders is among them.', role: 'main' }
              ],
              zh: '有些权力确实专属于联邦政府，公民身份与边境控制权便在其列。',
              isLongSentence: false,
              note: 'do用于肯定句中表强调；exclusively意为“专属地、排他地”。'
            },
            {
              id: 't4-p7-s2',
              en: 'But if Congress wanted to prevent states from using their own resources to check immigration status, it could.',
              segments: [
                { text: 'But ', role: 'connector' },
                { text: 'if Congress wanted to prevent states from using their own resources to check immigration status, ', role: 'clause' },
                { text: 'it could.', role: 'main' }
              ],
              zh: '但如果国会真想阻止各州动用自身资源去核查移民身份，它本可以立法这么做。',
              isLongSentence: false,
              note: '虚拟语气表达与事实相反的假设，突出“有权立法禁止却从未禁止”的事实。'
            },
            {
              id: 't4-p7-s3',
              en: 'It never did so.',
              segments: [
                { text: 'It never did so.', role: 'main' }
              ],
              zh: '但它从未这么做过。',
              isLongSentence: false,
              note: '极短句单独成句，斩钉截铁击穿白宫论据。'
            },
            {
              id: 't4-p7-s4',
              en: "The Administration was in essence asserting that because it didn't want to carry out Congress's immigration wishes, no state should be allowed to do so either.",
              segments: [
                { text: 'The Administration was in essence asserting ', role: 'main' },
                { text: 'that ', role: 'connector' },
                { text: "because it didn't want to carry out Congress's immigration wishes, ", role: 'clause' },
                { text: 'no state should be allowed to do so either.', role: 'clause' }
              ],
              zh: '奥巴马政府本质上是在宣称，既然自己不愿执行国会的移民立法意愿，那么任何州也不应当被允许这么做。',
              isLongSentence: true,
              note: 'that宾语从句内部前置because原因从句，把白宫荒谬的逻辑赤裸裸地剥离出来。',
              analysis: {
                patternName: '宾语从句内前置原因状语从句',
                backboneEn: 'The Administration was asserting that no state should be allowed to do so.',
                backboneZh: '政府本质上在宣称任何州都不应被允许这样做。',
                breakdown: [
                  { chunk: 'in essence', roleLabel: '评述插入语', explanation: '等价于essentially，剥去白宫官僚辞令直指其核心企图。' },
                  { chunk: "because it didn't want to carry out Congress's immigration wishes", roleLabel: '原因状语从句', explanation: 'carry out意为“执行、贯彻”，揭示行政部门消极履职。' },
                  { chunk: 'no state should be allowed to do so either', roleLabel: '宾语从句主干', explanation: 'do so指代前文执行国会意愿，either强化同样不许的霸道逻辑。' }
                ],
                translationTip: '先译“政府本质上是在宣称”，紧接着用“既然……那么……也……”顺译因果逻辑，犀利度十足。',
                examPoint: '作者通过in essence重述对方观点，完成全篇最有力的一击，常考推理判断与作者态度。'
              }
            },
            {
              id: 't4-p7-s5',
              en: 'Every Justice rightly rejected this remarkable claim.',
              segments: [
                { text: 'Every Justice rightly rejected this remarkable claim.', role: 'main' }
              ],
              zh: '每一位大法官都理所当然地驳回了这一荒诞的主张。',
              isLongSentence: false,
              note: 'rightly直接摊牌作者赞赏态度；remarkable此处为反讽贬义，意为“惊人荒谬的”。'
            }
          ]
        }
      ],
      vocab: [
        { id: '2013-t4-knock-out', word: 'knock out', ipa: '/nɒk aʊt/', pos: '短语动词', meaning: '推翻，废除，宣告无效', contextNote: '法律报道中替代strike down表示废止条款', collocation: "knock out much of Arizona's law（推翻亚利桑那州大部分法律）" },
        { id: '2013-t4-overturn', word: 'overturn', ipa: '/ˌəʊvəˈtɜːn/', pos: '动词', meaning: '推翻（裁决、法规）；倾覆', contextNote: '司法题材超高频核心动词', collocation: 'overturn three of the four provisions（推翻四项条款中的三项）' },
        { id: '2013-t4-provision', word: 'provision', ipa: '/prəˈvɪʒən/', pos: '名词', meaning: '（法律）条款，规定；供应', contextNote: '熟词僻义重点，复数常指法案具体条文', collocation: 'contested provisions（受争议条款）' },
        { id: '2013-t4-precede', word: 'precede', ipa: '/prɪˈsiːd/', pos: '动词', meaning: '优先于，高于；先于', contextNote: '在法律语境下指法律效力位阶更高', collocation: 'federal laws precede state laws（联邦法优先于州法）' },
        { id: '2013-t4-intrude', word: 'intrude', ipa: '/ɪnˈtruːd/', pos: '动词', meaning: '侵犯，侵占；闯入', contextNote: '固定搭配介词on或into，表示越界干涉', collocation: 'intrude on privileged powers（侵入特权范围）' },
        { id: '2013-t4-verify', word: 'verify', ipa: '/ˈverɪfaɪ/', pos: '动词', meaning: '核实，查证，证实', contextNote: '常见于法律、新闻与科学实证文本', collocation: 'verify the legal status（核实合法身份）' },
        { id: '2013-t4-statute', word: 'statute', ipa: '/ˈstætʃuːt/', pos: '名词', meaning: '成文法，法规，法令', contextNote: '与判例法相对，由议会正式通过', collocation: 'the federal statute（联邦成文法）' },
        { id: '2013-t4-turn-on', word: 'turn on', ipa: '/tɜːn ɒn/', pos: '短语动词', meaning: '取决于，以……为关键', contextNote: '极其经典的考研熟词僻义短语', collocation: 'turns on a shocking assertion（关键在于一项惊人宣示）' },
        { id: '2013-t4-invalidate', word: 'invalidate', ipa: '/ɪnˈvælɪdeɪt/', pos: '动词', meaning: '使无效，废除，驳倒', contextNote: '由valid加否定前缀与动词后缀构成', collocation: 'invalidate any legitimate state law（废除任何合法州法）' },
        { id: '2013-t4-exclusively', word: 'exclusively', ipa: '/ɪkˈskluːsɪvli/', pos: '副词', meaning: '专属地，排他地，专门地', contextNote: '用于界定权限归属范围', collocation: 'belong exclusively to the federal government（专属于联邦政府）' },
        { id: '2013-t4-remarkable', word: 'remarkable', ipa: '/rɪˈmɑːkəbəl/', pos: '形容词', meaning: '惊人荒谬的；显著的', contextNote: '本文尾句结合rightly rejected明显作讽刺反语使用', collocation: 'this remarkable claim（这一惊人荒谬的主张）' }
      ]
    }
  ]
};

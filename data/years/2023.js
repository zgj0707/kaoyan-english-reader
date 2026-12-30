window.KAOYAN_DATA = window.KAOYAN_DATA || {};

window.KAOYAN_DATA[2023] = {
  year: 2023,
  title: '2023年考研英语一',
  passages: [
    {
      id: '2023-text-1',
      indexLabel: '第一篇',
      title: '美国学校气候变化教育之争',
      topicTag: '教育与环境',
      sourceInfo: '围绕美国得克萨斯州及全美公立学校如何教授气候变化问题展开，探讨科学标准、地方分权与利益游说对课堂教学的影响。',
      overview: {
        mainIdea: '文章以得克萨斯州教育委员会关于气候变化课程标准的激烈辩论为切入点，揭示全美在气候变化教育上存在标准参差不齐、地方执行不一、学科覆盖不均以及非官方倾向性材料渗透等多重困境。',
        authorAttitude: '作者整体保持客观报道姿态，但在措辞与选材上明显倾向于科学界与教育改革派，通过引用多数科学家的反驳、国家科学教育中心的低评级以及对能源行业赞助材料“立场偏颇”的描述，含蓄批评阻碍科学共识进入课堂的做法。',
        examTips: '注意人物观点的阵营归属：能源行业立场代表Pat Hardy与科学界代表Dan Quinn、Glenn Branch形成鲜明对立。后半篇从州级标准、地方学区决策、学科分布与非官方教材四个层面层层递进剖析问题，细节题与推理题常考查“高标准不等于真正授课”以及“得州教材外溢影响”。',
        structureFlow: [
          { para: '第一段', label: '引出辩论现场', detail: '用天气降温与会议室气温高涨的对比，点出得州教育委员会即将就气候变化教学展开激辩。' },
          { para: '第二段', label: '反对派观点', detail: '展示同情能源行业的委员帕特哈迪抵制新科学标准的立场，以“能源州利益”为辩护核心。' },
          { para: '第三段', label: '科学界反驳', detail: '引述多数科学家及教育监督组织策略师的反驳，批评哈迪等人轻率否定学者职业成果。' },
          { para: '第四段', label: '点明全球背景', detail: '将得州之争提升至全美与全球层面，指出各界正要求学校更重视气候变化事实教学。' },
          { para: '第五段', label: '呈现评级研究', detail: '介绍国家科学教育中心的评估结果，强调得州获最低评级且因教材外销而影响巨大。' },
          { para: '第六段', label: '警示执行落差', detail: '借副主任格伦布兰奇之口指出，美国教育决策下放地方学区，好标准不代表必然教授。' },
          { para: '第七段', label: '剖析覆盖失衡', detail: '说明气候变化在高中地球科学等课程融合较好，但在低龄阶段、生物化学及社科中代表不足。' },
          { para: '第八段', label: '揭露偏颇材料', detail: '指出即便官方指南趋向科学共识，受自由意志主义智库和能源协会资助的非官方材料仍在流入教师手中。' }
        ]
      },
      paragraphs: [
        {
          id: 't1-p1',
          label: '第一段',
          summary: '借天气与会场“气温”对比引出得州气候变化教学辩论',
          sentences: [
            {
              id: 't1-p1-s1',
              en: 'The weather in Texas may have cooled since the recent extreme heat, but the temperature will be high at the State Board of Education meeting in Austin this month as officials debate how climate change is taught in Texas schools.',
              segments: [
                { text: 'The weather in Texas may have cooled ', role: 'main' },
                { text: 'since the recent extreme heat', role: 'modifier' },
                { text: ', ', role: 'normal' },
                { text: 'but ', role: 'connector' },
                { text: 'the temperature will be high ', role: 'main' },
                { text: 'at the State Board of Education meeting in Austin this month ', role: 'modifier' },
                { text: 'as officials debate how climate change is taught in Texas schools.', role: 'clause' }
              ],
              zh: '自最近的极端高温以来，得克萨斯州的天气或许已经转凉，但本月在奥斯汀举行的州教育委员会会议上气氛将会十分紧张，因为官员们将辩论如何在得州学校教授气候变化。',
              isLongSentence: true,
              note: '巧用weather（天气）与temperature（此处双关会议紧张气氛）构成修辞对比。as引导时间或原因状语从句，内嵌how引导的宾语从句。',
              analysis: {
                patternName: '并列转折句嵌套原因状语与宾语从句',
                backboneEn: 'The weather may have cooled, but the temperature will be high as officials debate how climate change is taught.',
                backboneZh: '天气或许已经转凉，但随着官员们辩论气候变化如何教授，气氛将会很紧张。',
                breakdown: [
                  { chunk: 'The weather in Texas may have cooled since the recent extreme heat', roleLabel: '转折前主句', explanation: 'may have done表示对过去情况的推测，交代客观天气背景。' },
                  { chunk: 'but the temperature will be high at the State Board of Education meeting in Austin this month', roleLabel: '转折后主句', explanation: 'temperature采用比喻义，指辩论气氛剑拔弩张。' },
                  { chunk: 'as officials debate how climate change is taught in Texas schools', roleLabel: '状语从句及宾语从句', explanation: '说明会场火药味十足的原因，how从句作debate的宾语。' }
                ],
                translationTip: '翻译temperature时切忌直译“温度高”，应结合辩论语境意译为“气氛紧张”或“火药味十足”。',
                examPoint: '首段常通过修辞对照迅速抛出争议核心，注意but后的信息才是全文关注焦点。'
              }
            }
          ]
        },
        {
          id: 't1-p2',
          label: '第二段',
          summary: '介绍能源立场委员哈迪抵制新科学标准及其理由',
          sentences: [
            {
              id: 't1-p2-s1',
              en: 'Pat Hardy, who sympathized with views of the energy sector, is resisting the proposed changes to science standards for pre-teen pupils.',
              segments: [
                { text: 'Pat Hardy, ', role: 'main' },
                { text: 'who sympathized with views of the energy sector', role: 'clause' },
                { text: ', ', role: 'normal' },
                { text: 'is resisting the proposed changes ', role: 'main' },
                { text: 'to science standards for pre-teen pupils.', role: 'modifier' }
              ],
              zh: '赞同能源行业观点的帕特哈迪，正在抵制针对青少年学生科学标准所提出的修改建议。',
              isLongSentence: false,
              note: 'who引导非限制性定语从句交代人物立场。pre-teen pupils指十岁出头、尚未满十三岁的学童。'
            },
            {
              id: 't1-p2-s2',
              en: '"There are as many scientists working against all the panic of global climate change as there are those who are pushing it," she claims.',
              segments: [
                { text: '"There are as many scientists ', role: 'main' },
                { text: 'working against all the panic of global climate change ', role: 'modifier' },
                { text: 'as there are those who are pushing it', role: 'clause' },
                { text: '," ', role: 'normal' },
                { text: 'she claims.', role: 'main' }
              ],
              zh: '她声称：“反对全球气候变化恐慌论的科学家，与鼓吹它的人一样多。”',
              isLongSentence: false,
              note: 'as many...as...构成同级比较结构，those指代scientists，it指代global climate change（或由此引发的恐慌）。'
            },
            {
              id: 't1-p2-s3',
              en: '"Texas is an energy state and we need to recognise that.',
              segments: [
                { text: '"Texas is an energy state ', role: 'main' },
                { text: 'and ', role: 'connector' },
                { text: 'we need to recognise that.', role: 'main' }
              ],
              zh: '“得克萨斯是一个能源大州，我们需要认识到这一点。',
              isLongSentence: false,
              note: '注意recognise采用英式拼写，意为“承认、认识到”。'
            },
            {
              id: 't1-p2-s4',
              en: 'You need to remember where your bread is buttered."',
              segments: [
                { text: 'You need to remember ', role: 'main' },
                { text: 'where your bread is buttered."', role: 'clause' }
              ],
              zh: '你得记住自己端的是谁家的饭碗。”',
              isLongSentence: false,
              note: '英语习语know/remember which side (or where) one\'s bread is buttered意为“明白自身利益所在、知道是谁养活自己”，常在考研语义理解题中考查。'
            }
          ]
        },
        {
          id: 't1-p3',
          label: '第三段',
          summary: '科学界和教育监督机构强烈反驳哈迪的言论',
          sentences: [
            {
              id: 't1-p3-s1',
              en: 'Most scientists and experts sharply dispute Hardy\'s views.',
              segments: [
                { text: 'Most scientists and experts sharply dispute Hardy\'s views.', role: 'main' }
              ],
              zh: '大多数科学家和专家都强烈反对哈迪的观点。',
              isLongSentence: false,
              note: 'sharply dispute意为“激烈反驳、明确质疑”，直接交代主流科学界的立场。'
            },
            {
              id: 't1-p3-s2',
              en: 'Board members like her "casually dismiss the career work of scholars and scientists as just another misguided opinion," says Dan Quinn, senior communications strategist at the Texas Freedom Network, a non-profit group that monitors public education.',
              segments: [
                { text: 'Board members like her "casually dismiss the career work of scholars and scientists ', role: 'main' },
                { text: 'as just another misguided opinion', role: 'modifier' },
                { text: '," ', role: 'normal' },
                { text: 'says Dan Quinn, ', role: 'main' },
                { text: 'senior communications strategist at the Texas Freedom Network, ', role: 'modifier' },
                { text: 'a non-profit group ', role: 'modifier' },
                { text: 'that monitors public education.', role: 'clause' }
              ],
              zh: '监督公共教育的非营利组织“得克萨斯自由网络”高级传播策略师丹奎因表示，像她这样的委员会成员“轻率地将学者和科学家毕生的研究成果斥为又一种错误的观点”。',
              isLongSentence: true,
              note: 'dismiss...as...是考研核心搭配，意为“把……斥为、不予考虑”。引号后倒装主句附带多层同位语说明丹奎因的机构背景。',
              analysis: {
                patternName: '引语前置倒装与多层同位语',
                backboneEn: 'Board members casually dismiss the career work as misguided opinion, says Dan Quinn.',
                backboneZh: '丹奎因说，委员会成员轻率地把毕生研究成果斥为错误观点。',
                breakdown: [
                  { chunk: 'Board members like her "casually dismiss the career work of scholars and scientists as just another misguided opinion,"', roleLabel: '直接引语', explanation: 'casually修饰dismiss，强化对委员会成员草率态度的批评。' },
                  { chunk: 'says Dan Quinn, senior communications strategist at the Texas Freedom Network', roleLabel: '倒装主句与职务同位语', explanation: 'news语体常用引语前置、主谓倒装的结构。' },
                  { chunk: 'a non-profit group that monitors public education', roleLabel: '机构同位语及定语从句', explanation: '补充说明“得克萨斯自由网络”的性质和职能。' }
                ],
                translationTip: '中文宜将says Dan Quinn及其长串同位语提到句首，让表达更符合新闻引述习惯。',
                examPoint: '注意dismiss的熟词僻义：除了“解雇”，在议论文中常译为“驳回、不屑一顾”。'
              }
            }
          ]
        },
        {
          id: 't1-p4',
          label: '第四段',
          summary: '将得州争论置于全美乃至全球气候教育大背景下',
          sentences: [
            {
              id: 't1-p4-s1',
              en: 'Such debates reflect fierce discussions across the US and around the world, as researchers, policymakers, teachers and students step up demands for a greater focus on teaching about the facts of climate change in schools.',
              segments: [
                { text: 'Such debates reflect fierce discussions ', role: 'main' },
                { text: 'across the US and around the world', role: 'modifier' },
                { text: ', ', role: 'normal' },
                { text: 'as researchers, policymakers, teachers and students step up demands ', role: 'clause' },
                { text: 'for a greater focus on teaching about the facts of climate change in schools.', role: 'modifier' }
              ],
              zh: '随着研究人员、政策制定者、教师和学生愈发强烈地要求学校更加重视教授气候变化事实，此类辩论折射出全美乃至全球范围内的激烈讨论。',
              isLongSentence: false,
              note: 'step up demands意为“加大诉求力度”。本句起承上启下作用，将视线从得州拓展到全国与全球。'
            }
          ]
        },
        {
          id: 't1-p5',
          label: '第五段',
          summary: '引用全美气候教学评级报告并强调得州教材的外溢影响',
          sentences: [
            {
              id: 't1-p5-s1',
              en: 'A study last year by the National Center for Science Education, a non-profit group of scientists and teachers, looking at how state public schools across the country address climate change in science classes, gave barely half of US states a grade B+ or higher.',
              segments: [
                { text: 'A study last year ', role: 'main' },
                { text: 'by the National Center for Science Education, ', role: 'modifier' },
                { text: 'a non-profit group of scientists and teachers, ', role: 'modifier' },
                { text: 'looking at how state public schools across the country address climate change in science classes, ', role: 'modifier' },
                { text: 'gave barely half of US states a grade B+ or higher.', role: 'main' }
              ],
              zh: '由科学家和教师组成的非营利组织“国家科学教育中心”去年开展了一项研究，调查全国各地的州立公立学校如何在科学课上探讨气候变化，结果仅给不到一半的美国州打了B+或更高的评分。',
              isLongSentence: true,
              note: '主语A study与谓语gave之间隔了介词短语、同位语和现在分词短语三层修饰。barely意为“勉强、几乎不”，暗含成绩偏低。',
              analysis: {
                patternName: '长主语多层插入与宾语从句',
                backboneEn: 'A study gave barely half of US states a grade B+ or higher.',
                backboneZh: '一项研究仅给勉强一半的美国州打了B+或更高评级。',
                breakdown: [
                  { chunk: 'by the National Center for Science Education, a non-profit group of scientists and teachers', roleLabel: '执行者与同位语', explanation: '交代研究机构及其人员构成，提升数据可信度。' },
                  { chunk: 'looking at how state public schools across the country address climate change in science classes', roleLabel: '现在分词定语', explanation: '修饰A study，说明研究的具体考察对象。' },
                  { chunk: 'barely half of US states a grade B+ or higher', roleLabel: '双宾语结构', explanation: 'give sb. sth.结构，揭示全美气候变化教育整体水平不容乐观。' }
                ],
                translationTip: '可将中间长串定语拆分为独立分句：“……开展了一项研究，考察……，结果仅给……”。',
                examPoint: '注意address作动词时的熟词僻义“处理、探讨”；barely往往是态度判断与细节正误题的题眼。'
              }
            },
            {
              id: 't1-p5-s2',
              en: 'Among the 10 worst performers were some of the most populous states, including Texas, which was given the lowest grade (F) and has a disproportionate influence because its textbooks are widely sold elsewhere.',
              segments: [
                { text: 'Among the 10 worst performers ', role: 'modifier' },
                { text: 'were some of the most populous states', role: 'main' },
                { text: ', ', role: 'normal' },
                { text: 'including Texas, ', role: 'modifier' },
                { text: 'which was given the lowest grade (F) and has a disproportionate influence ', role: 'clause' },
                { text: 'because its textbooks are widely sold elsewhere.', role: 'clause' }
              ],
              zh: '在表现最差的10个州中，包括了一些人口最多的州，其中就有得克萨斯州；该州不仅获得了最低的F评级，而且因为其教材在其他地区广泛销售而产生着不相称的巨大影响。',
              isLongSentence: true,
              note: '句首介词短语引起完全倒装，真正主语是some of the most populous states。disproportionate在此指影响力远超单个州的正常比例。',
              analysis: {
                patternName: '完全倒装句与非限制性定语从句套原因状语从句',
                backboneEn: 'Some of the most populous states were among the 10 worst performers.',
                backboneZh: '一些人口最多的州位列表现最差的10个州之中。',
                breakdown: [
                  { chunk: 'Among the 10 worst performers were some of the most populous states', roleLabel: '完全倒装主干', explanation: '表语介词短语前置，强调后文“人口大州垫底”的严峻性。' },
                  { chunk: 'which was given the lowest grade (F) and has a disproportionate influence', roleLabel: '非限制性定语从句', explanation: '补充说明Texas的评级与特殊影响力。' },
                  { chunk: 'because its textbooks are widely sold elsewhere', roleLabel: '原因状语从句', explanation: '直接解释得州为何具有“不成比例的影响力”。' }
                ],
                translationTip: '先按倒装语序直译“在表现最差的10个州中，有一些……”，后半句分拆处理会非常清晰。',
                examPoint: '本题常考细节推断：得州教学标准之所以牵动全美，核心原因就是其教材销往外州。'
              }
            }
          ]
        },
        {
          id: 't1-p6',
          label: '第六段',
          summary: '警示州级标准与地方实际教学之间存在落差',
          sentences: [
            {
              id: 't1-p6-s1',
              en: 'Glenn Branch, the center\'s deputy director, cautions that setting state-level science standards is only one limited benchmark in a country that decentralises decisions to local school boards.',
              segments: [
                { text: 'Glenn Branch, ', role: 'main' },
                { text: 'the center\'s deputy director', role: 'modifier' },
                { text: ', ', role: 'normal' },
                { text: 'cautions ', role: 'main' },
                { text: 'that setting state-level science standards is only one limited benchmark ', role: 'clause' },
                { text: 'in a country ', role: 'modifier' },
                { text: 'that decentralises decisions to local school boards.', role: 'clause' }
              ],
              zh: '该中心副主任格伦布兰奇提醒说，在一个将决策权下放给地方学校委员会的国家里，制定州级科学标准只是一个有限的基准。',
              isLongSentence: false,
              note: 'caution作动词意为“告诫、提醒”。decentralise（英式拼写）意为“下放权力、去中心化”，点明美国教育体制的特点。'
            },
            {
              id: 't1-p6-s2',
              en: 'Even if a state is considered a high performer in its science standards, "that does not mean it will be taught", he says.',
              segments: [
                { text: 'Even if a state is considered a high performer ', role: 'clause' },
                { text: 'in its science standards, ', role: 'modifier' },
                { text: '"that does not mean it will be taught", ', role: 'clause' },
                { text: 'he says.', role: 'main' }
              ],
              zh: '他说，即便某个州在科学标准方面被视为表现出色，“这也并不意味着相关内容就会被真正教授”。',
              isLongSentence: false,
              note: 'Even if引导让步状语从句，直接强化上句论点：标准高低不能等同于课堂执行情况。'
            }
          ]
        },
        {
          id: 't1-p7',
          label: '第七段',
          summary: '指出气候变化教育在学段和学科之间覆盖失衡',
          sentences: [
            {
              id: 't1-p7-s1',
              en: 'Another issue is that, while climate change is well integrated into some subjects and at some ages — such as earth and space sciences in high schools — it is not as well represented in curricula for younger children and in subjects that are more widely taught, such as biology and chemistry.',
              segments: [
                { text: 'Another issue is ', role: 'main' },
                { text: 'that, ', role: 'clause' },
                { text: 'while climate change is well integrated into some subjects and at some ages — such as earth and space sciences in high schools — ', role: 'clause' },
                { text: 'it is not as well represented ', role: 'clause' },
                { text: 'in curricula for younger children and in subjects ', role: 'modifier' },
                { text: 'that are more widely taught, such as biology and chemistry.', role: 'clause' }
              ],
              zh: '另一个问题是，虽然气候变化在某些学科和年龄段（比如高中地球与空间科学）得到了较好的融入，但它在低龄儿童的课程以及生物、化学等受众更广的学科中却并未得到充分体现。',
              isLongSentence: true,
              note: '破折号之间为举例插入语，阅读时可先跳过抓主干while A, B的对比逻辑。represented在此指“有所呈现、占有一席之地”。',
              analysis: {
                patternName: '表语从句嵌套让步状语从句与定语从句',
                backboneEn: 'Another issue is that it is not as well represented in curricula for younger children and in subjects.',
                backboneZh: '另一个问题是它在低龄课程及某些学科中体现不足。',
                breakdown: [
                  { chunk: 'while climate change is well integrated into some subjects and at some ages', roleLabel: '让步状语从句', explanation: '先承认现有积极面，为后文转折批评作铺垫。' },
                  { chunk: 'such as earth and space sciences in high schools', roleLabel: '破折号插入语', explanation: '举例说明融入较好的具体课程。' },
                  { chunk: 'that are more widely taught, such as biology and chemistry', roleLabel: '定语从句及举例', explanation: '修饰subjects，突出受影响学生面更广。' }
                ],
                translationTip: '破折号内举例可用括号顺带交代，避免主干被切得过于零碎。',
                examPoint: 'while引导让步对比时，命题往往把重心落在后半句的not as well represented上。'
              }
            },
            {
              id: 't1-p7-s2',
              en: 'It is also less prominent in many social studies courses.',
              segments: [
                { text: 'It is also less prominent ', role: 'main' },
                { text: 'in many social studies courses.', role: 'modifier' }
              ],
              zh: '它在许多社会研究课程中同样不够突出。',
              isLongSentence: false,
              note: 'prominent意为“突出的、显眼的”。短句收尾，补充社科课程的覆盖缺口。'
            }
          ]
        },
        {
          id: 't1-p8',
          label: '第八段',
          summary: '揭露非官方倾向性材料正在渗透教师课堂',
          sentences: [
            {
              id: 't1-p8-s1',
              en: 'Branch points out that, even if a growing number of official guidelines and textbooks reflect scientific consensus on climate change, unofficial educational materials that convey more slanted perspectives are being distributed to teachers.',
              segments: [
                { text: 'Branch points out ', role: 'main' },
                { text: 'that, ', role: 'clause' },
                { text: 'even if a growing number of official guidelines and textbooks reflect scientific consensus on climate change, ', role: 'clause' },
                { text: 'unofficial educational materials ', role: 'clause' },
                { text: 'that convey more slanted perspectives ', role: 'clause' },
                { text: 'are being distributed to teachers.', role: 'clause' }
              ],
              zh: '布兰奇指出，尽管越来越多的官方指南和教科书反映了关于气候变化的科学共识，但一些传达更具偏向性观点的非官方教学材料仍在分发给教师。',
              isLongSentence: false,
              note: 'slanted意为“有倾向性的、偏颇的”，与scientific consensus形成鲜明对立，体现外部利益对课堂的干扰。'
            },
            {
              id: 't1-p8-s2',
              en: 'They include materials sponsored by libertarian think-tanks and energy industry associations.',
              segments: [
                { text: 'They include materials ', role: 'main' },
                { text: 'sponsored by libertarian think-tanks and energy industry associations.', role: 'modifier' }
              ],
              zh: '这些材料包括由自由意志主义智库和能源行业协会赞助的内容。',
              isLongSentence: false,
              note: '尾句点明幕后赞助方，与第二段得州能源利益呼应，形成首尾闭环。'
            }
          ]
        }
      ],
      vocab: [
        { id: '2023-t1-sympathize', word: 'sympathize', ipa: '/ˈsɪmpəθaɪz/', pos: '动词', meaning: '同情，赞同，支持', contextNote: '常与with搭配，在议论文中可引出人物立场倾向', collocation: 'sympathize with views（赞同某些观点）' },
        { id: '2023-t1-dispute', word: 'dispute', ipa: '/dɪˈspjuːt/', pos: '动词', meaning: '反驳，质疑，争辩', contextNote: '真题态度题常用词，表示强烈反对对方观点', collocation: 'sharply dispute（强烈反驳）' },
        { id: '2023-t1-dismiss', word: 'dismiss', ipa: '/dɪsˈmɪs/', pos: '动词', meaning: '驳回，不予考虑，斥为', contextNote: '熟词僻义高频词，常构成dismiss...as...结构', collocation: 'casually dismiss as（轻率地斥为）' },
        { id: '2023-t1-misguided', word: 'misguided', ipa: '/ˌmɪsˈɡaɪdɪd/', pos: '形容词', meaning: '被误导的，错误的', contextNote: '常带批评色彩，否定某种理念或行动', collocation: 'misguided opinion（错误观点）' },
        { id: '2023-t1-barely', word: 'barely', ipa: '/ˈbeəli/', pos: '副词', meaning: '勉强，几乎不，仅仅', contextNote: '数量评估句中的强否定倾向提示词', collocation: 'barely half（勉强一半）' },
        { id: '2023-t1-populous', word: 'populous', ipa: '/ˈpɒpjʊləs/', pos: '形容词', meaning: '人口稠密的，人口众多的', contextNote: '注意与popular（受欢迎的）拼写区分', collocation: 'populous states（人口大州）' },
        { id: '2023-t1-disproportionate', word: 'disproportionate', ipa: '/ˌdɪsprəˈpɔːʃənət/', pos: '形容词', meaning: '不成比例的，过大的', contextNote: '常用于形容影响、负担或资源分配失衡', collocation: 'disproportionate influence（不相称的巨大影响）' },
        { id: '2023-t1-benchmark', word: 'benchmark', ipa: '/ˈbentʃmɑːk/', pos: '名词', meaning: '基准，衡量标准', contextNote: '政策评估与商业报道高频词', collocation: 'limited benchmark（有限的基准）' },
        { id: '2023-t1-decentralise', word: 'decentralise', ipa: '/ˌdiːˈsentrəlaɪz/', pos: '动词', meaning: '分散，下放权力', contextNote: '美式拼写为decentralize，常用于政治与教育体制讨论', collocation: 'decentralise decisions（下放决策权）' },
        { id: '2023-t1-integrate', word: 'integrate', ipa: '/ˈɪntɪɡreɪt/', pos: '动词', meaning: '融入，整合，合并', contextNote: '教育与科技类文章常见高频动词', collocation: 'be well integrated into（很好地融入）' },
        { id: '2023-t1-prominent', word: 'prominent', ipa: '/ˈprɒmɪnənt/', pos: '形容词', meaning: '突出的，显著的，杰出的', contextNote: '描述某议题在课程或报道中的权重', collocation: 'less prominent（不够突出）' },
        { id: '2023-t1-slanted', word: 'slanted', ipa: '/ˈslɑːntɪd/', pos: '形容词', meaning: '有偏颇的，带有倾向性的', contextNote: '新闻评论中常指不客观、偏向一方的陈述', collocation: 'slanted perspectives（偏颇观点）' }
      ]
    },
    {
      id: '2023-text-2',
      indexLabel: '第二篇',
      title: '新英格兰短租市场监管与住房危机',
      topicTag: '经济与社会',
      sourceInfo: '聚焦美国新英格兰地区（尤其是新罕布什尔州和马萨诸塞州）围绕爱彼迎等短租平台的监管博弈，剖析住房供给、旅游业循环与开发商套利之间的矛盾。',
      overview: {
        mainIdea: '随着房价高企和房源创历史新低，新英格兰各社区急于加强对短租市场的监管。文章呈现了住房倡导者、旅游房产从业者与政策专家的多方观点，指出症结在于开发商变相经营酒店避税，而解决住房危机的根本之道是增加住房建设供给。',
        authorAttitude: '作者以客观均衡的新闻分析视角呈现各方关切，既交代短租加剧租房紧张的现实，也保留旅游业从业者的合理声音，并在结尾借专家克伦霍恩的论断给出务实落脚点：监管注册固然有益，但根本出路在于多建住房。',
        examTips: '关注文章的多方博弈结构：第一、二段写监管紧迫性与新罕布什尔州立法动向，第三、四段对立呈现“住房危机论”与“旅游循环论”，第五段转入专家辨析“个人二套房出租vs开发商伪酒店”，第六、七段给出马萨诸塞州与波士顿的实践及终极药方。细节题高频考查de facto hotels及结尾句的核心建议。',
        structureFlow: [
          { para: '第一段', label: '交代背景与痛点', detail: '说明爱彼迎兴起后社区一直试图监管短租，当前高房价低库存加剧了监管紧迫性。' },
          { para: '第二段', label: '新州立法阻击', detail: '以空置率跌破1%的新罕布什尔州为例，说明州议会否决了禁止城镇限制短租的法案。' },
          { para: '第三段', label: '住房危机警告', detail: '引述住房联盟负责人尼克泰勒的话，指出可负担住房短缺同时困扰雇主招工与工人居住。' },
          { para: '第四段', label: '旅游产业反方', detail: '以However转折，引述房产协会CEO观点，强调短租与旅游业就业存在良性循环效应。' },
          { para: '第五段', label: '专家切分核心', detail: '借政策专家克伦霍恩区分个人度假房出租与开发商“事实上的酒店”，主张对后者同等监管纳税。' },
          { para: '第六段', label: '地方监管实例', detail: '介绍马萨诸塞州与波士顿通过注册、保险和征税等方式约束投资者买房做短租。' },
          { para: '第七段', label: '给出根本药方', detail: '点明注册要求虽有益处，但要想真正改变住房市场，关键还是要大幅增加房屋建造量。' }
        ]
      },
      paragraphs: [
        {
          id: 't2-p1',
          label: '第一段',
          summary: '阐述高房价低库存下新英格兰地区加强短租监管的紧迫性',
          sentences: [
            {
              id: 't2-p1-s1',
              en: 'Communities throughout New England have been attempting to regulate short-term rentals since sites like Airbnb took off in the 2010s.',
              segments: [
                { text: 'Communities throughout New England have been attempting to regulate short-term rentals ', role: 'main' },
                { text: 'since sites like Airbnb took off in the 2010s.', role: 'clause' }
              ],
              zh: '自从爱彼迎等网站在21世纪10年代迅速兴起以来，新英格兰各地的社区就一直在尝试对短租房进行监管。',
              isLongSentence: false,
              note: 'take off为熟词僻义高频短语，意为“迅速走红、腾飞”，此处指短租平台爆发式增长。'
            },
            {
              id: 't2-p1-s2',
              en: 'Now, with record-high home prices and historically low inventory, there\'s an increased urgency in such regulation, particularly among those who worry that developers will come in and buy up swaths of housing to flip for a fortune on the short-term rental market.',
              segments: [
                { text: 'Now, ', role: 'modifier' },
                { text: 'with record-high home prices and historically low inventory, ', role: 'modifier' },
                { text: 'there\'s an increased urgency in such regulation, ', role: 'main' },
                { text: 'particularly among those ', role: 'modifier' },
                { text: 'who worry that developers will come in and buy up swaths of housing ', role: 'clause' },
                { text: 'to flip for a fortune on the short-term rental market.', role: 'modifier' }
              ],
              zh: '如今，随着房价创下历史新高、房源库存降至历史低点，这种监管变得更加紧迫，在那些担心开发商大举涌入并囤购大片住宅、以便在短租市场上倒卖暴利的人当中尤为如此。',
              isLongSentence: true,
              note: 'with复合结构交代宏观市场压力。swaths of意为“大片的、大量的”；flip作动词在房产语境中指“快速转手倒卖赚取差价”。',
              analysis: {
                patternName: 'with伴随状语与双重从句嵌套',
                backboneEn: 'There\'s an increased urgency in such regulation.',
                backboneZh: '此类监管变得更加紧迫。',
                breakdown: [
                  { chunk: 'with record-high home prices and historically low inventory', roleLabel: '背景状语', explanation: '点明当下房市的极端供需失衡状况。' },
                  { chunk: 'who worry that developers will come in and buy up swaths of housing', roleLabel: '定语从句及宾语从句', explanation: '修饰those，说明监管呼声最强烈的人群及其核心担忧。' },
                  { chunk: 'to flip for a fortune on the short-term rental market', roleLabel: '目的状语', explanation: '揭示开发商大举买房的牟利动机。' }
                ],
                translationTip: 'flip for a fortune可灵活译为“转手牟取暴利”或“在短租市场大捞一笔”。',
                examPoint: 'buy up强调“大量买进、囤积”，swaths of常用来渲染规模之大。'
              }
            }
          ]
        },
        {
          id: 't2-p2',
          label: '第二段',
          summary: '以新罕布什尔州为例展示租房紧缺与州议会立场',
          sentences: [
            {
              id: 't2-p2-s1',
              en: 'In New Hampshire, where the rental vacancy rate has dropped below 1 percent, housing advocates fear unchecked short-term rentals will put further pressure on an already strained market.',
              segments: [
                { text: 'In New Hampshire, ', role: 'modifier' },
                { text: 'where the rental vacancy rate has dropped below 1 percent, ', role: 'clause' },
                { text: 'housing advocates fear ', role: 'main' },
                { text: 'unchecked short-term rentals will put further pressure on an already strained market.', role: 'clause' }
              ],
              zh: '在租房空置率已跌破1%的新罕布什尔州，住房倡导者担心不受约束的短租会给本已紧张的市场带来进一步压力。',
              isLongSentence: false,
              note: 'unchecked意为“未受限制的、任其蔓延的”；strained意为“紧张的、吃紧的”。'
            },
            {
              id: 't2-p2-s2',
              en: 'The State Legislature recently voted against a bill that would\'ve made it illegal for towns to create legislation restricting short-term rentals.',
              segments: [
                { text: 'The State Legislature recently voted against a bill ', role: 'main' },
                { text: 'that would\'ve made it illegal for towns to create legislation restricting short-term rentals.', role: 'clause' }
              ],
              zh: '该州议会最近投票否决了一项法案——该法案原本会禁止各城镇制定限制短租的法规。',
              isLongSentence: false,
              note: '注意双重否定逻辑：voted against（否决）+ illegal for towns to restrict（禁止城镇限制），实际结果是城镇仍保留限制短租的权力。'
            }
          ]
        },
        {
          id: 't2-p3',
          label: '第三段',
          summary: '援引住房联盟主管警告房源危机波及就业市场',
          sentences: [
            {
              id: 't2-p3-s1',
              en: '"We are at a crisis level on the supply of rental housing," said Nick Taylor, executive director of the Workforce Housing Coalition of the Greater Seacoast.',
              segments: [
                { text: '"We are at a crisis level on the supply of rental housing," ', role: 'clause' },
                { text: 'said Nick Taylor, ', role: 'main' },
                { text: 'executive director of the Workforce Housing Coalition of the Greater Seacoast.', role: 'modifier' }
              ],
              zh: '大海岸地区劳动力住房联盟执行主任尼克泰勒表示：“我们在租赁住房供给方面已经处于危机水平。”',
              isLongSentence: false,
              note: '典型新闻引语前置倒装结构，executive director后接机构名称作为同位语。'
            },
            {
              id: 't2-p3-s2',
              en: 'Without enough affordable housing in southern New Hampshire towns, "employers are having a hard time attracting employees, and workers are having a hard time finding a place to live," Taylor said.',
              segments: [
                { text: 'Without enough affordable housing in southern New Hampshire towns, ', role: 'modifier' },
                { text: '"employers are having a hard time attracting employees, ', role: 'clause' },
                { text: 'and ', role: 'connector' },
                { text: 'workers are having a hard time finding a place to live," ', role: 'clause' },
                { text: 'Taylor said.', role: 'main' }
              ],
              zh: '泰勒说，由于新罕布什尔州南部城镇缺乏足够的可负担住房，“雇主难以吸引员工，工人也难以找到住处”。',
              isLongSentence: false,
              note: 'have a hard time doing sth.意为“做某事有困难”，排比结构凸显住房短缺对劳资双方的双重打击。'
            }
          ]
        },
        {
          id: 't2-p4',
          label: '第四段',
          summary: '转折介绍旅游房产界观点，强调短租与旅游业的循环共生',
          sentences: [
            {
              id: 't2-p4-s1',
              en: 'However, short-term rentals also provide housing for tourists, pointed out Ryan Castle, CEO of a local association of realtors.',
              segments: [
                { text: 'However, ', role: 'connector' },
                { text: 'short-term rentals also provide housing for tourists, ', role: 'clause' },
                { text: 'pointed out Ryan Castle, ', role: 'main' },
                { text: 'CEO of a local association of realtors.', role: 'modifier' }
              ],
              zh: '然而，当地房地产经纪人协会首席执行官瑞安卡斯尔指出，短租也为游客提供了住宿。',
              isLongSentence: false,
              note: 'However标记视角转换，从担忧方转向利益相关的旅游与房地产服务方。'
            },
            {
              id: 't2-p4-s2',
              en: '"A lot of workers are servicing the tourist industry, and the tourism industry is serviced by those people coming in short term," Castle said, "and so it\'s a cyclical effect."',
              segments: [
                { text: '"A lot of workers are servicing the tourist industry, ', role: 'clause' },
                { text: 'and ', role: 'connector' },
                { text: 'the tourism industry is serviced by those people coming in short term," ', role: 'clause' },
                { text: 'Castle said, ', role: 'main' },
                { text: '"and so it\'s a cyclical effect."', role: 'clause' }
              ],
              zh: '卡斯尔说：“很多工人为旅游业提供服务，而旅游业又依靠那些短期来访的游客支撑，因此这是一种循环效应。”',
              isLongSentence: false,
              note: 'cyclical effect意为“循环效应”，指游客消费支撑当地旅游岗位，进而形成相互依存的生态。'
            }
          ]
        },
        {
          id: 't2-p5',
          label: '第五段',
          summary: '政策专家区分个人闲置出租与开发商变相经营酒店',
          sentences: [
            {
              id: 't2-p5-s1',
              en: 'Short-term rentals themselves are not the crux of the issue, said Keren Horn, an expert on affordable housing policy.',
              segments: [
                { text: 'Short-term rentals themselves are not the crux of the issue, ', role: 'clause' },
                { text: 'said Keren Horn, ', role: 'main' },
                { text: 'an expert on affordable housing policy.', role: 'modifier' }
              ],
              zh: '可负担住房政策专家克伦霍恩表示，短租本身并不是问题的症结所在。',
              isLongSentence: false,
              note: 'the crux of the issue是极地道的高频表达，意为“问题的症结、关键所在”。'
            },
            {
              id: 't2-p5-s2',
              en: '"I think individuals being able to rent out their second home is a good thing.',
              segments: [
                { text: '"I think ', role: 'main' },
                { text: 'individuals being able to rent out their second home is a good thing.', role: 'clause' }
              ],
              zh: '“我认为个人能够把自己的第二套房出租出去是件好事。',
              isLongSentence: false,
              note: 'individuals being able to rent out为动名词复合结构作宾语从句的主语。'
            },
            {
              id: 't2-p5-s3',
              en: 'If it\'s their vacation home anyway, and it\'s just empty, why can\'t you make money off it?" Horn said.',
              segments: [
                { text: 'If it\'s their vacation home anyway, and it\'s just empty, ', role: 'clause' },
                { text: 'why can\'t you make money off it?" ', role: 'clause' },
                { text: 'Horn said.', role: 'main' }
              ],
              zh: '霍恩说：“如果那本来就是他们的度假屋，而且平时一直空着，为什么不能靠它赚点钱呢？”',
              isLongSentence: false,
              note: 'make money off sth.意为“靠某物赚钱”，口语感强，传达合理利用闲置资源的态度。'
            },
            {
              id: 't2-p5-s4',
              en: 'Issues arise, however, when developers attempt to create large-scale short-term rental facilities — de facto hotels — to bypass taxes and regulations.',
              segments: [
                { text: 'Issues arise, ', role: 'main' },
                { text: 'however, ', role: 'connector' },
                { text: 'when developers attempt to create large-scale short-term rental facilities — de facto hotels — ', role: 'clause' },
                { text: 'to bypass taxes and regulations.', role: 'modifier' }
              ],
              zh: '然而，当开发商试图建设大规模短租设施——即事实上的酒店——来规避税收和监管时，问题就出现了。',
              isLongSentence: true,
              note: 'de facto为拉丁借词，意为“事实上的、实质上的”，破折号内精准点破商业短租的伪装。bypass意为“绕开、规避”。',
              analysis: {
                patternName: '时间条件状语从句嵌套破折号解释语',
                backboneEn: 'Issues arise when developers attempt to create large-scale short-term rental facilities.',
                backboneZh: '当开发商试图打造大规模短租设施时，问题便出现了。',
                breakdown: [
                  { chunk: 'Issues arise, however,', roleLabel: '转折主句', explanation: '从认可个人出租转为批判商业套利，形成段落转折。' },
                  { chunk: 'de facto hotels', roleLabel: '破折号同位解释', explanation: '一针见血地指出大型短租设施的真实属性就是酒店。' },
                  { chunk: 'to bypass taxes and regulations', roleLabel: '目的状语', explanation: '揭示开发商伪装酒店形态的根本目的。' }
                ],
                translationTip: 'de facto hotels宜译为“事实上的酒店”或“变相酒店”，清晰体现其规避监管的本质。',
                examPoint: '细节题常考查作者与专家真正反对的对象：并非个人度假屋，而是开发商规避税管的商业项目。'
              }
            },
            {
              id: 't2-p5-s5',
              en: '"I think the question is, shouldn\'t a developer who\'s really building a hotel, but disguising it as not a hotel, be treated and taxed and regulated like a hotel?" Horn said.',
              segments: [
                { text: '"I think ', role: 'main' },
                { text: 'the question is, shouldn\'t a developer ', role: 'clause' },
                { text: 'who\'s really building a hotel, but disguising it as not a hotel, ', role: 'clause' },
                { text: 'be treated and taxed and regulated like a hotel?" ', role: 'clause' },
                { text: 'Horn said.', role: 'main' }
              ],
              zh: '霍恩说：“我认为问题在于：一个实际上在建酒店、却将其伪装成非酒店的开发商，难道不应该像酒店一样被对待、征税和监管吗？”',
              isLongSentence: true,
              note: '反问句强化立场，disguise A as B意为“把A伪装成B”。连续三个被动动词treated、taxed、regulated层层加重语气。',
              analysis: {
                patternName: '否定疑问反问句与定语从句嵌入',
                backboneEn: 'Shouldn\'t a developer be treated and taxed and regulated like a hotel?',
                backboneZh: '开发商难道不应该像酒店一样受到对待、征税和监管吗？',
                breakdown: [
                  { chunk: 'who\'s really building a hotel, but disguising it as not a hotel', roleLabel: '定语从句', explanation: '揭露开发商表里不一的操作手法，形成鲜明反讽。' },
                  { chunk: 'be treated and taxed and regulated like a hotel', roleLabel: '并列被动谓语', explanation: '点出应有的平等监管措施。' }
                ],
                translationTip: '反问句译成“难道不应该……吗？”，完整保留专家的质疑力度。',
                examPoint: 'disguise常在阅读中作“掩盖、伪装”解，是判断商业行为是否合规的重要提示词。'
              }
            }
          ]
        },
        {
          id: 't2-p6',
          label: '第六段',
          summary: '列举马萨诸塞州与波士顿约束投资性短租的立法实践',
          sentences: [
            {
              id: 't2-p6-s1',
              en: 'At the end of 2018, Governor Charlie Baker of Massachusetts signed a bill to rein in those potential investor-buyers.',
              segments: [
                { text: 'At the end of 2018, ', role: 'modifier' },
                { text: 'Governor Charlie Baker of Massachusetts signed a bill ', role: 'main' },
                { text: 'to rein in those potential investor-buyers.', role: 'modifier' }
              ],
              zh: '2018年底，马萨诸塞州州长查理贝克签署了一项法案，以约束那些潜在的投资者买家。',
              isLongSentence: false,
              note: 'rein in是考研高频动词短语，本义为“勒住缰绳”，引申为“约束、控制”。'
            },
            {
              id: 't2-p6-s2',
              en: 'The bill requires every rental host to register with the state, mandates they carry insurance, and opens the potential for local taxes on top of a new state levy.',
              segments: [
                { text: 'The bill requires every rental host to register with the state, ', role: 'main' },
                { text: 'mandates they carry insurance, ', role: 'main' },
                { text: 'and ', role: 'connector' },
                { text: 'opens the potential for local taxes on top of a new state levy.', role: 'main' }
              ],
              zh: '该法案要求每一位短租房东向州政府登记注册，强制要求他们购买保险，并为在新的州税之外加征地方税提供了可能。',
              isLongSentence: true,
              note: 'requires、mandates、opens三个并列谓语构成法案核心条款。on top of意为“除……之外”，levy作名词指“税收、征税”。',
              analysis: {
                patternName: '三并列谓语长句',
                backboneEn: 'The bill requires hosts to register, mandates insurance, and opens the potential for local taxes.',
                backboneZh: '该法案要求房东登记、强制投保，并开放了征收地方税的可能。',
                breakdown: [
                  { chunk: 'requires every rental host to register with the state', roleLabel: '条款一', explanation: '建立房东准入与信息备案制度。' },
                  { chunk: 'mandates they carry insurance', roleLabel: '条款二', explanation: 'mandate后接省略should的宾语从句，carry在此意为“持有、投保”。' },
                  { chunk: 'opens the potential for local taxes on top of a new state levy', roleLabel: '条款三', explanation: '明确地方可在州税基础上叠加征税。' }
                ],
                translationTip: '按中文法规表述习惯顺次译出三项义务，carry insurance译为“购买保险”。',
                examPoint: 'mandate和levy均为法律经济类文章高频核心词汇。'
              }
            },
            {
              id: 't2-p6-s3',
              en: 'Boston took things even further, requiring renters to register with the city\'s Inspectional Services Department.',
              segments: [
                { text: 'Boston took things even further, ', role: 'main' },
                { text: 'requiring renters to register with the city\'s Inspectional Services Department.', role: 'modifier' }
              ],
              zh: '波士顿则更进一步，要求出租者向市政检查服务部门进行登记。',
              isLongSentence: false,
              note: 'take things even further意为“更进一步、采取更严厉措施”。注意此处renters在语境中指房屋出租方（短租房东）。'
            }
          ]
        },
        {
          id: 't2-p7',
          label: '第七段',
          summary: '收束全文，指出解决住房危机的根本在于扩大新建规模',
          sentences: [
            {
              id: 't2-p7-s1',
              en: 'Horn said similar registration requirements could benefit struggling cities and towns, but "if we want to make a change in the housing market, the main one is we have to build a lot more."',
              segments: [
                { text: 'Horn said ', role: 'main' },
                { text: 'similar registration requirements could benefit struggling cities and towns, ', role: 'clause' },
                { text: 'but ', role: 'connector' },
                { text: '"if we want to make a change in the housing market, ', role: 'clause' },
                { text: 'the main one is we have to build a lot more."', role: 'clause' }
              ],
              zh: '霍恩表示，类似的登记要求可能会让陷入困境的城镇受益，但“如果我们想改变住房市场，最关键的一点就是必须建更多房子”。',
              isLongSentence: false,
              note: 'but后点明全文终极结论：监管治标，增建住房才治本。尾段单句常直接对应主旨题或观点推断题。'
            }
          ]
        }
      ],
      vocab: [
        { id: '2023-t2-urgency', word: 'urgency', ipa: '/ˈɜːdʒənsi/', pos: '名词', meaning: '紧迫性，紧急', contextNote: '常用于政策与危机背景描述', collocation: 'increased urgency（日益增长的紧迫性）' },
        { id: '2023-t2-inventory', word: 'inventory', ipa: '/ˈɪnvəntri/', pos: '名词', meaning: '库存，房源存量', contextNote: '房地产与商业语境高频词，指可售或可租房源总量', collocation: 'low inventory（低库存）' },
        { id: '2023-t2-flip', word: 'flip', ipa: '/flɪp/', pos: '动词', meaning: '快速倒卖，转手牟利', contextNote: '熟词僻义，房产报道中常指买进后迅速高价转手', collocation: 'flip for a fortune（转手赚大钱）' },
        { id: '2023-t2-unchecked', word: 'unchecked', ipa: '/ˌʌnˈtʃekt/', pos: '形容词', meaning: '未受约束的，放任自流的', contextNote: 'check在此取“遏制、控制”义', collocation: 'unchecked rentals（不受约束的短租）' },
        { id: '2023-t2-strained', word: 'strained', ipa: '/streɪnd/', pos: '形容词', meaning: '紧张的，吃紧的', contextNote: '可修饰市场、关系或财政状况', collocation: 'strained market（紧张吃紧的市场）' },
        { id: '2023-t2-cyclical', word: 'cyclical', ipa: '/ˈsaɪklɪkəl/', pos: '形容词', meaning: '循环的，周期性的', contextNote: '经济学常见词，描述相互回流的效应', collocation: 'cyclical effect（循环效应）' },
        { id: '2023-t2-crux', word: 'crux', ipa: '/krʌks/', pos: '名词', meaning: '症结，关键所在', contextNote: '议论文精准概括核心矛盾的高阶词', collocation: 'the crux of the issue（问题的症结）' },
        { id: '2023-t2-bypass', word: 'bypass', ipa: '/ˈbaɪpɑːs/', pos: '动词', meaning: '绕过，规避', contextNote: '常用于避税、绕开法规等语境', collocation: 'bypass taxes and regulations（规避税收和监管）' },
        { id: '2023-t2-disguise', word: 'disguise', ipa: '/dɪsˈɡaɪz/', pos: '动词', meaning: '伪装，掩盖', contextNote: '常构成disguise A as B固定搭配', collocation: 'disguise it as not a hotel（将其伪装成非酒店）' },
        { id: '2023-t2-rein-in', word: 'rein in', ipa: '/reɪn ɪn/', pos: '动词短语', meaning: '约束，控制，遏制', contextNote: '比喻性高频短语，对应restrain或curb', collocation: 'rein in investor-buyers（约束投资者买家）' },
        { id: '2023-t2-mandate', word: 'mandate', ipa: '/mænˈdeɪt/', pos: '动词', meaning: '强制要求，命令', contextNote: '法案与政策文本常用动词，语气比require更强', collocation: 'mandate they carry insurance（强制要求其投保）' },
        { id: '2023-t2-levy', word: 'levy', ipa: '/ˈlevi/', pos: '名词', meaning: '税款，征税', contextNote: '正式财经词，常替换tax表达“课税”', collocation: 'a new state levy（新的州税）' }
      ]
    },
    {
      id: '2023-text-3',
      indexLabel: '第三篇',
      title: '书店与出版巨头的僵局及行业集中化隐忧',
      topicTag: '文化与商业',
      sourceInfo: '聚焦英国最大连锁书店水石书店（Waterstones）与出版巨头企鹅兰登书屋（PRH）之间的信用额度争端，进一步引申至出版业并购集中化对作家及文化多元性的冲击。',
      overview: {
        mainIdea: '企鹅兰登书屋与水石书店因信用额度限制陷入僵局，导致中腰部作家首当其冲受损。文章进而将该事件与企鹅兰登书屋拟议中的大并购联系起来，警示出版业权力高度集中将削弱作者议价能力与出版声音的多元性。',
        authorAttitude: '作者对中腰部作家的处境抱有同情，对出版业日益加剧的巨头垄断和权力集中流露出明确的忧虑与警惕（可由losers、worried、casualty等词体现）。',
        examTips: '梳理“微观冲突→受损群体→宏观并购→多元性危机”的四层递进脉络。注意第三段水石书店发言人否认“抵制”的辩护话术，以及第四段“知名作家影响不大、中腰部作家受损最重”的对比。第六、七段的plurality（多元性）是主旨升华的核心词。',
        structureFlow: [
          { para: '第一段', label: '引出零售僵局', detail: '以寻找两位名人新书可能需要费一番周折为切入，点出企鹅兰登书屋与水石书店的僵局。' },
          { para: '第二段', label: '追溯冲突起因', detail: '交代去年底出版商收紧信用额度，随后书店被曝将对方图书从显眼展位撤下。' },
          { para: '第三段', label: '双方回应差异', detail: '出版商拒不置评，水石书店否认抵制并解释在较低库存下尽力保障读者购书及恢复常态的希望。' },
          { para: '第四段', label: '剖析作家受损', detail: '指出出版商作家成为输家，尤其是依赖书店员工热情推荐的中腰部作家受害最深。' },
          { para: '第五段', label: '关联并购担忧', detail: '联系企鹅兰登书屋与西蒙舒斯特拟议中的合并，列举独立出版商减少带来的三大负面后果。' },
          { para: '第六段', label: '警示权力集中', detail: '援引文学经纪人安德鲁劳尼的话，强调行业不仅需要作者多元，更需要传播思想与声音的渠道多元。' },
          { para: '第七段', label: '悬念收束全文', detail: '提出冷峻拷问：在出版商竞相做大以抗衡各方的当下，多元性是否会沦为牺牲品。' }
        ]
      },
      paragraphs: [
        {
          id: 't3-p1',
          label: '第一段',
          summary: '借寻找重磅新书的细节引出书店与出版巨头的僵局',
          sentences: [
            {
              id: 't3-p1-s1',
              en: 'If you\'re heading for your nearest branch of Waterstones, the biggest book retailer in the UK, in search of the Duchess of Sussex\'s new children\'s book The Bench, you might have to be prepared to hunt around a bit; the same may be true of The President\'s Daughter, the new thriller by Bill Clinton and James Patterson.',
              segments: [
                { text: 'If you\'re heading for your nearest branch of Waterstones, ', role: 'clause' },
                { text: 'the biggest book retailer in the UK, ', role: 'modifier' },
                { text: 'in search of the Duchess of Sussex\'s new children\'s book The Bench, ', role: 'modifier' },
                { text: 'you might have to be prepared to hunt around a bit; ', role: 'main' },
                { text: 'the same may be true of The President\'s Daughter, ', role: 'main' },
                { text: 'the new thriller by Bill Clinton and James Patterson.', role: 'modifier' }
              ],
              zh: '如果你正准备前往英国最大的图书零售商水石书店最近的分店，寻找苏塞克斯公爵夫人的新童书《长椅》，你可能需要做好四处翻找的准备；比尔克林顿与詹姆斯帕特森合著的新惊悚小说《总统之女》也是如此。',
              isLongSentence: true,
              note: '分号前后并列举出两本备受瞩目的新书，制造“大牌新书却不好找”的悬念。hunt around意为“四处寻找”。',
              analysis: {
                patternName: '条件状语从句与分号并列句',
                backboneEn: 'You might have to hunt around a bit; the same may be true of The President\'s Daughter.',
                backboneZh: '你可能需要四处找找；《总统之女》恐怕也一样。',
                breakdown: [
                  { chunk: 'If you\'re heading for your nearest branch of Waterstones, the biggest book retailer in the UK', roleLabel: '条件从句及同位语', explanation: '设定消费场景，并交代水石书店的行业龙头地位。' },
                  { chunk: 'in search of the Duchess of Sussex\'s new children\'s book The Bench', roleLabel: '目的状语', explanation: '具体说明顾客要找的畅销新书。' },
                  { chunk: 'the same may be true of The President\'s Daughter', roleLabel: '并列分句', explanation: '补充另一本重磅新书遭遇相同境遇，增强现象典型性。' }
                ],
                translationTip: '分号前后分别独立成句，同位语顺势前置修饰书名或机构名，读起来更地道。',
                examPoint: '首段借具体生活场景引出商业争端，是考研英一新闻特写类文章的典型开篇手法。'
              }
            },
            {
              id: 't3-p1-s2',
              en: 'Both of these books are published next week by Penguin Random House (PRH), a company currently involved in a stand-off with Waterstones.',
              segments: [
                { text: 'Both of these books are published next week by Penguin Random House (PRH), ', role: 'main' },
                { text: 'a company currently involved in a stand-off with Waterstones.', role: 'modifier' }
              ],
              zh: '这两本书都将于下周由企鹅兰登书屋出版，而这家公司目前正与水石书店陷入僵局。',
              isLongSentence: false,
              note: 'stand-off为高频商业与时政词汇，意为“僵持、对峙、僵局”。'
            }
          ]
        },
        {
          id: 't3-p2',
          label: '第二段',
          summary: '交代冲突起源于信用额度限制及书店撤换展位',
          sentences: [
            {
              id: 't3-p2-s1',
              en: 'The problem began late last year, when PRH confirmed that it had introduced a credit limit with Waterstones "at a very significant level".',
              segments: [
                { text: 'The problem began late last year, ', role: 'main' },
                { text: 'when PRH confirmed ', role: 'clause' },
                { text: 'that it had introduced a credit limit with Waterstones "at a very significant level".', role: 'clause' }
              ],
              zh: '这一问题始于去年年底，当时企鹅兰登书屋证实已对水石书店实施了“相当大幅度”的信用额度限制。',
              isLongSentence: false,
              note: 'credit limit指商业信用赊购额度限制，意味着书店难以像以往一样大量先货后款进货。'
            },
            {
              id: 't3-p2-s2',
              en: 'The trade magazine The Bookseller reported that Waterstones branch managers were being told to remove PRH books from prominent areas such as tables, display spaces and windows, and were "quietly retiring them to their relevant sections".',
              segments: [
                { text: 'The trade magazine The Bookseller reported ', role: 'main' },
                { text: 'that Waterstones branch managers were being told to remove PRH books from prominent areas ', role: 'clause' },
                { text: 'such as tables, display spaces and windows, ', role: 'modifier' },
                { text: 'and ', role: 'connector' },
                { text: 'were "quietly retiring them to their relevant sections".', role: 'clause' }
              ],
              zh: '行业杂志《书商》报道称，水石书店各分店经理被告知将企鹅兰登书屋的图书从展台、陈列区和橱窗等显眼位置撤下，并“悄然将其退回到各自的分类书架区”。',
              isLongSentence: true,
              note: 'retire作及物动词的熟词僻义为“撤下、移出”。quietly retiring传神写出书店不声张但实质降权的反制做法。',
              analysis: {
                patternName: '宾语从句内含并列被动谓语',
                backboneEn: 'The Bookseller reported that managers were being told to remove PRH books and were retiring them.',
                backboneZh: '《书商》报道称经理们被要求撤下企鹅兰登图书并将其退回原处。',
                breakdown: [
                  { chunk: 'from prominent areas such as tables, display spaces and windows', roleLabel: '来源状语及举例', explanation: '具体说明被撤离的黄金营销展位。' },
                  { chunk: 'quietly retiring them to their relevant sections', roleLabel: '并列动作', explanation: '并非彻底下架，而是从核心推荐位撤回普通书架，与前文“四处翻找”呼应。' }
                ],
                translationTip: 'retiring them切忌直译“让它们退休”，应结合书店陈列语境译为“撤回、归置到”。',
                examPoint: '该句细节直接解释第一段为何读者去书店买名人新书需要hunt around。'
              }
            }
          ]
        },
        {
          id: 't3-p3',
          label: '第三段',
          summary: '对比出版商沉默与水石书店的官方辩解和乐观表态',
          sentences: [
            {
              id: 't3-p3-s1',
              en: 'PRH declined to comment on the issue, but a spokesperson for Waterstones told me: "Waterstones are currently operating with reduced credit terms from PRH, the only publisher in the UK to place any limitations on our ability to trade.',
              segments: [
                { text: 'PRH declined to comment on the issue, ', role: 'main' },
                { text: 'but ', role: 'connector' },
                { text: 'a spokesperson for Waterstones told me: ', role: 'main' },
                { text: '"Waterstones are currently operating with reduced credit terms from PRH, ', role: 'clause' },
                { text: 'the only publisher in the UK to place any limitations on our ability to trade.', role: 'modifier' }
              ],
              zh: '企鹅兰登书屋拒绝就此事置评，但水石书店的一位发言人告诉我：“水石书店目前在企鹅兰登书屋收紧后的信用条款下运营，而它是英国唯一一家限制我们交易能力的出版商。',
              isLongSentence: false,
              note: '水石书店特意强调the only publisher in the UK，意在将责任归咎于出版商的苛刻做法。'
            },
            {
              id: 't3-p3-s2',
              en: 'We are not boycotting PRH titles but we are doing our utmost to ensure that availability for customers remains good despite the lower overall levels of stock."',
              segments: [
                { text: 'We are not boycotting PRH titles ', role: 'main' },
                { text: 'but ', role: 'connector' },
                { text: 'we are doing our utmost to ensure ', role: 'main' },
                { text: 'that availability for customers remains good ', role: 'clause' },
                { text: 'despite the lower overall levels of stock."', role: 'modifier' }
              ],
              zh: '我们并非在抵制企鹅兰登书屋的图书，相反，尽管整体库存水平较低，我们仍在尽最大努力确保顾客能够买到这些书。”',
              isLongSentence: false,
              note: 'boycott意为“抵制”，do one\'s utmost意为“竭尽全力”。发言人以此回应外界对书店“报复性下架”的质疑。'
            },
            {
              id: 't3-p3-s3',
              en: '"We are hopeful with our shops now open again that normality will return and that we will be allowed to buy appropriately.',
              segments: [
                { text: '"We are hopeful ', role: 'main' },
                { text: 'with our shops now open again ', role: 'modifier' },
                { text: 'that normality will return ', role: 'clause' },
                { text: 'and ', role: 'connector' },
                { text: 'that we will be allowed to buy appropriately.', role: 'clause' }
              ],
              zh: '“随着我们的门店重新开业，我们满怀希望地期待一切能恢复正常，也期待我们能够获准适当进货。',
              isLongSentence: false,
              note: 'with复合结构插在hopeful和that引导的宾语从句之间，交代疫情封控后门店重开的背景。'
            },
            {
              id: 't3-p3-s4',
              en: 'Certainly, our shops are exceptionally busy.',
              segments: [
                { text: 'Certainly, ', role: 'modifier' },
                { text: 'our shops are exceptionally busy.', role: 'main' }
              ],
              zh: '当然，我们的门店现在格外繁忙。',
              isLongSentence: false,
              note: 'exceptionally意为“格外地、异常地”，强调线下客流强劲。'
            },
            {
              id: 't3-p3-s5',
              en: 'The sales for our May Books of the Month surpassed any month since 2018."',
              segments: [
                { text: 'The sales for our May Books of the Month surpassed any month since 2018."', role: 'main' }
              ],
              zh: '我们‘五月月度好书’的销售额超过了自2018年以来的任何一个月份。”',
              isLongSentence: false,
              note: 'surpass意为“超过”，书店借销售数据证明自身经营状况良好，暗示对方收紧信用额度并无必要。'
            }
          ]
        },
        {
          id: 't3-p4',
          label: '第四段',
          summary: '揭示出版商与书店冲突中中腰部作家成为最大受害者',
          sentences: [
            {
              id: 't3-p4-s1',
              en: 'In the meantime, PRH authors have been the losers.',
              segments: [
                { text: 'In the meantime, ', role: 'connector' },
                { text: 'PRH authors have been the losers.', role: 'main' }
              ],
              zh: '与此同时，企鹅兰登书屋的作者们却成了输家。',
              isLongSentence: false,
              note: '短促有力的段首主题句，直接将视角转向第三方受损者——作家群体。'
            },
            {
              id: 't3-p4-s2',
              en: 'Big-name PRH authors may suffer a bit, but it\'s those mid-list authors, who normally rely on Waterstones staff\'s passion for promoting books by lesser-known writers, who will be praying for an end to the dispute.',
              segments: [
                { text: 'Big-name PRH authors may suffer a bit, ', role: 'main' },
                { text: 'but ', role: 'connector' },
                { text: 'it\'s those mid-list authors, ', role: 'main' },
                { text: 'who normally rely on Waterstones staff\'s passion for promoting books by lesser-known writers, ', role: 'clause' },
                { text: 'who will be praying for an end to the dispute.', role: 'clause' }
              ],
              zh: '企鹅兰登书屋的大牌作家或许会受点影响，但真正祈祷这场争端尽快结束的，是那些通常依赖水石书店员工热情推广冷门作家作品的中腰部作家。',
              isLongSentence: true,
              note: 'but后使用强调句型It is...who...突出受创最重的mid-list authors（既非大牌也非垫底的中坚/中腰部作家），中间嵌套非限制性定语从句。',
              analysis: {
                patternName: '强调句型嵌套非限制性定语从句',
                backboneEn: 'Big-name authors may suffer a bit, but it\'s those mid-list authors who will be praying for an end.',
                backboneZh: '大牌作家或许略受影响，但最盼望争端结束的是中腰部作家。',
                breakdown: [
                  { chunk: 'Big-name PRH authors may suffer a bit', roleLabel: '让步分句', explanation: '与后文形成受影响程度的强烈对比。' },
                  { chunk: 'who normally rely on Waterstones staff\'s passion for promoting books by lesser-known writers', roleLabel: '非限制性定语从句', explanation: '解释中腰部作家为何格外依赖书店的展台与店员推荐。' },
                  { chunk: 'who will be praying for an end to the dispute', roleLabel: '强调句后续', explanation: '突出争端对中腰部作家的打击最深。' }
                ],
                translationTip: '把插入的定语从句前置为“那些通常依赖……的中腰部作家”，再落到“才是真正祈祷……的人”。',
                examPoint: '细节题常考查为何mid-list authors受损最重，核心原因就是失去了书店店员的主动推广。'
              }
            }
          ]
        },
        {
          id: 't3-p5',
          label: '第五段',
          summary: '将争端关联到行业巨头拟议合并及其对作家的连锁危害',
          sentences: [
            {
              id: 't3-p5-s1',
              en: 'It comes at a time when authors are already worried about the consequences of the proposed merger between PRH and another big publisher, Simon & Schuster — the reduction in the number of unaligned UK publishers is likely to lead to fewer bidding wars, lower advances, and more conformity in terms of what is published.',
              segments: [
                { text: 'It comes at a time ', role: 'main' },
                { text: 'when authors are already worried about the consequences of the proposed merger ', role: 'clause' },
                { text: 'between PRH and another big publisher, Simon & Schuster ', role: 'modifier' },
                { text: '— the reduction in the number of unaligned UK publishers is likely to lead to fewer bidding wars, lower advances, and more conformity in terms of what is published.', role: 'clause' }
              ],
              zh: '这一争端发生之际，作家们本就对企鹅兰登书屋与另一家大型出版商西蒙舒斯特拟议中的合并后果感到担忧——英国独立出版商数量的减少很可能导致竞价抢稿战减少、预付稿酬降低，以及出版内容更加趋于千篇一律。',
              isLongSentence: true,
              note: '破折号后具体展开三大担忧：bidding wars（版权竞价战）减少、advances（预付版税）下降、conformity（同质化、千篇一律）上升。',
              analysis: {
                patternName: '定语从句加破折号并列结果说明',
                backboneEn: 'It comes at a time when authors are already worried about the consequences of the proposed merger.',
                backboneZh: '此事发生之际，作家们本就担忧拟议合并的后果。',
                breakdown: [
                  { chunk: 'when authors are already worried about the consequences of the proposed merger between PRH and another big publisher, Simon & Schuster', roleLabel: '时间定语从句', explanation: '说明行业原本存在的焦虑背景。' },
                  { chunk: 'the reduction in the number of unaligned UK publishers is likely to lead to', roleLabel: '因果解释主干', explanation: 'unaligned指独立不站队的，减少意味着行业竞争减弱。' },
                  { chunk: 'fewer bidding wars, lower advances, and more conformity in terms of what is published', roleLabel: '三项并列后果', explanation: '依次涵盖市场竞争、作家收入与内容生态三大维度。' }
                ],
                translationTip: 'advances在出版语境中是名词“预付版税/预付稿酬”，切忌译为“进步”。',
                examPoint: '合并带来的负面影响常在多项细节排除题或主旨推断题中出现。'
              }
            }
          ]
        },
        {
          id: 't3-p6',
          label: '第六段',
          summary: '援引文学经纪人观点强调出版生态亟需渠道与声音多元',
          sentences: [
            {
              id: 't3-p6-s1',
              en: '"This is all part of a wider change towards concentration of power," says literary agent Andrew Lownie.',
              segments: [
                { text: '"This is all part of a wider change towards concentration of power," ', role: 'clause' },
                { text: 'says literary agent Andrew Lownie.', role: 'main' }
              ],
              zh: '文学经纪人安德鲁劳尼表示：“这一切都是权力走向集中这一更广泛趋势的一部分。”',
              isLongSentence: false,
              note: 'concentration of power点明本文更高层面的批判指向：不只是书店纠纷，而是行业垄断趋势。'
            },
            {
              id: 't3-p6-s2',
              en: '"The publishing industry talks about diversity in terms of authors and staff but it also needs a plurality of ways of delivering intellectual contact, choice and different voices.',
              segments: [
                { text: '"The publishing industry talks about diversity ', role: 'main' },
                { text: 'in terms of authors and staff ', role: 'modifier' },
                { text: 'but ', role: 'connector' },
                { text: 'it also needs a plurality of ways ', role: 'main' },
                { text: 'of delivering intellectual contact, choice and different voices.', role: 'modifier' }
              ],
              zh: '“出版业口头上谈论作者和员工的多样性，但它同样需要多元化方式来传递思想碰撞、提供选择和呈现不同声音。',
              isLongSentence: false,
              note: 'plurality意为“多元化、多样性”，与diversity同义呼应，强调发行与思想传播途径不应单一化。'
            },
            {
              id: 't3-p6-s3',
              en: 'After all, many of the most interesting books in recent years have come from small publishers."',
              segments: [
                { text: 'After all, ', role: 'connector' },
                { text: 'many of the most interesting books in recent years have come from small publishers."', role: 'main' }
              ],
              zh: '毕竟，近年来许多最有意思的书籍都出自小型出版商之手。”',
              isLongSentence: false,
              note: 'After all强化论证逻辑，为保护中小出版商提供直接事实支撑。'
            }
          ]
        },
        {
          id: 't3-p7',
          label: '第七段',
          summary: '以对多元性命运的冷峻追问收束全文',
          sentences: [
            {
              id: 't3-p7-s1',
              en: 'We shall see whether that plurality is a casualty of the current need among publishers to be big enough to take on all-comers.',
              segments: [
                { text: 'We shall see ', role: 'main' },
                { text: 'whether that plurality is a casualty ', role: 'clause' },
                { text: 'of the current need among publishers to be big enough to take on all-comers.', role: 'modifier' }
              ],
              zh: '在出版商们当下急于做大以抗衡各方挑战的潮流中，那种多元性是否会沦为牺牲品，我们拭目以待。',
              isLongSentence: false,
              note: 'casualty在商业隐喻中意为“牺牲品、受害者”；take on all-comers意为“迎战所有竞争对手”。尾句留白却流露出鲜明忧虑。'
            }
          ]
        }
      ],
      vocab: [
        { id: '2023-t3-stand-off', word: 'stand-off', ipa: '/ˈstændɒf/', pos: '名词', meaning: '僵局，对峙，僵持', contextNote: '商业谈判与外交报道高频词', collocation: 'a stand-off with（与……陷入僵局）' },
        { id: '2023-t3-retire', word: 'retire', ipa: '/rɪˈtaɪə/', pos: '动词', meaning: '撤下，退回，停止使用', contextNote: '熟词僻义，本文指把书籍从显眼展位撤回普通书架', collocation: 'quietly retire them（悄然将其撤下）' },
        { id: '2023-t3-decline', word: 'decline', ipa: '/dɪˈklaɪn/', pos: '动词', meaning: '拒绝，谢绝', contextNote: '新闻报道中表达官方不回应的常用正式词', collocation: 'decline to comment（拒绝置评）' },
        { id: '2023-t3-boycott', word: 'boycott', ipa: '/ˈbɔɪkɒt/', pos: '动词', meaning: '抵制，拒绝购买', contextNote: '商业与社会运动高频词', collocation: 'boycott PRH titles（抵制某出版商图书）' },
        { id: '2023-t3-utmost', word: 'utmost', ipa: '/ˈʌtməʊst/', pos: '名词', meaning: '极限，最大努力', contextNote: '常用于固定搭配do one\'s utmost', collocation: 'do our utmost（竭尽全力）' },
        { id: '2023-t3-surpass', word: 'surpass', ipa: '/səˈpɑːs/', pos: '动词', meaning: '超过，胜过', contextNote: '常用于业绩与数据对比句中', collocation: 'surpass any month（超过任何一个月份）' },
        { id: '2023-t3-merger', word: 'merger', ipa: '/ˈmɜːdʒə/', pos: '名词', meaning: '合并，并购', contextNote: '商业财经阅读核心高频词', collocation: 'proposed merger（拟议中的合并）' },
        { id: '2023-t3-unaligned', word: 'unaligned', ipa: '/ˌʌnəˈlaɪnd/', pos: '形容词', meaning: '不结盟的，独立的', contextNote: '此处指未并入巨头旗下的独立出版商', collocation: 'unaligned publishers（独立出版商）' },
        { id: '2023-t3-advance', word: 'advance', ipa: '/ədˈvɑːns/', pos: '名词', meaning: '预付款，预付版税', contextNote: '出版业核心熟词僻义，切忌误译为“进步”', collocation: 'lower advances（更低的预付稿酬）' },
        { id: '2023-t3-conformity', word: 'conformity', ipa: '/kənˈfɔːməti/', pos: '名词', meaning: '趋同，千篇一律，墨守成规', contextNote: '与diversity/plurality构成鲜明反义对照', collocation: 'more conformity（更趋于同质化）' },
        { id: '2023-t3-plurality', word: 'plurality', ipa: '/plʊəˈrælɪti/', pos: '名词', meaning: '多元化，多样性', contextNote: '本文主旨升华关键词，强调多种声音并存', collocation: 'a plurality of ways（多种方式）' },
        { id: '2023-t3-casualty', word: 'casualty', ipa: '/ˈkæʒʊəlti/', pos: '名词', meaning: '牺牲品，受损者', contextNote: '常用于比喻某种价值或群体沦为趋势的牺牲品', collocation: 'a casualty of（……的牺牲品）' }
      ]
    },
    {
      id: '2023-text-4',
      indexLabel: '第四篇',
      title: '学术引用操控与引用卡特尔乱象',
      topicTag: '科技与伦理',
      sourceInfo: '深入剖析学术界“引用卡特尔”与掠夺性期刊的操纵机制，揭示支持服务咨询机构如何为特定论文刷引用量，以及数据库斯科普斯（Scopus）应如何识别与防范此类学术不端。',
      overview: {
        mainIdea: '文章揭示了学术评价高度依赖论文引用量所催生的“引用卡特尔”灰色产业链，指出电子出版与掠夺性期刊沦为互引“奶牛”，并强调斯科普斯数据库已掌握识别数据，呼吁作者拒绝并举报不当引用要求。',
        authorAttitude: '作者对引用操控行为持鲜明而强烈的谴责与批判态度（可由predatory、insidious、rampant、malpractice等强贬义词直接证实），并在文末给出坚定清晰的防範建议。',
        examTips: '重点把握学术造假手段的演变：早期是作者与期刊间的互引团体，近期则出现编辑支持服务咨询机构直接建议投稿人添加指定引用。注意第三段“掠夺性期刊本身不盈利、只给其他期刊输血”的异常特征，以及第四、五段关于Scopus数据库的“重灾区”与“自带监测数据”两层逻辑。',
        structureFlow: [
          { para: '第一段', label: '阐明评价逻辑', detail: '说明论文是科研进度记录者，学者职业生涯与机构声誉高度依赖发表数量，尤其看重引用量。' },
          { para: '第二段', label: '界定操纵演变', detail: '介绍早已存在的引用卡特尔及2016年识别算法，引出近期出现的新型支持服务咨询机构操控手段。' },
          { para: '第三段', label: '揭露掠夺期刊', detail: '说明电子出版催生的掠夺性期刊充当“奶牛”，毫无内容关联地批量给特定论文刷引用量。' },
          { para: '第四段', label: '举证危害规模', detail: '以一人身兼三职调动至少15本期刊为例，点明该问题在Scopus收录的新“国际”期刊中尤为猖獗。' },
          { para: '第五段', label: '提出治理建议', detail: '指出Scopus自身拥有识别异常引用的数据，并告诫作者遇到不当引用要求时绝不顺从且要举报。' }
        ]
      },
      paragraphs: [
        {
          id: 't4-p1',
          label: '第一段',
          summary: '阐明论文引用量在学术评价和职业发展中的决定性地位',
          sentences: [
            {
              id: 't4-p1-s1',
              en: 'Scientific papers are the recordkeepers of progress in research.',
              segments: [
                { text: 'Scientific papers are the recordkeepers of progress in research.', role: 'main' }
              ],
              zh: '科学论文是研究进展的记录者。',
              isLongSentence: false,
              note: '开篇简洁定义科学论文的本质职能，为后文批判其被异化铺垫基准。'
            },
            {
              id: 't4-p1-s2',
              en: 'Each year researchers publish millions of papers in more than 30,000 journals.',
              segments: [
                { text: 'Each year ', role: 'modifier' },
                { text: 'researchers publish millions of papers ', role: 'main' },
                { text: 'in more than 30,000 journals.', role: 'modifier' }
              ],
              zh: '每年，研究人员在超过30000种期刊上发表数百万篇论文。',
              isLongSentence: false,
              note: '用具体数量级展示学术出版体系的庞大规模。'
            },
            {
              id: 't4-p1-s3',
              en: 'The scientific community measures the quality of those papers in a number of ways, including the perceived quality of the journal (as reflected by the title\'s impact factor) and the number of citations a specific paper accumulates.',
              segments: [
                { text: 'The scientific community measures the quality of those papers ', role: 'main' },
                { text: 'in a number of ways, ', role: 'modifier' },
                { text: 'including the perceived quality of the journal ', role: 'modifier' },
                { text: '(as reflected by the title\'s impact factor) ', role: 'modifier' },
                { text: 'and the number of citations ', role: 'modifier' },
                { text: 'a specific paper accumulates.', role: 'clause' }
              ],
              zh: '科学界通过多种方式衡量这些论文的质量，包括期刊被公认的质量（由该刊的影响因子体现）以及某篇具体论文所积累的引用次数。',
              isLongSentence: true,
              note: 'perceived意为“被认为的、感知到的”，impact factor指“影响因子”。title在此是出版语境熟词僻义，指“期刊/出版物”。',
              analysis: {
                patternName: '包括举例结构嵌套括号插入语与省略关系词定语从句',
                backboneEn: 'The scientific community measures the quality of those papers in a number of ways.',
                backboneZh: '科学界以多种方式衡量这些论文的质量。',
                breakdown: [
                  { chunk: 'the perceived quality of the journal (as reflected by the title\'s impact factor)', roleLabel: '指标一', explanation: '期刊层面的评价维度，即影响因子。' },
                  { chunk: 'the number of citations a specific paper accumulates', roleLabel: '指标二', explanation: '单篇论文层面的评价维度，即被引频次。' }
                ],
                translationTip: 'title在期刊语境下应译为“刊物/期刊”，避免直译“标题”。',
                examPoint: '双指标清晰交代了为何后文不法分子会疯狂操纵影响因子和单篇引用量。'
              }
            },
            {
              id: 't4-p1-s4',
              en: 'The careers of scientists and the reputation of their institutions depend on the number and prestige of the papers they produce, but even more so on the citations attracted by these papers.',
              segments: [
                { text: 'The careers of scientists and the reputation of their institutions depend on the number and prestige of the papers ', role: 'main' },
                { text: 'they produce, ', role: 'clause' },
                { text: 'but ', role: 'connector' },
                { text: 'even more so on the citations ', role: 'main' },
                { text: 'attracted by these papers.', role: 'modifier' }
              ],
              zh: '科学家的职业生涯及其所属机构的声誉取决于他们发表论文的数量与声望，但更大程度上取决于这些论文所获得的引用量。',
              isLongSentence: false,
              note: 'even more so用于递进强调后一项因素，点明“唯引用量”背后的强大利益驱动。'
            }
          ]
        },
        {
          id: 't4-p2',
          label: '第二段',
          summary: '介绍引用卡特尔的既有形式及近期出现的新型顾问操控手段',
          sentences: [
            {
              id: 't4-p2-s1',
              en: 'Citation cartels, where journals, authors, and institutions conspire to inflate citation numbers, have existed for a long time.',
              segments: [
                { text: 'Citation cartels, ', role: 'main' },
                { text: 'where journals, authors, and institutions conspire to inflate citation numbers, ', role: 'clause' },
                { text: 'have existed for a long time.', role: 'main' }
              ],
              zh: '由期刊、作者和机构合谋虚增引用次数的“引用卡特尔”早已存在多时。',
              isLongSentence: false,
              note: 'cartel指为操纵市场或利益而形成的“同盟/卡特尔”；conspire意为“合谋”；inflate意为“抬高、注水虚增”。'
            },
            {
              id: 't4-p2-s2',
              en: 'In 2016, researchers developed an algorithm to recognize suspicious citation patterns, including groups of authors that disproportionately cite one another and groups of journals that cite each other frequently to increase the impact factors of their publications.',
              segments: [
                { text: 'In 2016, ', role: 'modifier' },
                { text: 'researchers developed an algorithm ', role: 'main' },
                { text: 'to recognize suspicious citation patterns, ', role: 'modifier' },
                { text: 'including groups of authors ', role: 'modifier' },
                { text: 'that disproportionately cite one another ', role: 'clause' },
                { text: 'and groups of journals ', role: 'modifier' },
                { text: 'that cite each other frequently to increase the impact factors of their publications.', role: 'clause' }
              ],
              zh: '2016年，研究人员开发了一种算法，用于识别可疑的引用模式，其中包括过度相互引用的作者群体，以及为了提高刊物影响因子而频繁互引的期刊群体。',
              isLongSentence: true,
              note: 'including后并列两类典型异常互引行为，分别对应作者团体与期刊团体。',
              analysis: {
                patternName: '目的状语加双重平行定语从句',
                backboneEn: 'Researchers developed an algorithm to recognize suspicious citation patterns.',
                backboneZh: '研究人员开发了一种算法以识别可疑引用模式。',
                breakdown: [
                  { chunk: 'groups of authors that disproportionately cite one another', roleLabel: '可疑模式一', explanation: '作者小圈子之间异常高频互引。' },
                  { chunk: 'groups of journals that cite each other frequently to increase the impact factors of their publications', roleLabel: '可疑模式二', explanation: '期刊联盟互引以人为推高影响因子。' }
                ],
                translationTip: '将两个并列名词组+定语从句译成工整的中文对称结构，读起来清爽利落。',
                examPoint: '该句展示了学术界对早期互引模式的技术反制，为下文引出新型变种作对比。'
              }
            },
            {
              id: 't4-p2-s3',
              en: 'Recently, another expression of this predatory behavior has emerged: so-called support service consultancies that provide language and other editorial support to individual authors and to journals sometimes advise contributors to add a number of citations to their articles.',
              segments: [
                { text: 'Recently, ', role: 'modifier' },
                { text: 'another expression of this predatory behavior has emerged: ', role: 'main' },
                { text: 'so-called support service consultancies ', role: 'clause' },
                { text: 'that provide language and other editorial support to individual authors and to journals ', role: 'clause' },
                { text: 'sometimes advise contributors to add a number of citations to their articles.', role: 'clause' }
              ],
              zh: '近期，这种掠夺性行为又出现了新的表现形式：一些所谓的支持服务咨询机构，在向个人作者和期刊提供语言及其他编辑支持时，有时会建议投稿人在文章中添加一定数量的引用。',
              isLongSentence: true,
              note: '冒号后解释新型表现形式。so-called带有明显讽刺与质疑意味，predatory直指其逐利寄生的掠夺本质。',
              analysis: {
                patternName: '冒号解释句嵌套定语从句',
                backboneEn: 'Another expression of this predatory behavior has emerged: consultancies advise contributors to add citations.',
                backboneZh: '这种掠夺性行为又出现新表现：咨询机构建议投稿人添加引用。',
                breakdown: [
                  { chunk: 'another expression of this predatory behavior has emerged', roleLabel: '冒号前总述', explanation: '提示下文将揭示新型引用操控手法。' },
                  { chunk: 'that provide language and other editorial support to individual authors and to journals', roleLabel: '定语从句', explanation: '交代这类中介机构的表面合法外衣。' },
                  { chunk: 'sometimes advise contributors to add a number of citations to their articles', roleLabel: '核心操控动作', explanation: '揭示其夹带私货、暗中导流引用的手段。' }
                ],
                translationTip: '冒号后主语很长，可先交代“一些所谓的支持服务咨询机构在提供……时，有时会建议……”。',
                examPoint: 'contributors在此指论文“投稿人”，而非一般意义上的“贡献者”。'
              }
            }
          ]
        },
        {
          id: 't4-p3',
          label: '第三段',
          summary: '剖析掠夺性期刊如何充当输血“奶牛”制造虚假高引',
          sentences: [
            {
              id: 't4-p3-s1',
              en: 'The advent of electronic publishing and authors\' need to find outlets for their papers resulted in thousands of new journals.',
              segments: [
                { text: 'The advent of electronic publishing and authors\' need to find outlets for their papers ', role: 'main' },
                { text: 'resulted in thousands of new journals.', role: 'main' }
              ],
              zh: '电子出版的兴起以及作者为论文寻找发表渠道的需求，催生了数千种新期刊。',
              isLongSentence: false,
              note: 'advent意为“到来、兴起”，outlet在此为熟词僻义，指“发表渠道、出路”。'
            },
            {
              id: 't4-p3-s2',
              en: 'The birth of predatory journals wasn\'t far behind.',
              segments: [
                { text: 'The birth of predatory journals wasn\'t far behind.', role: 'main' }
              ],
              zh: '掠夺性期刊的诞生也紧随其后。',
              isLongSentence: false,
              note: '简短过渡句，点明新期刊泛滥伴生的行业毒瘤。'
            },
            {
              id: 't4-p3-s3',
              en: 'These journals can act as milk cows where every single article in an issue may cite a specific paper or a series of papers.',
              segments: [
                { text: 'These journals can act as milk cows ', role: 'main' },
                { text: 'where every single article in an issue may cite a specific paper or a series of papers.', role: 'clause' }
              ],
              zh: '这些期刊可能会充当“奶牛”，一期里的每一篇文章都会引用某篇特定论文或一系列论文。',
              isLongSentence: false,
              note: 'milk cows生动比喻持续向外输送引用量的工具期刊。'
            },
            {
              id: 't4-p3-s4',
              en: 'In some instances, there is absolutely no relationship between the content of the article and the citations.',
              segments: [
                { text: 'In some instances, ', role: 'modifier' },
                { text: 'there is absolutely no relationship ', role: 'main' },
                { text: 'between the content of the article and the citations.', role: 'modifier' }
              ],
              zh: '在某些情况下，文章内容与所列引用文献之间完全没有任何关联。',
              isLongSentence: false,
              note: 'absolutely no强化荒谬性与学术不端特征。'
            },
            {
              id: 't4-p3-s5',
              en: 'The peculiar part is that the journal that the editor is supposedly working for is not profiting at all — it is just providing citations to other journals.',
              segments: [
                { text: 'The peculiar part is ', role: 'main' },
                { text: 'that the journal ', role: 'clause' },
                { text: 'that the editor is supposedly working for ', role: 'clause' },
                { text: 'is not profiting at all ', role: 'clause' },
                { text: '— it is just providing citations to other journals.', role: 'clause' }
              ],
              zh: '反常之处在于，编辑表面上效力的那本期刊本身根本无利可图——它只是在给其他期刊输送引用量。',
              isLongSentence: true,
              note: 'peculiar意为“奇特的、反常的”；supposedly带有质疑色彩，暗示该编辑实际是在为他人做嫁衣或暗中谋取私利。',
              analysis: {
                patternName: '表语从句嵌套定语从句加破折号解释',
                backboneEn: 'The peculiar part is that the journal is not profiting at all.',
                backboneZh: '反常之处在于这本期刊根本没有获利。',
                breakdown: [
                  { chunk: 'that the editor is supposedly working for', roleLabel: '嵌套定语从句', explanation: '限定the journal，supposedly讽刺编辑名实不符。' },
                  { chunk: 'it is just providing citations to other journals', roleLabel: '破折号补充说明', explanation: '点明该期刊纯粹沦为跨刊输送引用的工具。' }
                ],
                translationTip: 'supposedly译为“表面上/据称”，准确传达作者的质疑语气。',
                examPoint: '细节题常将此处特征与前文“互引双赢”区分：新型奶牛期刊本身并无引用收益，纯粹单向输血。'
              }
            },
            {
              id: 't4-p3-s6',
              en: 'Such practices can lead an article to accrue more than 150 citations in the same year that it was published.',
              segments: [
                { text: 'Such practices can lead an article to accrue more than 150 citations ', role: 'main' },
                { text: 'in the same year ', role: 'modifier' },
                { text: 'that it was published.', role: 'clause' }
              ],
              zh: '此类做法能让一篇文章在发表当年就累积超过150次引用。',
              isLongSentence: false,
              note: 'accrue意为“累积、增加”。用“当年超过150次”的惊人数字揭示造假效率之高。'
            }
          ]
        },
        {
          id: 't4-p4',
          label: '第四段',
          summary: '举证单个操纵者调动多刊刷引的惊人案例并点明Scopus重灾区',
          sentences: [
            {
              id: 't4-p4-s1',
              en: 'How insidious is this type of citation manipulation?',
              segments: [
                { text: 'How insidious is this type of citation manipulation?', role: 'main' }
              ],
              zh: '这种引用操控手段究竟有多阴险隐蔽？',
              isLongSentence: false,
              note: '设问句开篇引出下文震惊学术界的真实案例。insidious意为“阴险的、潜移默化的”。'
            },
            {
              id: 't4-p4-s2',
              en: 'In one example, an individual — acting as author, editor, and consultant — was able to use at least 15 journals as citation providers to articles published by five scientists at three universities.',
              segments: [
                { text: 'In one example, ', role: 'modifier' },
                { text: 'an individual ', role: 'main' },
                { text: '— acting as author, editor, and consultant — ', role: 'modifier' },
                { text: 'was able to use at least 15 journals as citation providers ', role: 'main' },
                { text: 'to articles ', role: 'modifier' },
                { text: 'published by five scientists at three universities.', role: 'modifier' }
              ],
              zh: '在一个案例中，某人集作者、编辑和顾问三重身份于一身，竟能动用至少15种期刊，为三所大学的五名科学家所发表的论文提供引用。',
              isLongSentence: false,
              note: '三重身份叠加破折号强调利益冲突的严重程度，数字对比凸显操作网络之庞大。'
            },
            {
              id: 't4-p4-s3',
              en: 'The problem is rampant in Scopus, a citation database, which includes a high number of the new "international" journals.',
              segments: [
                { text: 'The problem is rampant in Scopus, ', role: 'main' },
                { text: 'a citation database, ', role: 'modifier' },
                { text: 'which includes a high number of the new "international" journals.', role: 'clause' }
              ],
              zh: '这一问题在引文数据库斯科普斯（Scopus）中尤为猖獗，该数据库收录了大量新兴的所谓“国际”期刊。',
              isLongSentence: false,
              note: 'rampant意为“猖獗的、泛滥的”。给international加引号表达对该类期刊水准的讽刺。'
            },
            {
              id: 't4-p4-s4',
              en: 'In fact, a listing in Scopus seems to be a criterion to be targeted in this type of citation manipulation.',
              segments: [
                { text: 'In fact, ', role: 'connector' },
                { text: 'a listing in Scopus seems to be a criterion ', role: 'main' },
                { text: 'to be targeted in this type of citation manipulation.', role: 'modifier' }
              ],
              zh: '事实上，是否被斯科普斯收录似乎已成为这类引用操控行为挑拣目标的一条标准。',
              isLongSentence: false,
              note: 'criterion意为“标准”（复数为criteria），揭示数据库收录本身反而成了造假者瞄准的靶子。'
            }
          ]
        },
        {
          id: 't4-p5',
          label: '第五段',
          summary: '指出数据库具备检测数据并号召作者拒绝和举报不当引用',
          sentences: [
            {
              id: 't4-p5-s1',
              en: 'Scopus itself has all the data necessary to detect this malpractice.',
              segments: [
                { text: 'Scopus itself has all the data necessary ', role: 'main' },
                { text: 'to detect this malpractice.', role: 'modifier' }
              ],
              zh: '斯科普斯自身就拥有识别这种不端行为所需的全部数据。',
              isLongSentence: false,
              note: 'malpractice意为“不正当行为、渎职”，在学术语境中指学术不端。言下之意是数据库并非不能查，而是应当主动监管。'
            },
            {
              id: 't4-p5-s2',
              en: 'Red flags include a large number of citations to an article within the first year.',
              segments: [
                { text: 'Red flags include a large number of citations ', role: 'main' },
                { text: 'to an article within the first year.', role: 'modifier' }
              ],
              zh: '警示信号包括某篇文章在发表第一年内就获得大量引用。',
              isLongSentence: false,
              note: 'red flags是极高频习语，意为“警示信号、危险征兆”。'
            },
            {
              id: 't4-p5-s3',
              en: 'And for authors who wish to steer clear of citation cartel activities: when an editor, a reviewer, or a support service asks you to add inappropriate references, do not oblige and do report the request to the journal.',
              segments: [
                { text: 'And ', role: 'connector' },
                { text: 'for authors ', role: 'modifier' },
                { text: 'who wish to steer clear of citation cartel activities: ', role: 'clause' },
                { text: 'when an editor, a reviewer, or a support service asks you to add inappropriate references, ', role: 'clause' },
                { text: 'do not oblige ', role: 'main' },
                { text: 'and ', role: 'connector' },
                { text: 'do report the request to the journal.', role: 'main' }
              ],
              zh: '而对于希望远离引用卡特尔活动的作者而言：当编辑、审稿人或支持服务机构要求你添加不恰当的参考文献时，切勿顺从，并务必向该期刊举报这一要求。',
              isLongSentence: true,
              note: 'steer clear of意为“避开、远离”。句尾do report使用助动词do加强祈使语气，oblige在此意为“顺从、照办”。',
              analysis: {
                patternName: '冒号引出行动指南（状语从句+强调祈使句）',
                backboneEn: 'Do not oblige and do report the request to the journal.',
                backboneZh: '不要照办，并务必向期刊举报这一要求。',
                breakdown: [
                  { chunk: 'for authors who wish to steer clear of citation cartel activities', roleLabel: '适用对象', explanation: '明确建议面向希望保持学术操守的作者群体。' },
                  { chunk: 'when an editor, a reviewer, or a support service asks you to add inappropriate references', roleLabel: '触发条件', explanation: '列举可能发出不当引用要求的三类角色。' },
                  { chunk: 'do not oblige and do report the request to the journal', roleLabel: '并列祈使动作', explanation: '一否一肯，助动词do强化“务必举报”的坚决态度。' }
                ],
                translationTip: 'oblige在此切勿误译为“强迫”，应译为“迁就、顺从、照办”；do report译为“务必举报”。',
                examPoint: '尾段给出的明确行动指令往往直接对应作者观点态度题和细节建议题。'
              }
            }
          ]
        }
      ],
      vocab: [
        { id: '2023-t4-accumulate', word: 'accumulate', ipa: '/əˈkjuːmjʊleɪt/', pos: '动词', meaning: '积累，积聚', contextNote: '常用于描写数据、财富或引用量随时间增加', collocation: 'accumulate citations（积累引用量）' },
        { id: '2023-t4-conspire', word: 'conspire', ipa: '/kənˈspaɪə/', pos: '动词', meaning: '合谋，密谋，共同导致', contextNote: '多带贬义，形容暗中勾结', collocation: 'conspire to inflate（合谋虚增）' },
        { id: '2023-t4-inflate', word: 'inflate', ipa: '/ɪnˈfleɪt/', pos: '动词', meaning: '虚增，抬高，使膨胀', contextNote: '常用于价格、数据或指标被人为注水', collocation: 'inflate citation numbers（虚增引用次数）' },
        { id: '2023-t4-predatory', word: 'predatory', ipa: '/ˈpredətəri/', pos: '形容词', meaning: '掠夺性的，贪婪逐利的', contextNote: '学术与金融报道中常指侵害他人牟利的行为', collocation: 'predatory journals（掠夺性期刊）' },
        { id: '2023-t4-outlet', word: 'outlet', ipa: '/ˈaʊtlet/', pos: '名词', meaning: '发表渠道，宣泄口，销路', contextNote: '熟词僻义，本文指论文发表平台', collocation: 'find outlets for papers（为论文寻找发表渠道）' },
        { id: '2023-t4-peculiar', word: 'peculiar', ipa: '/pɪˈkjuːliə/', pos: '形容词', meaning: '反常的，奇特的，特有的', contextNote: '常引导出与常理相悖的关键细节', collocation: 'the peculiar part（反常之处）' },
        { id: '2023-t4-accrue', word: 'accrue', ipa: '/əˈkruː/', pos: '动词', meaning: '累积，产生（利益或数值）', contextNote: '学术与财经高频正式动词', collocation: 'accrue more than 150 citations（累积逾150次引用）' },
        { id: '2023-t4-insidious', word: 'insidious', ipa: '/ɪnˈsɪdiəs/', pos: '形容词', meaning: '阴险的，潜移默化却危害巨大的', contextNote: '高阶强贬义评价词，鲜明体现作者批判立场', collocation: 'insidious manipulation（阴险的操控）' },
        { id: '2023-t4-rampant', word: 'rampant', ipa: '/ˈræmpənt/', pos: '形容词', meaning: '猖獗的，泛滥成灾的', contextNote: '常形容负面现象或违法行为失控蔓延', collocation: 'is rampant in（在……中尤为猖獗）' },
        { id: '2023-t4-malpractice', word: 'malpractice', ipa: '/ˌmælˈpræktɪs/', pos: '名词', meaning: '不端行为，渎职，玩忽职守', contextNote: '学术、医疗与法律文本核心词', collocation: 'detect this malpractice（识别这种不端行为）' },
        { id: '2023-t4-steer-clear', word: 'steer clear of', ipa: '/stɪə klɪər ɒv/', pos: '动词短语', meaning: '避开，远离', contextNote: '写作与阅读均实用的地道短语', collocation: 'steer clear of cartel activities（远离卡特尔活动）' },
        { id: '2023-t4-oblige', word: 'oblige', ipa: '/əˈblaɪdʒ/', pos: '动词', meaning: '顺从，照办，帮忙', contextNote: '熟词僻义，否定式do not oblige常意为“切勿照办”', collocation: 'do not oblige（切勿顺从）' }
      ]
    }
  ]
};

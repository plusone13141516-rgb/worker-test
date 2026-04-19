const dimensionMeta = {
  W1: { name: 'W1 摸鱼段位', model: '工位生存模型' },
  W2: { name: 'W2 表情管理', model: '工位生存模型' },
  W3: { name: 'W3 甩锅技巧', model: '工位生存模型' },
  S1: { name: 'S1 崩溃阈值', model: '抗压回血模型' },
  S2: { name: 'S2 怨气消散速度', model: '抗压回血模型' },
  S3: { name: 'S3 续命方式', model: '抗压回血模型' },
  M1: { name: 'M1 搞钱欲望', model: '薪资信仰模型' },
  M2: { name: 'M2 画大饼免疫力', model: '薪资信仰模型' },
  M3: { name: 'M3 消费降级度', model: '薪资信仰模型' },
  I1: { name: 'I1 团建参与度', model: '职场社交模型' },
  I2: { name: 'I2 同事边界感', model: '职场社交模型' },
  I3: { name: 'I3 向上管理', model: '职场社交模型' },
  O1: { name: 'O1 秒回消息率', model: '下班状态模型' },
  O2: { name: 'O2 离职冲动频率', model: '下班状态模型' },
  O3: { name: 'O3 周末复活度', model: '下班状态模型' }
};

const dimensionOrder = ['W1', 'W2', 'W3', 'S1', 'S2', 'S3', 'M1', 'M2', 'M3', 'I1', 'I2', 'I3', 'O1', 'O2', 'O3'];

const DRUNK_TRIGGER_QUESTION_ID = 'boss_gate_q2';

const questions = [
  { id: 'q1', dim: 'W1', text: '当领导从你身后走过时，你电脑屏幕上通常是？', options: [{ label: '各种表格、代码或方案，满屏干货', value: 1 }, { label: '微信聊天框，但光速切换到了工作页面', value: 2 }, { label: '某宝、微博或视频网站，甚至连切都懒得切', value: 3 }] },
  { id: 'q2', dim: 'W1', text: '你每天在公司上厕所（带薪拉屎）的时间大约是？', options: [{ label: '速战速决，不超过5分钟', value: 1 }, { label: '正常频率，偶尔刷会儿手机', value: 2 }, { label: '没个半小时出不来，腿麻是常态', value: 3 }] },
  { id: 'q3', dim: 'W2', text: '当产品经理/甲方提出一个离谱到极点的需求时，你的反应是？', options: [{ label: '当场黑脸，大声反驳其不合理性', value: 1 }, { label: '强颜欢笑：“好的，我看看怎么实现”', value: 2 }, { label: '面无表情，内心毫无波澜，你甚至有点想笑', value: 3 }] },
  { id: 'q4', dim: 'W2', text: '开会时听到老板讲了一个很冷的笑话，你会？', options: [{ label: '保持沉默，尴尬得脚趾抠地', value: 1 }, { label: '附和着干笑两声，维持气氛', value: 2 }, { label: '笑得前仰后合，演技堪比奥斯卡影帝', value: 3 }] },
  { id: 'q5', dim: 'W3', text: '项目出了问题，但并不是你的全责，你会怎么做？', options: [{ label: '老老实实认错，主动揽下责任', value: 1 }, { label: '说明自己负责的部分没问题，其他不清楚', value: 2 }, { label: '行云流水地拿出聊天记录截图，完美闪避一切指责', value: 3 }] },
  { id: 'q6', dim: 'W3', text: '遇到别人把麻烦的任务推给你时，你会？', options: [{ label: '不好意思拒绝，默默接下', value: 1 }, { label: '找理由推脱，比如“我手头还有个急活”', value: 2 }, { label: '反手一个太极推手：“这块小王比较熟，建议找他”', value: 3 }] },
  { id: 'q7', dim: 'S1', text: '连续加班一周后，你的精神状态是？', options: [{ label: '濒临崩溃，随时准备在工位上哭出来', value: 1 }, { label: '疲惫不堪，全靠一杯冰美式吊着一口仙气', value: 2 }, { label: '已经麻木，仿佛一具没有感情的行尸走肉', value: 3 }] },
  { id: 'q8', dim: 'S1', text: '写了半天的文档/代码因为没保存突然丢失了，你的第一反应是？', options: [{ label: '当场破防，瘫在椅子上久久不能平静', value: 1 }, { label: '怒骂一句脏话，然后认命地重写', value: 2 }, { label: '波澜不惊，淡定地打开历史记录或从头再来', value: 3 }] },
  { id: 'q9', dim: 'S2', text: '白天被领导狠狠 PUA 了一顿，下班后你会？', options: [{ label: '越想越气，连夜修改简历准备跑路', value: 1 }, { label: '找朋友吐槽一整晚，直到怒气消散', value: 2 }, { label: '吃顿好的，睡一觉第二天就像失忆了一样', value: 3 }] },
  { id: 'q10', dim: 'S2', text: '同事抢了你的功劳，你多久能咽下这口气？', options: [{ label: '这辈子都不可能，这梁子结下了', value: 1 }, { label: '气一阵子，但过段时间也就淡忘了', value: 2 }, { label: '只要不扣我工资，谁爱抢谁抢', value: 3 }] },
  { id: 'q11', dim: 'S3', text: '高压工作一天后，什么能让你快速回血？', options: [{ label: '一个人静静地躺在床上刷短视频', value: 1 }, { label: '一杯高糖奶茶或一顿高热量的宵夜', value: 2 }, { label: '疯狂网购，用消费来填补内心的空虚', value: 3 }] },
  { id: 'q12', dim: 'S3', text: '遇到极度烦躁的工作日，你的解压方式是？', options: [{ label: '找个没人的角落深呼吸，自我催眠', value: 1 }, { label: '去楼下抽根烟或者喝杯咖啡', value: 2 }, { label: '下班直奔酒吧，不醉不归', value: 3 }] },
  { id: 'q13', dim: 'M1', text: '如果有一份工作，天天挨骂但月薪五万，你会？', options: [{ label: '坚决不去，精神健康比钱重要', value: 1 }, { label: '犹豫一下，可能干个半年攒够钱就跑', value: 2 }, { label: '立刻入职：“老板，请加大力度！”', value: 3 }] },
  { id: 'q14', dim: 'M1', text: '你对待加班费/绩效奖金的态度是？', options: [{ label: '有就有，没有拉倒，不愿为了钱拼命', value: 1 }, { label: '该争取的还是得争取一下', value: 2 }, { label: '一分钱都不能少，少一毛我都能去把财务室掀了', value: 3 }] },
  { id: 'q15', dim: 'M2', text: '老板在大会上说：“只要大家熬过这段时间，年底给你们发大奖金，甚至分期权！”你会？', options: [{ label: '热血沸腾，感觉自己马上就要走向人生巅峰', value: 1 }, { label: '半信半疑，先听听再说，不抱太大期望', value: 2 }, { label: '内心冷笑：“这饼太硬，咯牙，我都吃腻了”', value: 3 }] },
  { id: 'q16', dim: 'M2', text: 'HR 跟你谈薪资时说：“我们公司虽然底薪不高，但平台大、成长空间无限。”你的内心 OS 是？', options: [{ label: '说得有道理，成长比眼前的利益更重要', value: 1 }, { label: '听听就好，关键看实际能学到什么', value: 2 }, { label: '“少废话，钱给不到位都是扯淡”', value: 3 }] },
  { id: 'q17', dim: 'M3', text: '发工资的第二天，你通常会干什么？', options: [{ label: '清空购物车，各种买买买，好好犒劳自己', value: 1 }, { label: '正常消费，偶尔吃顿好的', value: 2 }, { label: '立刻把钱转进理财/定期，然后继续吃十几块钱的外卖', value: 3 }] },
  { id: 'q18', dim: 'M3', text: '在公司点下午茶时，你的选择通常是？', options: [{ label: '毫不犹豫点最贵的那款，快乐最重要', value: 1 }, { label: '跟着大家一起拼单，随大流', value: 2 }, { label: '坚决不点：“这钱省下来买排骨吃不香吗？”', value: 3 }] },
  { id: 'q19', dim: 'I1', text: '公司周末组织去郊外“狼性拉练团建”，你的反应是？', options: [{ label: '找借口装病/家里有事，死都不去', value: 1 }, { label: '很不情愿地去了，全程划水边缘化', value: 2 }, { label: '积极参与，甚至成了破冰游戏的气氛组组长', value: 3 }] },
  { id: 'q20', dim: 'I1', text: '部门聚餐吃饭，你通常坐在哪里？', options: [{ label: '默默找个最不起眼的角落，低头干饭', value: 1 }, { label: '坐在熟悉的几个同事旁边，偶尔搭话', value: 2 }, { label: '主动坐在老板/领导旁边，频繁敬酒', value: 3 }] },
  { id: 'q21', dim: 'I2', text: '周末在商场偶遇不太熟的同事，你会？', options: [{ label: '假装没看见，光速绕道走开', value: 1 }, { label: '尴尬地微笑点头打个招呼，然后迅速溜走', value: 2 }, { label: '热情地上前攀谈：“哎呀好巧啊，一起吃个饭？”', value: 3 }] },
  { id: 'q22', dim: 'I2', text: '你会在朋友圈发自己的私生活并让同事看到吗？', options: [{ label: '绝对不会，同事全部分组屏蔽', value: 1 }, { label: '偶尔发点积极向上的，抱怨类绝对屏蔽', value: 2 }, { label: '完全公开，同事就是我异父异母的亲兄弟', value: 3 }] },
  { id: 'q23', dim: 'I3', text: '和领导在电梯里单独相遇，你会？', options: [{ label: '盯着手机屏幕假装很忙，大气都不敢出', value: 1 }, { label: '简单问候一句“领导好”，然后陷入沉默', value: 2 }, { label: '主动找话题聊天，汇报一下最近的工作进展', value: 3 }] },
  { id: 'q24', dim: 'I3', text: '你发现领导的决策有明显漏洞时，你会？', options: [{ label: '绝对不说，天塌下来有高个子顶着', value: 1 }, { label: '委婉地旁敲侧击提醒一下，听不听随他', value: 2 }, { label: '整理好数据和方案，当面指出并给出建议', value: 3 }] },
  { id: 'q25', dim: 'O1', text: '下班后（晚上 9 点），老板在微信上找你问工作，你会？', options: [{ label: '假装没看到，第二天早上再回：“抱歉昨晚睡得早”', value: 1 }, { label: '过个半小时再回，显得自己不是随时待命', value: 2 }, { label: '秒回：“收到老板，我马上处理！”', value: 3 }] },
  { id: 'q26', dim: 'O1', text: '休息日接到公司的连环夺命 Call，你的心理活动是？', options: [{ label: '烦躁至极，直接挂断并静音', value: 1 }, { label: '叹口气接起来，但语气极度冷淡', value: 2 }, { label: '条件反射般地切换成温柔的职业工作嗓音', value: 3 }] },
  { id: 'q27', dim: 'O2', text: '你平均每天在脑海中浮现“老子不干了”这句话的频率是？', options: [{ label: '几乎没有，我觉得这份工作还不错', value: 1 }, { label: '偶尔受委屈时会想一下', value: 2 }, { label: '每天像一日三餐一样准时想八百遍，但就是不敢辞', value: 3 }] },
  { id: 'q28', dim: 'O2', text: '你偷偷更新简历的频率是？', options: [{ label: '入职后就没打开过招聘软件', value: 1 }, { label: '半年或一年看一次行情', value: 2 }, { label: '常年保持更新，随时准备跳槽寻找下家', value: 3 }] },
  { id: 'q29', dim: 'O3', text: '经历了漫长的一周，你的周末通常是怎么度过的？', options: [{ label: '在床上躺尸两天，除了拿外卖绝不下床', value: 1 }, { label: '一天在家休息，一天出去见见朋友', value: 2 }, { label: '特种兵式出游，把周末安排得比上班还满', value: 3 }] },
  { id: 'q30', dim: 'O3', text: '周日晚上 11 点，想到明天又要上班了，你的感受是？', options: [{ label: '痛苦到无法呼吸，甚至想装病请假', value: 1 }, { label: '心情沉重，但还是默默调好了早起的闹钟', value: 2 }, { label: '没什么特别的感觉，上班就上班呗，习惯了', value: 3 }] }
];

const specialQuestions = [
  {
    id: 'boss_gate_q1',
    special: true,
    kind: 'boss_gate',
    text: '如果你突然中了 1000 万彩票，你第二天去公司的第一件事是？',
    options: [
      { label: '假装无事发生，继续低调打工', value: 1 },
      { label: '一脚踹开老板的门，把辞职信甩他脸上', value: 2 },
      { label: '请全公司人喝星巴克，然后体面离职', value: 3 },
      { label: '我可能根本就不会去公司了', value: 4 }
    ]
  },
  {
    id: 'boss_gate_q2',
    special: true,
    kind: 'boss_trigger',
    text: '踹门的时候，你会说哪句话？',
    options: [
      { label: '“对不起老板，我要回家继承家产了。”', value: 1 },
      { label: '“老子忍你很久了！这破班谁爱上谁上！”', value: 2 }
    ]
  }
];

const DIM_EXPLANATIONS = {
  "W1": { "L": "你简直是资本家的贴心小棉袄，连上厕所都掐表，从不占公司一分便宜。", "M": "正常摸鱼，该干的活干完，剩下的时间用来充实自己。", "H": "你不是来打工的，你是来白嫖水电费的摸鱼仙人，精通各种带薪拉屎技巧。" },
  "W2": { "L": "喜怒全写在脸上，一遇到不爽的事就差把“我不干了”刻在脑门上。", "M": "懂得适时的妥协，表面过得去就行，不会刻意讨好谁。", "H": "职业假笑大师，哪怕内心在骂娘，脸上依然能挂着令人如沐春风的笑容。" },
  "W3": { "L": "老实巴交的背锅侠，别人推过来的锅你总是默默接下，心疼你一秒。", "M": "责任分明，是我的我认，不是我的你休想甩给我。", "H": "职场太极宗师，任何飞来的黑锅都能被你用四两拨千斤的手法完美闪避。" },
  "S1": { "L": "职场玻璃心，一点小挫折或批评就能让你陷入深深的自我怀疑。", "M": "抗压能力一般，虽然会难过，但总能慢慢调整过来。", "H": "铁打的打工人，面对再大的压力和责难，你都能像铜墙铁壁一样岿然不动。" },
  "S2": { "L": "记仇大师，领导今天骂你一句，你能记到离职那一天。", "M": "气性不大，找人吐槽一顿，过两天也就抛到脑后了。", "H": "拥有金鱼般的记忆，无论白天受了多大委屈，睡一觉第二天又是精神小伙。" },
  "S3": { "L": "你的续命方式极其简单，只需要一个人静静地待着就能恢复能量。", "M": "靠美食和碳水化合物续命，没有什么是一杯奶茶解决不了的。", "H": "重度解压需求者，必须通过酒精的麻醉或疯狂的消费才能填补内心的空洞。" },
  "M1": { "L": "视金钱如粪土的佛系打工人，只求安稳混个底薪，绝不为钱拼命。", "M": "对钱有正常的渴望，该争取的利益会去争取，但不至于走火入魔。", "H": "只要钱给够，灵魂都能卖的搞钱狂魔，绩效奖金就是你唯一的信仰。" },
  "M2": { "L": "老板最爱的天真员工，画的每一个大饼你都吃得津津有味，并深信不疑。", "M": "半信半疑，不会全盘否定，但也不会把希望全寄托在大饼上。", "H": "画饼免疫体，任何关于未来的空头支票在你听来都像是在放屁，只认现金。" },
  "M3": { "L": "快乐至上的月光族，挣多少花多少，今朝有酒今朝醉。", "M": "有计划的消费，偶尔会奖励一下自己，也会存点小钱。", "H": "极致省钱王，恨不得把一分钱掰成两半花，消费降级到了令人发指的地步。" },
  "I1": { "L": "极度社恐，对任何形式的团建和聚餐都深恶痛绝，能躲就躲。", "M": "随大流，大家去我就去，去了也是安静地当个背景板。", "H": "团建气氛组，不仅不排斥，还能在聚会中如鱼得水，化身社交牛逼症。" },
  "I2": { "L": "职场边界感极强，同事就是同事，出了公司大门绝对形同陌路。", "M": "和少数几个聊得来的同事保持不错的关系，其他的泛泛之交。", "H": "四海之内皆兄弟，很容易把同事处成哥们/闺蜜，私生活也毫无保留。" },
  "I3": { "L": "毫无向上管理的意识，把老板当透明人，只管低头干自己的活。", "M": "懂得适时汇报工作，维持正常的上下级关系，不卑不亢。", "H": "马屁精本精，深谙职场生存之道，把老板哄得服服帖帖是你的拿手好戏。" },
  "O1": { "L": "下班自动失联，任何工作消息都石沉大海，第二天再见。", "M": "看心情和事情的紧急程度，偶尔会回一下比较重要的消息。", "H": "24小时全天候待命的客服，不管多晚，老板一找立马秒回。" },
  "O2": { "L": "对目前的工作极其满意，或者极其安于现状，根本没有辞职的念头。", "M": "偶尔在极度疲惫或受委屈时会想辞职，但大部分时间还是能忍。", "H": "一天想辞职800次，常年更新简历，随时都在寻找下一个跳槽的机会。" },
  "O3": { "L": "周末尸体状态，除了呼吸什么都不想干，床是你唯一的归宿。", "M": "有规律的周末，一天休息，一天出去走走，劳逸结合。", "H": "精力旺盛的特种兵，周末安排得满满当当，仿佛要把平时没玩够的一次性补回来。" }
};

const TYPE_LIBRARY = {
  "KING": { "code": "KING", "cn": "卷王之王", "intro": "公司没我不行！", "desc": "您是老板眼中的完美员工，同事眼中的万恶之源。加班是您的日常，KPI是您的信仰，哪怕半夜两点，您的头像依然亮着。您的名言是：只要卷不死，就往死里卷！" },
  "SAD": { "code": "SAD", "cn": "赛博怨种", "intro": "今天又是给老板换迈巴赫的一天。", "desc": "您每天都在崩溃的边缘疯狂试探，一边骂骂咧咧，一边把活干得漂漂亮亮。您是互联网时代最真实的写照：拿着微薄的薪水，操着卖白粉的心，但就是不敢辞职。" },
  "FISH": { "code": "FISH", "cn": "摸鱼仙人", "intro": "带薪拉屎是我最后的倔强。", "desc": "您深谙职场生存法则，明白“干得多错得多，不干不错”的道理。您精通各种防窥屏技巧，每天的工作就是在工位上度过漫长而又快乐的摸鱼时光。工资对您来说，就是精神损失费的底薪。" },
  "GOSSIP": { "code": "GOSSIP", "cn": "八卦情报站", "intro": "你听说了吗？那个谁和那个谁……", "desc": "您可能业务能力一般，但您对公司上下的人际关系、小道消息了如指掌。谁和谁谈恋爱了，谁要被裁了，老板今天心情为什么不好，您永远是第一个知道的。您是办公室里行走的路由器。" },
  "ZOMBIE": { "code": "ZOMBIE", "cn": "行尸走肉", "intro": "累了，毁灭吧，赶紧的。", "desc": "您的灵魂早已在无尽的加班和修改需求中消亡，留下的只是一具每天按时打卡的躯壳。面对任何离谱的要求，您都只会木讷地点头说“好的”。您最大的愿望就是：地球赶快爆炸吧。" },
  "MONEY": { "code": "MONEY", "cn": "无情搞钱机", "intro": "别跟我谈理想，我的理想就是不上班。", "desc": "您是一个极其纯粹的人，没有任何职场滤镜。画大饼？不吃。谈情怀？不听。您唯一的动力就是每个月发工资的那一天。只要钱给到位，让您当牛做马都可以；钱不到位，立刻提桶跑路。" },
  "SOCIAL": { "code": "SOCIAL", "cn": "社交悍匪", "intro": "全公司都是我兄弟！", "desc": "您是那种能在公司年会上拉着老板拜把子的神人。您和每个部门的同事都能打成一片，极强的人际交往能力是您在职场无往不利的武器。技术不行？没关系，兄弟多路子野！" },
  "POT": { "code": "POT", "cn": "背锅大侠", "intro": "对对对，都是我的错。", "desc": "您性格温和，不善于拒绝和争辩。于是，您成了部门里最悲惨的背锅侠。别人的失误您来担，吃力不讨好的活您来干。您用自己的委曲求全，换来了整个团队表面的和谐。" },
  "HERO": { "code": "HERO", "cn": "整顿职场侠", "intro": "老子不干了！劳动法见！", "desc": "警告！您触发了隐藏的觉醒人格！您终于受够了无尽的压榨和虚伪的大饼。您是 00 后整顿职场的先锋，是劳动法的坚定捍卫者。面对老板的 PUA，您毫不犹豫地选择了掀桌子。这一刻，您不是在打工，您是在为所有受压迫的打工人发声！" },
  "HHHH": { "code": "HHHH", "cn": "精神分裂者", "intro": "哈哈哈哈我也不知道我在干嘛。", "desc": "由于您的选项过于自相矛盾（比如既想搞大钱又天天摸鱼，既讨厌社交又天天当麦霸），系统已无法解析您的真实状态，强制为您分配【精神分裂者】。建议您挂个号去看看精神科，或者干脆自己当老板吧！" },
  "IRON": { "code": "IRON", "cn": "职场铁人", "intro": "这点压力算什么？我还能再干五百年！", "desc": "您拥有极其恐怖的抗压能力，面对再刁钻的客户和再严苛的领导，您都能面带微笑地处理妥当。您的情绪极其稳定，稳定得让人怀疑您是不是装了机械心脏。您是每个团队都梦寐以求的定海神针。" },
  "MOON": { "code": "MOON", "cn": "月光族", "intro": "挣钱不花，难道留着过年吗？", "desc": "您秉持着“人生得意须尽欢”的消费观。虽然赚得不多，但买得不少。发工资的第一周，您是精致的都市白领；接下来的三周，您是到处蹭吃蹭喝的赛博丐帮。您的名言是：钱没花掉，只是换了一种方式陪伴我。" },
  "TAIJI": { "code": "TAIJI", "cn": "太极宗师", "intro": "这个问题嘛，我们还要再开会研究一下。", "desc": "您是职场老油条，精通各种推诿扯皮之术。任何棘手的问题到了您这里，都能被您用各种官话套话推得一干二净。您最擅长的就是把简单的事情复杂化，然后成功地把皮球踢给别人。" },
  "ACTOR": { "code": "ACTOR", "cn": "奥斯卡影帝", "intro": "人生如戏，全靠演技。", "desc": "您在职场中的表现堪称完美。领导面前，您是勤奋努力的好员工；同事面前，您是热心助人的好伙伴。但实际上，这一切都是您精心编排的演技。您用一层层完美的面具，保护着自己那颗早已疲惫不堪的心。" },
  "GHOST": { "code": "GHOST", "cn": "透明人", "intro": "不要看我，我只是一团空气。", "desc": "您在公司里毫无存在感，甚至有人入职一年了还不知道您的名字。您不惹事、不邀功、不社交，每天准时像幽灵一样飘进工位，下班又准时飘走。您将“降低期望值”的生存策略运用到了极致。" },
  "REBEL": { "code": "REBEL", "cn": "天生反骨", "intro": "规矩就是用来打破的！", "desc": "您天生不服管教，对公司那些繁文缛节深恶痛绝。强制打卡？形式主义！写日报？浪费时间！您总是用实际行动挑战着公司的底线。虽然领导对您很头疼，但因为您出色的业务能力，又拿您无可奈何。" }
};

const TYPE_IMAGES = {
  "KING": "https://coresg-normal.trae.ai/api/ide/v1/text_to_image?image_size=portrait_4_3&prompt=A%20businessman%20with%20six%20arms%20typing%20on%20multiple%20keyboards%2C%20surrounded%20by%20glowing%20charts%2C%20cyberpunk",
  "SAD": "https://coresg-normal.trae.ai/api/ide/v1/text_to_image?image_size=portrait_4_3&prompt=A%20tired%20office%20worker%20crying%20pixelated%20tears%20while%20looking%20at%20a%20glowing%20hologram%20of%20a%20luxury%20car",
  "FISH": "https://coresg-normal.trae.ai/api/ide/v1/text_to_image?image_size=portrait_4_3&prompt=A%20zen%20master%20meditating%20on%20a%20floating%20office%20chair%2C%20fishing%20in%20a%20holographic%20pond%2C%20funny",
  "GOSSIP": "https://coresg-normal.trae.ai/api/ide/v1/text_to_image?image_size=portrait_4_3&prompt=A%20cartoon%20character%20with%20giant%20radar%20ears%20eavesdropping%20on%20glowing%20whispers%20in%20a%20dark%20office",
  "ZOMBIE": "https://coresg-normal.trae.ai/api/ide/v1/text_to_image?image_size=portrait_4_3&prompt=A%20zombie%20in%20a%20suit%20staring%20blankly%20at%20a%20glowing%20computer%20screen%20in%20a%20dark%20cubicle",
  "MONEY": "https://coresg-normal.trae.ai/api/ide/v1/text_to_image?image_size=portrait_4_3&prompt=A%20robot%20with%20dollar%20signs%20for%20eyes%20vacuuming%20up%20glowing%20gold%20coins%2C%20cyberpunk",
  "SOCIAL": "https://coresg-normal.trae.ai/api/ide/v1/text_to_image?image_size=portrait_4_3&prompt=A%20party%20animal%20in%20a%20suit%20holding%20a%20glowing%20microphone%20on%20an%20office%20desk%2C%20confetti%20everywhere",
  "POT": "https://coresg-normal.trae.ai/api/ide/v1/text_to_image?image_size=portrait_4_3&prompt=A%20sad%20superhero%20carrying%20a%20giant%20glowing%20black%20wok%20on%20their%20back%2C%20comic%20style",
  "HERO": "https://coresg-normal.trae.ai/api/ide/v1/text_to_image?image_size=portrait_4_3&prompt=A%20superhero%20office%20worker%20smashing%20a%20glowing%20desk%20in%20half%20with%20a%20giant%20resignation%20letter%2C%20epic",
  "HHHH": "https://coresg-normal.trae.ai/api/ide/v1/text_to_image?image_size=portrait_4_3&prompt=A%20colorful%20glitching%20abstract%20face%20laughing%20hysterically%20in%20a%20fractal%20office%20space",
  "IRON": "https://coresg-normal.trae.ai/api/ide/v1/text_to_image?image_size=portrait_4_3&prompt=A%20cyborg%20office%20worker%20made%20of%20shiny%20metal%20smiling%20calmly%20while%20the%20office%20burns%20behind%20them",
  "MOON": "https://coresg-normal.trae.ai/api/ide/v1/text_to_image?image_size=portrait_4_3&prompt=A%20fabulous%20person%20throwing%20glowing%20cash%20into%20the%20air%20while%20riding%20a%20shopping%20cart%2C%20pop%20art",
  "TAIJI": "https://coresg-normal.trae.ai/api/ide/v1/text_to_image?image_size=portrait_4_3&prompt=An%20old%20kung%20fu%20master%20in%20a%20suit%20deflecting%20glowing%20folders%20and%20tasks%20with%20taichi%20moves",
  "ACTOR": "https://coresg-normal.trae.ai/api/ide/v1/text_to_image?image_size=portrait_4_3&prompt=A%20person%20wearing%20a%20glowing%20happy%20theater%20mask%20over%20a%20tired%20face%20in%20a%20neon%20office",
  "GHOST": "https://coresg-normal.trae.ai/api/ide/v1/text_to_image?image_size=portrait_4_3&prompt=A%20translucent%20ghostly%20figure%20typing%20quietly%20in%20a%20dimly%20lit%20cubicle%2C%20ethereal%20glow",
  "REBEL": "https://coresg-normal.trae.ai/api/ide/v1/text_to_image?image_size=portrait_4_3&prompt=A%20punk%20rocker%20kicking%20a%20glowing%20time%20clock%20machine%2C%20graffiti%20background%2C%20rebellious"
};

const NORMAL_TYPES = [
  { "code": "KING", "pattern": "LHL-HHH-HHH-HLH-HHH" },
  { "code": "SAD", "pattern": "MLM-LMH-MHH-MHL-HHH" },
  { "code": "FISH", "pattern": "HHL-LHL-LHH-LHL-HLH" },
  { "code": "GOSSIP", "pattern": "MMM-MHM-MHL-HHM-MHM" },
  { "code": "ZOMBIE", "pattern": "MMM-LHH-LLL-LLL-LLM" },
  { "code": "MONEY", "pattern": "MHM-HHM-HHL-LHL-HLH" },
  { "code": "SOCIAL", "pattern": "MLH-HHH-MHM-HHH-HHH" },
  { "code": "POT", "pattern": "LLH-LLL-MMM-LHL-LLL" },
  { "code": "IRON", "pattern": "LHH-HHM-MHM-HHH-MMM" },
  { "code": "MOON", "pattern": "HHH-MHM-MHL-HHL-HHL" },
  { "code": "TAIJI", "pattern": "HHH-HHH-MHM-LMH-MHM" },
  { "code": "ACTOR", "pattern": "LHH-HMH-MHL-HLH-HMH" },
  { "code": "GHOST", "pattern": "MHL-LLL-MHL-LLL-LML" },
  { "code": "REBEL", "pattern": "HHL-LHL-HHL-LHL-HHL" }
];

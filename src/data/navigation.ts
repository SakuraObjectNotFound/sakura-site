/** Shared destinations for the masthead, mobile menu and local search. */
export function navigation(zh: boolean) {
  const item = (href:string, icon:string, cn:string, en:string, keys = '') =>
    ({href, icon, label:zh ? cn : en, keys:[cn,en,keys].join(' ')});
  return {
    learn:item('learn/','list-checks','学习路线','Learn','学习 路线 零基础 入门 新手 初学者 从哪开始 教程 roadmap paths beginner start here'),
    javaStart:item('learn/#java','code-xml','Java 起步','Java basics','Java Java入门 Java入門 java basics java for beginners Java零基础 学Java Java教程 Java学习路线 Java新手 Java初学者 学习 路线 新手 入门 beginner first steps start learn programming'),
    aiStart:item('learn/#ai','sparkles','初识 AI','AI basics','AI AI入门 AI入門 ai basics ai for beginners AI零基础 学AI AI教程 AI学习路线 人工智能入门 学习 路线 新手 入门 beginner first steps start learn without code'),
    aiPractice:item('learn/#practice','square-terminal','AI 专项练习','AI practice','AI练习 AI专项练习 AI专项 AI 实训 练习 coding exercises'),
    firstCode:item('learn/#coding','code-xml','Python 起步','Python basics','学编程 Python 入门 编程起步 coding basics'),
    science:item('learn/#science','flask-conical','生活实验','Everyday labs','科普 手机 照片 定位 science'),
    bookclub:item('learn/#reading','book-open','共读与讨论','Read together','故事 共读 读后有感 reading club'),
    solar:item('energy/solar/','lightbulb','光储整月实战','Solar month project','光储 整月 光伏 工商业储能 月度 月表 江湾 96点 2976点 月结 停机 需量 月度工单 PV solar storage full month project'),
    station:item('energy/station/','lightbulb','工商业储能电站实战','Commercial storage project','电站 储能项目 整站实战 储能实训 工商业储能 南桥冷库 北港织造厂 BESS battery site energy project load sizing 设备选型 电费结算 需量 削峰 收益 dispatch settlement'),
    powerTools:item('tool/energy/','calculator','储能计算器','Energy calculators','电费计算 总表 电力 需量计算 削峰 电站工具 样本 功率 充放电工具 energy tools kWh'),
    energyProjects:item('energy/projects/','list-checks','储能与电力综合实训','Energy projects','储能 供电 云平台 电力交易 对账 图书馆 小剧场 冰场 交班 实训 练习 综合实训 换场景 worksheet project handover rink theater bill storage energy'),
    energyPractice:item('energy/practice/','list-checks','储能与电力交易专项练习','Energy practice','储能 练习 测验 计算 电力交易 题库 云平台 MQTT energy quiz exercises'),
    energy:item('energy/','lightbulb','储能与电力交易','Energy','储能 设备 电力交易 能源 云平台 MQTT SOC 电价 现货 电力市场 电网 光储 充放电 energy storage power trading electricity battery EMS BMS PCS'),
    blog:item('blog/','newspaper','技术文章','Tech','博客 技术 Java blog articles'),
    ai:item('ai/','sparkles','AI 专栏','AI','人工智能 资讯 AI Desk'),
    aiLibrary:item('ai/library/','search','AI 资料库','AI Library','AI資料庫 AI resources 人工智能资料'),
    reading:item('reading/','book-open','阅读室','Reading','读书 文学 故事 library'),
    bank:item('ai/lab/algorithms/','code-xml','算法题库','Problems','算法 刷题 做题 练习 algorithms practice'),
    labs:item('labs/','flask-conical','对比实验','Labs','实验室 样本 experiments compare'),
    tools:item('tool/','blocks','工具箱','Tools','在线工具 toolbox'),
    forum:item('forum/','messages-square','论坛','Forum','社区 讨论 发帖 community'),
    games:item('play/','gamepad-2','游戏厅','Games','小游戏 arcade play'),
    home:item('','house','首页','Home','发现'),
    shelf:item('account/#shelf','book-open','我的书架','My shelf','书架 我的资料'),
    saved:item('account/#saved','bookmark','我的收藏','Saved','书签 收藏夹 bookmarks'),
    recent:item('account/#recent','history','最近浏览','Recent','历史记录 最近打开 history'),
    code:item('ai/lab/code/','square-terminal','代码实训','Code lab','运行代码 草稿 编程 editor coding'),
    projects:item('projects/','folder-git-2','开源项目','Projects','GitHub 源码 repositories'),
    account:item('account/','user-round','个人中心','Account','账号 账户 个人资料 profile'),
    login:item('account/?view=login#account','user-round','登录','Sign in','登陆 login log in'),
    register:item('account/?view=register#account','user-round','注册','Register','sign up'),
    about:item('about/','lightbulb','关于本站','About'),
    contact:item('contact/','messages-square','联系站长','Contact'),
    privacy:item('privacy/','file-key','隐私说明','Privacy'),
  };
}

export const readingIcons = {
  technology:'square-terminal', essays:'newspaper',
  'short-fiction':'book-open', 'chinese-fables':'lightbulb'
} as const;

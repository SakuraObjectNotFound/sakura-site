import { boards, forumHref } from './boards';

type Opener = { title: string; detail: string };
export type Discussion = {
  board: typeof boards[number]['id'];
  section: 'blog' | 'reading';
  slug: string;
  source?: string;
  opener?: { zh:string; en:string };
  zh: Opener;
  en: Opener;
};

export function discussionHref(lang: 'zh' | 'en', item: Discussion) {
  return forumHref(lang, item.board) + '&discuss=' + item.slug + '#community';
}

// The first question in each board is featured on the forum landing page.
export const discussions: readonly Discussion[] = [
  {
    board: 'technology', section: 'blog', slug: 'ai-lab-schedule-timezone',
    opener: {
      zh: '我先试了 2 月 3 日 15:59 UTC。东八区是 23:59，日历还该查 3 日。再过一分钟，你会让测试断言哪一天？',
      en: 'I’d start at 15:59 UTC on February 3. That’s 23:59 in UTC+8, so I still expect February 3. Which date should the test expect one minute later?',
    },
    zh: {
      title: '预约落在了前一天，先查哪一行？',
      detail: '日历按东八区查日期。助手收到 2 月 3 日 17:30 UTC，查的却是 2 月 3 日。你会给它补哪两个测试时间，专门卡住换日的那一分钟？',
    },
    en: {
      title: 'The booking landed a day early. Where would you look?',
      detail: 'The calendar uses UTC+8. The assistant gets 17:30 UTC on February 3 and looks up February 3. Which two timestamps would you test on either side of local midnight?',
    },
  },
  {
    board: 'general', section: 'blog', slug: 'ai-agent-memory',
    opener: {
      zh: '我想点一下答案就能看到周一那封改期邮件。假如里面写的是“考虑改到周四”，你还会让助手改掉周二的提醒吗？',
      en: 'I’d put Monday’s email one tap away. If it only said “We’re considering Thursday,” would you let the assistant change Tuesday’s reminder?',
    },
    zh: {
      title: '离开会还有 1 小时，还是 49 小时？',
      detail: '周二早上九点，日历提醒十点开会，昨天的邮件却把会改到了周四十点。换台手机再问助手，你希望它在答案旁边附上什么？',
    },
    en: {
      title: 'One hour until the meeting, or 49?',
      detail: 'It’s 9 a.m. on Tuesday. The calendar says ten today. Yesterday’s email moved the meeting to ten on Thursday. On a new phone, what would you want the assistant to show alongside its answer?',
    },
  },
  {
    board: 'essays', section: 'reading', slug: '20-fathers-back',
    zh: {
      title: '《背影》里，你是哪一刻看清父亲那双手的？',
      detail: '去时，他两手攀着月台。回来时，他先把橘子散放在地上。再读信里提笔的那一句，哪一个动作让你停得最久？',
    },
    en: {
      title: 'When did you notice the father’s hands?',
      detail: 'He needs both hands to climb onto the platform. On the way back he sets the oranges down first. By the time you read his letter about holding a pen, which gesture stays with you?',
    },
  },
  {
    board: 'short-fiction', section: 'reading', slug: '22-a-small-incident',
    zh: {
      title: '《一件小事》里，那把铜元该交给谁？',
      detail: '乘客托巡警把钱转交车夫，走出几步又问自己凭什么奖人。假如车夫就在跟前，乘客递钱时能说出一句什么话？',
    },
    en: {
      title: 'What could the passenger say as he handed over the coins?',
      detail: 'He asks a policeman to pass the money to the rickshaw puller. Later he questions his right to reward the man. Imagine they met face to face. Give the passenger one line.',
    },
  },
  {
    board: 'chinese-fables', section: 'reading', slug: '13-shouzhudaitu',
    zh: {
      title: '守着树桩的第二天，又来了一只兔子呢？',
      detail: '原文里，农夫放下了耒，再没等到兔子。给故事添一笔，假如隔天他又捡到一只，第三天你会怎么劝他下田？',
    },
    en: {
      title: 'What if a second hare hit the stump?',
      detail: 'In the fable the farmer lays down his plough and waits in vain. Suppose he catches another hare the next day. What would you say on day three to get him back to work?',
    },
  },
  {
    board: 'general', section: 'blog', slug: 'ai-review-return-escalate',
    zh: {
      title: '木工课只剩一张工作台，确认信怎么回？',
      detail: '登记本上有一位老师代报的学员，网上报名的人也收到了回执。谁算先来还没定。你给两边各回一句，怎么写才不会许出两个名额？',
    },
    en: {
      title: 'One workbench left. What would you tell two applicants?',
      detail: 'A teacher put one name in the paper register. Someone else has an online receipt. The class has no rule for which takes priority. Write a line to each person without promising the same bench twice.',
    },
  },
  {
    board: 'technology', section: 'blog', slug: 'ai-lab-separate-shape-evidence',
    zh: {
      title: '两份 JSON 格式都对，Lee 怎么就成了负责人？',
      detail: '便条只写了“周五更新价格表，负责人待定”。一份结果填了 Lee，另一份填了 null。假如后来有人补了一句“已通知 Lee”，你会改判吗？',
    },
    en: {
      title: 'Valid JSON, but did Lee take the job?',
      detail: 'The note says the price list is due Friday and the owner is undecided. One record names Lee, the other says null. Would a follow-up saying “Lee has been notified” change your verdict?',
    },
  },
  {
    board: 'essays', section: 'reading', slug: '24-chengtian-temple',
    zh: {
      title: '删掉“怀民亦未寝”，这场夜游少了什么？',
      detail: '苏轼准备睡了，见月起身去找张怀民。试着从“寻张怀民”直接读到“相与步于中庭”。少了这五个字，你觉得两人还那么投契吗？',
    },
    en: {
      title: 'Would the walk feel different if we skipped one line?',
      detail: 'Su Shi is about to turn in when moonlight sends him looking for Zhang Huaimin. Read straight from the search to their walk. What changes if we skip the line telling us Huaimin was awake too?',
    },
  },
  {
    board: 'short-fiction', section: 'reading', slug: '25-planting-pears',
    opener: {
      zh: '我读到“一市粲然”，先想到那个掏钱的伙计。要是让他来讲最后一幕，我会让他先摸一摸钱袋。你会让他做什么？',
      en: 'When the market bursts out laughing, I think of the man who paid. I’d have him pat his purse before he laughs. What would he do in your ending?',
    },
    zh: {
      title: '《种梨》里，花钱买梨的伙计也笑了吗？',
      detail: '伙计替道士买了一枚梨。等卖梨人回过神，一车梨没了，车把也少了一根。结尾满街都在笑，你会把伙计写进笑的人里吗？',
    },
    en: {
      title: 'Did the shop assistant laugh too?',
      detail: 'He paid for the pear the Taoist asked for. By the end the vendor has lost a cartload of pears and a cart handle. The whole market laughs. Would you put the man who paid in that crowd?',
    },
  },
  {
    board: 'chinese-fables', section: 'reading', slug: '15-kezhouqiujian',
    zh: {
      title: '剑刚落水，除了刻船，还来得及记什么？',
      detail: '船在走，刻痕也跟着走。假设你跟失主同船，岸边有棵树和一座桥。等船靠岸，你打算凭什么带他找回落水的位置？',
    },
    en: {
      title: 'The sword just fell overboard. What would you mark?',
      detail: 'The notch travels with the boat. Imagine you can see a tree and a bridge on the bank. What would you record now to guide the owner back to the spot after you land?',
    },
  },
  {
    board: 'general', section: 'blog', slug: 'bilingual-search-lab',
    zh: {
      title: '搜“ETag”和搜“拖窗口像拉橡皮筋”，该用同一种排法吗？',
      detail: '有人记得四个字母，有人只记得鼠标拖不动的感觉。给这两次搜索各挑一篇应该排第一的文章，你会用什么线索来挑？',
    },
    en: {
      title: 'How should search handle “ETag” and “it feels like pulling a rubber band”?',
      detail: 'One reader remembers four letters. Another remembers how the mouse felt on a remote desktop. What would tell you which article deserves first place for each search?',
    },
  },
  {
    board: 'technology', section: 'blog', slug: 'java-agent-file-verifier',
    zh: {
      title: '草稿改成了 v2，为什么还不能让测试通过？',
      detail: '助手说已保存。draft.txt 确实改对了，隔壁的 notes.txt 也被写成了 v2。你会补哪条 JUnit 断言？如果它还多留了一份副本呢？',
    },
    en: {
      title: 'The draft says v2. Why should the test still fail?',
      detail: 'The assistant saved v2 to draft.txt and wrote it to notes.txt as well. Which JUnit assertion would catch that? Would your test also spot an extra copy left in the folder?',
    },
  },
  {
    board: 'essays', section: 'reading', slug: '21-peanuts',
    zh: {
      title: '《落花生》的收获节，想给母亲补一句什么话？',
      detail: '从提议种花生到备好几样吃食，都是母亲在张罗。父亲说完花生的好处，她点了点头。要是接着让她讲，你猜她会先提起哪件事？',
    },
    en: {
      title: 'What would the mother say at the peanut harvest?',
      detail: 'She suggested planting the peanuts and made several dishes for the celebration. When the father explains what he admires about peanuts, she nods. Give her the next line. What might she remember first?',
    },
  },
  {
    board: 'short-fiction', section: 'reading', slug: '11-mingyin',
    zh: {
      title: '《铭印》里，假如女儿先听见一声轻咳呢？',
      detail: '导读提到移植的是深层反应模式。借它设想一通电话，受体刚咳了一声，女儿就放低了嗓门。这一刻，你更想追问谁的记忆？',
    },
    en: {
      title: 'Whose memory would you hear in a cough?',
      detail: 'In Imprint, the procedure transfers deep patterns of response. Imagine a phone call. The recipient coughs softly and the daughter lowers her voice. Whose memory would you want to ask about first?',
    },
  },
  {
    board: 'chinese-fables', section: 'reading', slug: '14-saiwengshima',
    zh: {
      title: '塞翁的儿子摔断了腿，邻居这次带什么去？',
      detail: '马走了，大家来安慰。马回来，大家来道喜。现在儿子摔伤了，暂时合上书，别往后翻。你去敲门，会带什么、说什么？',
    },
    en: {
      title: 'What would you take to the old man’s house this time?',
      detail: 'The neighbours offered sympathy when the horse ran off and congratulations when it came back. Now the son has broken his leg. Stop reading there. What would you bring, and what would you say at the door?',
    },
  },
  {
    board: 'general', section: 'blog', slug: 'java-ai-engineer-roadmap',
    zh: {
      title: '顾客没填订单号，客服能说“没查到”吗？',
      detail: '把教程里的工单分成两张，一张缺单号，另一张有单号却查无记录。请替客服各回一句。你会怎么从调用记录里确认两句都属实？',
    },
    en: {
      title: 'Can support say “I couldn’t find it” without an order number?',
      detail: 'One ticket lacks an order number. The other has a number that matches no order. Write a reply to each customer. What would you expect to find in the lookup log?',
    },
  },
  {
    board: 'technology', section: 'reading', slug: '23-virtual-threads-and-model-queues',
    zh: {
      title: '第九个请求等了 800 毫秒，时间花在哪儿了？',
      detail: '八个名额都占着。第九个请求在 600 毫秒时拿到许可，800 毫秒时读到首段，2000 毫秒时读完。哪一段算排队？第十个请求最早什么时候能接手这个名额？',
    },
    en: {
      title: 'Where did the ninth request spend those 800 ms?',
      detail: 'Eight slots are busy. The ninth request gets a permit at 600 ms, reads its first chunk at 800 ms and finishes at 2,000 ms. Which part is queue time? When can the tenth request take this particular slot?',
    },
  },
  {
    board: 'essays', section: 'reading', slug: '06-spring-remains',
    zh: {
      title: '再走那条路，花已经谢了，第一句怎么写？',
      detail: '《春天存留》的导读让人记下长椅左边第三块砖。假如花谢了，砖缝里只剩一小截茎，试着写两句，让人看得出这是同一处地方的两个早晨。',
    },
    en: {
      title: 'How would you open the second walk once the flower is gone?',
      detail: 'The reading guide suggests marking the third brick to the left of a bench. Suppose all that’s left in the crack is a short stem. Can two sentences put us in the same place on two different mornings?',
    },
  },
  {
    board: 'short-fiction', section: 'reading', slug: '156-liaozhai-a-melon-in-the-cucumber-patch',
    zh: {
      title: '《瓜异》只写了几行，哪一个细节最像证词？',
      detail: '黄瓜藤上结了个西瓜。蒲松龄记下年、月、村子方位，连瓜有饭碗大也写了。要让这件怪事听上去更像传闻，你会先删去哪个细节？',
    },
    en: {
      title: 'What makes this strange melon sound like evidence?',
      detail: 'A watermelon grows on a cucumber vine. Pu Songling gives us a year, a month, a location and a melon the size of a rice bowl. Which detail would you cut to make the account sound more like a rumour?',
    },
  },
  {
    board: 'chinese-fables', section: 'reading', slug: '26-spear-and-shield',
    zh: {
      title: '矛和盾还要接着卖，只许改一句吆喝',
      detail: '一件号称什么都能刺穿，一件号称什么都刺不穿。买主已经问到拿这支矛试那面盾。你替摊主改一句，另一句照旧，还能把两件都卖出去吗？',
    },
    en: {
      title: 'Can you sell the spear and the shield by changing one pitch?',
      detail: 'The spear pierces anything. Nothing can pierce the shield. A buyer wants to try them on each other. Rewrite one claim and keep the other. Can you still make a case for buying both?',
    },
  },
  {
    board: 'general', section: 'blog', slug: 'ai-lab-ranking-by-hand',
    zh: {
      title: '我要找报销凭证，第一条却是“去报销”',
      detail: '把问题换成“在哪儿交报销单”，同一个按钮就排对了。轮到改签费上限，答案落在第六条。要是只评前五条，你会怎么给这次搜索记分？',
    },
    en: {
      title: 'Is “Submit a claim” a good first result?',
      detail: 'It’s perfect for filing a claim and a detour if you need a list of receipts. A third reader wants the cap on a ticket change fee, which appears in sixth place. How would you score that search if you only graded the first five?',
    },
  },
  {
    board: 'technology', section: 'blog', slug: 'energy-storage-16-power-between-samples',
    zh: {
      title: '功率都抄对了，少算的两度电藏在哪一行？',
      detail: '12、36、12 千瓦，分别持续 5、15、10 分钟。直接取平均再乘半小时，算出 10 度，电表却走了 12 度。你会在表格哪一列动笔，让同事一眼看出差在哪？',
    },
    en: {
      title: 'Three correct readings. Where did the missing 2 kWh go?',
      detail: 'The readings are 12, 36 and 12 kW for 5, 15 and 10 minutes. Averaging the three and multiplying by half an hour gives 10 kWh. The meter shows 12. What column would you add to make the difference obvious?',
    },
  },
  {
    board: 'technology', section: 'blog', slug: 'browser-test-label-drift',
    zh: {
      title: '两个下拉框换个位置，AI 修好的测试还管用吗？',
      detail: '选题库里要选 Java，月份得留在 June。假设助手把测试改成了“选第一个框”，眼下能跑通。你会怎么调换页面，再检查哪两处结果？',
    },
    en: {
      title: 'Would the AI’s test fix survive a dropdown swap?',
      detail: 'The topic should be Java and the month should stay on June. Suppose the assistant picks the first dropdown and the test passes. How would you rearrange the page, and which two outcomes would you check?',
    },
  },
  {
    board: 'technology', section: 'blog', slug: 'energy-market-12-missing-afternoon',
    zh: {
      title: '同一个下午，怎么有人算省了 2.5 度，有人算 12.5 度？',
      detail: '商场这半小时平均用了 75 千瓦。两张估算单相差 10 度，争议出在往日一条 30 千瓦的记录。你会找谁要什么凭据，再决定这一天算不算？',
    },
    en: {
      title: 'Why do two estimates for the same afternoon differ by 10 kWh?',
      detail: 'The shop averaged 75 kW for half an hour. One estimate puts the saving at 2.5 kWh, the other at 12.5. It comes down to a past reading of 30 kW. What record would you ask for before including that day?',
    },
  },
  {
    board: 'technology', section: 'blog', slug: 'ai-research-2612-03907',
    source: 'https://arxiv.org/abs/2612.03907v1',
    zh: {
      title: '同一层从两次调用改成四次，回答要多等一倍吗？',
      detail: '按文中 Recurloop 的简化算例，生成 100 个 token，层调用从 200 次变成 400 次。要弄清读者究竟在哪儿多等了，你会在哪几个时刻记下时间？',
    },
    en: {
      title: 'Twice as many layer calls. Twice the wait?',
      detail: 'In the Recurloop exercise, generating 100 tokens takes 400 layer calls instead of 200. Which timestamps would you log to find out when a reader actually feels the extra wait?',
    },
  },
  {
    board: 'technology', section: 'blog', slug: 'ai-research-2612-02428',
    source: 'https://arxiv.org/abs/2612.02428v1',
    zh: {
      title: '红伞晚了一秒经过路灯，这条视频能交吗？',
      detail: '分镜写着从左入画，第二秒经过路灯，从右离开。假设三版里雨景最好的一版迟了一秒。你会截哪几帧给导演看，建议留下还是重做？',
    },
    en: {
      title: 'The red umbrella passes the lamp a second late. Keep the take?',
      detail: 'The storyboard calls for an entrance from the left, the lamp at two seconds and an exit on the right. Suppose the loveliest rain is in the late take. Which frames would you show the director to argue for keeping it or trying again?',
    },
  },
];

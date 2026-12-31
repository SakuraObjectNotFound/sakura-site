import { boards, forumHref } from './boards';

type Opener = { title: string; detail: string };
export type Discussion = {
  board: typeof boards[number]['id'];
  section: 'blog' | 'reading';
  slug: string;
  date: string;
  source?: string;
  zh: Opener;
  en: Opener;
};

export function discussionHref(lang: 'zh' | 'en', item: Discussion) {
  return forumHref(lang, item.board) + '&discuss=' + item.slug + '#community';
}

// The first question in each board is featured on the forum landing page.
export const discussions: readonly Discussion[] = [
  {
    board: 'technology', section: 'blog', slug: 'ai-lab-schedule-timezone', date: '2026-12-31',
    zh: {
      title: '23:59 说“明早九点”，AI 过了零点才处理，约在哪天？',
      detail: '假设这句话是 12 月 31 日发的。我会把确认按钮写成“约在 1 月 1 日上午 9 点”。要是你刚下飞机，手机和日历还差着几个时区呢？',
    },
    en: {
      title: 'You ask for “9 tomorrow” at 11:59 pm. The AI reads it after midnight. Which day wins?',
      detail: 'Say you sent it on December 31. I’d put “Book for January 1 at 9 am” on the button. What else would you want to see if you’d just landed and your phone and calendar were several hours apart?',
    },
  },
  {
    board: 'general', section: 'blog', slug: 'ai-agent-memory', date: '2026-12-31',
    zh: {
      title: '明天再来，你想让学习助手记住什么？',
      detail: '“这道题只看了两步提示”，这句我想留着，明天好接着做。至于那句气话“再也不学了”，就请它忘了吧。',
    },
    en: {
      title: 'What should a study assistant remember when you come back tomorrow?',
      detail: 'I’d keep “used two hints on this problem” so I can pick up where I left off. As for “I’m never studying this again,” I’d like that one forgotten by morning.',
    },
  },
  {
    board: 'essays', section: 'reading', slug: '20-fathers-back', date: '2026-12-31',
    zh: {
      title: '《背影》只能拍十秒，你会把镜头停在哪儿？',
      detail: '我想拍父亲已经走远的那几秒。儿子还朝人群里看，直到再也认不出哪一个是父亲，才回去坐下。',
    },
    en: {
      title: 'You get ten seconds to film My Father’s Back. Where do you point the camera?',
      detail: 'I’d stay with the son after his father walks away. He keeps looking into the crowd until he can no longer pick out his father. Only then does he sit down.',
    },
  },
  {
    board: 'short-fiction', section: 'reading', slug: '22-a-small-incident', date: '2026-12-31',
    zh: {
      title: '换车夫讲《一件小事》，还会提到车上的人吗？',
      detail: '乘客记了这么多年。车夫当天回家，说起路上那位跌倒的老太太，会从哪儿讲起？替他开个头，一句就好。',
    },
    en: {
      title: 'Would the rickshaw puller even mention his passenger in A Small Incident?',
      detail: 'The passenger remembers that morning years later. Imagine the puller getting home that evening and telling someone about the woman who fell. Give him an opening line.',
    },
  },
  {
    board: 'chinese-fables', section: 'reading', slug: '13-shouzhudaitu', date: '2026-12-31',
    zh: {
      title: '假如第二天又有一只兔子撞上树桩呢？',
      detail: '第一天我会笑农夫，第二天我大概也想搬把凳子去看看。田里的活还等着，你肯守到第几天？',
    },
    en: {
      title: 'What if a second hare hit the stump the very next day?',
      detail: 'On day one I’d laugh at the farmer. On day two I might pull up a stool myself. With a field still to tend, how long would you stay?',
    },
  },
  {
    board: 'general', section: 'blog', slug: 'bilingual-search-lab', date: '2026-12-31',
    zh: {
      title: '你在站里搜过什么，翻了两页还没找着？',
      detail: '比如搜“卡住了”，可能是网页打不开，也可能是等了半天，模型一个字都没回。留个不含个人信息的搜索词，说说你希望第一条是什么。',
    },
    en: {
      title: 'What did you search for here and still not find on page two?',
      detail: '“Stuck” could mean a page won’t load or a model hasn’t produced its first word. Share a search term without personal details and tell us what you hoped to find at the top.',
    },
  },
  {
    board: 'technology', section: 'reading', slug: '23-virtual-threads-and-model-queues', date: '2026-12-31',
    zh: {
      title: '用户关掉网页，模型就空出一个名额了吗？',
      detail: '八个名额全满，第九个人还在排队。有人刚看到第一个字就关了网页。我想先看上游的日志，哪条记录能让你放心把第九个人放进来？',
    },
    en: {
      title: 'Does closing a browser tab free up a slot on the model server?',
      detail: 'All eight slots are taken. Someone closes a tab after the first word arrives. I’d check the upstream logs. What would you want to see before letting the ninth request through?',
    },
  },
  {
    board: 'essays', section: 'reading', slug: '06-spring-remains', date: '2026-12-31',
    zh: {
      title: '你家附近，谁最先报春？',
      detail: '读《春天存留》时想到一个拍照的玩法。给同一条街拍两张相隔一周的照片，先别拍花。你会拍什么，让人一眼看出哪张在后？',
    },
    en: {
      title: 'What gives spring away first on your street?',
      detail: 'A Spring Held in Memory gave me a photography challenge. Take two pictures of the same street a week apart, keeping flowers out of the frame. What would give away which shot came second?',
    },
  },
  {
    board: 'short-fiction', section: 'reading', slug: '11-mingyin', date: '2026-12-31',
    zh: {
      title: '记忆换了主人，旧约定还算数吗？',
      detail: '借《铭印》的设想，另编一个小故事。两个人约好十年后在老地方见。现在，记得这场约会的那个人换了一副面孔。到了那天，你去吗？',
    },
    en: {
      title: 'If a memory changes hands, does a promise go with it?',
      detail: 'A little thought experiment inspired by Imprint. You agreed to meet someone at the same spot in ten years. Now the person who remembers making that promise has a different face. Do you go?',
    },
  },
  {
    board: 'chinese-fables', section: 'reading', slug: '14-saiwengshima', date: '2026-12-31',
    zh: {
      title: '塞翁家的马回来了，这回邻居该说什么？',
      detail: '我想把“恭喜”咽回去，先问一句“家里添了马，草料够不够？”轮到你敲门了。',
    },
    en: {
      title: 'The old man’s horse is back. What would you say at his door?',
      detail: 'I’d hold off on the congratulations and ask, “Have you got enough hay for the extra horses?” Your turn to knock.',
    },
  },
  {
    board: 'general', section: 'blog', slug: 'java-ai-engineer-roadmap', date: '2026-12-31',
    zh: {
      title: '周末只有两小时，想用 Java 做个什么 AI 小工具？',
      detail: '我想给自己的笔记加个提问框。第一道题就问笔记里没写的事，看它肯不肯说“没找到”。你的工具做完，打算拿什么试它？',
    },
    en: {
      title: 'Two hours this weekend, Java and an AI model. What would you build?',
      detail: 'I’d add a question box to my notes. My first question would be about something I never wrote down, just to see if it can say “I couldn’t find that.” How would you test yours?',
    },
  },
  {
    board: 'technology', section: 'blog', slug: 'energy-market-12-missing-afternoon', date: '2026-12-31',
    zh: {
      title: '同一个下午，商场少用了 2.5 度电，还是 12.5 度？',
      detail: '两份估算差在选了哪三天作参照。有一天半小时的平均功率只有 30 千瓦，停电记录又找不到。你会把这一天算进去吗？',
    },
    en: {
      title: 'Did the shopping centre save 2.5 kWh or 12.5 kWh that afternoon?',
      detail: 'The estimates differ over which three days to use as a baseline. One afternoon averaged just 30 kW for half an hour. The outage record is missing. Would you count that day?',
    },
  },
  {
    board: 'technology', section: 'blog',
    slug: 'ai-research-2612-03907', date: '2026-12-02', source: 'https://arxiv.org/abs/2612.03907v1',
    zh: { title: '两个模型参数量相同，怎样比较一次回答的成本？', detail: 'Recurloop 让同一组权重反复上场。上线验收只给两张选票，首字延迟、整段耗时和回答质量，你投给谁？' },
    en: { title: 'How would you compare two models with the same parameter count?', detail: 'Recurloop gives the same weights several turns on stage. You get two votes for a launch review. Which of time to first token, total latency and answer quality get yours?' },
  },
  {
    board: 'technology', section: 'blog',
    slug: 'ai-research-2612-02428', date: '2026-12-01', source: 'https://arxiv.org/abs/2612.02428v1',
    zh: { title: '让模型拍一段视频，你会先定镜头还是先给参考图？', detail: '请视频模型倒杯茶，怎么才能让茶进杯子、镜头也别乱跑？读完这篇综述，挑出你会亲自指定的动作和画面细节。' },
    en: { title: 'Would you give a video model a camera path or a reference image first?', detail: 'Ask a video model to pour tea. How do you keep the tea in the cup and the camera on cue? Pick the movements and scene details you would direct yourself after reading the survey.' },
  },
];

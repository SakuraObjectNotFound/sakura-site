---
title: "智能体找回了旧决定，为什么回答还是错的？"
description: "用四条虚构的工程记录和一段 Python，分开测量证据命中、证据顺序和阅读成本。"
pubDate: "2026-12-20"
firstPublished: "2026-12-20"
ai: {"kind":"lab"}
tags: ["AI 实践","Hugging Face","Retrieval","Python"]
featured: false
draft: false
---

周五接班的人问：“商品页现在缓存多久？”搜索框里打出“缓存”，排在第一的是星期一那场讨论。七天，写得明明白白。麻烦在于，星期二开会时大家改了主意。

Hugging Face 介绍的 [recall-eval](https://huggingface.co/blog/recall-eval) 把证据定位到会话中的具体消息。同一个答案可能在原始决定和后来的摘要里各出现一次。练习也允许两条消息作证，先把要问的事说清楚。

## 先盖住答案，给记录贴标签

四条英文记录分别是周一提议、周二批准、周三上线、周四给图标定规则。第一道题只问“团队对商品页采用了多长时间”。批准记录和上线记录都写着 24 小时，因此先把两者放进 `gold`。第二道题留到最后。

下面是一个缩小的自测，直接用 Python 3 运行。每组只返回两条。输出中的第一个数字是最早命中的位置，0 表示没找到。末尾数字是这两条原文合计的字符数。

```python
notes = {
    "m1": "Mon: propose a seven-day cache.",
    "m2": "Tue: approve 24 hours for product pages.",
    "m3": "Wed: deploy 24 hours for product pages.",
    "m4": "Thu: seven days for icons only."
}
gold = {"m2", "m3"}
for ranking in [["m1", "m3"], ["m2", "m4"], ["m4", "m1"]]:
    rank = next((r for r, k in enumerate(ranking, 1) if k in gold), 0)
    print(ranking, rank, sum(len(notes[k]) for k in ranking))
```

## 把三组结果读给接班的人听

第一组要翻到第二条才见到 24 小时。第二组开头就是批复。第三组两次都提到七天，一条谈图标，另一条仍处于提议阶段。三组里有两组在前两条内找到了证据，只有一组把证据放在最前面。

这里把字符数当作阅读量的粗略代理。它和模型的 token 数各有单位。若把整个星期的记录拼成一条，每次都可能命中，接班的人仍得把整周再读一遍。

## 换一个动词，重新评分

第二道题改成“哪条消息证实配置已经上线”。把 `gold` 缩到只剩 `m3`，保持排序不变再运行。现在第二组也落空了。对同一份检索结果，批准过和部署过需要不同的证据。

## 读后有感

我最想留在题库里的是周四那条图标记录。它日期最新，数值也醒目，偏偏对象错了。这样的干扰项能让人看清，检索器究竟把哪个词当成了重点。

## 思考

周五又发生一次回滚。如果提问者只说“现在”，你需要给记录补什么时间字段，才能确定哪条证据仍然有效？

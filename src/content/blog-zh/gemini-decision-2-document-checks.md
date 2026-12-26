---
title: "Gemini Decision 2 能读 PDF，空白签名栏该算哪一类？"
description: "把一份采购单拆成三个判断，用缺页和空白页检验自动分流的可靠性。"
pubDate: "2026-12-19"
updatedDate: "2026-12-26"
firstPublished: "2026-12-19"
ai: {"kind": "news", "eventDate": "2026-12-15", "source": "https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-decision-2/", "publisher": "Google"}
tags: ["AI 资讯", "Google", "Gemini"]
featured: false
draft: false
---

一份两页采购单传到了财务邮箱。第一页写着“双方签署后生效”，第二页根本没有随邮件发来。让系统回答“有没有签字”，它即使答得很肯定，财务也不该据此退单。

Google 在 [12 月 15 日的公告](https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-decision-2/)中介绍了 Gemini Decision 2。它可以对 PDF、图像、音频、视频和文字做判断。[Decisions API](https://ai.google.dev/gemini-api/docs/decisions-api)提供是非、选择与评分等方式，适合把一份材料交给多个明确的问题共同检查。

## 先问能不能看清

做三份虚构采购单，第一页完全一样。甲附上完整的已签名页，乙附上签名框留白的页面，丙只交第一页。固定检查顺序，先问页码是否齐全，再问指定签名框是否可读，最后判断框内有没有笔迹。

| 样本 | 证据 | 下一站 |
| --- | --- | --- |
| 甲 | 两页齐全，指定框内有笔迹 | 进入人工验签 |
| 乙 | 两页齐全，指定框完整可见且空白 | 请求补签 |
| 丙 | 只收到第一页 | 请求补页 |

把甲的第二页裁掉右下角，再跑一次。即使页数齐全，只要目标框被裁掉，也得进入证据不足的队列。这里只检测笔迹是否可见，签名的真实性仍需核验。用甲做对照时，按“页齐、框清、见笔迹”的次序，裁切后的结果应为“是、否、无法判断”。最后一项若被写成“否”，后续系统就可能误发补签通知。

## 同一份材料怎样计费

按发布时的[计价说明](https://ai.google.dev/gemini-api/docs/pricing#gemini-decision-2)，一条请求里的共享输入只算一次，每个问题的说明仍占输入量。以文档 8,000 个 token、三个问题各 100 个 token 为例，合并约为 8,300 个，分开发约为 24,300 个。实际输入还受格式等开销影响。免费层可用性和额度以项目为准。

## 读后有感

丙只发来第一页，我会把邮件里的“您忘记签字了”换成“麻烦补发第二页”。就算原件已经签得龙飞凤舞，隔着一张没寄来的纸，也没人看得见。把“看不到”和“没签”分开，双方都能少找一遍文件。

## 思考

第二页收到了，右下角的签名框却被裁掉一半。你会怎样写一句回信，让对方知道该补拍哪里？

---
title: "编辑临时改了字数，Gemini 对话该从哪一轮接着写？"
description: "用三个编辑回合练习 system_input，跟踪字数、引语和对话分支，检查新规则到底从哪里生效。"
pubDate: "2026-12-20"
updatedDate: "2026-12-26"
firstPublished: "2026-12-20"
ai: {"kind":"guide","topic":"connections"}
tags: ["AI 实践","Gemini API","Interactions API"]
featured: false
draft: false
---
一条校园新闻原本要放在网页横幅上，临时又要挤进手机通知。编辑把英文标题从十个词缩到六个词，正文里馆员的原话仍要逐字保留。正在进行的对话里，哪一句该放在哪里？

Google 在 12 月 3 日介绍了 [Gemini Interactions API 的轮中指令](https://blog.google/innovation-and-ai/technology/developers-tools/gemini-api-mid-conversation-updates/)。通过 `system_input` 可以在已有对话里追加系统级要求。顶层指令保持稳定，前面的提示前缀仍可供缓存复用。

## 先给修改找一个落点

虚构素材只有两句。图书馆周五将延长开放时间。馆员说 “We close at nine this Friday.” 第一轮在顶层 `system_instruction` 写“直接引语逐字保留”，再把素材和“标题最多十个英文词”的要求交给模型。记下返回的交互 ID。下一轮要带上它，应用才知道接着哪次对话写。

第二轮由应用加入标题限制。下面摘出请求里和对话衔接有关的字段。模型名沿用第一轮，ID 换成第一轮实际返回的值。

```json
{
  "previous_interaction_id": "REPLACE_WITH_TURN_1_ID",
  "system_instruction": "Preserve direct quotations exactly.",
  "input": [
    {
      "type": "system_input",
      "content": [{"type": "text", "text": "Limit the headline to six words."}]
    },
    {
      "type": "user_input",
      "content": [{"type": "text", "text": "Write a headline and a one-sentence lead for the same story. Include the librarian's full quotation in the lead."}]
    }
  ]
}
```

`system_input` 紧挨在本轮 `user_input` 前。这里把编辑规则和用户要求分开存，便于回放。应用负责构造系统步骤，读者在输入框里键入的内容始终归到用户步骤。

## 第三轮最容易暴露接错的分支

第三轮接在第二轮的 ID 后面，只说“语气轻松一点”。六词上限和引语规则都还在。拿下面三条标题试试。

- 五词，**Library stays open late Friday**，通过。
- 六词，**Library stays open late this Friday**，正好到上限，通过。
- 七词，**The library stays open late this Friday**，多了一个 The，退回。

导语可以写成 **The librarian said, “We close at nine this Friday.”** 把引号里的话同素材逐字比一遍。把 nine 换成 9，闭馆时间没变，引语却得退回。

再做一次对照，让同样的追问直接接在第一轮上。此时历史里缺少新增的字数指令。即使两次恰好都生成五个词，也要取回交互记录，核对父 ID 和步骤次序。短标题本身证明不了规则已经传过去。

## 在审稿记录里保留什么

若第三轮改成四个词，用新的系统步骤写明上限。Google 对冲突指令的说明是新近的指令优先，其他主题的要求继续生效。把每轮父 ID、字数上限、实际词数和引语匹配结果记成一行。标题若含连字符，先和编辑商定计词办法。

## 读后有感

五个词的标题放行，七个词的退回。两次都判对了，编辑先别收工。我这儿还压着一条六个词的，专等把“不超过”看成“少于”的那位。

## 思考

第三轮把标题上限改成四个词。标题是 “Library open late Friday”，导语里照抄馆员那句 “We close at nine this Friday.” 编辑在引语下面画了条线，批了“多两个词”。这条批注该怎么办？

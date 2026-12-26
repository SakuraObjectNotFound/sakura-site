---
title: "换一种语言写转录提示词，门牌号还能听准吗？"
description: "把转录结果中的书写体系和数字分开打分，再设计一组固定录音的提示词对照实验。"
pubDate: "2026-12-21"
updatedDate: "2026-12-26"
firstPublished: "2026-12-21"
ai: {"kind":"lab"}
tags: ["AI 实践","Python","ASR","Prompting"]
featured: false
draft: false
---

想象一段仓库对讲录音。说话人用阿拉伯语报出门号，系统要把门这个词写成 `باب`，号码按仓库约定写成 0 到 9 的数字。两条转录结果都有瑕疵。一条写成 door 9，另一条写成 `باب 11`，但原话说的是 10。哪一条更容易让送货员走错？

[NVIDIA 团队的转录实验](https://huggingface.co/blog/nvidia/nemotron-transcribe-arabic-prompts)考察了提示词语言和文字输出之间的关系。[Open ASR 榜单加入两种英语口音的记录](https://huggingface.co/blog/open-asr-leaderboard-liva)提醒我们，评测还要说明样本来自哪些说话人。下面先用四条虚构输出试验评分方法。

## 让两种错误各有一列

四条标准录音的门号依次为 7、8、9、10。第一项检查是否混入英文字母，第二项检查数字串是否恰好等于预期。它们对应两种不同的返工。

保存为 `script_trial.py`，执行 `python script_trial.py`。

```python
import re

def count(text):
    return len(re.findall(r"[A-Za-z]", text))

outputs = {
    "A": ["باب 7", "باب 8", "door 9", "باب 10"],
    "B": ["باب 7", "باب 8", "باب 9", "باب 11"],
}
for key, lines in outputs.items():
    script_flags = [i for i, s in enumerate(lines, 1) if count(s)]
    number_flags = [i for i, s in enumerate(lines, 1)
                    if re.findall(r"[0-9]+", s) != [str(i + 6)]]
    print(key, script_flags, number_flags)
```

`A [3] []` 表示第三条出现了英文字母，四个门号都对。`B [] [4]` 表示第四条门号有误。若只统计「有瑕疵的录音数」，两组都会得到四分之一。给配送员派单时，应先核对第四条。

这个小程序只找 ASCII 字母和连续的 ASCII 数字。把 `10` 换成阿拉伯文数字 `١٠`，即使门号读对了，程序也会报告格式不符。把第三条改成一个错拼的阿拉伯语词，它仍可能通过。真正的语言质量需要懂该语言的人复核。

## 换成自己的录音

用自己录制或获准使用的音频。先做一张参考表，固定文件编号、说话人分组和门号。请双语同事把同一个转录要求分别写成两种语言，核对数字格式和是否允许翻译。让每段音频都跑两个版本，保持模型、解码设置和音频预处理一致。

按文件编号配对，列出只在 A 出错和只在 B 出错的条目。最后按说话人分组查看，避免把单个人的多段录音当成许多独立说话人的证据。

[下载本期练习源码](/downloads/java-ai-practice-20261221.zip) · `script_trial.py`

## 读后有感

两张单子各错一处，一张改改门号的写法就行，另一张得把车叫回来。碰到一样的错误率，我想先看这两张单子，再决定先修哪一步。原始听写我也会留一份，免得数字改对了，再也查不出当时听见的是什么。

## 思考

司机报了“十号门”，屏幕上写着“10 号门”。你觉得怎样才算听对了，哪种写法又方便仓库查找？

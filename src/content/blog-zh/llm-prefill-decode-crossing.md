---
title: "本地模型每秒吐字更快，为什么读长文反而慢了？"
description: "用两组虚构的预填充和生成速率计算短对话、长文摘要与临界长度，再设计一轮计时验证。"
pubDate: "2026-12-20"
updatedDate: "2026-12-26"
firstPublished: "2026-12-20"
ai: {"kind":"lab"}
tags: ["AI 实践","llama.cpp","Inference","Python"]
featured: false
draft: false
---

两台机器跑同一份模型。A 每秒生成 80 个 token，B 每秒只能生成 40 个。写一句回复，A 赢了。把五千个 token 的会议记录交给它们压成一段摘要，B 却先交卷。先别急着换显卡，拿一张纸把输入和输出分开算。

[llama.cpp 的 AMD 测试面板说明](https://huggingface.co/blog/ggml-org/llamacpp-amd-bench)把提示处理和文本生成分成两种负载，常见标签是 PP512 和 TG128。[一份单卡推理调优记录](https://huggingface.co/blog/inkling-2-mini-inference-hillclimb)还把单用户生成、并发总吞吐和首个 token 的等待时间分别测量。选表格之前，先想清楚坐在键盘前的人要等哪一段。

## 给输出固定一个长度

下面的速率全是教学假设。A 每秒读 400 个 token，B 每秒读 1000 个。每次固定生成 120 个 token。简化模型把两阶段用时相加，暂时忽略排队、加载和缓存。

```python
def seconds(inputs, outputs, prompt_rate, generate_rate):
    return inputs / prompt_rate + outputs / generate_rate

profiles = {"A": (400, 80), "B": (1000, 40)}
for n in (100, 1000, 5000):
    times = {k: round(seconds(n, 120, *v), 3)
             for k, v in profiles.items()}
    print(n, times)
```

| 输入长度 | A 的秒数 | B 的秒数 |
| --- | --- | --- |
| 100 | 1.75 | 3.1 |
| 1000 | 4 | 4 |
| 5000 | 14 | 8 |

A 在生成阶段固定省 1.5 秒，读每个输入 token 却多花 0.0015 秒。刚好读到 1000 个，优势抵消。把生成长度改为 240，再试 2000 个输入，看看交点挪到了哪里。可以用这条等式自检。设输入长 `n`、输出长 `m`，两台机器的耗时差为 `0.0015 × n − 0.0125 × m` 秒。代入 `n = 2000` 和 `m = 240`，两台都要 8 秒。

## 在自己的电脑上做对照

固定模型文件、量化方式、软件构建和并发数。先用一条单独请求完成加载。然后让短文和长文交替出现，保存实际输入输出长度、发出请求的时刻、收到首个内容块的时刻和最后一个内容块的时刻。

如果首个内容块看起来异常快，确认两轮是否复用了同一长前缀。若回答提前结束，记录真实生成量。PP512 和 TG128 测的是指定负载，直接外推到五千个输入时，内存占用和长上下文开销都可能改变结果。

[下载本期练习源码](/downloads/java-ai-practice-20261220.zip) · `speed_mix.py`

## 读后有感

我最愿意留在性能报告里的是那一行平局。它告诉读者，只要日常工作从短回复换成长摘要，原先的选择就值得重算。发给同事的表格里，我会让输入长度这一列可以编辑。

## 思考

某个助手每天都要读同一份两千字的制度文件。缓存命中后，应该重新测量公式中的哪一段？

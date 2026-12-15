---
title: "strands-agents 1.62.0 · streaming.stream_messages 增加显式参数 structured_output_model"
description: "streaming.stream_messages 在 strands-agents 1.62.0 明列了 structured_output_model，1.61.1 的签名没列这一项。复制新版示例之前，先问问旧包认不认这个名字。"
pubDate: 2026-10-22
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-10-21", "source": "https://pypi.org/project/strands-agents/1.62.0/#files", "publisher": "strands-agents · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 1.61.1 到 1.62.0 的变化

从 1.61.1 升到 1.62.0 时，先看 `strands.event_loop.streaming.stream_messages` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 新增形参 · `structured_output_model`

## 对照发行文件

对照对象是 `strands_agents-1.61.1-py3-none-any.whl` 与 `strands_agents-1.62.0-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "strands_agents-1.61.1-py3-none-any.whl" "strands.event_loop.streaming.stream_messages"
python inspect_ai_wheel.py "strands_agents-1.62.0-py3-none-any.whl" "strands.event_loop.streaming.stream_messages"
```

[PyPI · 1.61.1 · 2026-10-15](https://pypi.org/project/strands-agents/1.61.1/#files) · [PyPI · 1.62.0 · 2026-10-21](https://pypi.org/project/strands-agents/1.62.0/#files)

## 在项目里做一次回归测试

保留一条在 1.61.1 下通过的 `stream_messages` 调用，原样放到 1.62.0 里跑一遍。再按新签名给 `structured_output_model` 传一个有效值，比较新版两次运行的返回值和副作用。

[本月 AI 情报](/zh/ai/month/2026-10/)

## 读后有感

`strands.event_loop.streaming.stream_messages` 在 1.62.0 新增了 `structured_output_model`，并给它留了默认值。我的第一条测试会沿用 1.61.1 的调用，第二条才显式传入这个值。这样能把升级本身的影响和启用新选项的影响分开。

## 思考

用 1.62.0 调用 `stream_messages` 时，省略 `structured_output_model` 会取什么值？你准备拿哪一项结果和 1.61.1 对照？

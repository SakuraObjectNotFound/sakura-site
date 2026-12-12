---
title: "haystack-ai 2.25.0 · Agent.run 增加显式参数 user_prompt"
description: "对照 haystack-ai 的 2.24.1 和 2.25.0 两份 Python 发行文件，Agent.run 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-02-27
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-02-26", "source": "https://pypi.org/project/haystack-ai/2.25.0/#files", "publisher": "haystack-ai · PyPI"}
tags: ["AI News", "AI Tooling", "Search and indexing"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 2.24.1 到 2.25.0 的变化

从 2.24.1 升到 2.25.0 时，先看 `haystack.components.agents.agent.Agent.run` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 新增形参 · `user_prompt`
- 旧版单有的无默认值项 · `messages`

## 对照发行文件

对照对象是 `haystack_ai-2.24.1-py3-none-any.whl` 与 `haystack_ai-2.25.0-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "haystack_ai-2.24.1-py3-none-any.whl" "haystack.components.agents.agent.Agent.run"
python inspect_ai_wheel.py "haystack_ai-2.25.0-py3-none-any.whl" "haystack.components.agents.agent.Agent.run"
```

[PyPI · 2.24.1 · 2026-02-12](https://pypi.org/project/haystack-ai/2.24.1/#files) · [PyPI · 2.25.0 · 2026-02-26](https://pypi.org/project/haystack-ai/2.25.0/#files)

## 在项目里做一次回归测试

保留一条在 2.24.1 下通过的 `run` 调用，原样放到 2.25.0 里跑一遍。再按新签名给 `user_prompt` 传一个有效值，比较新版两次运行的返回值和副作用。

[本月 AI 情报](/zh/ai/month/2026-02/)

## 读后有感

`haystack.components.agents.agent.Agent.run` 在 2.25.0 仍然接收 `messages`，只是允许调用方省略它。先用 2.24.1 的原值重跑，再删掉这一个实参，才能看出默认值有没有改变业务结果。

## 思考

用 2.25.0 调用 `run` 时，省略 `user_prompt` 会取什么值？你准备拿哪一项结果和 2.24.1 对照？

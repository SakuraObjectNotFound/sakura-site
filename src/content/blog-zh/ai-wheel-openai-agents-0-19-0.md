---
title: "openai-agents 0.19.0 · model_retry.stream_response_with_retry 增加显式参数 replay_unsafe_request"
description: "对照 openai-agents 的 0.18.3 和 0.19.0 两份 Python 发行文件，model_retry.stream_response_with_retry 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-07-28
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-07-27", "source": "https://pypi.org/project/openai-agents/0.19.0/#files", "publisher": "openai-agents · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 0.18.3 到 0.19.0 的变化

从 0.18.3 升到 0.19.0 时，先看 `agents.run_internal.model_retry.stream_response_with_retry` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 新增形参 · `replay_unsafe_request`

## 对照发行文件

对照对象是 `openai_agents-0.18.3-py3-none-any.whl` 与 `openai_agents-0.19.0-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "openai_agents-0.18.3-py3-none-any.whl" "agents.run_internal.model_retry.stream_response_with_retry"
python inspect_ai_wheel.py "openai_agents-0.19.0-py3-none-any.whl" "agents.run_internal.model_retry.stream_response_with_retry"
```

[PyPI · 0.18.3 · 2026-07-17](https://pypi.org/project/openai-agents/0.18.3/#files) · [PyPI · 0.19.0 · 2026-07-27](https://pypi.org/project/openai-agents/0.19.0/#files)

## 在项目里做一次回归测试

保留一条在 0.18.3 下通过的 `stream_response_with_retry` 调用，原样放到 0.19.0 里跑一遍。再按新签名给 `replay_unsafe_request` 传一个有效值，比较新版两次运行的返回值和副作用。

[本月 AI 情报](/zh/ai/month/2026-07/)

## 读后有感

`agents.run_internal.model_retry.stream_response_with_retry` 在 0.19.0 新增了 `replay_unsafe_request`，并给它留了默认值。我的第一条测试会沿用 0.18.3 的调用，第二条才显式传入这个值。这样能把升级本身的影响和启用新选项的影响分开。

## 思考

用 0.19.0 调用 `stream_response_with_retry` 时，省略 `replay_unsafe_request` 会取什么值？你准备拿哪一项结果和 0.18.3 对照？

---
title: "semantic-kernel 1.43.1 · AgentThreadActions.invoke_stream 增加显式参数 function_choice_behavior"
description: "签名多了位来客，先别急着给它填值。从 semantic-kernel 1.43.0 升到 1.43.1，function_choice_behavior 出现在 AgentThreadActions.invoke_stream 的显式形参里。"
pubDate: 2026-06-18
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-06-17", "source": "https://pypi.org/project/semantic-kernel/1.43.1/#files", "publisher": "semantic-kernel · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 1.43.0 到 1.43.1 的变化

从 1.43.0 升到 1.43.1 时，先看 `semantic_kernel.agents.azure_ai.agent_thread_actions.AgentThreadActions.invoke_stream` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 新增形参 · `function_choice_behavior`

## 对照发行文件

对照对象是 `semantic_kernel-1.43.0-py3-none-any.whl` 与 `semantic_kernel-1.43.1-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "semantic_kernel-1.43.0-py3-none-any.whl" "semantic_kernel.agents.azure_ai.agent_thread_actions.AgentThreadActions.invoke_stream"
python inspect_ai_wheel.py "semantic_kernel-1.43.1-py3-none-any.whl" "semantic_kernel.agents.azure_ai.agent_thread_actions.AgentThreadActions.invoke_stream"
```

[PyPI · 1.43.0 · 2026-06-03](https://pypi.org/project/semantic-kernel/1.43.0/#files) · [PyPI · 1.43.1 · 2026-06-17](https://pypi.org/project/semantic-kernel/1.43.1/#files)

## 在项目里做一次回归测试

保留一条在 1.43.0 下通过的 `invoke_stream` 调用，原样放到 1.43.1 里跑一遍。再按新签名给 `function_choice_behavior` 传一个有效值，比较新版两次运行的返回值和副作用。

[本月 AI 情报](/zh/ai/month/2026-06/)

## 读后有感

`semantic_kernel.agents.azure_ai.agent_thread_actions.AgentThreadActions.invoke_stream` 在 1.43.1 新增了 `function_choice_behavior`，并给它留了默认值。我的第一条测试会沿用 1.43.0 的调用，第二条才显式传入这个值。这样能把升级本身的影响和启用新选项的影响分开。

## 思考

用 1.43.1 调用 `invoke_stream` 时，省略 `function_choice_behavior` 会取什么值？你准备拿哪一项结果和 1.43.0 对照？

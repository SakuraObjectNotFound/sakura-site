---
title: "crewai 1.15.46 · conversation.agent_flow 增加显式参数 state"
description: "对照 crewai 的 1.15.45 和 1.15.46 两份 Python 发行文件，conversation.agent_flow 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-12-01
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-11-30", "source": "https://pypi.org/project/crewai/1.15.46/#files", "publisher": "crewai · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 1.15.45 到 1.15.46 的变化

从 1.15.45 升到 1.15.46 时，先看 `crewai.agent.conversation.agent_flow` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 新增形参 · `state`, `external_editable_state`

## 对照发行文件

对照对象是 `crewai-1.15.45-py3-none-any.whl` 与 `crewai-1.15.46-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "crewai-1.15.45-py3-none-any.whl" "crewai.agent.conversation.agent_flow"
python inspect_ai_wheel.py "crewai-1.15.46-py3-none-any.whl" "crewai.agent.conversation.agent_flow"
```

[PyPI · 1.15.45 · 2026-11-24](https://pypi.org/project/crewai/1.15.45/#files) · [PyPI · 1.15.46 · 2026-11-30](https://pypi.org/project/crewai/1.15.46/#files)

## 在项目里做一次回归测试

保留一条在 1.15.45 下通过的 `agent_flow` 调用，原样放到 1.15.46 里跑一遍。再按新签名给 `state` 传一个有效值，比较新版两次运行的返回值和副作用。

[本月 AI 情报](/zh/ai/month/2026-11/)

## 读后有感

`crewai.agent.conversation.agent_flow` 在 1.15.46 新增了 `state`，并给它留了默认值。我的第一条测试会沿用 1.15.45 的调用，第二条才显式传入这个值。这样能把升级本身的影响和启用新选项的影响分开。

## 思考

项目中哪一层组装了传给 `crewai.agent.conversation.agent_flow` 的参数？从 1.15.45 升到 1.15.46 后，怎样用一次测试查明 `state` 是否仍由这一层决定？

---
title: "crewai 1.15.22 · utils.prompt_user_for_trace_viewing 增加显式参数 sharing"
description: "对照 crewai 的 1.15.21 和 1.15.22 两份 Python 发行文件，utils.prompt_user_for_trace_viewing 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-09-17
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-09-16", "source": "https://pypi.org/project/crewai/1.15.22/#files", "publisher": "crewai · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 1.15.21 到 1.15.22 的变化

从 1.15.21 升到 1.15.22 时，先看 `crewai.events.listeners.tracing.utils.prompt_user_for_trace_viewing` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 新增形参 · `sharing`

## 对照发行文件

对照对象是 `crewai-1.15.21-py3-none-any.whl` 与 `crewai-1.15.22-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "crewai-1.15.21-py3-none-any.whl" "crewai.events.listeners.tracing.utils.prompt_user_for_trace_viewing"
python inspect_ai_wheel.py "crewai-1.15.22-py3-none-any.whl" "crewai.events.listeners.tracing.utils.prompt_user_for_trace_viewing"
```

[PyPI · 1.15.21 · 2026-09-09](https://pypi.org/project/crewai/1.15.21/#files) · [PyPI · 1.15.22 · 2026-09-16](https://pypi.org/project/crewai/1.15.22/#files)

## 在项目里做一次回归测试

保留一条在 1.15.21 下通过的 `prompt_user_for_trace_viewing` 调用，原样放到 1.15.22 里跑一遍。再按新签名给 `sharing` 传一个有效值，比较新版两次运行的返回值和副作用。

[本月 AI 情报](/zh/ai/month/2026-09/)

## 读后有感

`crewai.events.listeners.tracing.utils.prompt_user_for_trace_viewing` 在 1.15.22 新增了 `sharing`，并给它留了默认值。我的第一条测试会沿用 1.15.21 的调用，第二条才显式传入这个值。这样能把升级本身的影响和启用新选项的影响分开。

## 思考

用 1.15.22 调用 `prompt_user_for_trace_viewing` 时，省略 `sharing` 会取什么值？你准备拿哪一项结果和 1.15.21 对照？

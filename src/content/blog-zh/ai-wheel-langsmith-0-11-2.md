---
title: "langsmith 0.11.2 · livekit.configure_livekit 增加显式参数 recording_mode"
description: "对照 langsmith 的 0.11.1 和 0.11.2 两份 Python 发行文件，livekit.configure_livekit 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-08-28
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-08-27", "source": "https://pypi.org/project/langsmith/0.11.2/#files", "publisher": "langsmith · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 0.11.1 到 0.11.2 的变化

从 0.11.1 升到 0.11.2 时，先看 `langsmith.integrations.livekit.configure_livekit` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 新增形参 · `recording_mode`, `recording_timeout_seconds`

## 对照发行文件

对照对象是 `langsmith-0.11.1-py3-none-any.whl` 与 `langsmith-0.11.2-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "langsmith-0.11.1-py3-none-any.whl" "langsmith.integrations.livekit.configure_livekit"
python inspect_ai_wheel.py "langsmith-0.11.2-py3-none-any.whl" "langsmith.integrations.livekit.configure_livekit"
```

[PyPI · 0.11.1 · 2026-08-19](https://pypi.org/project/langsmith/0.11.1/#files) · [PyPI · 0.11.2 · 2026-08-27](https://pypi.org/project/langsmith/0.11.2/#files)

[本月 AI 情报](/zh/ai/month/2026-08/)

## 读后有感

`langsmith.integrations.livekit.configure_livekit` 在 0.11.2 新增了 `recording_mode`，并给它留了默认值。我的第一条测试会沿用 0.11.1 的调用，第二条才显式传入这个值。这样能把升级本身的影响和启用新选项的影响分开。

## 思考

项目中哪一层组装了传给 `langsmith.integrations.livekit.configure_livekit` 的参数？从 0.11.1 升到 0.11.2 后，怎样用一次测试查明 `recording_mode` 是否仍由这一层决定？

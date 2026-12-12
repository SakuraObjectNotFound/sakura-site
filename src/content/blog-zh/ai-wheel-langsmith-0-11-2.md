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

从两个版本的文件页取得上述 wheel，把[只读检查脚本](/labs/inspect_ai_wheel.py)放到同一目录，在 Python 3.10 或更高版本运行下面两行。脚本直接读取压缩包。

```shell
python inspect_ai_wheel.py "langsmith-0.11.1-py3-none-any.whl" "langsmith.integrations.livekit.configure_livekit"
python inspect_ai_wheel.py "langsmith-0.11.2-py3-none-any.whl" "langsmith.integrations.livekit.configure_livekit"
```

[PyPI · 0.11.1 · 2026-08-19](https://pypi.org/project/langsmith/0.11.1/#files) · [PyPI · 0.11.2 · 2026-08-27](https://pypi.org/project/langsmith/0.11.2/#files)

[本月 AI 情报](/zh/ai/month/2026-08/)

## 读后有感

我会在记录里单列 `recording_mode` 是否出现在调用处。源码签名只能说明这一层的声明情况；装饰器、包装层与运行时默认值需要应用自己的样例来确认。

## 思考

用 0.11.2 调用 `configure_livekit` 时，省略 `recording_mode` 会取什么值？你准备拿哪一项结果和 0.11.1 对照？

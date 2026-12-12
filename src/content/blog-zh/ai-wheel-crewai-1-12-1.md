---
title: "crewai 1.12.1 · Memory.remember 增加显式参数 root_scope"
description: "对照 crewai 的 1.11.1 和 1.12.1 两份 Python 发行文件，Memory.remember 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-03-27
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-03-26", "source": "https://pypi.org/project/crewai/1.12.1/#files", "publisher": "crewai · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 1.11.1 到 1.12.1 的变化

从 1.11.1 升到 1.12.1 时，先看 `crewai.memory.unified_memory.Memory.remember` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 新增形参 · `root_scope`

## 对照发行文件

对照对象是 `crewai-1.11.1-py3-none-any.whl` 与 `crewai-1.12.1-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "crewai-1.11.1-py3-none-any.whl" "crewai.memory.unified_memory.Memory.remember"
python inspect_ai_wheel.py "crewai-1.12.1-py3-none-any.whl" "crewai.memory.unified_memory.Memory.remember"
```

[PyPI · 1.11.1 · 2026-03-23](https://pypi.org/project/crewai/1.11.1/#files) · [PyPI · 1.12.1 · 2026-03-26](https://pypi.org/project/crewai/1.12.1/#files)

[本月 AI 情报](/zh/ai/month/2026-03/)

## 读后有感

`crewai.memory.unified_memory.Memory.remember` 在 1.12.1 新增了 `root_scope`，并给它留了默认值。我的第一条测试会沿用 1.11.1 的调用，第二条才显式传入这个值。这样能把升级本身的影响和启用新选项的影响分开。

## 思考

用 1.12.1 调用 `remember` 时，省略 `root_scope` 会取什么值？你准备拿哪一项结果和 1.11.1 对照？

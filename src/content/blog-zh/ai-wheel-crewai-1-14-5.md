---
title: "crewai 1.14.5 · human_feedback.human_feedback 增加显式参数 learn_strict"
description: "对照 crewai 的 1.14.4 和 1.14.5 两份 Python 发行文件，human_feedback.human_feedback 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-05-19
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-05-18", "source": "https://pypi.org/project/crewai/1.14.5/#files", "publisher": "crewai · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 1.14.4 到 1.14.5 的变化

从 1.14.4 升到 1.14.5 时，先看 `crewai.flow.human_feedback.human_feedback` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 新增形参 · `learn_strict`

## 对照发行文件

对照对象是 `crewai-1.14.4-py3-none-any.whl` 与 `crewai-1.14.5-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

从两个版本的文件页取得上述 wheel，把[只读检查脚本](/labs/inspect_ai_wheel.py)放到同一目录，在 Python 3.10 或更高版本运行下面两行。脚本直接读取压缩包。

```shell
python inspect_ai_wheel.py "crewai-1.14.4-py3-none-any.whl" "crewai.flow.human_feedback.human_feedback"
python inspect_ai_wheel.py "crewai-1.14.5-py3-none-any.whl" "crewai.flow.human_feedback.human_feedback"
```

[PyPI · 1.14.4 · 2026-04-30](https://pypi.org/project/crewai/1.14.4/#files) · [PyPI · 1.14.5 · 2026-05-18](https://pypi.org/project/crewai/1.14.5/#files)

[本月 AI 情报](/zh/ai/month/2026-05/)

## 读后有感

我会在记录里单列 `learn_strict` 是否出现在调用处。源码签名只能说明这一层的声明情况；装饰器、包装层与运行时默认值需要应用自己的样例来确认。

## 思考

用 1.14.5 调用 `human_feedback` 时，省略 `learn_strict` 会取什么值？你准备拿哪一项结果和 1.14.4 对照？

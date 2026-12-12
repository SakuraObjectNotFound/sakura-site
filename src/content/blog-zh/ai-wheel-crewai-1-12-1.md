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

从两个版本的文件页取得上述 wheel，把[只读检查脚本](/labs/inspect_ai_wheel.py)放到同一目录，在 Python 3.10 或更高版本运行下面两行。脚本直接读取压缩包。

```shell
python inspect_ai_wheel.py "crewai-1.11.1-py3-none-any.whl" "crewai.memory.unified_memory.Memory.remember"
python inspect_ai_wheel.py "crewai-1.12.1-py3-none-any.whl" "crewai.memory.unified_memory.Memory.remember"
```

[PyPI · 1.11.1 · 2026-03-23](https://pypi.org/project/crewai/1.11.1/#files) · [PyPI · 1.12.1 · 2026-03-26](https://pypi.org/project/crewai/1.12.1/#files)

[本月 AI 情报](/zh/ai/month/2026-03/)

## 读后有感

我会在记录里单列 `root_scope` 是否出现在调用处。源码签名只能说明这一层的声明情况；装饰器、包装层与运行时默认值需要应用自己的样例来确认。

## 思考

用 1.12.1 调用 `remember` 时，省略 `root_scope` 会取什么值？你准备拿哪一项结果和 1.11.1 对照？

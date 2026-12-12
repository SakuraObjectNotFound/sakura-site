---
title: "crewai 1.8.0 · ConsoleFormatter.handle_knowledge_retrieval_completed 增加显式参数 search_query"
description: "对照 crewai 的 1.7.2 和 1.8.0 两份 Python 发行文件，ConsoleFormatter.handle_knowledge_retrieval_completed 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-01-09
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-01-08", "source": "https://pypi.org/project/crewai/1.8.0/#files", "publisher": "crewai · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
---

## 发行包里改了什么

在 `crewai.events.utils.console_formatter.ConsoleFormatter.handle_knowledge_retrieval_completed` 的定义位置，可以看到这些差异。

- 新增形参 · `search_query`
- 旧版单有的形参 · `agent_branch`, `crew_tree`
- 新增无默认值项 · `search_query`
- 旧版单有的无默认值项 · `agent_branch`, `crew_tree`

## 如何复核

对照对象是 `crewai-1.7.2-py3-none-any.whl` 与 `crewai-1.8.0-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

从两个版本的文件页取得上述 wheel，把[只读检查脚本](/labs/inspect_ai_wheel.py)放到同一目录，在 Python 3.10 或更高版本运行下面两行。脚本直接读取压缩包。

```shell
python inspect_ai_wheel.py "crewai-1.7.2-py3-none-any.whl" "crewai.events.utils.console_formatter.ConsoleFormatter.handle_knowledge_retrieval_completed"
python inspect_ai_wheel.py "crewai-1.8.0-py3-none-any.whl" "crewai.events.utils.console_formatter.ConsoleFormatter.handle_knowledge_retrieval_completed"
```

[PyPI · 1.7.2 · 2025-12-19](https://pypi.org/project/crewai/1.7.2/#files) · [PyPI · 1.8.0 · 2026-01-08](https://pypi.org/project/crewai/1.8.0/#files)

## 留给应用的一项回归练习

用两个近义问题查同一份三段文字，保留每个问题返回的条目编号与顺序。

[本月 AI 情报](/zh/ai/month/2026-01/)

## 读后有感

我会在记录里单列 `search_query` 是否出现在调用处。源码签名只能说明这一层的声明情况；装饰器、包装层与运行时默认值需要应用自己的样例来确认。

## 思考

两个问题命中同一份材料时，哪一项结果仍可能不同？

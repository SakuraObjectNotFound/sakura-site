---
title: "haystack-ai 3.5.0 · LLM.run 移除显式参数 system_prompt"
description: "对照 haystack-ai 的 2.31.1 和 3.5.0 两份 Python 发行文件，LLM.run 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-11-11
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-11-10", "source": "https://pypi.org/project/haystack-ai/3.5.0/#files", "publisher": "haystack-ai · PyPI"}
tags: ["AI News", "AI Tooling", "Search and indexing"]
featured: false
draft: false
---

## 发行包里改了什么

在 `haystack.components.generators.chat.llm.LLM.run` 的定义位置，可以看到这些差异。

- 旧版单有的形参 · `system_prompt`, `user_prompt`

## 如何复核

对照对象是 `haystack_ai-2.31.1-py3-none-any.whl` 与 `haystack_ai-3.5.0-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

从两个版本的文件页取得上述 wheel，把[只读检查脚本](/labs/inspect_ai_wheel.py)放到同一目录，在 Python 3.10 或更高版本运行下面两行。脚本直接读取压缩包。

```shell
python inspect_ai_wheel.py "haystack_ai-2.31.1-py3-none-any.whl" "haystack.components.generators.chat.llm.LLM.run"
python inspect_ai_wheel.py "haystack_ai-3.5.0-py3-none-any.whl" "haystack.components.generators.chat.llm.LLM.run"
```

[PyPI · 2.31.1 · 2026-11-03](https://pypi.org/project/haystack-ai/2.31.1/#files) · [PyPI · 3.5.0 · 2026-11-10](https://pypi.org/project/haystack-ai/3.5.0/#files)

## 留给应用的一项回归练习

用一句分三段返回的短答，分别记录第一个片段、结束信号和拼接后的全文。

[本月 AI 情报](/zh/ai/month/2026-11/)

## 读后有感

我会在记录里单列 `system_prompt` 是否出现在调用处。源码签名只能说明这一层的声明情况；装饰器、包装层与运行时默认值需要应用自己的样例来确认。

## 思考

如果最后一段抵达而结束标志缺失，消费方怎样知道是否已经完成？

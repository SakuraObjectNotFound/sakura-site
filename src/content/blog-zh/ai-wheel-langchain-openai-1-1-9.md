---
title: "langchain-openai 1.1.9 · BaseChatOpenAI.get_num_tokens_from_messages 增加显式参数 allow_fetching_images"
description: "对照 langchain-openai 的 1.1.8 和 1.1.9 两份 Python 发行文件，BaseChatOpenAI.get_num_tokens_from_messages 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-02-11
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-02-10", "source": "https://pypi.org/project/langchain-openai/1.1.9/#files", "publisher": "langchain-openai · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
---

## 发行包里改了什么

在 `langchain_openai.chat_models.base.BaseChatOpenAI.get_num_tokens_from_messages` 的定义位置，可以看到这些差异。

- 新增形参 · `allow_fetching_images`

## 如何复核

对照对象是 `langchain_openai-1.1.8-py3-none-any.whl` 与 `langchain_openai-1.1.9-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

从两个版本的文件页取得上述 wheel，把[只读检查脚本](/labs/inspect_ai_wheel.py)放到同一目录，在 Python 3.10 或更高版本运行下面两行。脚本直接读取压缩包。

```shell
python inspect_ai_wheel.py "langchain_openai-1.1.8-py3-none-any.whl" "langchain_openai.chat_models.base.BaseChatOpenAI.get_num_tokens_from_messages"
python inspect_ai_wheel.py "langchain_openai-1.1.9-py3-none-any.whl" "langchain_openai.chat_models.base.BaseChatOpenAI.get_num_tokens_from_messages"
```

[PyPI · 1.1.8 · 2026-02-09](https://pypi.org/project/langchain-openai/1.1.8/#files) · [PyPI · 1.1.9 · 2026-02-10](https://pypi.org/project/langchain-openai/1.1.9/#files)

## 留给应用的一项回归练习

给同一输入保留空字符串、带重音字符和末尾有空格三个变体，比较长度以及一次完整往返后的值。

[本月 AI 情报](/zh/ai/month/2026-02/)

## 读后有感

我会在记录里单列 `allow_fetching_images` 是否出现在调用处。源码签名只能说明这一层的声明情况；装饰器、包装层与运行时默认值需要应用自己的样例来确认。

## 思考

哪个样例最容易在展示时看起来相同，却在逐字符比较时有差别？

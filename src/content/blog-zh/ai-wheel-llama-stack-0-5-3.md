---
title: "llama-stack 0.5.3 · InferenceRouter.list_chat_completions 增加显式参数 request"
description: "对照 llama-stack 的 0.4.6 和 0.5.3 两份 Python 发行文件，InferenceRouter.list_chat_completions 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-06-27
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-06-26", "source": "https://pypi.org/project/llama-stack/0.5.3/#files", "publisher": "llama-stack · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
---

## 发行包里改了什么

在 `llama_stack.core.routers.inference.InferenceRouter.list_chat_completions` 的定义位置，可以看到这些差异。

- 新增形参 · `request`
- 旧版单有的形参 · `after`, `limit`, `model`, `order`
- 新增无默认值项 · `request`

## 如何复核

对照对象是 `llama_stack-0.4.6-py3-none-any.whl` 与 `llama_stack-0.5.3-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

从两个版本的文件页取得上述 wheel，把[只读检查脚本](/labs/inspect_ai_wheel.py)放到同一目录，在 Python 3.10 或更高版本运行下面两行。脚本直接读取压缩包。

```shell
python inspect_ai_wheel.py "llama_stack-0.4.6-py3-none-any.whl" "llama_stack.core.routers.inference.InferenceRouter.list_chat_completions"
python inspect_ai_wheel.py "llama_stack-0.5.3-py3-none-any.whl" "llama_stack.core.routers.inference.InferenceRouter.list_chat_completions"
```

[PyPI · 0.4.6 · 2026-05-29](https://pypi.org/project/llama-stack/0.4.6/#files) · [PyPI · 0.5.3 · 2026-06-26](https://pypi.org/project/llama-stack/0.5.3/#files)

## 留给应用的一项回归练习

保留一个单轮请求和一个带前文的请求；对照输入字段、响应结构和消费端最终读到的值。

[本月 AI 情报](/zh/ai/month/2026-06/)

## 读后有感

我会在记录里单列 `request` 是否出现在调用处。源码签名只能说明这一层的声明情况；装饰器、包装层与运行时默认值需要应用自己的样例来确认。

## 思考

如果单轮样例通过，带前文的请求还会经过哪一条不同的数据路径？

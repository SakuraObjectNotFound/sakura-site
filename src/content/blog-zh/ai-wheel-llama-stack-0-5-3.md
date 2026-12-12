---
title: "llama-stack 0.5.3 · InferenceRouter.list_chat_completions 增加显式参数 request"
description: "对照 llama-stack 的 0.4.6 和 0.5.3 两份 Python 发行文件，InferenceRouter.list_chat_completions 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-06-27
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-06-26", "source": "https://pypi.org/project/llama-stack/0.5.3/#files", "publisher": "llama-stack · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 0.4.6 到 0.5.3 的变化

从 0.4.6 升到 0.5.3 时，先看 `llama_stack.core.routers.inference.InferenceRouter.list_chat_completions` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 新增形参 · `request`
- 旧版单有的形参 · `after`, `limit`, `model`, `order`
- 新增无默认值项 · `request`

## 对照发行文件

对照对象是 `llama_stack-0.4.6-py3-none-any.whl` 与 `llama_stack-0.5.3-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "llama_stack-0.4.6-py3-none-any.whl" "llama_stack.core.routers.inference.InferenceRouter.list_chat_completions"
python inspect_ai_wheel.py "llama_stack-0.5.3-py3-none-any.whl" "llama_stack.core.routers.inference.InferenceRouter.list_chat_completions"
```

[PyPI · 0.4.6 · 2026-05-29](https://pypi.org/project/llama-stack/0.4.6/#files) · [PyPI · 0.5.3 · 2026-06-26](https://pypi.org/project/llama-stack/0.5.3/#files)

## 在项目里做一次回归测试

从测试里找一条在 0.4.6 上跑通过的 `list_chat_completions` 调用。把原参数按 0.5.3 的签名绑定一次，查清 `request` 应该由谁传入。给测试数据补上这个值，再核对实际传参。

[本月 AI 情报](/zh/ai/month/2026-06/)

## 读后有感

`llama_stack.core.routers.inference.InferenceRouter.list_chat_completions` 在 0.5.3 要求提供 `request`，而 0.4.6 里的 `after` 已经从具名参数中消失。我会先追查旧值从哪儿来，再确认它能否拿来填新参数。只改名字可能把另一种数据送进函数。

## 思考

项目中哪一层组装了传给 `llama_stack.core.routers.inference.InferenceRouter.list_chat_completions` 的参数？从 0.4.6 升到 0.5.3 后，怎样用一次测试查明 `request` 是否仍由这一层决定？

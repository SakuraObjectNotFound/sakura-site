---
title: "llama-stack 0.7.3 · VectorIORouter.openai_attach_file_to_vector_store 增加显式参数 request"
description: "对照 llama-stack 的 0.4.7 和 0.7.3 两份 Python 发行文件，VectorIORouter.openai_attach_file_to_vector_store 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-07-28
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-07-27", "source": "https://pypi.org/project/llama-stack/0.7.3/#files", "publisher": "llama-stack · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 0.4.7 到 0.7.3 的变化

从 0.4.7 升到 0.7.3 时，先看 `llama_stack.core.routers.vector_io.VectorIORouter.openai_attach_file_to_vector_store` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 新增形参 · `request`
- 旧版单有的形参 · `file_id`, `attributes`, `chunking_strategy`
- 新增无默认值项 · `request`
- 旧版单有的无默认值项 · `file_id`

## 对照发行文件

对照对象是 `llama_stack-0.4.7-py3-none-any.whl` 与 `llama_stack-0.7.3-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "llama_stack-0.4.7-py3-none-any.whl" "llama_stack.core.routers.vector_io.VectorIORouter.openai_attach_file_to_vector_store"
python inspect_ai_wheel.py "llama_stack-0.7.3-py3-none-any.whl" "llama_stack.core.routers.vector_io.VectorIORouter.openai_attach_file_to_vector_store"
```

[PyPI · 0.4.7 · 2026-07-27](https://pypi.org/project/llama-stack/0.4.7/#files) · [PyPI · 0.7.3 · 2026-07-27](https://pypi.org/project/llama-stack/0.7.3/#files)

## 在项目里做一次回归测试

从测试里找一条在 0.4.7 上跑通过的 `openai_attach_file_to_vector_store` 调用。把原参数按 0.7.3 的签名绑定一次，查清 `request` 应该由谁传入。给测试数据补上这个值，再核对实际传参。

[本月 AI 情报](/zh/ai/month/2026-07/)

## 读后有感

`llama_stack.core.routers.vector_io.VectorIORouter.openai_attach_file_to_vector_store` 在 0.7.3 要求提供 `request`，而 0.4.7 里的 `file_id` 已经从具名参数中消失。我会先追查旧值从哪儿来，再确认它能否拿来填新参数。只改名字可能把另一种数据送进函数。

## 思考

项目中哪一层组装了传给 `llama_stack.core.routers.vector_io.VectorIORouter.openai_attach_file_to_vector_store` 的参数？从 0.4.7 升到 0.7.3 后，怎样用一次测试查明 `request` 是否仍由这一层决定？

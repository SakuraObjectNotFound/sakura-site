---
title: "pymupdf4llm 1.28.0 · utils.table_to_markdown 增加显式参数 cells"
description: "对照 pymupdf4llm 的 0.3.4 和 1.28.0 两份 Python 发行文件，utils.table_to_markdown 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-06-30
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-06-29", "source": "https://pypi.org/project/pymupdf4llm/1.28.0/#files", "publisher": "pymupdf4llm · PyPI"}
tags: ["AI News", "AI Tooling", "Documents, speech and images"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 0.3.4 到 1.28.0 的变化

从 0.3.4 升到 1.28.0 时，先看 `pymupdf4llm.helpers.utils.table_to_markdown` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 新增形参 · `cells`
- 旧版单有的形参 · `table_blocks`, `table_item`, `markdown`, `ocrpage`
- 新增无默认值项 · `cells`
- 旧版单有的无默认值项 · `table_blocks`, `table_item`

## 对照发行文件

对照对象是 `pymupdf4llm-0.3.4-py3-none-any.whl` 与 `pymupdf4llm-1.28.0-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "pymupdf4llm-0.3.4-py3-none-any.whl" "pymupdf4llm.helpers.utils.table_to_markdown"
python inspect_ai_wheel.py "pymupdf4llm-1.28.0-py3-none-any.whl" "pymupdf4llm.helpers.utils.table_to_markdown"
```

[PyPI · 0.3.4 · 2026-02-14](https://pypi.org/project/pymupdf4llm/0.3.4/#files) · [PyPI · 1.28.0 · 2026-06-29](https://pypi.org/project/pymupdf4llm/1.28.0/#files)

[本月 AI 情报](/zh/ai/month/2026-06/)

## 读后有感

`pymupdf4llm.helpers.utils.table_to_markdown` 在 1.28.0 要求提供 `cells`，而 0.3.4 里的 `table_blocks` 已经从具名参数中消失。我会先追查旧值从哪儿来，再确认它能否拿来填新参数。只改名字可能把另一种数据送进函数。

## 思考

项目中哪一层组装了传给 `pymupdf4llm.helpers.utils.table_to_markdown` 的参数？从 0.3.4 升到 1.28.0 后，怎样用一次测试查明 `cells` 是否仍由这一层决定？

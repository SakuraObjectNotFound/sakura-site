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

从两个版本的文件页取得上述 wheel，把[只读检查脚本](/labs/inspect_ai_wheel.py)放到同一目录，在 Python 3.10 或更高版本运行下面两行。脚本直接读取压缩包。

```shell
python inspect_ai_wheel.py "pymupdf4llm-0.3.4-py3-none-any.whl" "pymupdf4llm.helpers.utils.table_to_markdown"
python inspect_ai_wheel.py "pymupdf4llm-1.28.0-py3-none-any.whl" "pymupdf4llm.helpers.utils.table_to_markdown"
```

[PyPI · 0.3.4 · 2026-02-14](https://pypi.org/project/pymupdf4llm/0.3.4/#files) · [PyPI · 1.28.0 · 2026-06-29](https://pypi.org/project/pymupdf4llm/1.28.0/#files)

[本月 AI 情报](/zh/ai/month/2026-06/)

## 读后有感

我会在记录里单列 `cells` 是否出现在调用处。源码签名只能说明这一层的声明情况；装饰器、包装层与运行时默认值需要应用自己的样例来确认。

## 思考

你的调用方从哪里取得 `cells`？如果拿不到这个值，调用 `table_to_markdown` 的流程应该在哪一步停下来？

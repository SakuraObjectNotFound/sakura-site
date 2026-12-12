---
title: "docling 2.74.0 · DoclingParseDocumentBackend.load_page 增加显式参数 create_words"
description: "对照 docling 的 2.73.1 和 2.74.0 两份 Python 发行文件，DoclingParseDocumentBackend.load_page 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-02-18
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-02-17", "source": "https://pypi.org/project/docling/2.74.0/#files", "publisher": "docling · PyPI"}
tags: ["AI News", "AI Tooling", "Documents, speech and images"]
featured: false
draft: false
---

## 发行包里改了什么

在 `docling.backend.docling_parse_backend.DoclingParseDocumentBackend.load_page` 的定义位置，可以看到这些差异。

- 新增形参 · `create_words`, `create_textlines`

## 如何复核

对照对象是 `docling-2.73.1-py3-none-any.whl` 与 `docling-2.74.0-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

从两个版本的文件页取得上述 wheel，把[只读检查脚本](/labs/inspect_ai_wheel.py)放到同一目录，在 Python 3.10 或更高版本运行下面两行。脚本直接读取压缩包。

```shell
python inspect_ai_wheel.py "docling-2.73.1-py3-none-any.whl" "docling.backend.docling_parse_backend.DoclingParseDocumentBackend.load_page"
python inspect_ai_wheel.py "docling-2.74.0-py3-none-any.whl" "docling.backend.docling_parse_backend.DoclingParseDocumentBackend.load_page"
```

[PyPI · 2.73.1 · 2026-02-13](https://pypi.org/project/docling/2.73.1/#files) · [PyPI · 2.74.0 · 2026-02-17](https://pypi.org/project/docling/2.74.0/#files)

## 留给应用的一项回归练习

准备一份含空字段的最小文件，留存输入字节、解析后的字段和值，再做一次写回与重读。

[本月 AI 情报](/zh/ai/month/2026-02/)

## 读后有感

我会在记录里单列 `create_words` 是否出现在调用处。源码签名只能说明这一层的声明情况；装饰器、包装层与运行时默认值需要应用自己的样例来确认。

## 思考

空字符串、缺失字段和显式空值会在哪一步失去区别？

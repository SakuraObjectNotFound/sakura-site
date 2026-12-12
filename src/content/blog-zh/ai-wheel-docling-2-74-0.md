---
title: "docling 2.74.0 · DoclingParseDocumentBackend.load_page 增加显式参数 create_words"
description: "对照 docling 的 2.73.1 和 2.74.0 两份 Python 发行文件，DoclingParseDocumentBackend.load_page 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-02-18
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-02-17", "source": "https://pypi.org/project/docling/2.74.0/#files", "publisher": "docling · PyPI"}
tags: ["AI News", "AI Tooling", "Documents, speech and images"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 2.73.1 到 2.74.0 的变化

从 2.73.1 升到 2.74.0 时，先看 `docling.backend.docling_parse_backend.DoclingParseDocumentBackend.load_page` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 新增形参 · `create_words`, `create_textlines`

## 对照发行文件

对照对象是 `docling-2.73.1-py3-none-any.whl` 与 `docling-2.74.0-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "docling-2.73.1-py3-none-any.whl" "docling.backend.docling_parse_backend.DoclingParseDocumentBackend.load_page"
python inspect_ai_wheel.py "docling-2.74.0-py3-none-any.whl" "docling.backend.docling_parse_backend.DoclingParseDocumentBackend.load_page"
```

[PyPI · 2.73.1 · 2026-02-13](https://pypi.org/project/docling/2.73.1/#files) · [PyPI · 2.74.0 · 2026-02-17](https://pypi.org/project/docling/2.74.0/#files)

## 在项目里做一次回归测试

保留一条在 2.73.1 下通过的 `load_page` 调用，原样放到 2.74.0 里跑一遍。再按新签名给 `create_words` 传一个有效值，比较新版两次运行的返回值和副作用。

[本月 AI 情报](/zh/ai/month/2026-02/)

## 读后有感

`docling.backend.docling_parse_backend.DoclingParseDocumentBackend.load_page` 在 2.74.0 新增了 `create_words`，并给它留了默认值。我的第一条测试会沿用 2.73.1 的调用，第二条才显式传入这个值。这样能把升级本身的影响和启用新选项的影响分开。

## 思考

项目中哪一层组装了传给 `docling.backend.docling_parse_backend.DoclingParseDocumentBackend.load_page` 的参数？从 2.73.1 升到 2.74.0 后，怎样用一次测试查明 `create_words` 是否仍由这一层决定？

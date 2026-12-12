---
title: "pymupdf4llm 0.3.3 · document_layout.parse_document 增加显式参数 force_ocr"
description: "对照 pymupdf4llm 的 0.2.9 和 0.3.3 两份 Python 发行文件，document_layout.parse_document 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-02-14
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-02-13", "source": "https://pypi.org/project/pymupdf4llm/0.3.3/#files", "publisher": "pymupdf4llm · PyPI"}
tags: ["AI News", "AI Tooling", "Documents, speech and images"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 0.2.9 到 0.3.3 的变化

从 0.2.9 升到 0.3.3 时，先看 `pymupdf4llm.helpers.document_layout.parse_document` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 新增形参 · `force_ocr`, `ocr_function`

## 对照发行文件

对照对象是 `pymupdf4llm-0.2.9-py3-none-any.whl` 与 `pymupdf4llm-0.3.3-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "pymupdf4llm-0.2.9-py3-none-any.whl" "pymupdf4llm.helpers.document_layout.parse_document"
python inspect_ai_wheel.py "pymupdf4llm-0.3.3-py3-none-any.whl" "pymupdf4llm.helpers.document_layout.parse_document"
```

[PyPI · 0.2.9 · 2026-01-10](https://pypi.org/project/pymupdf4llm/0.2.9/#files) · [PyPI · 0.3.3 · 2026-02-13](https://pypi.org/project/pymupdf4llm/0.3.3/#files)

## 在项目里做一次回归测试

保留一条在 0.2.9 下通过的 `parse_document` 调用，原样放到 0.3.3 里跑一遍。再按新签名给 `force_ocr` 传一个有效值，比较新版两次运行的返回值和副作用。

[本月 AI 情报](/zh/ai/month/2026-02/)

## 读后有感

`pymupdf4llm.helpers.document_layout.parse_document` 在 0.3.3 新增了 `force_ocr`，并给它留了默认值。我的第一条测试会沿用 0.2.9 的调用，第二条才显式传入这个值。这样能把升级本身的影响和启用新选项的影响分开。

## 思考

项目中哪一层组装了传给 `pymupdf4llm.helpers.document_layout.parse_document` 的参数？从 0.2.9 升到 0.3.3 后，怎样用一次测试查明 `force_ocr` 是否仍由这一层决定？

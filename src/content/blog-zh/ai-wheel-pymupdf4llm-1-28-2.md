---
title: "pymupdf4llm 1.28.2 · document_layout.parse_document 增加显式参数 render_html_tables"
description: "签名多了位来客，先别急着给它填值。从 pymupdf4llm 1.28.0 升到 1.28.2，render_html_tables 出现在 document_layout.parse_document 的显式形参里。"
pubDate: 2026-08-07
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-08-06", "source": "https://pypi.org/project/pymupdf4llm/1.28.2/#files", "publisher": "pymupdf4llm · PyPI"}
tags: ["AI News", "AI Tooling", "Documents, speech and images"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 1.28.0 到 1.28.2 的变化

从 1.28.0 升到 1.28.2 时，先看 `pymupdf4llm.helpers.document_layout.parse_document` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 新增形参 · `render_html_tables`, `edge_threshold`

## 对照发行文件

对照对象是 `pymupdf4llm-1.28.0-py3-none-any.whl` 与 `pymupdf4llm-1.28.2-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "pymupdf4llm-1.28.0-py3-none-any.whl" "pymupdf4llm.helpers.document_layout.parse_document"
python inspect_ai_wheel.py "pymupdf4llm-1.28.2-py3-none-any.whl" "pymupdf4llm.helpers.document_layout.parse_document"
```

[PyPI · 1.28.0 · 2026-06-29](https://pypi.org/project/pymupdf4llm/1.28.0/#files) · [PyPI · 1.28.2 · 2026-08-06](https://pypi.org/project/pymupdf4llm/1.28.2/#files)

## 在项目里做一次回归测试

保留一条在 1.28.0 下通过的 `parse_document` 调用，原样放到 1.28.2 里跑一遍。再按新签名给 `render_html_tables` 传一个有效值，比较新版两次运行的返回值和副作用。

[本月 AI 情报](/zh/ai/month/2026-08/)

## 读后有感

`pymupdf4llm.helpers.document_layout.parse_document` 在 1.28.2 新增了 `render_html_tables`，并给它留了默认值。我的第一条测试会沿用 1.28.0 的调用，第二条才显式传入这个值。这样能把升级本身的影响和启用新选项的影响分开。

## 思考

项目中哪一层组装了传给 `pymupdf4llm.helpers.document_layout.parse_document` 的参数？从 1.28.0 升到 1.28.2 后，怎样用一次测试查明 `render_html_tables` 是否仍由这一层决定？

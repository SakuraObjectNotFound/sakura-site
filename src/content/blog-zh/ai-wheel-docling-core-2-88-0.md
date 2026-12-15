---
title: "docling-core 2.88.0 · DoclingDocument.save_as_markdown 增加显式参数 enable_chart_tables"
description: "代码评审里的一道眼力题，哪一项刚有了名牌？DoclingDocument.save_as_markdown 在 docling-core 2.88.0 明列了 enable_chart_tables，2.87.1 的签名没列这一项。"
pubDate: 2026-07-28
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-07-27", "source": "https://pypi.org/project/docling-core/2.88.0/#files", "publisher": "docling-core · PyPI"}
tags: ["AI News", "AI Tooling", "Documents, speech and images"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 2.87.1 到 2.88.0 的变化

从 2.87.1 升到 2.88.0 时，先看 `docling_core.types.doc.document.DoclingDocument.save_as_markdown` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 新增形参 · `enable_chart_tables`, `traverse_pictures`

## 对照发行文件

对照对象是 `docling_core-2.87.1-py3-none-any.whl` 与 `docling_core-2.88.0-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "docling_core-2.87.1-py3-none-any.whl" "docling_core.types.doc.document.DoclingDocument.save_as_markdown"
python inspect_ai_wheel.py "docling_core-2.88.0-py3-none-any.whl" "docling_core.types.doc.document.DoclingDocument.save_as_markdown"
```

[PyPI · 2.87.1 · 2026-07-15](https://pypi.org/project/docling-core/2.87.1/#files) · [PyPI · 2.88.0 · 2026-07-27](https://pypi.org/project/docling-core/2.88.0/#files)

## 在项目里做一次回归测试

保留一条在 2.87.1 下通过的 `save_as_markdown` 调用，原样放到 2.88.0 里跑一遍。再按新签名给 `enable_chart_tables` 传一个有效值，比较新版两次运行的返回值和副作用。

[本月 AI 情报](/zh/ai/month/2026-07/)

## 读后有感

`docling_core.types.doc.document.DoclingDocument.save_as_markdown` 在 2.88.0 新增了 `enable_chart_tables`，并给它留了默认值。我的第一条测试会沿用 2.87.1 的调用，第二条才显式传入这个值。这样能把升级本身的影响和启用新选项的影响分开。

## 思考

项目中哪一层组装了传给 `docling_core.types.doc.document.DoclingDocument.save_as_markdown` 的参数？从 2.87.1 升到 2.88.0 后，怎样用一次测试查明 `enable_chart_tables` 是否仍由这一层决定？

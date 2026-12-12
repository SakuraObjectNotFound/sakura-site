---
title: "docling-core 2.108.0 · DoclingDocument.save_as_doclang_archive 增加显式参数 allow_local_media"
description: "对照 docling-core 的 2.107.1 和 2.108.0 两份 Python 发行文件，DoclingDocument.save_as_doclang_archive 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-11-21
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-11-20", "source": "https://pypi.org/project/docling-core/2.108.0/#files", "publisher": "docling-core · PyPI"}
tags: ["AI News", "AI Tooling", "Documents, speech and images"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 2.107.1 到 2.108.0 的变化

从 2.107.1 升到 2.108.0 时，先看 `docling_core.types.doc.document.DoclingDocument.save_as_doclang_archive` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 新增形参 · `allow_local_media`, `source`

## 对照发行文件

对照对象是 `docling_core-2.107.1-py3-none-any.whl` 与 `docling_core-2.108.0-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "docling_core-2.107.1-py3-none-any.whl" "docling_core.types.doc.document.DoclingDocument.save_as_doclang_archive"
python inspect_ai_wheel.py "docling_core-2.108.0-py3-none-any.whl" "docling_core.types.doc.document.DoclingDocument.save_as_doclang_archive"
```

[PyPI · 2.107.1 · 2026-11-16](https://pypi.org/project/docling-core/2.107.1/#files) · [PyPI · 2.108.0 · 2026-11-20](https://pypi.org/project/docling-core/2.108.0/#files)

## 在项目里做一次回归测试

保留一条在 2.107.1 下通过的 `save_as_doclang_archive` 调用，原样放到 2.108.0 里跑一遍。再按新签名给 `allow_local_media` 传一个有效值，比较新版两次运行的返回值和副作用。

[本月 AI 情报](/zh/ai/month/2026-11/)

## 读后有感

`docling_core.types.doc.document.DoclingDocument.save_as_doclang_archive` 在 2.108.0 新增了 `allow_local_media`，并给它留了默认值。我的第一条测试会沿用 2.107.1 的调用，第二条才显式传入这个值。这样能把升级本身的影响和启用新选项的影响分开。

## 思考

项目中哪一层组装了传给 `docling_core.types.doc.document.DoclingDocument.save_as_doclang_archive` 的参数？从 2.107.1 升到 2.108.0 后，怎样用一次测试查明 `allow_local_media` 是否仍由这一层决定？

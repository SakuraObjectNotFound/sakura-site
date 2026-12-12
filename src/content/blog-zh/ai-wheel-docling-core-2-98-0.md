---
title: "docling-core 2.98.0 · DoclingDocument.save_as_markdown 增加显式参数 caption_placement"
description: "对照 docling-core 的 2.97.2 和 2.98.0 两份 Python 发行文件，DoclingDocument.save_as_markdown 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-09-23
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-09-22", "source": "https://pypi.org/project/docling-core/2.98.0/#files", "publisher": "docling-core · PyPI"}
tags: ["AI News", "AI Tooling", "Documents, speech and images"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 2.97.2 到 2.98.0 的变化

从 2.97.2 升到 2.98.0 时，先看 `docling_core.types.doc.document.DoclingDocument.save_as_markdown` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 新增形参 · `caption_placement`

## 对照发行文件

对照对象是 `docling_core-2.97.2-py3-none-any.whl` 与 `docling_core-2.98.0-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "docling_core-2.97.2-py3-none-any.whl" "docling_core.types.doc.document.DoclingDocument.save_as_markdown"
python inspect_ai_wheel.py "docling_core-2.98.0-py3-none-any.whl" "docling_core.types.doc.document.DoclingDocument.save_as_markdown"
```

[PyPI · 2.97.2 · 2026-09-21](https://pypi.org/project/docling-core/2.97.2/#files) · [PyPI · 2.98.0 · 2026-09-22](https://pypi.org/project/docling-core/2.98.0/#files)

## 在项目里做一次回归测试

保留一条在 2.97.2 下通过的 `save_as_markdown` 调用，原样放到 2.98.0 里跑一遍。再按新签名给 `caption_placement` 传一个有效值，比较新版两次运行的返回值和副作用。

[本月 AI 情报](/zh/ai/month/2026-09/)

## 读后有感

`docling_core.types.doc.document.DoclingDocument.save_as_markdown` 在 2.98.0 新增了 `caption_placement`，并给它留了默认值。我的第一条测试会沿用 2.97.2 的调用，第二条才显式传入这个值。这样能把升级本身的影响和启用新选项的影响分开。

## 思考

用 2.98.0 调用 `save_as_markdown` 时，省略 `caption_placement` 会取什么值？你准备拿哪一项结果和 2.97.2 对照？

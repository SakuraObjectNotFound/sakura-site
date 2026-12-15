---
title: "docling-core 2.72.0 · DoclingDocument.validate_tree 增加显式参数 raise_on_error"
description: "DoclingDocument.validate_tree 在 docling-core 2.72.0 明列了 raise_on_error，2.71.0 的签名没列这一项。只看包名看不出这点变化，放大到函数签名试试。"
pubDate: 2026-04-08
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-04-07", "source": "https://pypi.org/project/docling-core/2.72.0/#files", "publisher": "docling-core · PyPI"}
tags: ["AI News", "AI Tooling", "Documents, speech and images"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 2.71.0 到 2.72.0 的变化

从 2.71.0 升到 2.72.0 时，先看 `docling_core.types.doc.document.DoclingDocument.validate_tree` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 新增形参 · `raise_on_error`

## 对照发行文件

对照对象是 `docling_core-2.71.0-py3-none-any.whl` 与 `docling_core-2.72.0-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "docling_core-2.71.0-py3-none-any.whl" "docling_core.types.doc.document.DoclingDocument.validate_tree"
python inspect_ai_wheel.py "docling_core-2.72.0-py3-none-any.whl" "docling_core.types.doc.document.DoclingDocument.validate_tree"
```

[PyPI · 2.71.0 · 2026-03-30](https://pypi.org/project/docling-core/2.71.0/#files) · [PyPI · 2.72.0 · 2026-04-07](https://pypi.org/project/docling-core/2.72.0/#files)

## 在项目里做一次回归测试

保留一条在 2.71.0 下通过的 `validate_tree` 调用，原样放到 2.72.0 里跑一遍。再按新签名给 `raise_on_error` 传一个有效值，比较新版两次运行的返回值和副作用。

[本月 AI 情报](/zh/ai/month/2026-04/)

## 读后有感

`docling_core.types.doc.document.DoclingDocument.validate_tree` 在 2.72.0 新增了 `raise_on_error`，并给它留了默认值。我的第一条测试会沿用 2.71.0 的调用，第二条才显式传入这个值。这样能把升级本身的影响和启用新选项的影响分开。

## 思考

用 2.72.0 调用 `validate_tree` 时，省略 `raise_on_error` 会取什么值？你准备拿哪一项结果和 2.71.0 对照？

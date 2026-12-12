---
title: "docling-core 2.104.0 · common.is_safe_hyperlink 的新定义"
description: "逐项比对 docling-core 2.103.1 与 2.104.0 的 Python 源文件，本次记录定位到 common.is_safe_hyperlink。可以用两份原始 wheel 核对定义的位置与参数。"
pubDate: 2026-10-23
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-10-22", "source": "https://pypi.org/project/docling-core/2.104.0/#files", "publisher": "docling-core · PyPI"}
tags: ["AI News", "AI Tooling", "Documents, speech and images"]
featured: false
draft: false
---

## 发行包里改了什么

在扫描到的源码中，`docling_core.transforms.serializer.common.is_safe_hyperlink` 的定义出现于 2.104.0，另一份 wheel 中同一路径没有对应定义。

显式形参：`uri`

其中没有默认值的形参为 `uri`.

## 如何复核

对照对象是 `docling_core-2.103.1-py3-none-any.whl` 与 `docling_core-2.104.0-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

从两个版本的文件页取得上述 wheel，把[只读检查脚本](/labs/inspect_ai_wheel.py)放到同一目录，在 Python 3.10 或更高版本运行下面两行。脚本直接读取压缩包。

```shell
python inspect_ai_wheel.py "docling_core-2.103.1-py3-none-any.whl" "docling_core.transforms.serializer.common.is_safe_hyperlink"
python inspect_ai_wheel.py "docling_core-2.104.0-py3-none-any.whl" "docling_core.transforms.serializer.common.is_safe_hyperlink"
```

[PyPI · 2.103.1 · 2026-10-20](https://pypi.org/project/docling-core/2.103.1/#files) · [PyPI · 2.104.0 · 2026-10-22](https://pypi.org/project/docling-core/2.104.0/#files)

## 留给应用的一项回归练习

准备一份含空字段的最小文件，留存输入字节、解析后的字段和值，再做一次写回与重读。

[本月 AI 情报](/zh/ai/month/2026-10/)

## 读后有感

我会先查应用里谁引用了 `is_safe_hyperlink`，再追到实际的导入路径。源码位置的变化有时由旧入口继续转发，单看文件清单还不足以决定怎样改调用。

## 思考

空字符串、缺失字段和显式空值会在哪一步失去区别？

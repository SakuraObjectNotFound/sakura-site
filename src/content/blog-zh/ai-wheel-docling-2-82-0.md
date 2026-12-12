---
title: "docling 2.82.0 · ManagedPdfiumPageBackend.unload 的新定义"
description: "逐项比对 docling 2.81.0 与 2.82.0 的 Python 源文件，本次记录定位到 ManagedPdfiumPageBackend.unload。可以用两份原始 wheel 核对定义的位置与参数。"
pubDate: 2026-03-26
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-03-25", "source": "https://pypi.org/project/docling/2.82.0/#files", "publisher": "docling · PyPI"}
tags: ["AI News", "AI Tooling", "Documents, speech and images"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 2.81.0 到 2.82.0 的变化

在扫描到的源码中，`docling.backend.managed_pdfium_backend.ManagedPdfiumPageBackend.unload` 的定义出现于 2.82.0，另一份 wheel 中同一路径没有对应定义。

该定义没有声明除实例或类以外的具名参数。

## 对照发行文件

对照对象是 `docling-2.81.0-py3-none-any.whl` 与 `docling-2.82.0-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "docling-2.81.0-py3-none-any.whl" "docling.backend.managed_pdfium_backend.ManagedPdfiumPageBackend.unload"
python inspect_ai_wheel.py "docling-2.82.0-py3-none-any.whl" "docling.backend.managed_pdfium_backend.ManagedPdfiumPageBackend.unload"
```

[PyPI · 2.81.0 · 2026-03-20](https://pypi.org/project/docling/2.81.0/#files) · [PyPI · 2.82.0 · 2026-03-25](https://pypi.org/project/docling/2.82.0/#files)

## 在项目里做一次回归测试

分别在两个版本的环境里，沿着项目实际使用的导入路径查找 `unload`。先记下两边能找到什么对象。能找到时，再核对签名，用本地样本试一次调用。

[本月 AI 情报](/zh/ai/month/2026-03/)

## 读后有感

在 2.82.0 的源码里，`docling.backend.managed_pdfium_backend.ManagedPdfiumPageBackend.unload` 是同步定义。2.81.0 的同一路径查不到它。我会用项目原有的导入语句再试一次，看看公开入口有没有把调用转到别处。

## 思考

假如项目要同时支持 2.81.0 和 2.82.0，你会在哪一步检查 `unload` 是否可用？

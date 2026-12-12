---
title: "onnx-ir 0.1.15 · AddDefaultAttributesPass.call 的新定义"
description: "逐项比对 onnx-ir 0.1.14 与 0.1.15 的 Python 源文件，本次记录定位到 AddDefaultAttributesPass.call。可以用两份原始 wheel 核对定义的位置与参数。"
pubDate: 2026-01-22
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-01-21", "source": "https://pypi.org/project/onnx-ir/0.1.15/#files", "publisher": "onnx-ir · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 0.1.14 到 0.1.15 的变化

在扫描到的源码中，`onnx_ir.passes.common.default_attributes.AddDefaultAttributesPass.call` 的定义出现于 0.1.15，另一份 wheel 中同一路径没有对应定义。

显式形参：`model`

其中没有默认值的形参为 `model`。

## 对照发行文件

对照对象是 `onnx_ir-0.1.14-py3-none-any.whl` 与 `onnx_ir-0.1.15-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "onnx_ir-0.1.14-py3-none-any.whl" "onnx_ir.passes.common.default_attributes.AddDefaultAttributesPass.call"
python inspect_ai_wheel.py "onnx_ir-0.1.15-py3-none-any.whl" "onnx_ir.passes.common.default_attributes.AddDefaultAttributesPass.call"
```

[PyPI · 0.1.14 · 2026-01-07](https://pypi.org/project/onnx-ir/0.1.14/#files) · [PyPI · 0.1.15 · 2026-01-21](https://pypi.org/project/onnx-ir/0.1.15/#files)

[本月 AI 情报](/zh/ai/month/2026-01/)

## 读后有感

在 0.1.15 的源码里，`onnx_ir.passes.common.default_attributes.AddDefaultAttributesPass.call` 是同步定义。0.1.14 的同一路径查不到它。我会用项目原有的导入语句再试一次，看看公开入口有没有把调用转到别处。

## 思考

假如项目要同时支持 0.1.14 和 0.1.15，你会在哪一步检查 `call` 是否可用？

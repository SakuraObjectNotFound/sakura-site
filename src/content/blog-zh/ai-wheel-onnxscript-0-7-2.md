---
title: "onnxscript 0.7.2 · core.aten_mean 增加显式参数 dtype"
description: "对照 onnxscript 的 0.7.1 和 0.7.2 两份 Python 发行文件，core.aten_mean 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-09-10
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-09-09", "source": "https://pypi.org/project/onnxscript/0.7.2/#files", "publisher": "onnxscript · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 0.7.1 到 0.7.2 的变化

从 0.7.1 升到 0.7.2 时，先看 `onnxscript.function_libs.torch_lib.ops.core.aten_mean` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 新增形参 · `dtype`

## 对照发行文件

对照对象是 `onnxscript-0.7.1-py3-none-any.whl` 与 `onnxscript-0.7.2-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "onnxscript-0.7.1-py3-none-any.whl" "onnxscript.function_libs.torch_lib.ops.core.aten_mean"
python inspect_ai_wheel.py "onnxscript-0.7.2-py3-none-any.whl" "onnxscript.function_libs.torch_lib.ops.core.aten_mean"
```

[PyPI · 0.7.1 · 2026-06-29](https://pypi.org/project/onnxscript/0.7.1/#files) · [PyPI · 0.7.2 · 2026-09-09](https://pypi.org/project/onnxscript/0.7.2/#files)

[本月 AI 情报](/zh/ai/month/2026-09/)

## 读后有感

`onnxscript.function_libs.torch_lib.ops.core.aten_mean` 在 0.7.2 新增了 `dtype`，并给它留了默认值。我的第一条测试会沿用 0.7.1 的调用，第二条才显式传入这个值。这样能把升级本身的影响和启用新选项的影响分开。

## 思考

用 0.7.2 调用 `aten_mean` 时，省略 `dtype` 会取什么值？你准备拿哪一项结果和 0.7.1 对照？

---
title: "onnx-ir 1.0.0 · serde.serialize_graph_into 增加显式参数 model_ir_version"
description: "对照 onnx-ir 的 0.2.1 和 1.0.0 两份 Python 发行文件，serde.serialize_graph_into 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-08-12
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-08-11", "source": "https://pypi.org/project/onnx-ir/1.0.0/#files", "publisher": "onnx-ir · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 0.2.1 到 1.0.0 的变化

从 0.2.1 升到 1.0.0 时，先看 `onnx_ir.serde.serialize_graph_into` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 新增形参 · `model_ir_version`

## 对照发行文件

对照对象是 `onnx_ir-0.2.1-py3-none-any.whl` 与 `onnx_ir-1.0.0-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "onnx_ir-0.2.1-py3-none-any.whl" "onnx_ir.serde.serialize_graph_into"
python inspect_ai_wheel.py "onnx_ir-1.0.0-py3-none-any.whl" "onnx_ir.serde.serialize_graph_into"
```

[PyPI · 0.2.1 · 2026-04-20](https://pypi.org/project/onnx-ir/0.2.1/#files) · [PyPI · 1.0.0 · 2026-08-11](https://pypi.org/project/onnx-ir/1.0.0/#files)

## 在项目里做一次回归测试

保留一条在 0.2.1 下通过的 `serialize_graph_into` 调用，原样放到 1.0.0 里跑一遍。再按新签名给 `model_ir_version` 传一个有效值，比较新版两次运行的返回值和副作用。

[本月 AI 情报](/zh/ai/month/2026-08/)

## 读后有感

`onnx_ir.serde.serialize_graph_into` 在 1.0.0 新增了 `model_ir_version`，并给它留了默认值。我的第一条测试会沿用 0.2.1 的调用，第二条才显式传入这个值。这样能把升级本身的影响和启用新选项的影响分开。

## 思考

用 1.0.0 调用 `serialize_graph_into` 时，省略 `model_ir_version` 会取什么值？你准备拿哪一项结果和 0.2.1 对照？

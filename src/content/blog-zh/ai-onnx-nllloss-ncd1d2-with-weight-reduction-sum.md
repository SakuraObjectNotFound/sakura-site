---
title: "ONNX NegativeLogLikelihoodLoss：NCd1d2 含 权重 归约 求和"
description: "在 ONNX 22 号算子集中观察负对数似然损失。固定 test_nllloss_NCd1d2_with_weight_reduction_sum 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
pubDate: 2026-09-22
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

标签选择分数项，权重与归约决定如何合并它们。这组输入来自 ONNX 1.18.0 的节点测试。先核对原模型输出与标准张量，再只改第一个输入中的一个值。

把输入 `input` 展平后，将索引 270 处的值从 `0.9774951` 改为 `1.977495`。输出 `loss` 有 1 个位置的数值发生变化。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `input` | `float32` | `[3, 5, 6, 6]` | `0.5488135, 0.7151893, 0.6027634, 0.5448832` |
| `target` | `int64` | `[3, 6, 6]` | `1, 4, 0, 0` |
| `weight` | `float32` | `[5]` | `0.5834042, 0.9364681, 0.9407817, 0.05250817` |

模型显式指定的属性为 `{"reduction": "sum"}`。

## 运行实验
在 Python 3.13 环境中安装下面的版本，把[实验脚本](/labs/onnx_lab.py)保存为 `onnx_lab.py`，然后在同一目录运行 Python 代码。测试模型和参照张量随 ONNX 软件包安装。
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_nllloss_NCd1d2_with_weight_reduction_sum", 270)
```

## 输出结果

```text
input[flat 270]: 0.9774951 -> 1.977495
loss: [] -> []
changed = 1
first []: -34.29766 -> -35.23845
```
浮点位置按相对容差 1e-5、绝对容差 1e-6 比较，整数与布尔值逐项精确比较。若形状不同，脚本只列出前后形状。

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_nllloss_NCd1d2_with_weight_reduction_sum](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_nllloss_NCd1d2_with_weight_reduction_sum)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ONNX NegativeLogLikelihoodLoss：NCd1d2](/zh/blog/ai-onnx-nllloss-ncd1d2/)
- [2026-09 教程归档](/zh/blog/month/2026-09/)

## 读后有感
我会先在输出 `loss` 的 `[]` 设检查点。该位置从 `-34.29766` 变到 `-35.23845`，同一输出共有 1 个位置越过容差。只看张量的第一个值可能漏掉这次变化。

## 思考
保留其他输入，在 `input` 的另一个有效位置作同样改动。你预计哪些输出位置仍会变化，怎样验证这个预期？

---
title: "ONNX Flatten：默认参数 轴"
description: "在 ONNX 23 号算子集中观察展平轴。固定 test_flatten_default_axis 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
pubDate: 2026-08-08
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

资料归档日为 2026-08-08，本文首次发布于 2026-12-12。

轴决定怎样把输入维度分为输出的两组。这组输入来自 ONNX 1.18.0 的节点测试。先核对原模型输出与标准张量，再只改第一个输入中的一个值。

## 先读输入和算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `a` | `float32` | `[5, 4, 3, 2]` | `0.5488135, 0.7151893, 0.6027634, 0.5448832` |

该节点没有写入显式属性。可在下面链接的模型文件中核对节点及输入排列。

## 用同一份样本重现实验
在 Python 3.13 环境中安装下面的版本，把[实验脚本](/labs/onnx_lab.py)保存为 `onnx_lab.py`，然后在同一目录运行 Python 代码。测试模型和参照张量随 ONNX 软件包安装。
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_flatten_default_axis", 60)
```

## 观察哪些输出跟着变化

```text
a[flat 60]: 0.1589696 -> 1.15897
b: [5, 24] -> [5, 24]
changed = 1
first [2, 12]: 0.1589696 -> 1.15897
```
浮点位置按相对容差 1e-5、绝对容差 1e-6 比较，整数与布尔值逐项精确比较。若形状不同，脚本只列出前后形状。

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_flatten_default_axis](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_flatten_default_axis)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ONNX Flatten：负值 轴 4](/zh/blog/ai-onnx-flatten-negative-axis4/)
- [2026-08 教程归档](/zh/blog/month/2026-08/)

## 读后有感
我会先在输出 `b` 的 `[2, 12]` 设检查点。该位置从 `0.1589696` 变到 `1.15897`，同一输出共有 1 个位置越过容差。只看张量的第一个值可能漏掉这次变化。

## 思考
保留其他输入，在 `a` 的另一个有效位置作同样改动。你预计哪些输出位置仍会变化，怎样验证这个预期？

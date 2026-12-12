---
title: "ONNX Unique：长度 1"
description: "在 ONNX 11 号算子集中观察去重并记录索引。固定 test_unique_length_1 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
pubDate: 2026-06-28
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

一个值可能改变分组数，也可能改变反向下标和计数。这组输入来自 ONNX 1.18.0 的节点测试。先核对原模型输出与标准张量，再只改第一个输入中的一个值。

把输入 `X` 展平后，将索引 0 处的值从 `0` 改为 `1`。输出 `Y` 有 1 个位置的数值发生变化。输出 `indices` 的数值都在允许的误差范围内。输出 `inverse_indices` 的数值都在允许的误差范围内。输出 `counts` 的数值都在允许的误差范围内。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `X` | `int64` | `[1]` | `0` |

模型显式指定的属性为 `{"sorted": 1}`。

## 运行实验
在 Python 3.13 环境中安装下面的版本，把[实验脚本](/labs/onnx_lab.py)保存为 `onnx_lab.py`，然后在同一目录运行 Python 代码。测试模型和参照张量随 ONNX 软件包安装。
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_unique_length_1", 0)
```

## 输出结果

```text
X[flat 0]: 0 -> 1
Y: [1] -> [1]
changed = 1
first [0]: 0 -> 1
indices: [1] -> [1]
changed = 0
inverse_indices: [1] -> [1]
changed = 0
counts: [1] -> [1]
changed = 0
```
浮点位置按相对容差 1e-5、绝对容差 1e-6 比较，整数与布尔值逐项精确比较。若形状不同，脚本只列出前后形状。

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_unique_length_1](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_unique_length_1)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ONNX Unique：排序 含 负轴](/zh/blog/ai-onnx-unique-sorted-with-negative-axis/)
- [2026-06 教程归档](/zh/blog/month/2026-06/)

## 读后有感
我会先在输出 `Y` 的 `[0]` 设检查点。该位置从 `0` 变到 `1`，同一输出共有 1 个位置越过容差。只看张量的第一个值可能漏掉这次变化。

## 思考
这个输入只有一个位置。若保持类型和形状、改用另一个有效取值，哪一种输出最值得先检查？

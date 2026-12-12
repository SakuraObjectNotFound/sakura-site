---
title: "ONNX Unique：排序 含 轴 3 维"
description: "在 ONNX 11 号算子集中观察去重并记录索引。固定 test_unique_sorted_with_axis_3d 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
pubDate: 2026-02-09
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

一个值可能改变分组数，也可能改变反向下标和计数。这组输入来自 ONNX 1.18.0 的节点测试。先核对原模型输出与标准张量，再只改第一个输入中的一个值。

把输入 `X` 展平后，将索引 8 处的值从 `1` 改为 `2`。输出 `Y` 有 1 个位置的数值发生变化。输出 `indices` 的数值都在允许的误差范围内。输出 `inverse_indices` 的数值都在允许的误差范围内。输出 `counts` 的数值都在允许的误差范围内。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `X` | `float32` | `[2, 4, 2]` | `1, 1, 0, 1` |

模型显式指定的属性为 `{"axis": 1, "sorted": 1}`。

## 运行实验
在 Python 3.13 环境中安装下面的版本，把[实验脚本](/labs/onnx_lab.py)保存为 `onnx_lab.py`，然后在同一目录运行 Python 代码。测试模型和参照张量随 ONNX 软件包安装。
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_unique_sorted_with_axis_3d", 8)
```

## 输出结果

```text
X[flat 8]: 1 -> 2
Y: [2, 3, 2] -> [2, 3, 2]
changed = 1
first [1, 1, 0]: 1 -> 2
indices: [3] -> [3]
changed = 0
inverse_indices: [4] -> [4]
changed = 0
counts: [3] -> [3]
changed = 0
```
浮点位置按相对容差 1e-5、绝对容差 1e-6 比较，整数与布尔值逐项精确比较。若形状不同，脚本只列出前后形状。

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_unique_sorted_with_axis_3d](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_unique_sorted_with_axis_3d)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ONNX Unique：排序 含 轴](/zh/blog/ai-onnx-unique-sorted-with-axis/)
- [2026-02 教程归档](/zh/blog/month/2026-02/)

## 读后有感
我会先在输出 `Y` 的 `[1, 1, 0]` 设检查点。该位置从 `1` 变到 `2`，同一输出共有 1 个位置越过容差。只看张量的第一个值可能漏掉这次变化。

## 思考
保留其他输入，在 `X` 的另一个有效位置作同样改动。你预计哪些输出位置仍会变化，怎样验证这个预期？

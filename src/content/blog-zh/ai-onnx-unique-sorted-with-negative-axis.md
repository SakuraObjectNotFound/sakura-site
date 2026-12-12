---
title: "ONNX Unique：排序 含 负轴"
description: "在 ONNX 11 号算子集中观察去重并记录索引。固定 test_unique_sorted_with_negative_axis 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
pubDate: 2026-03-10
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

资料归档日为 2026-03-10，本文首次发布于 2026-12-12。

一个值可能改变分组数，也可能改变反向下标和计数。这组输入来自 ONNX 1.18.0 的节点测试。先核对原模型输出与标准张量，再只改第一个输入中的一个值。

## 先读输入和算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `X` | `float32` | `[3, 3]` | `1, 0, 0, 1` |

模型显式指定的属性为 `{"axis": -1, "sorted": 1}`。

## 用同一份样本重现实验
在 Python 3.13 环境中安装下面的版本，把[实验脚本](/labs/onnx_lab.py)保存为 `onnx_lab.py`，然后在同一目录运行 Python 代码。测试模型和参照张量随 ONNX 软件包安装。
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_unique_sorted_with_negative_axis", 4)
```

## 观察哪些输出跟着变化

```text
X[flat 4]: 0 -> 1
Y: [3, 2] -> [3, 3]
indices: [2] -> [3]
inverse_indices: [3] -> [3]
changed = 2
first [0]: 1 -> 2
counts: [2] -> [3]
```
浮点位置按相对容差 1e-5、绝对容差 1e-6 比较，整数与布尔值逐项精确比较。若形状不同，脚本只列出前后形状。

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_unique_sorted_with_negative_axis](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_unique_sorted_with_negative_axis)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ONNX Unique：排序 含 轴 3 维](/zh/blog/ai-onnx-unique-sorted-with-axis-3d/)
- [2026-03 教程归档](/zh/blog/month/2026-03/)

## 读后有感
输出 `Y` 从 `[3, 2]` 变成 `[3, 3]`。调用方需要先重新核对形状，再决定怎样比较对应元素。

## 思考
保留其他输入，在 `X` 的另一个有效位置作同样改动。你预计哪些输出位置仍会变化，怎样验证这个预期？

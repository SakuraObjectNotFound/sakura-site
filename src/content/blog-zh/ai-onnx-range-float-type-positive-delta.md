---
title: "ONNX Range：浮点 类型 正值 增量"
description: "在 ONNX 11 号算子集中观察创建等步长序列。固定 test_range_float_type_positive_delta 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
pubDate: 2026-07-24
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

改动边界可以同时改变长度和序列内容。这组输入来自 ONNX 1.18.0 的节点测试。先核对原模型输出与标准张量，再只改第一个输入中的一个值。

把输入 `start` 展平后，将索引 0 处的值从 `1` 改为 `2`。输出 `output` 有 2 个位置的数值发生变化。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `start` | `float32` | `[]` | `1` |
| `limit` | `float32` | `[]` | `5` |
| `delta` | `float32` | `[]` | `2` |

该节点没有写入显式属性。可在下面链接的模型文件中核对节点及输入排列。

## 运行实验
在 Python 3.13 环境中安装下面的版本，把[实验脚本](/labs/onnx_lab.py)保存为 `onnx_lab.py`，然后在同一目录运行 Python 代码。测试模型和参照张量随 ONNX 软件包安装。
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_range_float_type_positive_delta", 0)
```

## 输出结果

```text
start[flat 0]: 1 -> 2
output: [2] -> [2]
changed = 2
first [0]: 1 -> 2
```
浮点位置按相对容差 1e-5、绝对容差 1e-6 比较，整数与布尔值逐项精确比较。若形状不同，脚本只列出前后形状。

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_range_float_type_positive_delta](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_range_float_type_positive_delta)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ONNX Range：int32 类型 负步长](/zh/blog/ai-onnx-range-int32-type-negative-delta/)
- [2026-07 教程归档](/zh/blog/month/2026-07/)

## 读后有感
我会先在输出 `output` 的 `[0]` 设检查点。该位置从 `1` 变到 `2`，同一输出共有 2 个位置越过容差。只看张量的第一个值可能漏掉这次变化。

## 思考
这个输入只有一个位置。若保持类型和形状、改用另一个有效取值，哪一种输出最值得先检查？

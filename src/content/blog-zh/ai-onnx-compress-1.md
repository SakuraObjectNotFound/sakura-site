---
title: "ONNX Compress：1"
description: "先猜变化会传多远。揭晓答案，输出只动了一处。在 ONNX Compress 的 test_compress_1 样例里，input 展平后下标 3 处的值从 4 改为 5，其余输入不动。"
pubDate: 2026-07-05
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

条件向量决定哪些值留下，也决定后续位置是否前移。

把输入 `input` 展平后，将索引 3 处的值从 `4` 改为 `5`。输出 `output` 有 1 个位置的数值发生变化。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `input` | `float32` | `[3, 2]` | `1, 2, 3, 4` |
| `condition` | `bool` | `[2]` | `False, True` |

模型显式指定的属性为 `{"axis": 1}`。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_compress_1", 3)
```

## 输出结果

```text
input[flat 3]: 4 -> 5
output: [3, 1] -> [3, 1]
changed = 1
first [1, 0]: 4 -> 5
```

## 换一个输入位置

```python
probe("test_compress_1", 0)
```

```text
input[flat 0]: 1 -> 2
output: [3, 1] -> [3, 1]
changed = 0
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_compress_1](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_compress_1)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ONNX Compress：负轴](/zh/blog/ai-onnx-compress-negative-axis/)
- [2026-07 教程归档](/zh/blog/month/2026-07/)

## 读后有感

每次都重新加载 `Compress` 的原始输入。改 `input` 的展平索引 3（`4` 到 `5`），`output` 有 1 项变化。改索引 0（`1` 到 `2`），没有一项变化。输入位置和该处的取值都可能影响输出，还得做一组对照，才能分清哪个因素影响更大。

对照 [`test_compress_negative_axis`](/zh/blog/ai-onnx-compress-negative-axis/) 时，我会先核对 `axis`。本例中这一项为 `1`，对照例中为 `-1`。把两次运行的输出形状和数值分开比较，才看得出这个选项在哪一步起作用。

## 思考

在 `test_compress_1` 中，若把索引 3 和 0 的初始值设成相同再各跑一次，输出的变化数量会跟着数值走，还是跟着位置走？

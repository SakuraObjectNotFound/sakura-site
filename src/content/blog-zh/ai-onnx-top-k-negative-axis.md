---
title: "ONNX TopK：负轴"
description: "在 ONNX TopK 的 test_top_k_negative_axis 样例里，x 展平后下标 6 处的值从 6 改为 7，其余输入不动。一颗石子落下去，输出里数到了 3 处涟漪。"
pubDate: 2026-03-08
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

同时看分数和下标，尤其是并列分数。

把输入 `x` 展平后，将索引 6 处的值从 `6` 改为 `7`。输出 `values` 有 1 个位置的数值发生变化。输出 `indices` 有 2 个位置的数值发生变化。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `x` | `float32` | `[3, 4]` | `0, 1, 2, 3` |
| `k` | `int64` | `[1]` | `3` |

模型显式指定的属性为 `{"axis": -1}`。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_top_k_negative_axis", 6)
```

## 输出结果

```text
x[flat 6]: 6 -> 7
values: [3, 3] -> [3, 3]
changed = 1
first [1, 1]: 6 -> 7
indices: [3, 3] -> [3, 3]
changed = 2
first [1, 0]: 3 -> 2
```

## 换一个输入位置

```python
probe("test_top_k_negative_axis", 0)
```

```text
x[flat 0]: 0 -> 1
values: [3, 3] -> [3, 3]
changed = 0
indices: [3, 3] -> [3, 3]
changed = 1
first [0, 2]: 1 -> 0
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_top_k_negative_axis](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_top_k_negative_axis)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ONNX TopK：选择前 K 项的单点扰动](/zh/blog/ai-onnx-top-k/)
- [2026-03 教程归档](/zh/blog/month/2026-03/)

## 读后有感

每次都重新加载 `TopK` 的原始输入。改 `x` 的展平索引 6（`6` 到 `7`），`indices` 有 2 项变化。改索引 0（`0` 到 `1`），变化的有 1 项。输入位置和该处的取值都可能影响输出，还得做一组对照，才能分清哪个因素影响更大。

对照 [`test_top_k`](/zh/blog/ai-onnx-top-k/) 时，我会先核对 `axis`。本例中这一项为 `-1`，对照例中为 `1`。把两次运行的输出形状和数值分开比较，才看得出这个选项在哪一步起作用。

## 思考

在 `test_top_k_negative_axis` 中，若把索引 6 和 0 的初始值设成相同再各跑一次，输出的变化数量会跟着数值走，还是跟着位置走？

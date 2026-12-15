---
title: "ONNX TopK：并列值 2 维"
description: "找不同有点费眼睛，这一轮输出共变了 4 处。在 ONNX TopK 的 test_top_k_same_values_2d 样例里，x 展平后下标 6 处的值从 1 改为 2，其余输入不动。"
pubDate: 2026-05-28
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

同时看分数和下标，尤其是并列分数。

把输入 `x` 展平后，将索引 6 处的值从 `1` 改为 `2`。输出 `values` 有 1 个位置的数值发生变化。输出 `indices` 有 3 个位置的数值发生变化。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `x` | `int64` | `[3, 4]` | `0, 0, 0, 0` |
| `k` | `int64` | `[1]` | `3` |

模型显式指定的属性为 `{"axis": 1}`。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_top_k_same_values_2d", 6)
```

## 输出结果

```text
x[flat 6]: 1 -> 2
values: [3, 3] -> [3, 3]
changed = 1
first [1, 0]: 1 -> 2
indices: [3, 3] -> [3, 3]
changed = 3
first [1, 0]: 0 -> 2
```

## 换一个输入位置

```python
probe("test_top_k_same_values_2d", 0)
```

```text
x[flat 0]: 0 -> 1
values: [3, 3] -> [3, 3]
changed = 1
first [0, 0]: 0 -> 1
indices: [3, 3] -> [3, 3]
changed = 0
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_top_k_same_values_2d](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_top_k_same_values_2d)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ONNX TopK：并列值](/zh/blog/ai-onnx-top-k-same-values/)
- [2026-05 教程归档](/zh/blog/month/2026-05/)

## 读后有感

每次都重新加载 `TopK` 的原始输入。改 `x` 的展平索引 6（`1` 到 `2`），`indices` 有 3 项变化。改索引 0（`0` 到 `1`），没有一项变化。输入位置和该处的取值都可能影响输出，还得做一组对照，才能分清哪个因素影响更大。

## 思考

在 `test_top_k_same_values_2d` 中，若把索引 6 和 0 的初始值设成相同再各跑一次，输出的变化数量会跟着数值走，还是跟着位置走？

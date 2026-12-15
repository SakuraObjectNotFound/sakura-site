---
title: "ONNX Gather：0"
description: "在 ONNX Gather 的 test_gather_0 样例里，data 展平后下标 60 处的值从 -0.6724604 改为 0.3275396，其余输入不动。输出集体保密，容差之外找不到一条线索。"
pubDate: 2026-11-10
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

只有索引列表引用某个输入位置时，其变化才有机会到达输出。

把输入 `data` 展平后，将索引 60 处的值从 `-0.6724604` 改为 `0.3275396`。输出 `y` 的数值都在允许的误差范围内。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `data` | `float32` | `[5, 4, 3, 2]` | `1.764052, 0.4001572, 0.978738, 2.240893` |
| `indices` | `int64` | `[3]` | `0, 1, 3` |

模型显式指定的属性为 `{"axis": 0}`。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_gather_0", 60)
```

## 输出结果

```text
data[flat 60]: -0.6724604 -> 0.3275396
y: [3, 4, 3, 2] -> [3, 4, 3, 2]
changed = 0
```

## 换一个输入位置

```python
probe("test_gather_0", 0)
```

```text
data[flat 0]: 1.764052 -> 2.764052
y: [3, 4, 3, 2] -> [3, 4, 3, 2]
changed = 1
first [0, 0, 0, 0]: 1.764052 -> 2.764052
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_gather_0](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_gather_0)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ONNX Gather：2 维 索引](/zh/blog/ai-onnx-gather-2d-indices/)
- [2026-11 教程归档](/zh/blog/month/2026-11/)

## 读后有感

每次都重新加载 `Gather` 的原始输入。改 `data` 的展平索引 60（`-0.6724604` 到 `0.3275396`），`y` 没有一项变化。改索引 0（`1.764052` 到 `2.764052`），变化的有 1 项。输入位置和该处的取值都可能影响输出，还得做一组对照，才能分清哪个因素影响更大。

对照 [`test_gather_1`](/zh/blog/ai-onnx-gather-1/) 时，我会先核对 `axis`。本例中这一项为 `0`，对照例中为 `1`。把两次运行的输出形状和数值分开比较，才看得出这个选项在哪一步起作用。

## 思考

在 `test_gather_0` 中，若把索引 60 和 0 的初始值设成相同再各跑一次，输出的变化数量会跟着数值走，还是跟着位置走？

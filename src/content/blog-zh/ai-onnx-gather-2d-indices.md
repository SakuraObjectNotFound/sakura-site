---
title: "ONNX Gather：2 维 索引"
description: "在 ONNX 13 号算子集中观察按索引取片。固定 test_gather_2d_indices 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
pubDate: 2026-03-14
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

只有索引列表引用某个输入位置时，其变化才有机会到达输出。

把输入 `data` 展平后，将索引 4 处的值从 `1.867558` 改为 `2.867558`。输出 `y` 的数值都在允许的误差范围内。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `data` | `float32` | `[3, 3]` | `1.764052, 0.4001572, 0.978738, 2.240893` |
| `indices` | `int64` | `[1, 2]` | `0, 2` |

模型显式指定的属性为 `{"axis": 1}`。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_gather_2d_indices", 4)
```

## 输出结果

```text
data[flat 4]: 1.867558 -> 2.867558
y: [3, 1, 2] -> [3, 1, 2]
changed = 0
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_gather_2d_indices](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_gather_2d_indices)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ONNX Gather：负索引](/zh/blog/ai-onnx-gather-negative-indices/)
- [2026-03 教程归档](/zh/blog/month/2026-03/)

## 读后有感
输入 `data` 的改动在输出 `y` 上没有产生超过容差的差异。我会再换一个位置或跨过一个取值边界，检验这个现象能否重现。

## 思考
这次 `y` 的 6 个值都没有超出容差。怎样用一个新的输入，区分舍入误差和算子本身屏蔽了这次变化？

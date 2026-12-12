---
title: "ONNX Gather：负索引"
description: "在 ONNX 13 号算子集中观察按索引取片。固定 test_gather_negative_indices 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
pubDate: 2026-03-07
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

只有索引列表引用某个输入位置时，其变化才有机会到达输出。

把输入 `data` 展平后，将索引 5 处的值从 `5` 改为 `6`。输出 `y` 的数值都在允许的误差范围内。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `data` | `float32` | `[10]` | `0, 1, 2, 3` |
| `indices` | `int64` | `[3]` | `0, -9, -10` |

模型显式指定的属性为 `{"axis": 0}`。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_gather_negative_indices", 5)
```

## 输出结果

```text
data[flat 5]: 5 -> 6
y: [3] -> [3]
changed = 0
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_gather_negative_indices](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_gather_negative_indices)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [2026-03 教程归档](/zh/blog/month/2026-03/)

## 读后有感
输入 `data` 的改动在输出 `y` 上没有产生超过容差的差异。我会再换一个位置或跨过一个取值边界，检验这个现象能否重现。

## 思考
这次 `y` 的 3 个值都没有超出容差。怎样用一个新的输入，区分舍入误差和算子本身屏蔽了这次变化？

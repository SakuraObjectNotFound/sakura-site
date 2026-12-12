---
title: "ONNX Max：逐元素最大值的单点扰动"
description: "在 ONNX 13 号算子集中观察逐元素最大值。固定 test_max_example 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
pubDate: 2026-02-17
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

改动尚未胜出的输入可能保持当前最大值。

把输入 `data_0` 展平后，将索引 1 处的值从 `2` 改为 `3`。输出 `result` 的数值都在允许的误差范围内。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `data_0` | `float32` | `[3]` | `3, 2, 1` |
| `data_1` | `float32` | `[3]` | `1, 4, 4` |
| `data_2` | `float32` | `[3]` | `2, 5, 3` |

该节点使用默认属性。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_max_example", 1)
```

## 输出结果

```text
data_0[flat 1]: 2 -> 3
result: [3] -> [3]
changed = 0
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_max_example](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_max_example)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ONNX Max：float32](/zh/blog/ai-onnx-max-float32/)
- [2026-02 教程归档](/zh/blog/month/2026-02/)

## 读后有感
输入 `data_0` 的改动在输出 `result` 上没有产生超过容差的差异。我会再换一个位置或跨过一个取值边界，检验这个现象能否重现。

## 思考
这次 `result` 的 3 个值都没有超出容差。怎样用一个新的输入，区分舍入误差和算子本身屏蔽了这次变化？

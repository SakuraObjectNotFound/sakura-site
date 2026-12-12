---
title: "ONNX Clip：最小值 大于 比较 最大值"
description: "在 ONNX 13 号算子集中观察数值裁剪。固定 test_clip_min_greater_than_max 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
pubDate: 2026-10-22
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

超过同一边界的多个值可以映射为相同输出。

把输入 `x` 展平后，将索引 1 处的值从 `0` 改为 `1`。输出 `y` 的数值都在允许的误差范围内。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `x` | `float32` | `[3]` | `-2, 0, 6` |
| `min` | `float32` | `[]` | `2` |
| `max` | `float32` | `[]` | `1` |

该节点使用默认属性。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_clip_min_greater_than_max", 1)
```

## 输出结果

```text
x[flat 1]: 0 -> 1
y: [3] -> [3]
changed = 0
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_clip_min_greater_than_max](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_clip_min_greater_than_max)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ONNX Clip：默认参数 边界内](/zh/blog/ai-onnx-clip-default-inbounds/)
- [2026-10 教程归档](/zh/blog/month/2026-10/)

## 读后有感
输入 `x` 的改动在输出 `y` 上没有产生超过容差的差异。我会再换一个位置或跨过一个取值边界，检验这个现象能否重现。

## 思考
这次 `y` 的 3 个值都没有超出容差。怎样用一个新的输入，区分舍入误差和算子本身屏蔽了这次变化？

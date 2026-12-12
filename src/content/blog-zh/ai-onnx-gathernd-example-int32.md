---
title: "ONNX GatherND：int32"
description: "在 ONNX 13 号算子集中观察多维坐标取值。固定 test_gathernd_example_int32 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
pubDate: 2026-05-24
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

每组下标的长度决定复制进输出的切片范围。

把输入 `data` 展平后，将索引 2 处的值从 `2` 改为 `3`。输出 `output` 的数值都在允许的误差范围内。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `data` | `int32` | `[2, 2]` | `0, 1, 2, 3` |
| `indices` | `int64` | `[2, 2]` | `0, 0, 1, 1` |

该节点使用默认属性。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_gathernd_example_int32", 2)
```

## 输出结果

```text
data[flat 2]: 2 -> 3
output: [2] -> [2]
changed = 0
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_gathernd_example_int32](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_gathernd_example_int32)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [2026-05 教程归档](/zh/blog/month/2026-05/)

## 读后有感
输入 `data` 的改动在输出 `output` 上没有产生超过容差的差异。我会再换一个位置或跨过一个取值边界，检验这个现象能否重现。

## 思考
这次 `output` 的 2 个值都没有超出容差。怎样用一个新的输入，区分舍入误差和算子本身屏蔽了这次变化？

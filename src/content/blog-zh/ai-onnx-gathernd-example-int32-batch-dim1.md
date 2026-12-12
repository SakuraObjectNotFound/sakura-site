---
title: "ONNX GatherND：int32 批次 维度 1"
description: "在 ONNX 13 号算子集中观察多维坐标取值。固定 test_gathernd_example_int32_batch_dim1 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
pubDate: 2026-07-28
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

每组下标的长度决定复制进输出的切片范围。

把输入 `data` 展平后，将索引 4 处的值从 `4` 改为 `5`。输出 `output` 有 1 个位置的数值发生变化。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `data` | `int32` | `[2, 2, 2]` | `0, 1, 2, 3` |
| `indices` | `int64` | `[2, 1]` | `1, 0` |

模型显式指定的属性为 `{"batch_dims": 1}`。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_gathernd_example_int32_batch_dim1", 4)
```

## 输出结果

```text
data[flat 4]: 4 -> 5
output: [2, 2] -> [2, 2]
changed = 1
first [1, 0]: 4 -> 5
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_gathernd_example_int32_batch_dim1](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_gathernd_example_int32_batch_dim1)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ONNX GatherND：int32](/zh/blog/ai-onnx-gathernd-example-int32/)
- [2026-07 教程归档](/zh/blog/month/2026-07/)

## 读后有感
我会先在输出 `output` 的 `[1, 0]` 设检查点。该位置从 `4` 变到 `5`，同一输出共有 1 个位置越过容差。只看张量的第一个值可能漏掉这次变化。

## 思考
`output` 有 3 个位置保持在容差内。选其中一个与变化位置作对照，能从索引推断它们各自依赖哪些输入吗？

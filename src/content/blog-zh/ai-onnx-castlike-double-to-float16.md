---
title: "ONNX CastLike：DOUBLE 转 FLOAT16"
description: "在 ONNX 23 号算子集中观察对齐目标类型。固定 test_castlike_DOUBLE_to_FLOAT16 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
pubDate: 2026-11-16
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

第二个张量为第一个张量指定目标类型。

把输入 `input` 展平后，将索引 6 处的值从 `0.8209932` 改为 `1.820993`。输出 `output` 有 1 个位置的数值发生变化。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `input` | `float64` | `[3, 4]` | `0.1589696, 0.1103751, 0.6563296, 0.138183` |
| `like` | `float16` | `[1]` | `0.1589355` |

该节点使用默认属性。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_castlike_DOUBLE_to_FLOAT16", 6)
```

## 输出结果

```text
input[flat 6]: 0.8209932 -> 1.820993
output: [3, 4] -> [3, 4]
changed = 1
first [1, 2]: 0.8208008 -> 1.821289
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_castlike_DOUBLE_to_FLOAT16](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_castlike_DOUBLE_to_FLOAT16)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ONNX CastLike：FLOAT16 转 DOUBLE](/zh/blog/ai-onnx-castlike-float16-to-double/)
- [2026-11 教程归档](/zh/blog/month/2026-11/)

## 读后有感
我会先在输出 `output` 的 `[1, 2]` 设检查点。该位置从 `0.8208008` 变到 `1.821289`，同一输出共有 1 个位置越过容差。只看张量的第一个值可能漏掉这次变化。

## 思考
`output` 有 11 个位置保持在容差内。选其中一个与变化位置作对照，能从索引推断它们各自依赖哪些输入吗？

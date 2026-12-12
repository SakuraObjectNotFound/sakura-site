---
title: "ONNX Cast：FLOAT16 转 浮点"
description: "在 ONNX 23 号算子集中观察类型转换。固定 test_cast_FLOAT16_to_FLOAT 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
pubDate: 2026-10-10
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

将目标类型与数值一起看，留意舍入和目标能表示的范围。

把输入 `input` 展平后，将索引 6 处的值从 `0.2646484` 改为 `1.264648`。输出 `output` 有 1 个位置的数值发生变化。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `input` | `float16` | `[3, 4]` | `0.1182861, 0.6401367, 0.1433105, 0.9448242` |

模型显式指定的属性为 `{"to": 1}`。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_cast_FLOAT16_to_FLOAT", 6)
```

## 输出结果

```text
input[flat 6]: 0.2646484 -> 1.264648
output: [3, 4] -> [3, 4]
changed = 1
first [1, 2]: 0.2646484 -> 1.264648
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_cast_FLOAT16_to_FLOAT](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_cast_FLOAT16_to_FLOAT)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ONNX Cast：浮点 转 BFLOAT16](/zh/blog/ai-onnx-cast-float-to-bfloat16/)
- [2026-10 教程归档](/zh/blog/month/2026-10/)

## 读后有感
我会先在输出 `output` 的 `[1, 2]` 设检查点。该位置从 `0.2646484` 变到 `1.264648`，同一输出共有 1 个位置越过容差。只看张量的第一个值可能漏掉这次变化。

## 思考
`output` 有 11 个位置保持在容差内。选其中一个与变化位置作对照，能从索引推断它们各自依赖哪些输入吗？

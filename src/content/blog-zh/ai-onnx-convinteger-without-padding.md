---
title: "ONNX ConvInteger：不填充"
description: "在 ONNX 10 号算子集中观察整数卷积。固定 test_convinteger_without_padding 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
pubDate: 2026-09-01
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

输入与权重各自的零点会影响整数乘积的累加。

把输入 `x` 展平后，将索引 4 处的值从 `6` 改为 `7`。输出 `y` 有 4 个位置的数值发生变化。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `x` | `uint8` | `[1, 1, 3, 3]` | `2, 3, 4, 5` |
| `w` | `uint8` | `[1, 1, 2, 2]` | `1, 1, 1, 1` |
| `x_zero_point` | `uint8` | `[]` | `1` |

该节点使用默认属性。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_convinteger_without_padding", 4)
```

## 输出结果

```text
x[flat 4]: 6 -> 7
y: [1, 1, 2, 2] -> [1, 1, 2, 2]
changed = 4
first [0, 0, 0, 0]: 12 -> 13
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_convinteger_without_padding](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_convinteger_without_padding)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ONNX ConvInteger：填充](/zh/blog/ai-onnx-convinteger-with-padding/)
- [2026-09 教程归档](/zh/blog/month/2026-09/)

## 读后有感
我会先在输出 `y` 的 `[0, 0, 0, 0]` 设检查点。该位置从 `12` 变到 `13`，同一输出共有 4 个位置越过容差。只看张量的第一个值可能漏掉这次变化。

## 思考
这次 `y` 的全部 4 个值都变了。换一个输入值后，这个结论还成立吗？试着找出一个反例。

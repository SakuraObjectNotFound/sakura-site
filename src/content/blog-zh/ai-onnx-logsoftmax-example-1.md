---
title: "ONNX LogSoftmax：1"
description: "在 ONNX 13 号算子集中观察对数概率归一化。固定 test_logsoftmax_example_1 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
pubDate: 2026-05-07
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

一个分数会影响同一轴切片使用的归一化项。

把输入 `x` 展平后，将索引 1 处的值从 `0` 改为 `1`。输出 `y` 有 3 个位置的数值发生变化。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `x` | `float32` | `[1, 3]` | `-1, 0, 1` |

该节点使用默认属性。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_logsoftmax_example_1", 1)
```

## 输出结果

```text
x[flat 1]: 0 -> 1
y: [1, 3] -> [1, 3]
changed = 3
first [0, 0]: -2.407606 -> -2.758624
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_logsoftmax_example_1](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_logsoftmax_example_1)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ONNX LogSoftmax：轴 2](/zh/blog/ai-onnx-logsoftmax-axis-2/)
- [2026-05 教程归档](/zh/blog/month/2026-05/)

## 读后有感
我会先在输出 `y` 的 `[0, 0]` 设检查点。该位置从 `-2.407606` 变到 `-2.758624`，同一输出共有 3 个位置越过容差。只看张量的第一个值可能漏掉这次变化。

## 思考
这次 `y` 的全部 3 个值都变了。换一个输入值后，这个结论还成立吗？试着找出一个反例。

---
title: "ONNX Unsqueeze：三 轴组"
description: "在 ONNX 23 号算子集中观察插入单例维度。固定 test_unsqueeze_three_axes 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
pubDate: 2026-07-20
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

插入长度为一的轴会移动坐标编号，数据顺序保持不变。

把输入 `x` 展平后，将索引 30 处的值从 `0.1549474` 改为 `1.154947`。输出 `y` 有 1 个位置的数值发生变化。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `x` | `float32` | `[3, 4, 5]` | `1.764052, 0.4001572, 0.978738, 2.240893` |
| `axes` | `int64` | `[3]` | `2, 4, 5` |

该节点使用默认属性。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_unsqueeze_three_axes", 30)
```

## 输出结果

```text
x[flat 30]: 0.1549474 -> 1.154947
y: [3, 4, 1, 5, 1, 1] -> [3, 4, 1, 5, 1, 1]
changed = 1
first [1, 2, 0, 0, 0, 0]: 0.1549474 -> 1.154947
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_unsqueeze_three_axes](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_unsqueeze_three_axes)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ONNX Unsqueeze：轴 0](/zh/blog/ai-onnx-unsqueeze-axis-0/)
- [2026-07 教程归档](/zh/blog/month/2026-07/)

## 读后有感
我会先在输出 `y` 的 `[1, 2, 0, 0, 0, 0]` 设检查点。该位置从 `0.1549474` 变到 `1.154947`，同一输出共有 1 个位置越过容差。只看张量的第一个值可能漏掉这次变化。

## 思考
`y` 有 59 个位置保持在容差内。选其中一个与变化位置作对照，能从索引推断它们各自依赖哪些输入吗？

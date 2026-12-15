---
title: "ONNX LpPool：2 维 尾侧补齐"
description: "谁说一人只能带一位朋友？输出端有 2 处变化。ONNX LpPool（opset 22，test_lppool_2d_same_upper）中，x 展平后下标 1536 处的值从 -1.61936 改为 -0.61936。"
pubDate: 2026-11-04
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

池化区域决定哪些窗口包含改动位置。

把输入 `x` 展平后，将索引 1536 处的值从 `-1.61936` 改为 `-0.61936`。输出 `y` 有 2 个位置的数值发生变化。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `x` | `float32` | `[1, 3, 32, 32]` | `1.764052, 0.4001572, 0.978738, 2.240893` |

模型显式指定的属性为 `{"auto_pad": "SAME_UPPER", "kernel_shape": [2, 2], "p": 2}`。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_lppool_2d_same_upper", 1536)
```

## 输出结果

```text
x[flat 1536]: -1.61936 -> -0.61936
y: [1, 3, 32, 32] -> [1, 3, 32, 32]
changed = 2
first [0, 1, 15, 0]: 1.996657 -> 1.322089
```

## 换一个输入位置

```python
probe("test_lppool_2d_same_upper", 0)
```

```text
x[flat 0]: 1.764052 -> 2.764052
y: [1, 3, 32, 32] -> [1, 3, 32, 32]
changed = 1
first [0, 0, 0, 0]: 2.825549 -> 3.537206
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_lppool_2d_same_upper](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_lppool_2d_same_upper)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ONNX LpPool：2 维 填充](/zh/blog/ai-onnx-lppool-2d-pads/)
- [2026-11 教程归档](/zh/blog/month/2026-11/)

## 读后有感

每次都重新加载 `LpPool` 的原始输入。改 `x` 的展平索引 1536（`-1.61936` 到 `-0.61936`），`y` 有 2 项变化。改索引 0（`1.764052` 到 `2.764052`），变化的有 1 项。输入位置和该处的取值都可能影响输出，还得做一组对照，才能分清哪个因素影响更大。

对照 [`test_lppool_2d_strides`](/zh/blog/ai-onnx-lppool-2d-strides/) 时，我会先核对 `auto_pad`。本例中这一项为 `"SAME_UPPER"`，对照例省略了这一项。把两次运行的输出形状和数值分开比较，才看得出这个选项在哪一步起作用。

## 思考

在 `test_lppool_2d_same_upper` 中，若把索引 1536 和 0 的初始值设成相同再各跑一次，输出的变化数量会跟着数值走，还是跟着位置走？

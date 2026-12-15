---
title: "ONNX LpPool：2 维 步幅"
description: "ONNX LpPool（opset 22，test_lppool_2d_strides）中，x 展平后下标 1536 处的值从 -1.61936 改为 -0.61936。找不同有点费眼睛，这一轮输出共变了 2 处。"
pubDate: 2026-02-24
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

模型显式指定的属性为 `{"kernel_shape": [5, 5], "p": 2, "strides": [3, 3]}`。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_lppool_2d_strides", 1536)
```

## 输出结果

```text
x[flat 1536]: -1.61936 -> -0.61936
y: [1, 3, 10, 10] -> [1, 3, 10, 10]
changed = 2
first [0, 1, 4, 0]: 4.526786 -> 4.272362
```

## 换一个输入位置

```python
probe("test_lppool_2d_strides", 0)
```

```text
x[flat 0]: 1.764052 -> 2.764052
y: [1, 3, 10, 10] -> [1, 3, 10, 10]
changed = 1
first [0, 0, 0, 0]: 5.645143 -> 6.032888
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_lppool_2d_strides](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_lppool_2d_strides)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [2026-02 教程归档](/zh/blog/month/2026-02/)

## 读后有感

每次都重新加载 `LpPool` 的原始输入。改 `x` 的展平索引 1536（`-1.61936` 到 `-0.61936`），`y` 有 2 项变化。改索引 0（`1.764052` 到 `2.764052`），变化的有 1 项。输入位置和该处的取值都可能影响输出，还得做一组对照，才能分清哪个因素影响更大。

对照 [`test_lppool_2d_default`](/zh/blog/ai-onnx-lppool-2d-default/) 时，我会先核对 `kernel_shape`。本例中这一项为 `[5, 5]`，对照例中为 `[2, 2]`。把两次运行的输出形状和数值分开比较，才看得出这个选项在哪一步起作用。

## 思考

在 `test_lppool_2d_strides` 中，若把索引 1536 和 0 的初始值设成相同再各跑一次，输出的变化数量会跟着数值走，还是跟着位置走？

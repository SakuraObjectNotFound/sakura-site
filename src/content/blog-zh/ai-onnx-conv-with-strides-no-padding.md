---
title: "ONNX Conv：设置步幅且不填充"
description: "输入只动一格，输出却有 2 处跟着起身。ONNX Conv（opset 22，test_conv_with_strides_no_padding）中，x 展平后下标 17 处的值从 17 改为 18。"
pubDate: 2026-09-05
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

一个输入位置可能落在多个输出的感受野中。

把输入 `x` 展平后，将索引 17 处的值从 `17` 改为 `18`。输出 `y` 有 2 个位置的数值发生变化。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `x` | `float32` | `[1, 1, 7, 5]` | `0, 1, 2, 3` |
| `W` | `float32` | `[1, 1, 3, 3]` | `1, 1, 1, 1` |

模型显式指定的属性为 `{"kernel_shape": [3, 3], "pads": [0, 0, 0, 0], "strides": [2, 2]}`。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_conv_with_strides_no_padding", 17)
```

## 输出结果

```text
x[flat 17]: 17 -> 18
y: [1, 1, 3, 2] -> [1, 1, 3, 2]
changed = 2
first [0, 0, 1, 0]: 144 -> 145
```

## 换一个输入位置

```python
probe("test_conv_with_strides_no_padding", 0)
```

```text
x[flat 0]: 0 -> 1
y: [1, 1, 3, 2] -> [1, 1, 3, 2]
changed = 1
first [0, 0, 0, 0]: 54 -> 55
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_conv_with_strides_no_padding](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_conv_with_strides_no_padding)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ONNX Conv：含 步幅 填充](/zh/blog/ai-onnx-conv-with-strides-padding/)
- [2026-09 教程归档](/zh/blog/month/2026-09/)

## 读后有感

每次都重新加载 `Conv` 的原始输入。改 `x` 的展平索引 17（`17` 到 `18`），`y` 有 2 项变化。改索引 0（`0` 到 `1`），变化的有 1 项。输入位置和该处的取值都可能影响输出，还得做一组对照，才能分清哪个因素影响更大。

对照 [`test_conv_with_strides_padding`](/zh/blog/ai-onnx-conv-with-strides-padding/) 时，我会先核对 `pads`。本例中这一项为 `[0, 0, 0, 0]`，对照例中为 `[1, 1, 1, 1]`。把两次运行的输出形状和数值分开比较，才看得出这个选项在哪一步起作用。

## 思考

在 `test_conv_with_strides_no_padding` 中，若把索引 17 和 0 的初始值设成相同再各跑一次，输出的变化数量会跟着数值走，还是跟着位置走？

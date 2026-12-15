---
title: "ONNX Conv：基础输入 卷积 不填充"
description: "找不同有点费眼睛，这一轮输出共变了 9 处。ONNX Conv（opset 22，test_basic_conv_without_padding）中，x 展平后下标 12 处的值从 12 改为 13。"
pubDate: 2026-12-04
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

一个输入位置可能落在多个输出的感受野中。

把输入 `x` 展平后，将索引 12 处的值从 `12` 改为 `13`。输出 `y` 有 9 个位置的数值发生变化。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `x` | `float32` | `[1, 1, 5, 5]` | `0, 1, 2, 3` |
| `W` | `float32` | `[1, 1, 3, 3]` | `1, 1, 1, 1` |

模型显式指定的属性为 `{"kernel_shape": [3, 3], "pads": [0, 0, 0, 0]}`。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_basic_conv_without_padding", 12)
```

## 输出结果

```text
x[flat 12]: 12 -> 13
y: [1, 1, 3, 3] -> [1, 1, 3, 3]
changed = 9
first [0, 0, 0, 0]: 54 -> 55
```

## 换一个输入位置

```python
probe("test_basic_conv_without_padding", 0)
```

```text
x[flat 0]: 0 -> 1
y: [1, 1, 3, 3] -> [1, 1, 3, 3]
changed = 1
first [0, 0, 0, 0]: 54 -> 55
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_basic_conv_without_padding](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_basic_conv_without_padding)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ONNX Conv：含 步幅 与 非对称 填充](/zh/blog/ai-onnx-conv-with-strides-and-asymmetric-padding/)
- [2026-12 教程归档](/zh/blog/month/2026-12/)

## 读后有感

每次都重新加载 `Conv` 的原始输入。改 `x` 的展平索引 12（`12` 到 `13`），`y` 有 9 项变化。改索引 0（`0` 到 `1`），变化的有 1 项。输入位置和该处的取值都可能影响输出，还得做一组对照，才能分清哪个因素影响更大。

## 思考

在 `test_basic_conv_without_padding` 中，若把索引 12 和 0 的初始值设成相同再各跑一次，输出的变化数量会跟着数值走，还是跟着位置走？

---
title: "ONNX DeformConv：基础输入 可变形 卷积 填充"
description: "ONNX DeformConv（opset 22，test_basic_deform_conv_with_padding）中，X 展平后下标 4 处的值从 4 改为 5。谁说一人只能带一位朋友？输出端有 4 处变化。"
pubDate: 2026-04-23
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

学到的偏移量会改变卷积核读入的位置。

把输入 `X` 展平后，将索引 4 处的值从 `4` 改为 `5`。输出 `Y_with_padding` 有 4 个位置的数值发生变化。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `X` | `float32` | `[1, 1, 3, 3]` | `0, 1, 2, 3` |
| `W` | `float32` | `[1, 1, 2, 2]` | `1, 1, 1, 1` |
| `offset_with_padding` | `float32` | `[1, 8, 4, 4]` | `0.5, 0, 0, 0` |

模型显式指定的属性为 `{"kernel_shape": [2, 2], "pads": [1, 1, 1, 1]}`。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_basic_deform_conv_with_padding", 4)
```

## 输出结果

```text
X[flat 4]: 4 -> 5
Y_with_padding: [1, 1, 4, 4] -> [1, 1, 4, 4]
changed = 4
first [0, 0, 1, 1]: 8 -> 9
```

## 换一个输入位置

```python
probe("test_basic_deform_conv_with_padding", 0)
```

```text
X[flat 0]: 0 -> 1
Y_with_padding: [1, 1, 4, 4] -> [1, 1, 4, 4]
changed = 4
first [0, 0, 0, 0]: 0 -> 1
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_basic_deform_conv_with_padding](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_basic_deform_conv_with_padding)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ONNX DeformConv：基础输入 可变形 卷积 不填充](/zh/blog/ai-onnx-basic-deform-conv-without-padding/)
- [2026-04 教程归档](/zh/blog/month/2026-04/)

## 读后有感

在 `DeformConv` 中分别改动 `X` 的展平索引 4 和 0，`Y_with_padding` 各有 4 项变化，最先报告的坐标分别是 `[0, 0, 1, 1]` 和 `[0, 0, 0, 0]`。我会把脚本里的 `positions` 完整打印出来，求两个索引集合的交集，看看哪些输出同时受这两处输入影响。

## 思考

在 `test_basic_deform_conv_with_padding` 里，若只记录 `first`，能判断这两组各 4 个位置有多少处重叠吗？还需要保存哪些索引？

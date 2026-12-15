---
title: "ONNX DeformConv：基础输入 可变形 卷积 不填充"
description: "这次有连锁反应，4 个输出位置的差异越过了容差。在 ONNX DeformConv 的 test_basic_deform_conv_without_padding 样例里，X 展平后下标 4 处的值从 4 改为 5，其余输入不动。"
pubDate: 2026-04-08
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

学到的偏移量会改变卷积核读入的位置。

把输入 `X` 展平后，将索引 4 处的值从 `4` 改为 `5`。输出 `Y_without_padding` 有 4 个位置的数值发生变化。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `X` | `float32` | `[1, 1, 3, 3]` | `0, 1, 2, 3` |
| `W` | `float32` | `[1, 1, 2, 2]` | `1, 1, 1, 1` |
| `offset_without_padding` | `float32` | `[1, 8, 2, 2]` | `0.5, 0, 0, 0` |

模型显式指定的属性为 `{"kernel_shape": [2, 2], "pads": [0, 0, 0, 0]}`。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_basic_deform_conv_without_padding", 4)
```

## 输出结果

```text
X[flat 4]: 4 -> 5
Y_without_padding: [1, 1, 2, 2] -> [1, 1, 2, 2]
changed = 4
first [0, 0, 0, 0]: 9.5 -> 10.5
```

## 换一个输入位置

```python
probe("test_basic_deform_conv_without_padding", 0)
```

```text
X[flat 0]: 0 -> 1
Y_without_padding: [1, 1, 2, 2] -> [1, 1, 2, 2]
changed = 1
first [0, 0, 0, 0]: 9.5 -> 10
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_basic_deform_conv_without_padding](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_basic_deform_conv_without_padding)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [2026-04 教程归档](/zh/blog/month/2026-04/)

## 读后有感

每次都重新加载 `DeformConv` 的原始输入。改 `X` 的展平索引 4（`4` 到 `5`），`Y_without_padding` 有 4 项变化。改索引 0（`0` 到 `1`），变化的有 1 项。输入位置和该处的取值都可能影响输出，还得做一组对照，才能分清哪个因素影响更大。

## 思考

在 `test_basic_deform_conv_without_padding` 中，若把索引 4 和 0 的初始值设成相同再各跑一次，输出的变化数量会跟着数值走，还是跟着位置走？

---
title: "ONNX Col2Im：填充"
description: "只有一个位置的变化超过了容差。猜猜在哪儿？ONNX Col2Im（opset 18，test_col2im_pads）中，input 展平后下标 37 处的值从 38 改为 39。"
pubDate: 2026-08-25
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

相邻块重叠时，可以向同一个输出像素作贡献。

把输入 `input` 展平后，将索引 37 处的值从 `38` 改为 `39`。输出 `output` 有 1 个位置的数值发生变化。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `input` | `float32` | `[1, 5, 15]` | `1, 6, 11, 16` |
| `image_shape` | `int64` | `[2]` | `5, 5` |
| `block_shape` | `int64` | `[2]` | `1, 5` |

模型显式指定的属性为 `{"pads": [0, 1, 0, 1]}`。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_col2im_pads", 37)
```

## 输出结果

```text
input[flat 37]: 38 -> 39
output: [1, 1, 5, 5] -> [1, 1, 5, 5]
changed = 1
first [0, 0, 2, 2]: 114 -> 115
```

## 换一个输入位置

```python
probe("test_col2im_pads", 0)
```

```text
input[flat 0]: 1 -> 2
output: [1, 1, 5, 5] -> [1, 1, 5, 5]
changed = 0
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_col2im_pads](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_col2im_pads)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ONNX Col2Im：膨胀率](/zh/blog/ai-onnx-col2im-dilations/)
- [2026-08 教程归档](/zh/blog/month/2026-08/)

## 读后有感

每次都重新加载 `Col2Im` 的原始输入。改 `input` 的展平索引 37（`38` 到 `39`），`output` 有 1 项变化。改索引 0（`1` 到 `2`），没有一项变化。输入位置和该处的取值都可能影响输出，还得做一组对照，才能分清哪个因素影响更大。

## 思考

在 `test_col2im_pads` 中，若把索引 37 和 0 的初始值设成相同再各跑一次，输出的变化数量会跟着数值走，还是跟着位置走？

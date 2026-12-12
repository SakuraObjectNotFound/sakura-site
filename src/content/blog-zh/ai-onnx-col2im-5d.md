---
title: "ONNX Col2Im：5 维"
description: "在 ONNX 18 号算子集中观察将列块还原到图像。固定 test_col2im_5d 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
pubDate: 2026-11-12
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

相邻块重叠时，可以向同一个输出像素作贡献。

把输入 `input` 展平后，将索引 60 处的值从 `61` 改为 `62`。输出 `output` 有 1 个位置的数值发生变化。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `input` | `float32` | `[1, 10, 12]` | `1, 6, 11, 16` |
| `image_shape` | `int64` | `[3]` | `3, 4, 5` |
| `block_shape` | `int64` | `[3]` | `1, 1, 5` |

该节点使用默认属性。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_col2im_5d", 60)
```

## 输出结果

```text
input[flat 60]: 61 -> 62
output: [1, 2, 3, 4, 5] -> [1, 2, 3, 4, 5]
changed = 1
first [0, 1, 0, 0, 0]: 61 -> 62
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_col2im_5d](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_col2im_5d)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ONNX Col2Im：步幅](/zh/blog/ai-onnx-col2im-strides/)
- [2026-11 教程归档](/zh/blog/month/2026-11/)

## 读后有感
我会先在输出 `output` 的 `[0, 1, 0, 0, 0]` 设检查点。该位置从 `61` 变到 `62`，同一输出共有 1 个位置越过容差。只看张量的第一个值可能漏掉这次变化。

## 思考
`output` 有 119 个位置保持在容差内。选其中一个与变化位置作对照，能从索引推断它们各自依赖哪些输入吗？

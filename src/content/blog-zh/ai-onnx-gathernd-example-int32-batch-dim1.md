---
title: "ONNX GatherND：int32 批次 维度 1"
description: "ONNX GatherND（opset 13，test_gathernd_example_int32_batch_dim1）中，data 展平后下标 4 处的值从 4 改为 5。满场输出，只有一处举手说数值变了。"
pubDate: 2026-07-28
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

每组下标的长度决定复制进输出的切片范围。

把输入 `data` 展平后，将索引 4 处的值从 `4` 改为 `5`。输出 `output` 有 1 个位置的数值发生变化。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `data` | `int32` | `[2, 2, 2]` | `0, 1, 2, 3` |
| `indices` | `int64` | `[2, 1]` | `1, 0` |

模型显式指定的属性为 `{"batch_dims": 1}`。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_gathernd_example_int32_batch_dim1", 4)
```

## 输出结果

```text
data[flat 4]: 4 -> 5
output: [2, 2] -> [2, 2]
changed = 1
first [1, 0]: 4 -> 5
```

## 换一个输入位置

```python
probe("test_gathernd_example_int32_batch_dim1", 0)
```

```text
data[flat 0]: 0 -> 1
output: [2, 2] -> [2, 2]
changed = 0
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_gathernd_example_int32_batch_dim1](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_gathernd_example_int32_batch_dim1)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ONNX GatherND：int32](/zh/blog/ai-onnx-gathernd-example-int32/)
- [2026-07 教程归档](/zh/blog/month/2026-07/)

## 读后有感

每次都重新加载 `GatherND` 的原始输入。改 `data` 的展平索引 4（`4` 到 `5`），`output` 有 1 项变化。改索引 0（`0` 到 `1`），没有一项变化。输入位置和该处的取值都可能影响输出，还得做一组对照，才能分清哪个因素影响更大。

对照 [`test_gathernd_example_float32`](/zh/blog/ai-onnx-gathernd-example-float32/) 时，我会先核对 `batch_dims`。本例中这一项为 `1`，对照例省略了这一项。把两次运行的输出形状和数值分开比较，才看得出这个选项在哪一步起作用。

## 思考

在 `test_gathernd_example_int32_batch_dim1` 中，若把索引 4 和 0 的初始值设成相同再各跑一次，输出的变化数量会跟着数值走，还是跟着位置走？

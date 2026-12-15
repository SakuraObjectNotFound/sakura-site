---
title: "ONNX ReduceMax：按默认轴归约并保留维度"
description: "输出集体保密，容差之外找不到一条线索。ONNX ReduceMax（opset 18，test_reduce_max_default_axes_keepdim_example）中，data 展平后下标 6 处的值从 40 改为 41。"
pubDate: 2026-12-03
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

修改非最大项时，归约结果可能不变。

把输入 `data` 展平后，将索引 6 处的值从 `40` 改为 `41`。输出 `reduced` 的数值都在允许的误差范围内。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `data` | `float32` | `[3, 2, 2]` | `5, 1, 20, 2` |

模型显式指定的属性为 `{"keepdims": 1}`。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_reduce_max_default_axes_keepdim_example", 6)
```

## 输出结果

```text
data[flat 6]: 40 -> 41
reduced: [1, 1, 1] -> [1, 1, 1]
changed = 0
```

## 换一个输入位置

```python
probe("test_reduce_max_default_axes_keepdim_example", 0)
```

```text
data[flat 0]: 5 -> 6
reduced: [1, 1, 1] -> [1, 1, 1]
changed = 0
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_reduce_max_default_axes_keepdim_example](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_reduce_max_default_axes_keepdim_example)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ONNX ReduceMax：bool 输入](/zh/blog/ai-onnx-reduce-max-bool-inputs/)
- [2026-12 教程归档](/zh/blog/month/2026-12/)

## 读后有感

在 `ReduceMax` 中，一次把 `40` 改成 `41`，另一次把 `5` 改成 `6`，`reduced` 都没有出现超出容差的差异。样本只覆盖了索引 6 和 0 的这两次改动。我会先保留改动前后的输入值，再找一个能让输出改变的例子。

## 思考

读一遍 `test_reduce_max_default_axes_keepdim_example` 的输入表。想让 `reduced` 至少有一处可见变化，你会先改哪个值？为什么？

---
title: "ONNX Clip：下界大于上界时怎样裁剪"
description: "ONNX Clip（opset 13，test_clip_min_greater_than_max）中，x 展平后下标 1 处的值从 0 改为 1。先别怀疑没按保存，差异确实全在容差以内。"
pubDate: 2026-10-22
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

超过同一边界的多个值可以映射为相同输出。

把输入 `x` 展平后，将索引 1 处的值从 `0` 改为 `1`。输出 `y` 的数值都在允许的误差范围内。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `x` | `float32` | `[3]` | `-2, 0, 6` |
| `min` | `float32` | `[]` | `2` |
| `max` | `float32` | `[]` | `1` |

该节点使用默认属性。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_clip_min_greater_than_max", 1)
```

## 输出结果

```text
x[flat 1]: 0 -> 1
y: [3] -> [3]
changed = 0
```

## 换一个输入位置

```python
probe("test_clip_min_greater_than_max", 0)
```

```text
x[flat 0]: -2 -> -1
y: [3] -> [3]
changed = 0
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_clip_min_greater_than_max](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_clip_min_greater_than_max)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ONNX Clip：默认参数 边界内](/zh/blog/ai-onnx-clip-default-inbounds/)
- [2026-10 教程归档](/zh/blog/month/2026-10/)

## 读后有感

在 `Clip` 中，一次把 `0` 改成 `1`，另一次把 `-2` 改成 `-1`，`y` 都没有出现超出容差的差异。样本只覆盖了索引 1 和 0 的这两次改动。我会先保留改动前后的输入值，再找一个能让输出改变的例子。

## 思考

读一遍 `test_clip_min_greater_than_max` 的输入表。想让 `y` 至少有一处可见变化，你会先改哪个值？为什么？

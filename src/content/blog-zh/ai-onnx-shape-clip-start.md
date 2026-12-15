---
title: "ONNX Shape：裁剪 起点"
description: "输出集体保密，容差之外找不到一条线索。ONNX Shape（opset 23，test_shape_clip_start）中，x 展平后下标 30 处的值从 0.1549474 改为 1.154947。"
pubDate: 2026-09-18
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

仅修改元素值时，返回的尺寸通常保持不变。

把输入 `x` 展平后，将索引 30 处的值从 `0.1549474` 改为 `1.154947`。输出 `y` 的数值都在允许的误差范围内。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `x` | `float32` | `[3, 4, 5]` | `1.764052, 0.4001572, 0.978738, 2.240893` |

模型显式指定的属性为 `{"start": -10}`。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_shape_clip_start", 30)
```

## 输出结果

```text
x[flat 30]: 0.1549474 -> 1.154947
y: [3] -> [3]
changed = 0
```

## 换一个输入位置

```python
probe("test_shape_clip_start", 0)
```

```text
x[flat 0]: 1.764052 -> 2.764052
y: [3] -> [3]
changed = 0
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_shape_clip_start](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_shape_clip_start)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ONNX Shape：起点 1](/zh/blog/ai-onnx-shape-start-1/)
- [2026-09 教程归档](/zh/blog/month/2026-09/)

## 读后有感

在 `Shape` 中，一次把 `0.1549474` 改成 `1.154947`，另一次把 `1.764052` 改成 `2.764052`，`y` 都没有出现超出容差的差异。样本只覆盖了索引 30 和 0 的这两次改动。我会先保留改动前后的输入值，再找一个能让输出改变的例子。

对照 [`test_shape_end_1`](/zh/blog/ai-onnx-shape-end-1/) 时，我会先核对 `end`。本例省略了这一项，对照例中为 `1`。把两次运行的输出形状和数值分开比较，才看得出这个选项在哪一步起作用。

## 思考

读一遍 `test_shape_clip_start` 的输入表。想让 `y` 至少有一处可见变化，你会先改哪个值？为什么？

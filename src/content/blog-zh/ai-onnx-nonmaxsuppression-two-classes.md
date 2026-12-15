---
title: "ONNX NonMaxSuppression：二 类别"
description: "改动有凭有据，输出却没露出超过容差的破绽。在 ONNX NonMaxSuppression 的 test_nonmaxsuppression_two_classes 样例里，boxes 展平后下标 12 处的值从 0 改为 1，其余输入不动。"
pubDate: 2026-12-05
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

分数与重叠面积共同决定保留哪些候选下标。

把输入 `boxes` 展平后，将索引 12 处的值从 `0` 改为 `1`。输出 `selected_indices` 的数值都在允许的误差范围内。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `boxes` | `float32` | `[1, 6, 4]` | `0, 0, 1, 1` |
| `scores` | `float32` | `[1, 2, 6]` | `0.9, 0.75, 0.6, 0.95` |
| `max_output_boxes_per_class` | `int64` | `[1]` | `2` |
| `iou_threshold` | `float32` | `[1]` | `0.5` |
| `score_threshold` | `float32` | `[1]` | `0` |

该节点使用默认属性。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_nonmaxsuppression_two_classes", 12)
```

## 输出结果

```text
boxes[flat 12]: 0 -> 1
selected_indices: [4, 3] -> [4, 3]
changed = 0
```

## 换一个输入位置

```python
probe("test_nonmaxsuppression_two_classes", 0)
```

```text
boxes[flat 0]: 0 -> 1
selected_indices: [4, 3] -> [4, 3]
changed = 0
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_nonmaxsuppression_two_classes](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_nonmaxsuppression_two_classes)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ONNX NonMaxSuppression：相同 边界框](/zh/blog/ai-onnx-nonmaxsuppression-identical-boxes/)
- [2026-12 教程归档](/zh/blog/month/2026-12/)

## 读后有感

在 `NonMaxSuppression` 中，一次把 `0` 改成 `1`，另一次把 `0` 改成 `1`，`selected_indices` 都没有出现超出容差的差异。样本只覆盖了索引 12 和 0 的这两次改动。我会先保留改动前后的输入值，再找一个能让输出改变的例子。

## 思考

读一遍 `test_nonmaxsuppression_two_classes` 的输入表。想让 `selected_indices` 至少有一处可见变化，你会先改哪个值？为什么？

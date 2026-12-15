---
title: "ONNX NonMaxSuppression：相同 边界框"
description: "先别急着逐项找不同，连形状都变了。ONNX NonMaxSuppression 的 test_nonmaxsuppression_identical_boxes 里，boxes 展平后下标 20 处的值从 0 改为 1，输出 selected_indices 的形状从 [1, 3] 变成 [2, 3]。"
pubDate: 2026-12-03
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

分数与重叠面积共同决定保留哪些候选下标。

把输入 `boxes` 展平后，将索引 20 处的值从 `0` 改为 `1`。输出 `selected_indices` 的形状从 `[1, 3]` 变成 `[2, 3]`。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `boxes` | `float32` | `[1, 10, 4]` | `0, 0, 1, 1` |
| `scores` | `float32` | `[1, 1, 10]` | `0.9, 0.9, 0.9, 0.9` |
| `max_output_boxes_per_class` | `int64` | `[1]` | `3` |
| `iou_threshold` | `float32` | `[1]` | `0.5` |
| `score_threshold` | `float32` | `[1]` | `0` |

该节点使用默认属性。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_nonmaxsuppression_identical_boxes", 20)
```

## 输出结果

```text
boxes[flat 20]: 0 -> 1
selected_indices: [1, 3] -> [2, 3]
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_nonmaxsuppression_identical_boxes](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_nonmaxsuppression_identical_boxes)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ONNX NonMaxSuppression：抑制 按 IOU](/zh/blog/ai-onnx-nonmaxsuppression-suppress-by-iou/)
- [2026-12 教程归档](/zh/blog/month/2026-12/)

## 读后有感

输出 `selected_indices` 从 `[1, 3]` 变成 `[2, 3]`。调用方需要先重新核对形状，再决定怎样比较对应元素。

## 思考

原本相同的框里，有一个坐标从 0 改成了 1，保留结果就从一行变成两行。你会怎样用两行中的框索引找出新留下的那个框？

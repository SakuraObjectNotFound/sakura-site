---
title: "ONNX NonMaxSuppression：抑制 按 IOU 与 分数"
description: "先别急着逐项找不同，连形状都变了。ONNX NonMaxSuppression 的 test_nonmaxsuppression_suppress_by_IOU_and_scores 里，boxes 展平后下标 12 处的值从 0 改为 1，输出 selected_indices 的形状从 [2, 3] 变成 [3, 3]。"
pubDate: 2026-07-17
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

分数与重叠面积共同决定保留哪些候选下标。

把输入 `boxes` 展平后，将索引 12 处的值从 `0` 改为 `1`。输出 `selected_indices` 的形状从 `[2, 3]` 变成 `[3, 3]`。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `boxes` | `float32` | `[1, 6, 4]` | `0, 0, 1, 1` |
| `scores` | `float32` | `[1, 1, 6]` | `0.9, 0.75, 0.6, 0.95` |
| `max_output_boxes_per_class` | `int64` | `[1]` | `3` |
| `iou_threshold` | `float32` | `[1]` | `0.5` |
| `score_threshold` | `float32` | `[1]` | `0.4` |

该节点使用默认属性。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_nonmaxsuppression_suppress_by_IOU_and_scores", 12)
```

## 输出结果

```text
boxes[flat 12]: 0 -> 1
selected_indices: [2, 3] -> [3, 3]
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_nonmaxsuppression_suppress_by_IOU_and_scores](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_nonmaxsuppression_suppress_by_IOU_and_scores)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ONNX NonMaxSuppression：单个 边界框](/zh/blog/ai-onnx-nonmaxsuppression-single-box/)
- [2026-07 教程归档](/zh/blog/month/2026-07/)

## 读后有感

输出 `selected_indices` 从 `[2, 3]` 变成 `[3, 3]`。调用方需要先重新核对形状，再决定怎样比较对应元素。

## 思考

输出从两行变成三行。若只调整分数阈值，保持框与交并比阈值不变，怎样查明第三行是由哪个筛选条件决定的？

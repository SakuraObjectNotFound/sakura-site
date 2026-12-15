---
title: "ONNX TopK：取最小项"
description: "把两份输出叠起来，容差之外只亮一个点。ONNX TopK（opset 11，test_top_k_smallest）中，x 展平后下标 6 处的值从 6 改为 7。"
pubDate: 2026-09-19
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

同时看分数和下标，尤其是并列分数。

把输入 `x` 展平后，将索引 6 处的值从 `6` 改为 `7`。输出 `values` 有 1 个位置的数值发生变化。输出 `indices` 的数值都在允许的误差范围内。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `x` | `float32` | `[3, 4]` | `0, 1, 2, 3` |
| `k` | `int64` | `[1]` | `3` |

模型显式指定的属性为 `{"axis": 1, "largest": 0, "sorted": 1}`。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_top_k_smallest", 6)
```

## 输出结果

```text
x[flat 6]: 6 -> 7
values: [3, 3] -> [3, 3]
changed = 1
first [1, 2]: 6 -> 7
indices: [3, 3] -> [3, 3]
changed = 0
```

## 换一个输入位置

```python
probe("test_top_k_smallest", 0)
```

```text
x[flat 0]: 0 -> 1
values: [3, 3] -> [3, 3]
changed = 1
first [0, 0]: 0 -> 1
indices: [3, 3] -> [3, 3]
changed = 0
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_top_k_smallest](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_top_k_smallest)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ONNX TopK：并列值 2 维](/zh/blog/ai-onnx-top-k-same-values-2d/)
- [2026-09 教程归档](/zh/blog/month/2026-09/)

## 读后有感

在 `TopK` 的两次实验里，`changed` 都是 1。改输入索引 6，输出 `[1, 2]` 从 `6` 变为 `7`。改索引 0，变化移到了 `[0, 0]`，从 `0` 变为 `1`。只检查变化数量，坐标写错了也察觉不到。

## 思考

给 `test_top_k_smallest` 写测试时，如果两个位置的结果恰好对调，只检查变化数量会漏掉什么？怎样同时验证 `[1, 2]` 和 `[0, 0]`？

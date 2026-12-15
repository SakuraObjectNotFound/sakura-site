---
title: "ONNX ReduceSum：轴列表为空时保留输入"
description: "改一个，动一个。可它们的下标也一样吗？ONNX ReduceSum（opset 13，test_reduce_sum_empty_axes_input_noop）中，data 展平后下标 6 处的值从 -1.248256 改为 -0.2482557。"
pubDate: 2026-12-07
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

张量布局和归约轴决定每项进入哪个累加结果。

把输入 `data` 展平后，将索引 6 处的值从 `-1.248256` 改为 `-0.2482557`。输出 `reduced` 有 1 个位置的数值发生变化。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `data` | `float32` | `[3, 2, 2]` | `0.9762701, 4.303787, 2.055268, 0.8976637` |
| `axes` | `int64` | `[0]` | `[]` |

模型显式指定的属性为 `{"keepdims": 1, "noop_with_empty_axes": 1}`。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_reduce_sum_empty_axes_input_noop", 6)
```

## 输出结果

```text
data[flat 6]: -1.248256 -> -0.2482557
reduced: [3, 2, 2] -> [3, 2, 2]
changed = 1
first [1, 1, 0]: -1.248256 -> -0.2482557
```

## 换一个输入位置

```python
probe("test_reduce_sum_empty_axes_input_noop", 0)
```

```text
data[flat 0]: 0.9762701 -> 1.97627
reduced: [3, 2, 2] -> [3, 2, 2]
changed = 1
first [0, 0, 0]: 0.9762701 -> 1.97627
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_reduce_sum_empty_axes_input_noop](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_reduce_sum_empty_axes_input_noop)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ONNX ReduceSum：移除归约轴](/zh/blog/ai-onnx-reduce-sum-do-not-keepdims-example/)
- [2026-12 教程归档](/zh/blog/month/2026-12/)

## 读后有感

在 `ReduceSum` 的两次实验里，`changed` 都是 1。改输入索引 6，输出 `[1, 1, 0]` 从 `-1.248256` 变为 `-0.2482557`。改索引 0，变化移到了 `[0, 0, 0]`，从 `0.9762701` 变为 `1.97627`。只检查变化数量，坐标写错了也察觉不到。

## 思考

给 `test_reduce_sum_empty_axes_input_noop` 写测试时，如果两个位置的结果恰好对调，只检查变化数量会漏掉什么？怎样同时验证 `[1, 1, 0]` 和 `[0, 0, 0]`？

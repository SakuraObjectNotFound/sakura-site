---
title: "ONNX ReduceLogSum：默认参数"
description: "在 ONNX ReduceLogSum 的 test_reduce_log_sum_default 样例里，data 展平后下标 30 处的值从 0.2645556 改为 1.264556，其余输入不动。只揪出一个变化的位置，也值得顺着下标走一遍。"
pubDate: 2026-04-21
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

沿指定轴求和之后才取对数。

把输入 `data` 展平后，将索引 30 处的值从 `0.2645556` 改为 `1.264556`。输出 `reduced` 有 1 个位置的数值发生变化。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `data` | `float32` | `[3, 4, 5]` | `0.5488135, 0.7151893, 0.6027634, 0.5448832` |
| `axes` | `int64` | `[0]` | `[]` |

该节点使用默认属性。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_reduce_log_sum_default", 30)
```

## 输出结果

```text
data[flat 30]: 0.2645556 -> 1.264556
reduced: [1, 1, 1] -> [1, 1, 1]
changed = 1
first [0, 0, 0]: 3.433497 -> 3.465261
```

## 换一个输入位置

```python
probe("test_reduce_log_sum_default", 0)
```

```text
data[flat 0]: 0.5488135 -> 1.548814
reduced: [1, 1, 1] -> [1, 1, 1]
changed = 1
first [0, 0, 0]: 3.433497 -> 3.465261
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_reduce_log_sum_default](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_reduce_log_sum_default)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ONNX ReduceLogSum：降序 轴组](/zh/blog/ai-onnx-reduce-log-sum-desc-axes/)
- [2026-04 教程归档](/zh/blog/month/2026-04/)

## 读后有感

分别改动展平索引 30 和 0，两次变化都出现在 `reduced` 的 `[0, 0, 0]`。这个位置从原来的 `3.433497` 分别变成 `3.465261` 和 `3.465261`。一个输出位置可以对多处输入作出反应。

## 思考

在 `test_reduce_log_sum_default` 里同时改动这两个位置，`[0, 0, 0]` 的变化量能从两次单独实验相加得到吗？

---
title: "ONNX Sum：双输入"
description: "在输出里玩找不同，这局只需圈一处。在 ONNX Sum 的 test_sum_two_inputs 样例里，data_0 展平后下标 1 处的值从 0 改为 1，其余输入不动。"
pubDate: 2026-05-18
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

输入改动会累加到对应的输出位置。

把输入 `data_0` 展平后，将索引 1 处的值从 `0` 改为 `1`。输出 `result` 有 1 个位置的数值发生变化。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `data_0` | `float32` | `[3]` | `3, 0, 2` |
| `data_1` | `float32` | `[3]` | `1, 3, 4` |

该节点使用默认属性。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_sum_two_inputs", 1)
```

## 输出结果

```text
data_0[flat 1]: 0 -> 1
result: [3] -> [3]
changed = 1
first [1]: 3 -> 4
```

## 换一个输入位置

```python
probe("test_sum_two_inputs", 0)
```

```text
data_0[flat 0]: 3 -> 4
result: [3] -> [3]
changed = 1
first [0]: 4 -> 5
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_sum_two_inputs](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_sum_two_inputs)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [2026-05 教程归档](/zh/blog/month/2026-05/)

## 读后有感

在 `Sum` 的两次实验里，`changed` 都是 1。改输入索引 1，输出 `[1]` 从 `3` 变为 `4`。改索引 0，变化移到了 `[0]`，从 `4` 变为 `5`。只检查变化数量，坐标写错了也察觉不到。

## 思考

给 `test_sum_two_inputs` 写测试时，如果两个位置的结果恰好对调，只检查变化数量会漏掉什么？怎样同时验证 `[1]` 和 `[0]`？

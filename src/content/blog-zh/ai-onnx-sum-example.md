---
title: "ONNX Sum：多张量逐点求和的单点扰动"
description: "ONNX Sum（opset 13，test_sum_example）中，data_0 展平后下标 1 处的值从 0 改为 1。输出端只留下一枚超过容差的脚印。"
pubDate: 2026-11-10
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
| `data_2` | `float32` | `[3]` | `2, 6, 6` |

该节点使用默认属性。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_sum_example", 1)
```

## 输出结果

```text
data_0[flat 1]: 0 -> 1
result: [3] -> [3]
changed = 1
first [1]: 9 -> 10
```

## 换一个输入位置

```python
probe("test_sum_example", 0)
```

```text
data_0[flat 0]: 3 -> 4
result: [3] -> [3]
changed = 1
first [0]: 6 -> 7
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_sum_example](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_sum_example)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ONNX Sum：双输入](/zh/blog/ai-onnx-sum-two-inputs/)
- [2026-11 教程归档](/zh/blog/month/2026-11/)

## 读后有感

在 `Sum` 的两次实验里，`changed` 都是 1。改输入索引 1，输出 `[1]` 从 `9` 变为 `10`。改索引 0，变化移到了 `[0]`，从 `6` 变为 `7`。只检查变化数量，坐标写错了也察觉不到。

## 思考

给 `test_sum_example` 写测试时，如果两个位置的结果恰好对调，只检查变化数量会漏掉什么？怎样同时验证 `[1]` 和 `[0]`？

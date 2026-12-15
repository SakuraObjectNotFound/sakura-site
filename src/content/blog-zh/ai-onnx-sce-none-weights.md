---
title: "ONNX SoftmaxCrossEntropyLoss：无归约 权重"
description: "输出端只留下一枚超过容差的脚印。在 ONNX SoftmaxCrossEntropyLoss 的 test_sce_none_weights 样例里，x 展平后下标 7 处的值从 0.891773 改为 1.891773，其余输入不动。"
pubDate: 2026-07-07
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

哪怕改动的类别并非目标类别，也能通过归一化影响损失。

把输入 `x` 展平后，将索引 7 处的值从 `0.891773` 改为 `1.891773`。输出 `z` 有 1 个位置的数值发生变化。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `x` | `float32` | `[3, 5]` | `0.5488135, 0.7151893, 0.6027634, 0.5448832` |
| `y` | `int64` | `[3]` | `1, 4, 3` |
| `w` | `float32` | `[5]` | `0.9, 0.7, 0.8, 0.9` |

模型显式指定的属性为 `{"reduction": "none"}`。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_sce_none_weights", 7)
```

## 输出结果

```text
x[flat 7]: 0.891773 -> 1.891773
z: [3] -> [3]
changed = 1
first [1]: 1.725852 -> 2.041322
```

## 换一个输入位置

```python
probe("test_sce_none_weights", 0)
```

```text
x[flat 0]: 0.5488135 -> 1.548814
z: [3] -> [3]
changed = 1
first [0]: 1.026045 -> 1.228788
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_sce_none_weights](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_sce_none_weights)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ONNX SoftmaxCrossEntropyLoss：求和](/zh/blog/ai-onnx-sce-sum/)
- [2026-07 教程归档](/zh/blog/month/2026-07/)

## 读后有感

在 `SoftmaxCrossEntropyLoss` 的两次实验里，`changed` 都是 1。改输入索引 7，输出 `[1]` 从 `1.725852` 变为 `2.041322`。改索引 0，变化移到了 `[0]`，从 `1.026045` 变为 `1.228788`。只检查变化数量，坐标写错了也察觉不到。

## 思考

给 `test_sce_none_weights` 写测试时，如果两个位置的结果恰好对调，只检查变化数量会漏掉什么？怎样同时验证 `[1]` 和 `[0]`？

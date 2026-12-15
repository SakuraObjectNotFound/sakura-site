---
title: "ONNX HardSigmoid：分段线性的门的单点扰动，输入形状为 [3, 4, 5]"
description: "改一个，动一个。可它们的下标也一样吗？ONNX HardSigmoid（opset 22，test_hardsigmoid）中，x 展平后下标 30 处的值从 0.1549474 改为 1.154947。"
pubDate: 2026-11-26
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

超过任一裁剪边界后，局部输出可能保持固定。

把输入 `x` 展平后，将索引 30 处的值从 `0.1549474` 改为 `1.154947`。输出 `y` 有 1 个位置的数值发生变化。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `x` | `float32` | `[3, 4, 5]` | `1.764052, 0.4001572, 0.978738, 2.240893` |

模型显式指定的属性为 `{"alpha": 0.5, "beta": 0.6000000238418579}`。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_hardsigmoid", 30)
```

## 输出结果

```text
x[flat 30]: 0.1549474 -> 1.154947
y: [3, 4, 5] -> [3, 4, 5]
changed = 1
first [1, 2, 0]: 0.6774737 -> 1
```

## 换一个输入位置

```python
probe("test_hardsigmoid", 0)
```

```text
x[flat 0]: 1.764052 -> 2.764052
y: [3, 4, 5] -> [3, 4, 5]
changed = 0
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_hardsigmoid](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_hardsigmoid)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ONNX HardSigmoid：分段线性的门的单点扰动](/zh/blog/ai-onnx-hardsigmoid-example/)
- [2026-11 教程归档](/zh/blog/month/2026-11/)

## 读后有感

每次都重新加载 `HardSigmoid` 的原始输入。改 `x` 的展平索引 30（`0.1549474` 到 `1.154947`），`y` 有 1 项变化。改索引 0（`1.764052` 到 `2.764052`），没有一项变化。输入位置和该处的取值都可能影响输出，还得做一组对照，才能分清哪个因素影响更大。

## 思考

在 `test_hardsigmoid` 中，若把索引 30 和 0 的初始值设成相同再各跑一次，输出的变化数量会跟着数值走，还是跟着位置走？

---
title: "ONNX Atanh：反双曲正切的单点扰动，输入形状为 [3, 4, 5]"
description: "谁跟着变了？逐项点名，输出里只有一个位置应声。ONNX Atanh（opset 22，test_atanh）中，x 展平后下标 30 处的值从 0.2645556 改为 1.264556。"
pubDate: 2026-11-20
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

接近开区间两端的输入值得分开测试。

把输入 `x` 展平后，将索引 30 处的值从 `0.2645556` 改为 `1.264556`。输出 `y` 有 1 个位置的数值发生变化。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `x` | `float32` | `[3, 4, 5]` | `0.5488135, 0.7151893, 0.6027634, 0.5448832` |

该节点使用默认属性。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_atanh", 30)
```

## 输出结果

```text
x[flat 30]: 0.2645556 -> 1.264556
y: [3, 4, 5] -> [3, 4, 5]
changed = 1
first [1, 2, 0]: 0.2710005 -> nan
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_atanh](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_atanh)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ONNX Atanh：反双曲正切的单点扰动](/zh/blog/ai-onnx-atanh-example/)
- [2026-11 教程归档](/zh/blog/month/2026-11/)

## 读后有感

索引 30 对应坐标 `[1, 2, 0]`。这里的输入加一后达到 `1.264556`，超出了反双曲正切的实数定义域开区间 `(-1, 1)`。输出从 `0.2710005` 变成 `NaN`。我会先检查 `isfinite`，再比较有限值之间的误差。

## 思考

在同一个位置依次试 0.99、1 和 1.01，结果分别会是有限值、无穷大还是 NaN？

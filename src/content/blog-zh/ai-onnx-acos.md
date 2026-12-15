---
title: "ONNX Acos：反余弦的单点扰动，输入形状为 [3, 4, 5]"
description: "在输出里玩找不同，这局只需圈一处。ONNX Acos（opset 22，test_acos）中，x 展平后下标 30 处的值从 0.2645556 改为 1.264556。"
pubDate: 2026-12-02
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

先核对定义域，再把结果按弧度解释。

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

probe("test_acos", 30)
```

## 输出结果

```text
x[flat 30]: 0.2645556 -> 1.264556
y: [3, 4, 5] -> [3, 4, 5]
changed = 1
first [1, 2, 0]: 1.303053 -> nan
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_acos](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_acos)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ONNX Acos：反余弦的单点扰动](/zh/blog/ai-onnx-acos-example/)
- [2026-12 教程归档](/zh/blog/month/2026-12/)

## 读后有感

索引 30 对应坐标 `[1, 2, 0]`。这里的输入加一后达到 `1.264556`，超出了反余弦的实数定义域闭区间 `[-1, 1]`。输出从 `1.303053` 变成 `NaN`。我会先检查 `isfinite`，再比较有限值之间的误差。

## 思考

若输入恰好为 1，反余弦应该是几弧度？再试一次略大于 1 的数，哪一步应该报告越界？

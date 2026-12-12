---
title: "ONNX And：3 维"
description: "在 ONNX 7 号算子集中观察逻辑与。固定 test_and3d 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
pubDate: 2026-11-20
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

另一侧为假时会遮住这一侧的变化。

把输入 `x` 展平后，将索引 30 处的值从 `False` 改为 `True`。输出 `and` 的数值都在允许的误差范围内。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `x` | `bool` | `[3, 4, 5]` | `True, False, True, False` |
| `y` | `bool` | `[3, 4, 5]` | `True, True, True, False` |

该节点使用默认属性。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_and3d", 30)
```

## 输出结果

```text
x[flat 30]: False -> True
and: [3, 4, 5] -> [3, 4, 5]
changed = 0
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_and3d](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_and3d)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ONNX And：4 维与 4 维广播](/zh/blog/ai-onnx-and-bcast4v4d/)
- [2026-11 教程归档](/zh/blog/month/2026-11/)

## 读后有感
输入 `x` 的改动在输出 `and` 上没有产生超过容差的差异。我会再换一个位置或跨过一个取值边界，检验这个现象能否重现。

## 思考
这次 `and` 的 60 个值都没有超出容差。怎样用一个新的输入，区分舍入误差和算子本身屏蔽了这次变化？

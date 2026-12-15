---
title: "ONNX And：4 维"
description: "改动有凭有据，输出却没露出超过容差的破绽。ONNX And（opset 7，test_and4d）中，x 展平后下标 180 处的值从 False 改为 True。"
pubDate: 2026-06-18
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

另一侧为假时会遮住这一侧的变化。

把输入 `x` 展平后，将索引 180 处的值从 `False` 改为 `True`。输出 `and` 的数值都在允许的误差范围内。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `x` | `bool` | `[3, 4, 5, 6]` | `True, True, False, True` |
| `y` | `bool` | `[3, 4, 5, 6]` | `False, False, False, False` |

该节点使用默认属性。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_and4d", 180)
```

## 输出结果

```text
x[flat 180]: False -> True
and: [3, 4, 5, 6] -> [3, 4, 5, 6]
changed = 0
```

## 换一个输入位置

```python
probe("test_and4d", 0)
```

```text
x[flat 0]: True -> False
and: [3, 4, 5, 6] -> [3, 4, 5, 6]
changed = 0
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_and4d](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_and4d)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ONNX And：2 维](/zh/blog/ai-onnx-and2d/)
- [2026-06 教程归档](/zh/blog/month/2026-06/)

## 读后有感

在 `And` 中，一次把 `False` 改成 `True`，另一次把 `True` 改成 `False`，`and` 都没有出现超出容差的差异。样本只覆盖了索引 180 和 0 的这两次改动。我会先保留改动前后的输入值，再找一个能让输出改变的例子。

## 思考

读一遍 `test_and4d` 的输入表。想让 `and` 至少有一处可见变化，你会先改哪个值？为什么？

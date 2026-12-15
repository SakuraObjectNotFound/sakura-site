---
title: "ONNX Or：2 维"
description: "动过的输入能躲过检查吗？这次输出差异都在容差内。在 ONNX Or 的 test_or2d 样例里，x 展平后下标 6 处的值从 True 改为 False，其余输入不动。"
pubDate: 2026-06-11
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

未修改的一侧为真时，翻转另一侧可能看不到输出变化。

把输入 `x` 展平后，将索引 6 处的值从 `True` 改为 `False`。输出 `or` 的数值都在允许的误差范围内。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `x` | `bool` | `[3, 4]` | `True, True, True, True` |
| `y` | `bool` | `[3, 4]` | `True, True, True, True` |

该节点使用默认属性。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_or2d", 6)
```

## 输出结果

```text
x[flat 6]: True -> False
or: [3, 4] -> [3, 4]
changed = 0
```

## 换一个输入位置

```python
probe("test_or2d", 0)
```

```text
x[flat 0]: True -> False
or: [3, 4] -> [3, 4]
changed = 0
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_or2d](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_or2d)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ONNX Or：3 维](/zh/blog/ai-onnx-or3d/)
- [2026-06 教程归档](/zh/blog/month/2026-06/)

## 读后有感

在 `Or` 中，一次把 `True` 改成 `False`，另一次把 `True` 改成 `False`，`or` 都没有出现超出容差的差异。样本只覆盖了索引 6 和 0 的这两次改动。我会先保留改动前后的输入值，再找一个能让输出改变的例子。

## 思考

读一遍 `test_or2d` 的输入表。想让 `or` 至少有一处可见变化，你会先改哪个值？为什么？

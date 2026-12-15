---
title: "ONNX Size：统计元素数的单点扰动"
description: "在 ONNX Size 的 test_size 样例里，x 展平后下标 30 处的值从 0.1549474 改为 1.154947，其余输入不动。动过的输入能躲过检查吗？这次输出差异都在容差内。"
pubDate: 2026-03-13
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

形状固定时，改动数值仍会保留元素总数。

把输入 `x` 展平后，将索引 30 处的值从 `0.1549474` 改为 `1.154947`。输出 `y` 的数值都在允许的误差范围内。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `x` | `float32` | `[3, 4, 5]` | `1.764052, 0.4001572, 0.978738, 2.240893` |

该节点使用默认属性。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_size", 30)
```

## 输出结果

```text
x[flat 30]: 0.1549474 -> 1.154947
y: [] -> []
changed = 0
```

## 换一个输入位置

```python
probe("test_size", 0)
```

```text
x[flat 0]: 1.764052 -> 2.764052
y: [] -> []
changed = 0
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_size](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_size)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [2026-03 教程归档](/zh/blog/month/2026-03/)

## 读后有感

在 `Size` 中，一次把 `0.1549474` 改成 `1.154947`，另一次把 `1.764052` 改成 `2.764052`，`y` 都没有出现超出容差的差异。样本只覆盖了索引 30 和 0 的这两次改动。我会先保留改动前后的输入值，再找一个能让输出改变的例子。

## 思考

读一遍 `test_size` 的输入表。想让 `y` 至少有一处可见变化，你会先改哪个值？为什么？

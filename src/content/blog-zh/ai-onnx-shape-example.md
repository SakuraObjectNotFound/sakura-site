---
title: "ONNX Shape：读取形状的单点扰动，输入形状为 [2, 3]"
description: "在 ONNX Shape 的 test_shape_example 样例里，x 展平后下标 3 处的值从 4 改为 5，其余输入不动。动过的输入能躲过检查吗？这次输出差异都在容差内。"
pubDate: 2026-12-01
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

仅修改元素值时，返回的尺寸通常保持不变。

把输入 `x` 展平后，将索引 3 处的值从 `4` 改为 `5`。输出 `y` 的数值都在允许的误差范围内。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `x` | `float32` | `[2, 3]` | `1, 2, 3, 4` |

该节点使用默认属性。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_shape_example", 3)
```

## 输出结果

```text
x[flat 3]: 4 -> 5
y: [2] -> [2]
changed = 0
```

## 换一个输入位置

```python
probe("test_shape_example", 0)
```

```text
x[flat 0]: 1 -> 2
y: [2] -> [2]
changed = 0
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_shape_example](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_shape_example)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ONNX Shape：读取形状的单点扰动](/zh/blog/ai-onnx-shape/)
- [2026-12 教程归档](/zh/blog/month/2026-12/)

## 读后有感

在 `Shape` 中，一次把 `4` 改成 `5`，另一次把 `1` 改成 `2`，`y` 都没有出现超出容差的差异。样本只覆盖了索引 3 和 0 的这两次改动。我会先保留改动前后的输入值，再找一个能让输出改变的例子。

## 思考

读一遍 `test_shape_example` 的输入表。想让 `y` 至少有一处可见变化，你会先改哪个值？为什么？

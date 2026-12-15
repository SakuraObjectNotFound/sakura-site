---
title: "ONNX GlobalMaxPool：固定样本"
description: "给输入留个记号，输出端却找不到超出容差的痕迹。在 ONNX GlobalMaxPool 的 test_globalmaxpool_precomputed 样例里，x 展平后下标 4 处的值从 5 改为 6，其余输入不动。"
pubDate: 2026-03-17
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

未取到最大值的位置即便变化，通道最大值也可能保持不动。

把输入 `x` 展平后，将索引 4 处的值从 `5` 改为 `6`。输出 `y` 的数值都在允许的误差范围内。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `x` | `float32` | `[1, 1, 3, 3]` | `1, 2, 3, 4` |

该节点使用默认属性。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_globalmaxpool_precomputed", 4)
```

## 输出结果

```text
x[flat 4]: 5 -> 6
y: [1, 1, 1, 1] -> [1, 1, 1, 1]
changed = 0
```

## 换一个输入位置

```python
probe("test_globalmaxpool_precomputed", 0)
```

```text
x[flat 0]: 1 -> 2
y: [1, 1, 1, 1] -> [1, 1, 1, 1]
changed = 0
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_globalmaxpool_precomputed](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_globalmaxpool_precomputed)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [2026-03 教程归档](/zh/blog/month/2026-03/)

## 读后有感

在 `GlobalMaxPool` 中，一次把 `5` 改成 `6`，另一次把 `1` 改成 `2`，`y` 都没有出现超出容差的差异。样本只覆盖了索引 4 和 0 的这两次改动。我会先保留改动前后的输入值，再找一个能让输出改变的例子。

## 思考

读一遍 `test_globalmaxpool_precomputed` 的输入表。想让 `y` 至少有一处可见变化，你会先改哪个值？为什么？

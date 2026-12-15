---
title: "ONNX ScatterElements：不含 轴"
description: "满场输出，只有一处举手说数值变了。在 ONNX ScatterElements 的 test_scatter_elements_without_axis 样例里，data 展平后下标 4 处的值从 0 改为 1，其余输入不动。"
pubDate: 2026-04-01
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

索引指向的位置可能覆盖底层张量中刚改过的值。

把输入 `data` 展平后，将索引 4 处的值从 `0` 改为 `1`。输出 `y` 有 1 个位置的数值发生变化。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `data` | `float32` | `[3, 3]` | `0, 0, 0, 0` |
| `indices` | `int64` | `[2, 3]` | `1, 0, 2, 0` |
| `updates` | `float32` | `[2, 3]` | `1, 1.1, 1.2, 2` |

该节点使用默认属性。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_scatter_elements_without_axis", 4)
```

## 输出结果

```text
data[flat 4]: 0 -> 1
y: [3, 3] -> [3, 3]
changed = 1
first [1, 1]: 0 -> 1
```

## 换一个输入位置

```python
probe("test_scatter_elements_without_axis", 0)
```

```text
data[flat 0]: 0 -> 1
y: [3, 3] -> [3, 3]
changed = 0
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_scatter_elements_without_axis](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_scatter_elements_without_axis)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ONNX ScatterElements：含 轴](/zh/blog/ai-onnx-scatter-elements-with-axis/)
- [2026-04 教程归档](/zh/blog/month/2026-04/)

## 读后有感

每次都重新加载 `ScatterElements` 的原始输入。改 `data` 的展平索引 4（`0` 到 `1`），`y` 有 1 项变化。改索引 0（`0` 到 `1`），没有一项变化。输入位置和该处的取值都可能影响输出，还得做一组对照，才能分清哪个因素影响更大。

## 思考

在 `test_scatter_elements_without_axis` 中，若把索引 4 和 0 的初始值设成相同再各跑一次，输出的变化数量会跟着数值走，还是跟着位置走？

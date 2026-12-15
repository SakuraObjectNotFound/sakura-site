---
title: "ONNX Max：int32"
description: "动过的输入能躲过检查吗？这次输出差异都在容差内。在 ONNX Max 的 test_max_int32 样例里，data_0 展平后下标 1 处的值从 2 改为 3，其余输入不动。"
pubDate: 2026-07-20
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

改动尚未胜出的输入可能保持当前最大值。

把输入 `data_0` 展平后，将索引 1 处的值从 `2` 改为 `3`。输出 `result` 的数值都在允许的误差范围内。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `data_0` | `int32` | `[3]` | `3, 2, 1` |
| `data_1` | `int32` | `[3]` | `1, 4, 4` |

该节点使用默认属性。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_max_int32", 1)
```

## 输出结果

```text
data_0[flat 1]: 2 -> 3
result: [3] -> [3]
changed = 0
```

## 换一个输入位置

```python
probe("test_max_int32", 0)
```

```text
data_0[flat 0]: 3 -> 4
result: [3] -> [3]
changed = 1
first [0]: 3 -> 4
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_max_int32](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_max_int32)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ONNX Max：逐元素最大值的单点扰动](/zh/blog/ai-onnx-max-example/)
- [2026-07 教程归档](/zh/blog/month/2026-07/)

## 读后有感

每次都重新加载 `Max` 的原始输入。改 `data_0` 的展平索引 1（`2` 到 `3`），`result` 没有一项变化。改索引 0（`3` 到 `4`），变化的有 1 项。输入位置和该处的取值都可能影响输出，还得做一组对照，才能分清哪个因素影响更大。

还有一组可以对照的输入。本例是 `int32 [3], int32 [3]`，[`test_max_example`](/zh/blog/ai-onnx-max-example/) 用的是 `float32 [3], float32 [3], float32 [3]`。两边都按展平索引改值，先把索引还原成坐标再比较。

## 思考

在 `test_max_int32` 中，若把索引 1 和 0 的初始值设成相同再各跑一次，输出的变化数量会跟着数值走，还是跟着位置走？

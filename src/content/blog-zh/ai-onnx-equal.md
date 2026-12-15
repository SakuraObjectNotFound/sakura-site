---
title: "ONNX Equal：相等比较的单点扰动"
description: "改动有凭有据，输出却没露出超过容差的破绽。在 ONNX Equal 的 test_equal 样例里，x 展平后下标 30 处的值从 1 改为 2，其余输入不动。"
pubDate: 2026-11-27
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

只有跨越相等边界的位置才可能改变比较结果。

把输入 `x` 展平后，将索引 30 处的值从 `1` 改为 `2`。输出 `z` 的数值都在允许的误差范围内。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `x` | `int32` | `[3, 4, 5]` | `17, 4, 9, 22` |
| `y` | `int32` | `[3, 4, 5]` | `-6, -3, -8, -17` |

该节点使用默认属性。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_equal", 30)
```

## 输出结果

```text
x[flat 30]: 1 -> 2
z: [3, 4, 5] -> [3, 4, 5]
changed = 0
```

## 换一个输入位置

```python
probe("test_equal", 0)
```

```text
x[flat 0]: 17 -> 18
z: [3, 4, 5] -> [3, 4, 5]
changed = 0
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_equal](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_equal)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ONNX Equal：广播](/zh/blog/ai-onnx-equal-bcast/)
- [2026-11 教程归档](/zh/blog/month/2026-11/)

## 读后有感

在 `Equal` 中，一次把 `1` 改成 `2`，另一次把 `17` 改成 `18`，`z` 都没有出现超出容差的差异。样本只覆盖了索引 30 和 0 的这两次改动。我会先保留改动前后的输入值，再找一个能让输出改变的例子。

还有一组可以对照的输入。本例是 `int32 [3, 4, 5], int32 [3, 4, 5]`，[`test_equal_bcast`](/zh/blog/ai-onnx-equal-bcast/) 用的是 `int32 [3, 4, 5], int32 [5]`。两边都按展平索引改值，先把索引还原成坐标再比较。

## 思考

读一遍 `test_equal` 的输入表。想让 `z` 至少有一处可见变化，你会先改哪个值？为什么？

---
title: "ONNX BitwiseOr：ui8 广播 4 维与 3 维广播"
description: "在 ONNX BitwiseOr 的 test_bitwise_or_ui8_bcast_4v3d 样例里，x 展平后下标 180 处的值从 220 改为 221，其余输入不动。动过的输入能躲过检查吗？这次输出差异都在容差内。"
pubDate: 2026-06-14
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

另一侧已经置一的位会保持为一。

把输入 `x` 展平后，将索引 180 处的值从 `220` 改为 `221`。输出 `bitwiseor` 的数值都在允许的误差范围内。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `x` | `uint8` | `[3, 4, 5, 6]` | `37, 235, 140, 72` |
| `y` | `uint8` | `[4, 5, 6]` | `37, 235, 140, 72` |

该节点使用默认属性。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_bitwise_or_ui8_bcast_4v3d", 180)
```

## 输出结果

```text
x[flat 180]: 220 -> 221
bitwiseor: [3, 4, 5, 6] -> [3, 4, 5, 6]
changed = 0
```

## 换一个输入位置

```python
probe("test_bitwise_or_ui8_bcast_4v3d", 0)
```

```text
x[flat 0]: 37 -> 38
bitwiseor: [3, 4, 5, 6] -> [3, 4, 5, 6]
changed = 1
first [0, 0, 0, 0]: 37 -> 39
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_bitwise_or_ui8_bcast_4v3d](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_bitwise_or_ui8_bcast_4v3d)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ONNX BitwiseOr：i32 2 维](/zh/blog/ai-onnx-bitwise-or-i32-2d/)
- [2026-06 教程归档](/zh/blog/month/2026-06/)

## 读后有感

每次都重新加载 `BitwiseOr` 的原始输入。改 `x` 的展平索引 180（`220` 到 `221`），`bitwiseor` 没有一项变化。改索引 0（`37` 到 `38`），变化的有 1 项。输入位置和该处的取值都可能影响输出，还得做一组对照，才能分清哪个因素影响更大。

## 思考

在 `test_bitwise_or_ui8_bcast_4v3d` 中，若把索引 180 和 0 的初始值设成相同再各跑一次，输出的变化数量会跟着数值走，还是跟着位置走？

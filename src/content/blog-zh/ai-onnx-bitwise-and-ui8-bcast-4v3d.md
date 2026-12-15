---
title: "ONNX BitwiseAnd：ui8 广播 4 维与 3 维广播"
description: "满场输出，只有一处举手说数值变了。在 ONNX BitwiseAnd 的 test_bitwise_and_ui8_bcast_4v3d 样例里，x 展平后下标 180 处的值从 220 改为 221，其余输入不动。"
pubDate: 2026-02-20
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

掩码里为零的位会抹掉结果同一位上的变化。

把输入 `x` 展平后，将索引 180 处的值从 `220` 改为 `221`。输出 `bitwiseand` 有 1 个位置的数值发生变化。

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

probe("test_bitwise_and_ui8_bcast_4v3d", 180)
```

## 输出结果

```text
x[flat 180]: 220 -> 221
bitwiseand: [3, 4, 5, 6] -> [3, 4, 5, 6]
changed = 1
first [1, 2, 0, 0]: 68 -> 69
```

## 换一个输入位置

```python
probe("test_bitwise_and_ui8_bcast_4v3d", 0)
```

```text
x[flat 0]: 37 -> 38
bitwiseand: [3, 4, 5, 6] -> [3, 4, 5, 6]
changed = 1
first [0, 0, 0, 0]: 37 -> 36
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_bitwise_and_ui8_bcast_4v3d](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_bitwise_and_ui8_bcast_4v3d)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ONNX BitwiseAnd：i16 3 维](/zh/blog/ai-onnx-bitwise-and-i16-3d/)
- [2026-02 教程归档](/zh/blog/month/2026-02/)

## 读后有感

在 `BitwiseAnd` 的两次实验里，`changed` 都是 1。改输入索引 180，输出 `[1, 2, 0, 0]` 从 `68` 变为 `69`。改索引 0，变化移到了 `[0, 0, 0, 0]`，从 `37` 变为 `36`。只检查变化数量，坐标写错了也察觉不到。

## 思考

给 `test_bitwise_and_ui8_bcast_4v3d` 写测试时，如果两个位置的结果恰好对调，只检查变化数量会漏掉什么？怎样同时验证 `[1, 2, 0, 0]` 和 `[0, 0, 0, 0]`？

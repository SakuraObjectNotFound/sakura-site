---
title: "ONNX Xor：4 维与 4 维广播"
description: "在 ONNX 7 号算子集中观察逻辑异或。固定 test_xor_bcast4v4d 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
pubDate: 2026-06-04
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

翻转一位后，应沿广播后的对应位置查找变化。

把输入 `x` 展平后，将索引 12 处的值从 `False` 改为 `True`。输出 `xor` 有 15 个位置的数值发生变化。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `x` | `bool` | `[1, 4, 1, 6]` | `False, True, False, True` |
| `y` | `bool` | `[3, 1, 5, 6]` | `False, True, True, True` |

该节点使用默认属性。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_xor_bcast4v4d", 12)
```

## 输出结果

```text
x[flat 12]: False -> True
xor: [3, 4, 5, 6] -> [3, 4, 5, 6]
changed = 15
first [0, 2, 0, 0]: False -> True
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_xor_bcast4v4d](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_xor_bcast4v4d)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ONNX Xor：3 维与 1 维广播](/zh/blog/ai-onnx-xor-bcast3v1d/)
- [2026-06 教程归档](/zh/blog/month/2026-06/)

## 读后有感
我会先在输出 `xor` 的 `[0, 2, 0, 0]` 设检查点。该位置从 `False` 变到 `True`，同一输出共有 15 个位置越过容差。只看张量的第一个值可能漏掉这次变化。

## 思考
`xor` 有 345 个位置保持在容差内。选其中一个与变化位置作对照，能从索引推断它们各自依赖哪些输入吗？

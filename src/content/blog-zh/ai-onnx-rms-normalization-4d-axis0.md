---
title: "ONNX RMSNormalization：沿轴 0 处理 4 维张量"
description: "谁说一人只能带一位朋友？输出端有 119 处变化。在 ONNX RMSNormalization 的 test_rms_normalization_4d_axis0 样例里，X 展平后下标 60 处的值从 -0.6724604 改为 0.3275396，其余输入不动。"
pubDate: 2026-08-21
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

归一化轴上的元素共用均方根分母。

把输入 `X` 展平后，将索引 60 处的值从 `-0.6724604` 改为 `0.3275396`。输出 `Y` 有 119 个位置的数值发生变化。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `X` | `float32` | `[2, 3, 4, 5]` | `1.764052, 0.4001572, 0.978738, 2.240893` |
| `W` | `float32` | `[2, 3, 4, 5]` | `0.3764255, -1.099401, 0.2982382, 1.326386` |

模型显式指定的属性为 `{"axis": 0}`。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_rms_normalization_4d_axis0", 60)
```

## 输出结果

```text
X[flat 60]: -0.6724604 -> 0.3275396
Y: [2, 3, 4, 5] -> [2, 3, 4, 5]
changed = 119
first [0, 0, 0, 0]: 0.6302858 -> 0.6311034
```

## 换一个输入位置

```python
probe("test_rms_normalization_4d_axis0", 0)
```

```text
X[flat 0]: 1.764052 -> 2.764052
Y: [2, 3, 4, 5] -> [2, 3, 4, 5]
changed = 120
first [0, 0, 0, 0]: 0.6302858 -> 0.9712095
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_rms_normalization_4d_axis0](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_rms_normalization_4d_axis0)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ONNX RMSNormalization：2 维 轴 1](/zh/blog/ai-onnx-rms-normalization-2d-axis1/)
- [2026-08 教程归档](/zh/blog/month/2026-08/)

## 读后有感

每次都重新加载 `RMSNormalization` 的原始输入。改 `X` 的展平索引 60（`-0.6724604` 到 `0.3275396`），`Y` 有 119 项变化。改索引 0（`1.764052` 到 `2.764052`），变化的有 120 项。输入位置和该处的取值都可能影响输出，还得做一组对照，才能分清哪个因素影响更大。

## 思考

在 `test_rms_normalization_4d_axis0` 中，若把索引 60 和 0 的初始值设成相同再各跑一次，输出的变化数量会跟着数值走，还是跟着位置走？

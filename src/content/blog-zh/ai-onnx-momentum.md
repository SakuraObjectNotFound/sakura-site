---
title: "ONNX Momentum：动量更新的单点扰动"
description: "输入端只改一笔，输出端的清单却有 2 行变化要记。在 ONNX Momentum 的 test_momentum 样例里，R 展平后下标 0 处的值从 0.1 改为 1.1，其余输入不动。"
pubDate: 2026-11-02
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

一个输入的变化可能同时体现在参数和优化器携带的状态里。

把输入 `R` 展平后，将索引 0 处的值从 `0.1` 改为 `1.1`。输出 `X_new` 有 2 个位置的数值发生变化。输出 `V_new` 的数值都在允许的误差范围内。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `R` | `float32` | `[]` | `0.1` |
| `T` | `int64` | `[]` | `0` |
| `X` | `float32` | `[2]` | `1.2, 2.8` |
| `G` | `float32` | `[2]` | `-0.94, -2.5` |
| `V` | `float32` | `[2]` | `1.7, 3.6` |

模型显式指定的属性为 `{"alpha": 0.949999988079071, "beta": 0.10000000149011612, "mode": "standard", "norm_coefficient": 0.0010000000474974513}`。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_momentum", 0)
```

## 输出结果

```text
R[flat 0]: 0.1 -> 1.1
X_new: [2] -> [2]
changed = 2
first [0]: 1.13238 -> 0.45618
V_new: [2] -> [2]
changed = 0
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_momentum](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_momentum)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ONNX Momentum：Nesterov 动量](/zh/blog/ai-onnx-nesterov-momentum/)
- [2026-11 教程归档](/zh/blog/month/2026-11/)

## 读后有感

我会先在输出 `X_new` 的 `[0]` 设检查点。该位置从 `1.13238` 变到 `0.45618`，同一输出共有 2 个位置越过容差。只看张量的第一个值可能漏掉这次变化。

## 思考

在 `test_momentum` 中，若只替换这个标量或单元素输入的值，保留类型和形状，你会先核对哪一项输出？

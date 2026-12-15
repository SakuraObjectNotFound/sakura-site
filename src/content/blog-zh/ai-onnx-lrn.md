---
title: "ONNX LRN：局部响应归一化的单点扰动"
description: "谁说一人只能带一位朋友？输出端有 3 处变化。在 ONNX LRN 的 test_lrn 样例里，x 展平后下标 312 处的值从 -1.126826 改为 -0.1268258，其余输入不动。"
pubDate: 2026-01-08
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

相邻通道共享部分归一化分母。

把输入 `x` 展平后，将索引 312 处的值从 `-1.126826` 改为 `-0.1268258`。输出 `y` 有 3 个位置的数值发生变化。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `x` | `float32` | `[5, 5, 5, 5]` | `1.764052, 0.4001572, 0.978738, 2.240893` |

模型显式指定的属性为 `{"alpha": 0.00019999999494757503, "beta": 0.5, "bias": 2.0, "size": 3}`。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_lrn", 312)
```

## 输出结果

```text
x[flat 312]: -1.126826 -> -0.1268258
y: [5, 5, 5, 5] -> [5, 5, 5, 5]
changed = 3
first [2, 1, 2, 2]: 0.8563649 -> 0.8563828
```

## 换一个输入位置

```python
probe("test_lrn", 0)
```

```text
x[flat 0]: 1.764052 -> 2.764052
y: [5, 5, 5, 5] -> [5, 5, 5, 5]
changed = 2
first [0, 0, 0, 0]: 1.247265 -> 1.954162
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_lrn](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_lrn)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [2026-01 教程归档](/zh/blog/month/2026-01/)

## 读后有感

每次都重新加载 `LRN` 的原始输入。改 `x` 的展平索引 312（`-1.126826` 到 `-0.1268258`），`y` 有 3 项变化。改索引 0（`1.764052` 到 `2.764052`），变化的有 2 项。输入位置和该处的取值都可能影响输出，还得做一组对照，才能分清哪个因素影响更大。

对照 [`test_lrn_default`](/zh/blog/ai-onnx-lrn-default/) 时，我会先核对 `alpha`。本例中这一项为 `0.00019999999494757503`，对照例省略了这一项。把两次运行的输出形状和数值分开比较，才看得出这个选项在哪一步起作用。

## 思考

在 `test_lrn` 中，若把索引 312 和 0 的初始值设成相同再各跑一次，输出的变化数量会跟着数值走，还是跟着位置走？

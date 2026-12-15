---
title: "ONNX QuantizeLinear：分块 对称"
description: "ONNX QuantizeLinear（opset 23，test_quantizelinear_blocked_symmetric）中，x 展平后下标 6 处的值从 4 改为 5。数值侦探这次空手而归，逐项检查也没有差异越过容差。"
pubDate: 2026-07-02
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

尺度和零点将一段连续范围映射到离散编码。

把输入 `x` 展平后，将索引 6 处的值从 `4` 改为 `5`。输出 `y` 的数值都在允许的误差范围内。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `x` | `float32` | `[3, 4]` | `6, -8, -10, 5` |
| `y_scale` | `float32` | `[3, 2]` | `1.5, 2.5, 3, 4.9` |

模型显式指定的属性为 `{"axis": 1, "block_size": 2, "output_dtype": 5}`。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_quantizelinear_blocked_symmetric", 6)
```

## 输出结果

```text
x[flat 6]: 4 -> 5
y: [3, 4] -> [3, 4]
changed = 0
```

## 换一个输入位置

```python
probe("test_quantizelinear_blocked_symmetric", 0)
```

```text
x[flat 0]: 6 -> 7
y: [3, 4] -> [3, 4]
changed = 1
first [0, 0]: 4 -> 5
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_quantizelinear_blocked_symmetric](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_quantizelinear_blocked_symmetric)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ONNX QuantizeLinear：e4m3fn](/zh/blog/ai-onnx-quantizelinear-e4m3fn/)
- [2026-07 教程归档](/zh/blog/month/2026-07/)

## 读后有感

每次都重新加载 `QuantizeLinear` 的原始输入。改 `x` 的展平索引 6（`4` 到 `5`），`y` 没有一项变化。改索引 0（`6` 到 `7`），变化的有 1 项。输入位置和该处的取值都可能影响输出，还得做一组对照，才能分清哪个因素影响更大。

对照 [`test_quantizelinear_blocked_asymmetric`](/zh/blog/ai-onnx-quantizelinear-blocked-asymmetric/) 时，我会先核对 `output_dtype`。本例中这一项为 `5`，对照例省略了这一项。把两次运行的输出形状和数值分开比较，才看得出这个选项在哪一步起作用。

## 思考

在 `test_quantizelinear_blocked_symmetric` 中，若把索引 6 和 0 的初始值设成相同再各跑一次，输出的变化数量会跟着数值走，还是跟着位置走？

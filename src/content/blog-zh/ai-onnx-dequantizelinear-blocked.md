---
title: "ONNX DequantizeLinear：分块"
description: "在 ONNX 23 号算子集中观察线性反量化。固定 test_dequantizelinear_blocked 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
pubDate: 2026-08-24
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

固定尺度时，相邻编码在输出中通常相差一个尺度步长。这组输入来自 ONNX 1.18.0 的节点测试。先核对原模型输出与标准张量，再只改第一个输入中的一个值。

把输入 `x` 展平后，将索引 12 处的值从 `5` 改为 `6`。输出 `y` 有 1 个位置的数值发生变化。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `x` | `uint8` | `[1, 4, 3, 2]` | `3, 89, 34, 200` |
| `x_scale` | `float32` | `[1, 2, 3, 2]` | `3, 2, 4, 1` |
| `x_zero_point` | `uint8` | `[1, 2, 3, 2]` | `1, 0, 0, 1` |

模型显式指定的属性为 `{"axis": 1, "block_size": 2}`。

## 运行实验
在 Python 3.13 环境中安装下面的版本，把[实验脚本](/labs/onnx_lab.py)保存为 `onnx_lab.py`，然后在同一目录运行 Python 代码。测试模型和参照张量随 ONNX 软件包安装。
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_dequantizelinear_blocked", 12)
```

## 输出结果

```text
x[flat 12]: 5 -> 6
y: [1, 4, 3, 2] -> [1, 4, 3, 2]
changed = 1
first [0, 2, 0, 0]: 10 -> 15
```
浮点位置按相对容差 1e-5、绝对容差 1e-6 比较，整数与布尔值逐项精确比较。若形状不同，脚本只列出前后形状。

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_dequantizelinear_blocked](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_dequantizelinear_blocked)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ONNX DequantizeLinear：e5m2](/zh/blog/ai-onnx-dequantizelinear-e5m2/)
- [2026-08 教程归档](/zh/blog/month/2026-08/)

## 读后有感
我会先在输出 `y` 的 `[0, 2, 0, 0]` 设检查点。该位置从 `10` 变到 `15`，同一输出共有 1 个位置越过容差。只看张量的第一个值可能漏掉这次变化。

## 思考
保留其他输入，在 `x` 的另一个有效位置作同样改动。你预计哪些输出位置仍会变化，怎样验证这个预期？

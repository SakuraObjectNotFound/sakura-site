---
title: "ONNX MatMul：2 维"
description: "在 ONNX 13 号算子集中观察矩阵乘法。固定 test_matmul_2d 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
pubDate: 2026-11-13
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

输入一行上的变化能够传到多个输出列。这组输入来自 ONNX 1.18.0 的节点测试。先核对原模型输出与标准张量，再只改第一个输入中的一个值。

把输入 `a` 展平后，将索引 6 处的值从 `0.9500884` 改为 `1.950089`。输出 `c` 有 3 个位置的数值发生变化。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `a` | `float32` | `[3, 4]` | `1.764052, 0.4001572, 0.978738, 2.240893` |
| `b` | `float32` | `[4, 3]` | `0.7610377, 0.121675, 0.4438632, 0.3336743` |

该节点没有写入显式属性。可在下面链接的模型文件中核对节点及输入排列。

## 运行实验
在 Python 3.13 环境中安装下面的版本，把[实验脚本](/labs/onnx_lab.py)保存为 `onnx_lab.py`，然后在同一目录运行 Python 代码。测试模型和参照张量随 ONNX 软件包安装。
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_matmul_2d", 6)
```

## 输出结果

```text
a[flat 6]: 0.9500884 -> 1.950089
c: [3, 3] -> [3, 3]
changed = 3
first [1, 0]: 1.293702 -> 1.606769
```
浮点位置按相对容差 1e-5、绝对容差 1e-6 比较，整数与布尔值逐项精确比较。若形状不同，脚本只列出前后形状。

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_matmul_2d](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_matmul_2d)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ONNX MatMul：3 维](/zh/blog/ai-onnx-matmul-3d/)
- [2026-11 教程归档](/zh/blog/month/2026-11/)

## 读后有感
我会先在输出 `c` 的 `[1, 0]` 设检查点。该位置从 `1.293702` 变到 `1.606769`，同一输出共有 3 个位置越过容差。只看张量的第一个值可能漏掉这次变化。

## 思考
保留其他输入，在 `a` 的另一个有效位置作同样改动。你预计哪些输出位置仍会变化，怎样验证这个预期？

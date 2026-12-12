---
title: "ONNX Gemm：beta"
description: "在 ONNX 13 号算子集中观察矩阵乘积与偏置。固定 test_gemm_beta 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
pubDate: 2026-02-23
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

改动一个值可以经由另一个矩阵影响一行或一列。这组输入来自 ONNX 1.18.0 的节点测试。先核对原模型输出与标准张量，再只改第一个输入中的一个值。

把输入 `a` 展平后，将索引 7 处的值从 `0.891773` 改为 `1.891773`。输出 `y` 有 4 个位置的数值发生变化。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `a` | `float32` | `[2, 7]` | `0.5488135, 0.7151893, 0.6027634, 0.5448832` |
| `b` | `float32` | `[7, 4]` | `0.07103606, 0.0871293, 0.0202184, 0.8326198` |
| `c` | `float32` | `[1, 4]` | `0.6976312, 0.06022547, 0.6667667, 0.6706378` |

模型显式指定的属性为 `{"beta": 0.5}`。

## 运行实验
在 Python 3.13 环境中安装下面的版本，把[实验脚本](/labs/onnx_lab.py)保存为 `onnx_lab.py`，然后在同一目录运行 Python 代码。测试模型和参照张量随 ONNX 软件包安装。
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_gemm_beta", 7)
```

## 输出结果

```text
a[flat 7]: 0.891773 -> 1.891773
y: [2, 4] -> [2, 4]
changed = 4
first [1, 0]: 2.476617 -> 2.547653
```
浮点位置按相对容差 1e-5、绝对容差 1e-6 比较，整数与布尔值逐项精确比较。若形状不同，脚本只列出前后形状。

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_gemm_beta](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_gemm_beta)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [2026-02 教程归档](/zh/blog/month/2026-02/)

## 读后有感
我会先在输出 `y` 的 `[1, 0]` 设检查点。该位置从 `2.476617` 变到 `2.547653`，同一输出共有 4 个位置越过容差。只看张量的第一个值可能漏掉这次变化。

## 思考
保留其他输入，在 `a` 的另一个有效位置作同样改动。你预计哪些输出位置仍会变化，怎样验证这个预期？

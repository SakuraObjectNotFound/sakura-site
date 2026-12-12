---
title: "ONNX MelWeightMatrix：梅尔滤波权重的单点扰动"
description: "在 ONNX 17 号算子集中观察梅尔滤波权重。固定 test_melweightmatrix 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
pubDate: 2026-10-03
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

频率桶数和梅尔桶数共同决定滤波器组布局。这组输入来自 ONNX 1.18.0 的节点测试。先核对原模型输出与标准张量，再只改第一个输入中的一个值。

把输入 `num_mel_bins` 展平后，将索引 0 处的值从 `8` 改为 `9`。输出 `output` 的形状从 `[9, 8]` 变成 `[9, 9]`。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `num_mel_bins` | `int32` | `[]` | `8` |
| `dft_length` | `int32` | `[]` | `16` |
| `sample_rate` | `int32` | `[]` | `8192` |
| `lower_edge_hertz` | `float32` | `[]` | `0` |
| `upper_edge_hertz` | `float32` | `[]` | `4096` |

该节点没有写入显式属性。可在下面链接的模型文件中核对节点及输入排列。

## 运行实验
在 Python 3.13 环境中安装下面的版本，把[实验脚本](/labs/onnx_lab.py)保存为 `onnx_lab.py`，然后在同一目录运行 Python 代码。测试模型和参照张量随 ONNX 软件包安装。
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_melweightmatrix", 0)
```

## 输出结果

```text
num_mel_bins[flat 0]: 8 -> 9
output: [9, 8] -> [9, 9]
```
浮点位置按相对容差 1e-5、绝对容差 1e-6 比较，整数与布尔值逐项精确比较。若形状不同，脚本只列出前后形状。

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_melweightmatrix](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_melweightmatrix)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [2026-10 教程归档](/zh/blog/month/2026-10/)

## 读后有感
输出 `output` 从 `[9, 8]` 变成 `[9, 9]`。调用方需要先重新核对形状，再决定怎样比较对应元素。

## 思考
这个输入只有一个位置。若保持类型和形状、改用另一个有效取值，哪一种输出最值得先检查？

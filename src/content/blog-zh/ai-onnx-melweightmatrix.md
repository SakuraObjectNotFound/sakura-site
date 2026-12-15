---
title: "ONNX MelWeightMatrix：梅尔滤波权重的单点扰动"
description: "先别急着逐项找不同，连形状都变了。ONNX MelWeightMatrix 的 test_melweightmatrix 里，num_mel_bins 展平后下标 0 处的值从 8 改为 9，输出 output 的形状从 [9, 8] 变成 [9, 9]。"
pubDate: 2026-10-03
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

频率桶数和梅尔桶数共同决定滤波器组布局。

把输入 `num_mel_bins` 展平后，将索引 0 处的值从 `8` 改为 `9`。输出 `output` 的形状从 `[9, 8]` 变成 `[9, 9]`。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `num_mel_bins` | `int32` | `[]` | `8` |
| `dft_length` | `int32` | `[]` | `16` |
| `sample_rate` | `int32` | `[]` | `8192` |
| `lower_edge_hertz` | `float32` | `[]` | `0` |
| `upper_edge_hertz` | `float32` | `[]` | `4096` |

该节点使用默认属性。

## 运行实验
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

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_melweightmatrix](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_melweightmatrix)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [2026-10 教程归档](/zh/blog/month/2026-10/)

## 读后有感

输出 `output` 从 `[9, 8]` 变成 `[9, 9]`。调用方需要先重新核对形状，再决定怎样比较对应元素。

## 思考

在 `test_melweightmatrix` 中，若只替换这个标量或单元素输入的值，保留类型和形状，你会先核对哪一项输出？

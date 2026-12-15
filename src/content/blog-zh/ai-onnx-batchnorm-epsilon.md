---
title: "ONNX BatchNormalization：稳定项"
description: "谁跟着变了？逐项点名，输出里只有一个位置应声。ONNX BatchNormalization（opset 15，test_batchnorm_epsilon）中，x 展平后下标 60 处的值从 -0.2961004 改为 0.7038996。"
pubDate: 2026-06-22
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

通道统计量、缩放系数及偏置都参与输出计算。

把输入 `x` 展平后，将索引 60 处的值从 `-0.2961004` 改为 `0.7038996`。输出 `y` 有 1 个位置的数值发生变化。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `x` | `float32` | `[2, 3, 4, 5]` | `0.4074618, 1.343954, -0.818221, 0.08270994` |
| `s` | `float32` | `[3]` | `0.7133896, -0.7280577, 0.8395165` |
| `bias` | `float32` | `[3]` | `1.239021, -1.784804, -0.7961859` |
| `mean` | `float32` | `[3]` | `-1.400541, -0.1843506, -1.391193` |
| `var` | `float32` | `[3]` | `0.0446123, 0.7997959, 0.07695644` |

模型显式指定的属性为 `{"epsilon": 0.009999999776482582}`。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_batchnorm_epsilon", 60)
```

## 输出结果

```text
x[flat 60]: -0.2961004 -> 0.7038996
y: [2, 3, 4, 5] -> [2, 3, 4, 5]
changed = 1
first [1, 0, 0, 0]: 4.610528 -> 7.663209
```

## 换一个输入位置

```python
probe("test_batchnorm_epsilon", 0)
```

```text
x[flat 0]: 0.4074618 -> 1.407462
y: [2, 3, 4, 5] -> [2, 3, 4, 5]
changed = 1
first [0, 0, 0, 0]: 6.758279 -> 9.810962
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_batchnorm_epsilon](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_batchnorm_epsilon)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ONNX BatchNormalization：按通道归一化的单点扰动](/zh/blog/ai-onnx-batchnorm-example/)
- [2026-06 教程归档](/zh/blog/month/2026-06/)

## 读后有感

在 `BatchNormalization` 的两次实验里，`changed` 都是 1。改输入索引 60，输出 `[1, 0, 0, 0]` 从 `4.610528` 变为 `7.663209`。改索引 0，变化移到了 `[0, 0, 0, 0]`，从 `6.758279` 变为 `9.810962`。只检查变化数量，坐标写错了也察觉不到。

## 思考

给 `test_batchnorm_epsilon` 写测试时，如果两个位置的结果恰好对调，只检查变化数量会漏掉什么？怎样同时验证 `[1, 0, 0, 0]` 和 `[0, 0, 0, 0]`？

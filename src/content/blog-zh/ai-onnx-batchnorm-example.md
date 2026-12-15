---
title: "ONNX BatchNormalization：按通道归一化的单点扰动"
description: "把两份输出叠起来，容差之外只亮一个点。ONNX BatchNormalization（opset 15，test_batchnorm_example）中，x 展平后下标 60 处的值从 -0.6724604 改为 0.3275396。"
pubDate: 2026-04-22
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

通道统计量、缩放系数及偏置都参与输出计算。

把输入 `x` 展平后，将索引 60 处的值从 `-0.6724604` 改为 `0.3275396`。输出 `y` 有 1 个位置的数值发生变化。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `x` | `float32` | `[2, 3, 4, 5]` | `1.764052, 0.4001572, 0.978738, 2.240893` |
| `s` | `float32` | `[3]` | `0.3764255, -1.099401, 0.2982382` |
| `bias` | `float32` | `[3]` | `1.326386, -0.6945679, -0.1496345` |
| `mean` | `float32` | `[3]` | `-0.4351535, 1.849264, 0.6722947` |
| `var` | `float32` | `[3]` | `0.9755215, 0.8558034, 0.01171408` |

该节点使用默认属性。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_batchnorm_example", 60)
```

## 输出结果

```text
x[flat 60]: -0.6724604 -> 0.3275396
y: [2, 3, 4, 5] -> [2, 3, 4, 5]
changed = 1
first [1, 0, 0, 0]: 1.235944 -> 1.617061
```

## 换一个输入位置

```python
probe("test_batchnorm_example", 0)
```

```text
x[flat 0]: 1.764052 -> 2.764052
y: [2, 3, 4, 5] -> [2, 3, 4, 5]
changed = 1
first [0, 0, 0, 0]: 2.164541 -> 2.545658
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_batchnorm_example](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_batchnorm_example)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ONNX BatchNormalization：稳定项 训练 模式](/zh/blog/ai-onnx-batchnorm-epsilon-training-mode/)
- [2026-04 教程归档](/zh/blog/month/2026-04/)

## 读后有感

在 `BatchNormalization` 的两次实验里，`changed` 都是 1。改输入索引 60，输出 `[1, 0, 0, 0]` 从 `1.235944` 变为 `1.617061`。改索引 0，变化移到了 `[0, 0, 0, 0]`，从 `2.164541` 变为 `2.545658`。只检查变化数量，坐标写错了也察觉不到。

## 思考

给 `test_batchnorm_example` 写测试时，如果两个位置的结果恰好对调，只检查变化数量会漏掉什么？怎样同时验证 `[1, 0, 0, 0]` 和 `[0, 0, 0, 0]`？

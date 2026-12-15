---
title: "ONNX InstanceNormalization：稳定项"
description: "一处小改动，在输出端收到了 20 份回信。ONNX InstanceNormalization（opset 22，test_instancenorm_epsilon）中，x 展平后下标 60 处的值从 -0.6724604 改为 0.3275396。"
pubDate: 2026-11-16
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

改动会参与同一样本、同一通道其他位置使用的统计量。

把输入 `x` 展平后，将索引 60 处的值从 `-0.6724604` 改为 `0.3275396`。输出 `y` 有 20 个位置的数值发生变化。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `x` | `float32` | `[2, 3, 4, 5]` | `1.764052, 0.4001572, 0.978738, 2.240893` |
| `s` | `float32` | `[3]` | `0.3764255, -1.099401, 0.2982382` |
| `bias` | `float32` | `[3]` | `1.326386, -0.6945679, -0.1496345` |

模型显式指定的属性为 `{"epsilon": 0.009999999776482582}`。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_instancenorm_epsilon", 60)
```

## 输出结果

```text
x[flat 60]: -0.6724604 -> 0.3275396
y: [2, 3, 4, 5] -> [2, 3, 4, 5]
changed = 20
first [1, 0, 0, 0]: 1.164026 -> 1.641211
```

## 换一个输入位置

```python
probe("test_instancenorm_epsilon", 0)
```

```text
x[flat 0]: 1.764052 -> 2.764052
y: [2, 3, 4, 5] -> [2, 3, 4, 5]
changed = 20
first [0, 0, 0, 0]: 1.851736 -> 2.177485
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_instancenorm_epsilon](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_instancenorm_epsilon)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [2026-11 教程归档](/zh/blog/month/2026-11/)

## 读后有感

在 `InstanceNormalization` 中分别改动 `x` 的展平索引 60 和 0，`y` 各有 20 项变化，最先报告的坐标分别是 `[1, 0, 0, 0]` 和 `[0, 0, 0, 0]`。我会把脚本里的 `positions` 完整打印出来，求两个索引集合的交集，看看哪些输出同时受这两处输入影响。

## 思考

在 `test_instancenorm_epsilon` 里，若只记录 `first`，能判断这两组各 20 个位置有多少处重叠吗？还需要保存哪些索引？

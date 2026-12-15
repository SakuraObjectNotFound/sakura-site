---
title: "ONNX RMSNormalization：沿轴 3 处理 4 维张量"
description: "在 ONNX RMSNormalization 的 test_rms_normalization_4d_axis3 样例里，X 展平后下标 60 处的值从 -0.6724604 改为 0.3275396，其余输入不动。只动了一个数，输出却要画 5 个圈才能标完。"
pubDate: 2026-01-04
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

归一化轴上的元素共用均方根分母。

把输入 `X` 展平后，将索引 60 处的值从 `-0.6724604` 改为 `0.3275396`。输出 `Y` 有 5 个位置的数值发生变化。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `X` | `float32` | `[2, 3, 4, 5]` | `1.764052, 0.4001572, 0.978738, 2.240893` |
| `W` | `float32` | `[5]` | `-0.2226057, -0.9130792, -1.681218, -0.8889713` |

模型显式指定的属性为 `{"axis": 3}`。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_rms_normalization_4d_axis3", 60)
```

## 输出结果

```text
X[flat 60]: -0.6724604 -> 0.3275396
Y: [2, 3, 4, 5] -> [2, 3, 4, 5]
changed = 5
first [1, 0, 0, 0]: 0.1622839 -> -0.082458
```

## 换一个输入位置

```python
probe("test_rms_normalization_4d_axis3", 0)
```

```text
X[flat 0]: 1.764052 -> 2.764052
Y: [2, 3, 4, 5] -> [2, 3, 4, 5]
changed = 5
first [0, 0, 0, 0]: -0.2460135 -> -0.3310955
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_rms_normalization_4d_axis3](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_rms_normalization_4d_axis3)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [2026-01 教程归档](/zh/blog/month/2026-01/)

## 读后有感

在 `RMSNormalization` 中分别改动 `X` 的展平索引 60 和 0，`Y` 各有 5 项变化，最先报告的坐标分别是 `[1, 0, 0, 0]` 和 `[0, 0, 0, 0]`。我会把脚本里的 `positions` 完整打印出来，求两个索引集合的交集，看看哪些输出同时受这两处输入影响。

## 思考

在 `test_rms_normalization_4d_axis3` 里，若只记录 `first`，能判断这两组各 5 个位置有多少处重叠吗？还需要保存哪些索引？

---
title: "ONNX Einsum：批量矩阵乘法"
description: "这次有连锁反应，4 个输出位置的差异越过了容差。在 ONNX Einsum 的 test_einsum_batch_matmul 样例里，x 展平后下标 15 处的值从 0.3336743 改为 1.333674，其余输入不动。"
pubDate: 2026-11-24
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

重复出现和从输出省略的下标决定沿哪些轴求和。

把输入 `x` 展平后，将索引 15 处的值从 `0.3336743` 改为 `1.333674`。输出 `z` 有 4 个位置的数值发生变化。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `x` | `float64` | `[5, 2, 3]` | `1.764052, 0.4001572, 0.978738, 2.240893` |
| `y` | `float64` | `[5, 3, 4]` | `0.1549474, 0.3781625, -0.8877857, -1.980796` |

模型显式指定的属性为 `{"equation": "bij, bjk -> bik"}`。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_einsum_batch_matmul", 15)
```

## 输出结果

```text
x[flat 15]: 0.3336743 -> 1.333674
z: [5, 2, 4] -> [5, 2, 4]
changed = 4
first [2, 1, 0]: -0.7903074 -> -0.8184896
```

## 换一个输入位置

```python
probe("test_einsum_batch_matmul", 0)
```

```text
x[flat 0]: 1.764052 -> 2.764052
z: [5, 2, 4] -> [5, 2, 4]
changed = 4
first [0, 0, 0]: -0.2449757 -> -0.09002823
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_einsum_batch_matmul](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_einsum_batch_matmul)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ONNX Einsum：转置](/zh/blog/ai-onnx-einsum-transpose/)
- [2026-11 教程归档](/zh/blog/month/2026-11/)

## 读后有感

在 `Einsum` 中分别改动 `x` 的展平索引 15 和 0，`z` 各有 4 项变化，最先报告的坐标分别是 `[2, 1, 0]` 和 `[0, 0, 0]`。我会把脚本里的 `positions` 完整打印出来，求两个索引集合的交集，看看哪些输出同时受这两处输入影响。

## 思考

在 `test_einsum_batch_matmul` 里，若只记录 `first`，能判断这两组各 4 个位置有多少处重叠吗？还需要保存哪些索引？

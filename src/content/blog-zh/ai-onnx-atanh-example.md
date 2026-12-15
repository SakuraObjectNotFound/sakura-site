---
title: "ONNX Atanh：反双曲正切的单点扰动"
description: "在 ONNX Atanh 的 test_atanh_example 样例里，x 展平后下标 1 处的值从 0 改为 1，其余输入不动。把两份输出叠起来，容差之外只亮一个点。"
pubDate: 2026-07-14
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

接近开区间两端的输入值得分开测试。

把输入 `x` 展平后，将索引 1 处的值从 `0` 改为 `1`。输出 `y` 有 1 个位置的数值发生变化。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `x` | `float32` | `[3]` | `-0.5, 0, 0.5` |

该节点使用默认属性。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_atanh_example", 1)
```

## 输出结果

```text
x[flat 1]: 0 -> 1
y: [3] -> [3]
changed = 1
first [1]: 0 -> inf
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_atanh_example](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_atanh_example)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [2026-07 教程归档](/zh/blog/month/2026-07/)

## 读后有感

看到 `inf` 时，我先查了输入。原来的 0 加一，正好碰到反双曲正切的边界。沿着 0.9、0.99、0.999 逼近 1，函数值会越来越大。这里的无穷大来自边界，和超过 1 后出现的 `NaN` 要分开记录。

## 思考

如果只用 `isnan` 检查这份结果，会漏掉哪个位置？改用 `isfinite` 会怎样？

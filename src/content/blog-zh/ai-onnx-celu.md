---
title: "ONNX Celu：CELU 激活的单点扰动"
description: "在 ONNX 12 号算子集中观察CELU 激活。固定 test_celu 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
pubDate: 2026-07-10
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

负半轴使用由 alpha 控制的指数分支。

把输入 `X` 展平后，将索引 13 处的值从 `0.01665257` 改为 `1.016653`。输出 `Y` 有 1 个位置的数值发生变化。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `X` | `float32` | `[3, 3, 3, 1]` | `0.8439683, 0.5665144, 0.05836735, 0.02916367` |

模型显式指定的属性为 `{"alpha": 2.0}`。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_celu", 13)
```

## 输出结果

```text
X[flat 13]: 0.01665257 -> 1.016653
Y: [3, 3, 3, 1] -> [3, 3, 3, 1]
changed = 1
first [1, 1, 1, 0]: 0.01665257 -> 1.016653
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_celu](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_celu)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [2026-07 教程归档](/zh/blog/month/2026-07/)

## 读后有感
我会先在输出 `Y` 的 `[1, 1, 1, 0]` 设检查点。该位置从 `0.01665257` 变到 `1.016653`，同一输出共有 1 个位置越过容差。只看张量的第一个值可能漏掉这次变化。

## 思考
`Y` 有 26 个位置保持在容差内。选其中一个与变化位置作对照，能从索引推断它们各自依赖哪些输入吗？

---
title: "ONNX AveragePool：2 维 步幅"
description: "在 ONNX 22 号算子集中观察局部平均池化。固定 test_averagepool_2d_strides 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
pubDate: 2026-02-21
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

只有覆盖改动位置的窗口会接收这次变化。

把输入 `x` 展平后，将索引 1536 处的值从 `-1.61936` 改为 `-0.61936`。输出 `y` 有 2 个位置的数值发生变化。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `x` | `float32` | `[1, 3, 32, 32]` | `1.764052, 0.4001572, 0.978738, 2.240893` |

模型显式指定的属性为 `{"kernel_shape": [5, 5], "strides": [3, 3]}`。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_averagepool_2d_strides", 1536)
```

## 输出结果

```text
x[flat 1536]: -1.61936 -> -0.61936
y: [1, 3, 10, 10] -> [1, 3, 10, 10]
changed = 2
first [0, 1, 4, 0]: 0.07480925 -> 0.1148093
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_averagepool_2d_strides](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_averagepool_2d_strides)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ONNX AveragePool：1 维 默认参数](/zh/blog/ai-onnx-averagepool-1d-default/)
- [2026-02 教程归档](/zh/blog/month/2026-02/)

## 读后有感
我会先在输出 `y` 的 `[0, 1, 4, 0]` 设检查点。该位置从 `0.07480925` 变到 `0.1148093`，同一输出共有 2 个位置越过容差。只看张量的第一个值可能漏掉这次变化。

## 思考
`y` 有 298 个位置保持在容差内。选其中一个与变化位置作对照，能从索引推断它们各自依赖哪些输入吗？

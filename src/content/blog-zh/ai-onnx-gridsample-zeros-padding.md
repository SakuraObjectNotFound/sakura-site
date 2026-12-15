---
title: "ONNX GridSample：零值 填充"
description: "在 ONNX GridSample 的 test_gridsample_zeros_padding 样例里，X 展平后下标 3 处的值从 3 改为 4，其余输入不动。谁说一人只能带一位朋友？输出端有 2 处变化。"
pubDate: 2026-04-14
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

插值和越界处理决定每个输出使用哪些来源像素。

把输入 `X` 展平后，将索引 3 处的值从 `3` 改为 `4`。输出 `Y` 有 2 个位置的数值发生变化。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `X` | `float32` | `[1, 1, 3, 2]` | `0, 1, 2, 3` |
| `Grid` | `float32` | `[1, 2, 4, 2]` | `-10, -10, -5, -5` |

模型显式指定的属性为 `{"padding_mode": "zeros"}`。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_gridsample_zeros_padding", 3)
```

## 输出结果

```text
X[flat 3]: 3 -> 4
Y: [1, 1, 2, 4] -> [1, 1, 2, 4]
changed = 2
first [0, 0, 0, 2]: 1.7 -> 1.91
```

## 换一个输入位置

```python
probe("test_gridsample_zeros_padding", 0)
```

```text
X[flat 0]: 0 -> 1
Y: [1, 1, 2, 4] -> [1, 1, 2, 4]
changed = 2
first [0, 0, 0, 2]: 1.7 -> 1.91
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_gridsample_zeros_padding](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_gridsample_zeros_padding)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ONNX GridSample：边界 填充](/zh/blog/ai-onnx-gridsample-border-padding/)
- [2026-04 教程归档](/zh/blog/month/2026-04/)

## 读后有感

在 `GridSample` 中分别改动 `X` 的展平索引 3 和 0，`Y` 各有 2 项变化，最先报告的坐标分别是 `[0, 0, 0, 2]` 和 `[0, 0, 0, 2]`。我会把脚本里的 `positions` 完整打印出来，求两个索引集合的交集，看看哪些输出同时受这两处输入影响。

## 思考

在 `test_gridsample_zeros_padding` 里，若只记录 `first`，能判断这两组各 2 个位置有多少处重叠吗？还需要保存哪些索引？

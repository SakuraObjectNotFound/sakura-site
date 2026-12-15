---
title: "ONNX LpPool：2 维 填充"
description: "在 ONNX LpPool 的 test_lppool_2d_pads 样例里，x 展平后下标 1176 处的值从 0.4209183 改为 1.420918，其余输入不动。输入端只改一笔，输出端的清单却有 9 行变化要记。"
pubDate: 2026-10-23
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

池化区域决定哪些窗口包含改动位置。

把输入 `x` 展平后，将索引 1176 处的值从 `0.4209183` 改为 `1.420918`。输出 `y` 有 9 个位置的数值发生变化。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `x` | `float32` | `[1, 3, 28, 28]` | `1.764052, 0.4001572, 0.978738, 2.240893` |

模型显式指定的属性为 `{"kernel_shape": [3, 3], "p": 3, "pads": [2, 2, 2, 2]}`。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_lppool_2d_pads", 1176)
```

## 输出结果

```text
x[flat 1176]: 0.4209183 -> 1.420918
y: [1, 3, 30, 30] -> [1, 3, 30, 30]
changed = 9
first [0, 1, 14, 0]: 1.31736 -> 1.7191
```

## 换一个输入位置

```python
probe("test_lppool_2d_pads", 0)
```

```text
x[flat 0]: 1.764052 -> 2.764052
y: [1, 3, 30, 30] -> [1, 3, 30, 30]
changed = 9
first [0, 0, 0, 0]: 1.764052 -> 2.764052
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_lppool_2d_pads](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_lppool_2d_pads)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ONNX LpPool：2 维 膨胀率](/zh/blog/ai-onnx-lppool-2d-dilations/)
- [2026-10 教程归档](/zh/blog/month/2026-10/)

## 读后有感

在 `LpPool` 中分别改动 `x` 的展平索引 1176 和 0，`y` 各有 9 项变化，最先报告的坐标分别是 `[0, 1, 14, 0]` 和 `[0, 0, 0, 0]`。我会把脚本里的 `positions` 完整打印出来，求两个索引集合的交集，看看哪些输出同时受这两处输入影响。

## 思考

在 `test_lppool_2d_pads` 里，若只记录 `first`，能判断这两组各 9 个位置有多少处重叠吗？还需要保存哪些索引？

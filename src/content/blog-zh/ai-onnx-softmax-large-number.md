---
title: "ONNX Softmax：大数输入"
description: "在 ONNX Softmax 的 test_softmax_large_number 样例里，x 展平后下标 4 处的值从 10000 改为 10001，其余输入不动。这次有连锁反应，4 个输出位置的差异越过了容差。"
pubDate: 2026-07-20
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

改一个原始分数也可能移动同一切片中其他类别的概率。

把输入 `x` 展平后，将索引 4 处的值从 `10000` 改为 `10001`。输出 `y` 有 4 个位置的数值发生变化。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `x` | `float32` | `[2, 4]` | `0, 1, 2, 3` |

该节点使用默认属性。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_softmax_large_number", 4)
```

## 输出结果

```text
x[flat 4]: 10000 -> 10001
y: [2, 4] -> [2, 4]
changed = 4
first [1, 0]: 0.0320586 -> 0.08259454
```

## 换一个输入位置

```python
probe("test_softmax_large_number", 0)
```

```text
x[flat 0]: 0 -> 1
y: [2, 4] -> [2, 4]
changed = 4
first [0, 0]: 0.0320586 -> 0.08259454
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_softmax_large_number](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_softmax_large_number)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ONNX Softmax：默认参数 轴](/zh/blog/ai-onnx-softmax-default-axis/)
- [2026-07 教程归档](/zh/blog/month/2026-07/)

## 读后有感

在 `Softmax` 中分别改动 `x` 的展平索引 4 和 0，`y` 各有 4 项变化，最先报告的坐标分别是 `[1, 0]` 和 `[0, 0]`。我会把脚本里的 `positions` 完整打印出来，求两个索引集合的交集，看看哪些输出同时受这两处输入影响。

## 思考

在 `test_softmax_large_number` 里，若只记录 `first`，能判断这两组各 4 个位置有多少处重叠吗？还需要保存哪些索引？

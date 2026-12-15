---
title: "ONNX InstanceNormalization：实例归一化的单点扰动"
description: "找不同有点费眼睛，这一轮输出共变了 3 处。ONNX InstanceNormalization（opset 22，test_instancenorm_example）中，x 展平后下标 3 处的值从 2 改为 3。"
pubDate: 2026-12-06
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

改动会参与同一样本、同一通道其他位置使用的统计量。

把输入 `x` 展平后，将索引 3 处的值从 `2` 改为 `3`。输出 `y` 有 3 个位置的数值发生变化。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `x` | `float32` | `[1, 2, 1, 3]` | `-1, 0, 1, 2` |
| `s` | `float32` | `[2]` | `1, 1.5` |
| `bias` | `float32` | `[2]` | `0, 1` |

该节点使用默认属性。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_instancenorm_example", 3)
```

## 输出结果

```text
x[flat 3]: 2 -> 3
y: [1, 2, 1, 3] -> [1, 2, 1, 3]
changed = 3
first [0, 1, 0, 0]: -0.8371035 -> -0.06063616
```

## 换一个输入位置

```python
probe("test_instancenorm_example", 0)
```

```text
x[flat 0]: -1 -> 0
y: [1, 2, 1, 3] -> [1, 2, 1, 3]
changed = 3
first [0, 0, 0, 0]: -1.224736 -> -0.7070909
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_instancenorm_example](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_instancenorm_example)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ONNX InstanceNormalization：稳定项](/zh/blog/ai-onnx-instancenorm-epsilon/)
- [2026-12 教程归档](/zh/blog/month/2026-12/)

## 读后有感

在 `InstanceNormalization` 中分别改动 `x` 的展平索引 3 和 0，`y` 各有 3 项变化，最先报告的坐标分别是 `[0, 1, 0, 0]` 和 `[0, 0, 0, 0]`。我会把脚本里的 `positions` 完整打印出来，求两个索引集合的交集，看看哪些输出同时受这两处输入影响。

## 思考

在 `test_instancenorm_example` 里，若只记录 `first`，能判断这两组各 3 个位置有多少处重叠吗？还需要保存哪些索引？

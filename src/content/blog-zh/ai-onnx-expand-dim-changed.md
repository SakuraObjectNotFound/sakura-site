---
title: "ONNX Expand：广播后维度如何变化"
description: "输入端只改一笔，输出端的清单却有 12 行变化要记。ONNX Expand（opset 13，test_expand_dim_changed）中，data 展平后下标 1 处的值从 2 改为 3。"
pubDate: 2026-12-10
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

一个输入坐标可以映射到多个输出坐标。

把输入 `data` 展平后，将索引 1 处的值从 `2` 改为 `3`。输出 `expanded` 有 12 个位置的数值发生变化。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `data` | `float32` | `[3, 1]` | `1, 2, 3` |
| `new_shape` | `int64` | `[3]` | `2, 1, 6` |

该节点使用默认属性。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_expand_dim_changed", 1)
```

## 输出结果

```text
data[flat 1]: 2 -> 3
expanded: [2, 3, 6] -> [2, 3, 6]
changed = 12
first [0, 1, 0]: 2 -> 3
```

## 换一个输入位置

```python
probe("test_expand_dim_changed", 0)
```

```text
data[flat 0]: 1 -> 2
expanded: [2, 3, 6] -> [2, 3, 6]
changed = 12
first [0, 0, 0]: 1 -> 2
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_expand_dim_changed](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_expand_dim_changed)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ONNX Expand：维度 保持不变](/zh/blog/ai-onnx-expand-dim-unchanged/)
- [2026-12 教程归档](/zh/blog/month/2026-12/)

## 读后有感

在 `Expand` 中分别改动 `data` 的展平索引 1 和 0，`expanded` 各有 12 项变化，最先报告的坐标分别是 `[0, 1, 0]` 和 `[0, 0, 0]`。我会把脚本里的 `positions` 完整打印出来，求两个索引集合的交集，看看哪些输出同时受这两处输入影响。

## 思考

在 `test_expand_dim_changed` 里，若只记录 `first`，能判断这两组各 12 个位置有多少处重叠吗？还需要保存哪些索引？

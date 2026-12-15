---
title: "ONNX MatMul：4 维"
description: "输入端只改一笔，输出端的清单却有 3 行变化要记。ONNX MatMul（opset 13，test_matmul_4d）中，a 展平后下标 12 处的值从 1.488252 改为 2.488252。"
pubDate: 2026-06-06
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

输入一行上的变化能够传到多个输出列。

把输入 `a` 展平后，将索引 12 处的值从 `1.488252` 改为 `2.488252`。输出 `c` 有 3 个位置的数值发生变化。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `a` | `float32` | `[1, 2, 3, 4]` | `1.139401, -1.234826, 0.4023416, -0.6848101` |
| `b` | `float32` | `[1, 2, 4, 3]` | `0.01050002, 1.785871, 0.1269121, 0.4019894` |

该节点使用默认属性。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_matmul_4d", 12)
```

## 输出结果

```text
a[flat 12]: 1.488252 -> 2.488252
c: [1, 2, 3, 3] -> [1, 2, 3, 3]
changed = 3
first [0, 1, 0, 0]: 4.291556 -> 6.214498
```

## 换一个输入位置

```python
probe("test_matmul_4d", 0)
```

```text
a[flat 0]: 1.139401 -> 2.139401
c: [1, 2, 3, 3] -> [1, 2, 3, 3]
changed = 3
first [0, 0, 0, 0]: -2.326604 -> -2.316103
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_matmul_4d](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_matmul_4d)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [2026-06 教程归档](/zh/blog/month/2026-06/)

## 读后有感

在 `MatMul` 中分别改动 `a` 的展平索引 12 和 0，`c` 各有 3 项变化，最先报告的坐标分别是 `[0, 1, 0, 0]` 和 `[0, 0, 0, 0]`。我会把脚本里的 `positions` 完整打印出来，求两个索引集合的交集，看看哪些输出同时受这两处输入影响。

## 思考

在 `test_matmul_4d` 里，若只记录 `first`，能判断这两组各 3 个位置有多少处重叠吗？还需要保存哪些索引？

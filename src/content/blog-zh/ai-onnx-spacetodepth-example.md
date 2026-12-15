---
title: "ONNX SpaceToDepth：空间位置转为通道的单点扰动"
description: "谁跟着变了？逐项点名，输出里只有一个位置应声。在 ONNX SpaceToDepth 的 test_spacetodepth_example 样例里，x 展平后下标 12 处的值从 3 改为 4，其余输入不动。"
pubDate: 2026-03-09
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

改动会按分块布局移入通道轴。

把输入 `x` 展平后，将索引 12 处的值从 `3` 改为 `4`。输出 `y` 有 1 个位置的数值发生变化。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `x` | `float32` | `[1, 1, 4, 6]` | `0, 6, 1, 7` |

模型显式指定的属性为 `{"blocksize": 2}`。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_spacetodepth_example", 12)
```

## 输出结果

```text
x[flat 12]: 3 -> 4
y: [1, 4, 2, 3] -> [1, 4, 2, 3]
changed = 1
first [0, 0, 1, 0]: 3 -> 4
```

## 换一个输入位置

```python
probe("test_spacetodepth_example", 0)
```

```text
x[flat 0]: 0 -> 1
y: [1, 4, 2, 3] -> [1, 4, 2, 3]
changed = 1
first [0, 0, 0, 0]: 0 -> 1
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_spacetodepth_example](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_spacetodepth_example)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [2026-03 教程归档](/zh/blog/month/2026-03/)

## 读后有感

在 `SpaceToDepth` 的两次实验里，`changed` 都是 1。改输入索引 12，输出 `[0, 0, 1, 0]` 从 `3` 变为 `4`。改索引 0，变化移到了 `[0, 0, 0, 0]`，从 `0` 变为 `1`。只检查变化数量，坐标写错了也察觉不到。

## 思考

给 `test_spacetodepth_example` 写测试时，如果两个位置的结果恰好对调，只检查变化数量会漏掉什么？怎样同时验证 `[0, 0, 1, 0]` 和 `[0, 0, 0, 0]`？

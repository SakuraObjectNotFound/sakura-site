---
title: "ONNX Clip：边界内"
description: "输入换了个数，输出也恰好只换了一个。巧合吗？在 ONNX Clip 的 test_clip_inbounds 样例里，x 展平后下标 1 处的值从 0 改为 1，其余输入不动。"
pubDate: 2026-06-26
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

超过同一边界的多个值可以映射为相同输出。

把输入 `x` 展平后，将索引 1 处的值从 `0` 改为 `1`。输出 `y` 有 1 个位置的数值发生变化。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `x` | `float32` | `[3]` | `-1, 0, 1` |
| `min` | `float32` | `[]` | `-5` |
| `max` | `float32` | `[]` | `5` |

该节点使用默认属性。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_clip_inbounds", 1)
```

## 输出结果

```text
x[flat 1]: 0 -> 1
y: [3] -> [3]
changed = 1
first [1]: 0 -> 1
```

## 换一个输入位置

```python
probe("test_clip_inbounds", 0)
```

```text
x[flat 0]: -1 -> 0
y: [3] -> [3]
changed = 1
first [0]: -1 -> 0
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_clip_inbounds](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_clip_inbounds)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ONNX Clip：默认参数 最大值](/zh/blog/ai-onnx-clip-default-max/)
- [2026-06 教程归档](/zh/blog/month/2026-06/)

## 读后有感

在 `Clip` 的两次实验里，`changed` 都是 1。改输入索引 1，输出 `[1]` 从 `0` 变为 `1`。改索引 0，变化移到了 `[0]`，从 `-1` 变为 `0`。只检查变化数量，坐标写错了也察觉不到。

还有一组可以对照的输入。本例是 `float32 [3], float32 [], float32 []`，[`test_clip_default_inbounds`](/zh/blog/ai-onnx-clip-default-inbounds/) 用的是 `float32 [3]`。两边都按展平索引改值，先把索引还原成坐标再比较。

## 思考

给 `test_clip_inbounds` 写测试时，如果两个位置的结果恰好对调，只检查变化数量会漏掉什么？怎样同时验证 `[1]` 和 `[0]`？

---
title: "ONNX SpaceToDepth：空间位置转为通道的单点扰动，输入形状为 [2, 2, 6, 6]"
description: "对照表上只需要一支笔、一个圈，输出就这一处变了。在 ONNX SpaceToDepth 的 test_spacetodepth 样例里，x 展平后下标 72 处的值从 0.9767611 改为 1.976761，其余输入不动。"
pubDate: 2026-09-11
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

改动会按分块布局移入通道轴。

把输入 `x` 展平后，将索引 72 处的值从 `0.9767611` 改为 `1.976761`。输出 `y` 有 1 个位置的数值发生变化。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `x` | `float32` | `[2, 2, 6, 6]` | `0.5488135, 0.7151893, 0.6027634, 0.5448832` |

模型显式指定的属性为 `{"blocksize": 2}`。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_spacetodepth", 72)
```

## 输出结果

```text
x[flat 72]: 0.9767611 -> 1.976761
y: [2, 8, 3, 3] -> [2, 8, 3, 3]
changed = 1
first [1, 0, 0, 0]: 0.9767611 -> 1.976761
```

## 换一个输入位置

```python
probe("test_spacetodepth", 0)
```

```text
x[flat 0]: 0.5488135 -> 1.548814
y: [2, 8, 3, 3] -> [2, 8, 3, 3]
changed = 1
first [0, 0, 0, 0]: 0.5488135 -> 1.548814
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_spacetodepth](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_spacetodepth)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ONNX SpaceToDepth：空间位置转为通道的单点扰动](/zh/blog/ai-onnx-spacetodepth-example/)
- [2026-09 教程归档](/zh/blog/month/2026-09/)

## 读后有感

在 `SpaceToDepth` 的两次实验里，`changed` 都是 1。改输入索引 72，输出 `[1, 0, 0, 0]` 从 `0.9767611` 变为 `1.976761`。改索引 0，变化移到了 `[0, 0, 0, 0]`，从 `0.5488135` 变为 `1.548814`。只检查变化数量，坐标写错了也察觉不到。

## 思考

给 `test_spacetodepth` 写测试时，如果两个位置的结果恰好对调，只检查变化数量会漏掉什么？怎样同时验证 `[1, 0, 0, 0]` 和 `[0, 0, 0, 0]`？

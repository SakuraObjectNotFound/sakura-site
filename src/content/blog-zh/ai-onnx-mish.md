---
title: "ONNX Mish：Mish 激活的单点扰动"
description: "ONNX Mish（opset 22，test_mish）中，X 展平后下标 5000 处的值从 0.0010001 改为 1.001。在输出里玩找不同，这局只需圈一处。"
pubDate: 2026-12-11
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

靠近零时，输入因子和非线性门都会影响结果。

把输入 `X` 展平后，将索引 5000 处的值从 `0.0010001` 改为 `1.001`。输出 `Y` 有 1 个位置的数值发生变化。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `X` | `float32` | `[10000]` | `-10, -9.998, -9.995999, -9.993999` |

该节点使用默认属性。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_mish", 5000)
```

## 输出结果

```text
X[flat 5000]: 0.0010001 -> 1.001
Y: [10000] -> [10000]
changed = 1
first [5000]: 0.0006003801 -> 0.8661476
```

## 换一个输入位置

```python
probe("test_mish", 0)
```

```text
X[flat 0]: -10 -> -9
Y: [10000] -> [10000]
changed = 1
first [0]: -0.0004541771 -> -0.001110366
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_mish](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_mish)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [2026-12 教程归档](/zh/blog/month/2026-12/)

## 读后有感

在 `Mish` 的两次实验里，`changed` 都是 1。改输入索引 5000，输出 `[5000]` 从 `0.0006003801` 变为 `0.8661476`。改索引 0，变化移到了 `[0]`，从 `-0.0004541771` 变为 `-0.001110366`。只检查变化数量，坐标写错了也察觉不到。

## 思考

给 `test_mish` 写测试时，如果两个位置的结果恰好对调，只检查变化数量会漏掉什么？怎样同时验证 `[5000]` 和 `[0]`？

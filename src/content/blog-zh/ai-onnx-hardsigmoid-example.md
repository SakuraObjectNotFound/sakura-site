---
title: "ONNX HardSigmoid：分段线性的门的单点扰动"
description: "把两份输出叠起来，容差之外只亮一个点。在 ONNX HardSigmoid 的 test_hardsigmoid_example 样例里，x 展平后下标 1 处的值从 0 改为 1，其余输入不动。"
pubDate: 2026-11-11
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

超过任一裁剪边界后，局部输出可能保持固定。

把输入 `x` 展平后，将索引 1 处的值从 `0` 改为 `1`。输出 `y` 有 1 个位置的数值发生变化。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `x` | `float32` | `[3]` | `-1, 0, 1` |

模型显式指定的属性为 `{"alpha": 0.5, "beta": 0.6000000238418579}`。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_hardsigmoid_example", 1)
```

## 输出结果

```text
x[flat 1]: 0 -> 1
y: [3] -> [3]
changed = 1
first [1]: 0.6 -> 1
```

## 换一个输入位置

```python
probe("test_hardsigmoid_example", 0)
```

```text
x[flat 0]: -1 -> 0
y: [3] -> [3]
changed = 1
first [0]: 0.1 -> 0.6
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_hardsigmoid_example](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_hardsigmoid_example)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ONNX HardSigmoid：默认参数](/zh/blog/ai-onnx-hardsigmoid-default/)
- [2026-11 教程归档](/zh/blog/month/2026-11/)

## 读后有感

在 `HardSigmoid` 的两次实验里，`changed` 都是 1。改输入索引 1，输出 `[1]` 从 `0.6` 变为 `1`。改索引 0，变化移到了 `[0]`，从 `0.1` 变为 `0.6`。只检查变化数量，坐标写错了也察觉不到。

## 思考

给 `test_hardsigmoid_example` 写测试时，如果两个位置的结果恰好对调，只检查变化数量会漏掉什么？怎样同时验证 `[1]` 和 `[0]`？

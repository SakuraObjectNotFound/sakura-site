---
title: "ONNX QuantizeLinear：e5m2"
description: "在 ONNX QuantizeLinear 的 test_quantizelinear_e5m2 样例里，x 展平后下标 2 处的值从 2 改为 3，其余输入不动。输出端只留下一枚超过容差的脚印。"
pubDate: 2026-11-01
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

尺度和零点将一段连续范围映射到离散编码。

把输入 `x` 展平后，将索引 2 处的值从 `2` 改为 `3`。输出 `y` 有 1 个位置的数值发生变化。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `x` | `float32` | `[5]` | `0, 1, 2, 100000` |
| `y_scale` | `float32` | `[]` | `2` |
| `y_zero_point` | `(numpy.uint8, [('e5m2', 'u1')])` | `[1]` | `0` |

该节点使用默认属性。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_quantizelinear_e5m2", 2)
```

## 输出结果

```text
x[flat 2]: 2 -> 3
y: [5] -> [5]
changed = 1
first [2]: 60 -> 62
```

## 换一个输入位置

```python
probe("test_quantizelinear_e5m2", 0)
```

```text
x[flat 0]: 0 -> 1
y: [5] -> [5]
changed = 1
first [0]: 0 -> 56
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_quantizelinear_e5m2](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_quantizelinear_e5m2)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ONNX QuantizeLinear：分块 对称](/zh/blog/ai-onnx-quantizelinear-blocked-symmetric/)
- [2026-11 教程归档](/zh/blog/month/2026-11/)

## 读后有感

在 `QuantizeLinear` 的两次实验里，`changed` 都是 1。改输入索引 2，输出 `[2]` 从 `60` 变为 `62`。改索引 0，变化移到了 `[0]`，从 `0` 变为 `56`。只检查变化数量，坐标写错了也察觉不到。

## 思考

给 `test_quantizelinear_e5m2` 写测试时，如果两个位置的结果恰好对调，只检查变化数量会漏掉什么？怎样同时验证 `[2]` 和 `[0]`？

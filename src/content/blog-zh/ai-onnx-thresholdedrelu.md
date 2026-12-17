---
title: "ONNX ThresholdedRelu 的边界测试，恰好等于 2 会怎样？"
description: "用 nextafter 找到 2 两侧最近的 float32 值，实测严格大于的判定，再看为什么输入加一有时不改变任何输出。"
pubDate: 2026-08-01
firstPublished: 2026-12-12
updatedDate: "2026-12-17"
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

把阈值设为 2，输入正好是 2，输出应该为零。只测 1.9 和 2.1，哪怕把 `>` 写成 `>=` 也能通过。最小的反例就在两者之间。

下方的第一个样本从 0.1549474 增到 1.154947，前后都在阈值以下。第二次从 1.764052 增到 2.764052，越过阈值后整个值都被保留。两次都没有命中等号。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `x` | `float32` | `[3, 4, 5]` | `1.764052, 0.4001572, 0.978738, 2.240893` |

模型显式指定的属性为 `{"alpha": 2.0}`。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_thresholdedrelu", 30)
```

## 输出结果

```text
x[flat 30]: 0.1549474 -> 1.154947
y: [3, 4, 5] -> [3, 4, 5]
changed = 0
```

## 换一个输入位置

```python
probe("test_thresholdedrelu", 0)
```

```text
x[flat 0]: 1.764052 -> 2.764052
y: [3, 4, 5] -> [3, 4, 5]
changed = 1
first [0, 0, 0]: 0 -> 2.764052
```

## 在相邻的浮点数之间找边界

`nextafter` 返回指定方向上紧挨着的可表示数。三次输入在保留两位小数的日志里都显示为 2.00，输出却只有最右侧非零。排错时保留原始精度，直接检查输出数组。

```python
import numpy as np
from onnx import helper
from onnx.reference import ReferenceEvaluator

t = np.float32(2)
lo = np.nextafter(t, np.float32(0))
hi = np.nextafter(t, np.float32(3))
x = np.array([lo, t, hi], dtype=np.float32)
node = helper.make_node("ThresholdedRelu", ["x"], ["y"], alpha=2.0)
y = ReferenceEvaluator(node).run(None, {"x": x})[0]
np.testing.assert_array_equal(y, np.array([0, 0, hi], dtype=x.dtype))
```

## 资料与延伸阅读
- [ONNX ThresholdedRelu · opset 22](https://onnx.ai/onnx/operators/onnx__ThresholdedRelu.html#thresholdedrelu-22)
- [2025-05-12 · ONNX 1.18.0 · test_thresholdedrelu](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_thresholdedrelu)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [2026-08 教程归档](/zh/blog/month/2026-08/)
- [ThresholdedRelu 和先减阈值再做 ReLU，差值在哪里？](/zh/blog/ai-onnx-thresholdedrelu-example/)

## 读后有感

日志里三个相同的数字让我想到，排错时得先确认显示精度。舍入发生在打印的时候，模型比较的是舍入前的值。

## 思考

若在调用算子之前先把输入四舍五入到两位小数，最后一项还会通过吗？

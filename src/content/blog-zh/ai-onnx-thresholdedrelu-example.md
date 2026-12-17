---
title: "ThresholdedRelu 和先减阈值再做 ReLU，差值在哪里？"
description: "把 1.2 提高到 2.2，保留整个 2.2 还是只保留 0.2？比较两段数组运算，找出只数非零元素时会漏掉的错误。"
pubDate: 2026-02-13
firstPublished: 2026-12-12
updatedDate: "2026-12-17"
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

把 `ThresholdedRelu(x, alpha=2)` 简写成 `Relu(x - 2)`，在单元测试里可能看不出问题。如果只统计非零值，两个实现甚至会通过同一套测试。

用原始数据中的 1.2 做一次加一操作。ONNX 保留 2.2，而减法版本只剩约 0.2。若后面还要累加，误差会随通过阈值的元素数一起增加。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `x` | `float32` | `[5]` | `-1.5, 0, 1.2, 2` |

模型显式指定的属性为 `{"alpha": 2.0}`。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_thresholdedrelu_example", 2)
```

## 输出结果

```text
x[flat 2]: 1.2 -> 2.2
y: [5] -> [5]
changed = 1
first [2]: 0 -> 2.2
```

## 换一个输入位置

```python
probe("test_thresholdedrelu_example", 0)
```

```text
x[flat 0]: -1.5 -> -0.5
y: [5] -> [5]
changed = 0
```

## 同一张掩码，两种求和结果

在五元素的原始实验之外，再构造一个六元素数组，确保有两个数越过阈值。两个实现激活的位置一样，求和却相差 4。这里的 NumPy 代码只用于比较公式，运行 ONNX 样本的命令见上文。

```python
import numpy as np

x = np.array([-1.5, 0, 1.2, 2, 2.2, 4], dtype=np.float32)
keep = np.where(x > 2, x, 0)
shift = np.maximum(x - 2, 0)
np.testing.assert_array_equal(keep != 0, shift != 0)
np.testing.assert_allclose(keep - shift, [0, 0, 0, 0, 2, 2])
assert np.isclose(keep.sum() - shift.sum(), 4)
```

## 资料与延伸阅读
- [ONNX ThresholdedRelu · opset 22](https://onnx.ai/onnx/operators/onnx__ThresholdedRelu.html#thresholdedrelu-22)
- [2025-05-12 · ONNX 1.18.0 · test_thresholdedrelu_example](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_thresholdedrelu_example)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [2026-02 教程归档](/zh/blog/month/2026-02/)
- [ONNX ThresholdedRelu 的边界测试，恰好等于 2 会怎样？](/zh/blog/ai-onnx-thresholdedrelu/)

## 读后有感

定位到哪里变了，只完成了一半检查。保留下来的幅度决定了下一层实际拿到的输入。

## 思考

若改用最大值池化，示例中两种公式的输出还相差 4 吗？

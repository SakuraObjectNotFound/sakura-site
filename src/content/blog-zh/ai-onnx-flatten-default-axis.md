---
title: "ONNX Flatten 省略 axis 时，为什么输出是 5 × 24？"
description: "默认轴取 1，同样有 120 个数，为什么两份样本分别输出 5 × 24 和 2 × 60？固定输入排列，用 ONNX 参考实现验证省略属性的行为。"
pubDate: 2026-08-08
firstPublished: 2026-12-12
updatedDate: "2026-12-17"
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

一份测试把 120 个数排成了五行，另一份指定 `axis=1` 的测试只排了两行。如果先猜默认值，容易漏掉一个更简单的区别。

默认轴样本的形状是 `[5, 4, 3, 2]`，每行有 24 个值，所以 `divmod(60, 24)` 得到 `(2, 12)`。另一份样本用 `[2, 3, 4, 5]`，首维已经变了。要验证默认轴，就把这两个变量分开。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `a` | `float32` | `[5, 4, 3, 2]` | `0.5488135, 0.7151893, 0.6027634, 0.5448832` |

该节点没有写入显式属性。可在下面链接的模型文件中核对节点及输入排列。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_flatten_default_axis", 60)
```

## 输出结果

```text
a[flat 60]: 0.1589696 -> 1.15897
b: [5, 24] -> [5, 24]
changed = 1
first [2, 12]: 0.1589696 -> 1.15897
```

## 换一个输入位置

```python
probe("test_flatten_default_axis", 0)
```

```text
a[flat 0]: 0.5488135 -> 1.548814
b: [5, 24] -> [5, 24]
changed = 1
first [0, 0]: 0.5488135 -> 1.548814
```

## 给同一份输入跑三个节点

前两次比较完整数组。最后一次把轴改为 0，确认这组数据能够识别轴的变化。如果试验只用一个样本，第一维等于 1，最后这步就失去了区分力。

```python
import numpy as np
from onnx import helper
from onnx.reference import ReferenceEvaluator

x = np.arange(120, dtype=np.float32).reshape(5, 4, 3, 2)
def run(**attrs):
    node = helper.make_node("Flatten", ["x"], ["y"], **attrs)
    return ReferenceEvaluator(node).run(None, {"x": x})[0]

np.testing.assert_array_equal(run(), run(axis=1))
assert run().shape == (5, 24)
assert run()[2, 12] == 60
assert run(axis=0).shape == (1, 120)
```

## 资料与延伸阅读
- [ONNX Flatten · opset 23](https://onnx.ai/onnx/operators/onnx__Flatten.html#flatten-23)
- [2025-05-12 · ONNX 1.18.0 · test_flatten_default_axis](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_flatten_default_axis)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [2026-08 教程归档](/zh/blog/month/2026-08/)
- [ONNX Flatten 把两张图合成了一行，怎么查批次丢失？](/zh/blog/ai-onnx-flatten-axis0/)

## 读后有感

把两段输出抄到一起很快，花时间找出两次运行究竟改了什么更有用。这里仅仅是输入的第一维，就足以改变结果。

## 思考

如果每一维都等于 1，单靠输出形状能推断模型里写了哪个 axis 吗？

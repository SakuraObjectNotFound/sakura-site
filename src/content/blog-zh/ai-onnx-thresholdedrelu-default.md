---
title: "ONNX 导出漏掉 alpha，怎样用三个输入识别默认阈值？"
description: "固定同一批输入，对比省略 alpha、显式设为 1 和设为 2 的模型。选择落在两个阈值之间的数，定位导出时丢失的属性。"
pubDate: 2026-12-12
firstPublished: 2026-12-12
updatedDate: "2026-12-17"
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

训练时设了 `alpha=2`，导出后正数保留得更多。先从模型里取出这个节点，喂给它 0.5、1.5 和 2.5。若导出时漏掉参数，默认值 1 会放行中间那个数。

下面的默认样本也有一个这样的数。索引 30 加一后变成约 1.155，在默认阈值下能通过，换成 2 就会被置零。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `x` | `float32` | `[3, 4, 5]` | `1.764052, 0.4001572, 0.978738, 2.240893` |

该节点没有写入显式属性。可在下面链接的模型文件中核对节点及输入排列。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_thresholdedrelu_default", 30)
```

## 输出结果

```text
x[flat 30]: 0.1549474 -> 1.154947
y: [3, 4, 5] -> [3, 4, 5]
changed = 1
first [1, 2, 0]: 0 -> 1.154947
```

## 换一个输入位置

```python
probe("test_thresholdedrelu_default", 0)
```

```text
x[flat 0]: 1.764052 -> 2.764052
y: [3, 4, 5] -> [3, 4, 5]
changed = 1
first [0, 0, 0]: 1.764052 -> 2.764052
```

## 用两端的数当对照

三个节点都把 0.5 清零，也都保留 2.5。如果连这两项都不一致，先检查输入预处理或节点选择。中间值只能区分这两种候选阈值，不能单独证明属性被省略，还要查模型中的属性列表。

```python
import numpy as np
from onnx import helper
from onnx.reference import ReferenceEvaluator

def run(**attrs):
    node = helper.make_node("ThresholdedRelu", ["v"], ["out"], **attrs)
    values = np.array([0.5, 1.5, 2.5], dtype=np.float32)
    return ReferenceEvaluator(node).run(None, {"v": values})[0]

np.testing.assert_array_equal(run(), run(alpha=1.0))
assert run().tolist() == [0.0, 1.5, 2.5]
assert run(alpha=2.0).tolist() == [0.0, 0.0, 2.5]
```

## 资料与延伸阅读
- [ONNX ThresholdedRelu · opset 22](https://onnx.ai/onnx/operators/onnx__ThresholdedRelu.html#thresholdedrelu-22)
- [2025-05-12 · ONNX 1.18.0 · test_thresholdedrelu_default](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_thresholdedrelu_default)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [2026-12 教程归档](/zh/blog/month/2026-12/)
- [ONNX ThresholdedRelu 的边界测试，恰好等于 2 会怎样？](/zh/blog/ai-onnx-thresholdedrelu/)

## 读后有感

输出相同的两个节点，一个可能显式写了 1，另一个可能没有这个字段。回归测试和检查模型文件解决了不同的问题。

## 思考

要区分 1.0、1.5 和 2.0 三个候选阈值，选哪两个输入可以给出三种不同的输出组合？

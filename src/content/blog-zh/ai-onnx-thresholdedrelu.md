---
title: "ONNX ThresholdedRelu 边界测试，三个数分辨四种输出"
description: "分别检查等号、默认阈值与输出幅度，用相邻的 float32 数定位误差。"
pubDate: 2026-08-01
firstPublished: 2026-12-12
updatedDate: "2026-12-26"
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

排查激活层时，我会先看三个数。假设约定阈值是 2，输入依次为 1.5、2、2.5。只数有几个非零值，会漏掉最后一行和第一行的区别。

| 实现 | 1.5 | 2 | 2.5 |
|---|---|---|---|
| 严格大于 2 才原样通过 | 0 | 0 | 2.5 |
| 漏写属性，按默认值 1 | 1.5 | 2 | 2.5 |
| 把大于写成大于等于 | 0 | 2 | 2.5 |
| 先减 2 再做 ReLU | 0 | 0 | 0.5 |

从左往右查。第一列出现 1.5 就去读导出节点的属性。若第一列为零而第二列出现 2，再查比较符。最后一列只剩 0.5 则要核对运算本身。

## 复现实验

下载 [onnx_lab.py](/labs/onnx_lab.py)，在同一目录安装依赖。这里用 Python 3.13。先在终端执行安装命令，再把同一节的 Python 代码按顺序存入 `check.py`，与下载的脚本放在一起，执行 `python check.py`。单独试第二段时也要在开头写上 `from onnx_lab import probe`。每次探测只把一个输入值加一，输出中的 `first` 指第一个改变的位置。

```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

<a id="case-ai-onnx-thresholdedrelu"></a>

## ONNX ThresholdedRelu 的边界测试，恰好等于 2 会怎样？

把阈值设为 2，输入正好是 2，输出应该为零。只测 1.9 和 2.1，哪怕把 `>` 写成 `>=` 也能通过。最小的反例就在两者之间。

下方的第一个样本从 0.1549474 增到 1.154947，前后都在阈值以下。第二次从 1.764052 增到 2.764052，越过阈值后整个值都被保留。两次都没有命中等号。

| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `x` | `float32` | `[3, 4, 5]` | `1.764052, 0.4001572, 0.978738, 2.240893` |

模型显式指定的属性为 `{"alpha": 2.0}`。

```python
from onnx_lab import probe

probe("test_thresholdedrelu", 30)
```

```text
x[flat 30]: 0.1549474 -> 1.154947
y: [3, 4, 5] -> [3, 4, 5]
changed = 0
```

```python
probe("test_thresholdedrelu", 0)
```

```text
x[flat 0]: 1.764052 -> 2.764052
y: [3, 4, 5] -> [3, 4, 5]
changed = 1
first [0, 0, 0]: 0 -> 2.764052
```

### 在相邻的浮点数之间找边界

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

<a id="case-ai-onnx-thresholdedrelu-default"></a>

## ONNX 导出漏掉 alpha，怎样用三个输入识别默认阈值？

训练时设了 `alpha=2`，导出后正数保留得更多。先从模型里取出这个节点，喂给它 0.5、1.5 和 2.5。若导出时漏掉参数，默认值 1 会放行中间那个数。

下面的默认样本也有一个这样的数。索引 30 加一后变成约 1.155，在默认阈值下能通过，换成 2 就会被置零。

| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `x` | `float32` | `[3, 4, 5]` | `1.764052, 0.4001572, 0.978738, 2.240893` |

该节点没有写入显式属性。可在下面链接的模型文件中核对节点及输入排列。

```python
from onnx_lab import probe

probe("test_thresholdedrelu_default", 30)
```

```text
x[flat 30]: 0.1549474 -> 1.154947
y: [3, 4, 5] -> [3, 4, 5]
changed = 1
first [1, 2, 0]: 0 -> 1.154947
```

```python
probe("test_thresholdedrelu_default", 0)
```

```text
x[flat 0]: 1.764052 -> 2.764052
y: [3, 4, 5] -> [3, 4, 5]
changed = 1
first [0, 0, 0]: 1.764052 -> 2.764052
```

### 用两端的数当对照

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

<a id="case-ai-onnx-thresholdedrelu-example"></a>

## ThresholdedRelu 和先减阈值再做 ReLU，差值在哪里？

把 `ThresholdedRelu(x, alpha=2)` 简写成 `Relu(x - 2)`，在单元测试里可能看不出问题。如果只统计非零值，两个实现甚至会通过同一套测试。

用原始数据中的 1.2 做一次加一操作。ONNX 保留 2.2，而减法版本只剩约 0.2。若后面还要累加，误差会随通过阈值的元素数一起增加。

| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `x` | `float32` | `[5]` | `-1.5, 0, 1.2, 2` |

模型显式指定的属性为 `{"alpha": 2.0}`。

```python
from onnx_lab import probe

probe("test_thresholdedrelu_example", 2)
```

```text
x[flat 2]: 1.2 -> 2.2
y: [5] -> [5]
changed = 1
first [2]: 0 -> 2.2
```

```python
probe("test_thresholdedrelu_example", 0)
```

```text
x[flat 0]: -1.5 -> -0.5
y: [5] -> [5]
changed = 0
```

### 同一张掩码，两种求和结果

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

## 实验数据与算子定义

- [ONNX ThresholdedRelu · opset 22](https://onnx.ai/onnx/operators/onnx__ThresholdedRelu.html#thresholdedrelu-22)
- [2025-05-12 · ONNX 1.18.0 · test_thresholdedrelu](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_thresholdedrelu)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [2025-05-12 · ONNX 1.18.0 · test_thresholdedrelu_default](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_thresholdedrelu_default)
- [2025-05-12 · ONNX 1.18.0 · test_thresholdedrelu_example](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_thresholdedrelu_example)

## 读后有感

三格里只亮了一格，位置也对，差点收工。凑近一看，刚才送进去的 2.5 怎么只剩下 0.5 了？门槛设了两块钱，敢情过门还要收走两块。

## 思考

阈值还是 2。另一个实现把所有过线的数都写成 1，非零个数也能对上。只准给它一个数，填上输入和预期输出，让它没法蒙混过关。

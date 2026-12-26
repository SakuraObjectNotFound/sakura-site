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

这一层叫 ThresholdedRelu，它给输入的每个数划一条线，线的位置由 `alpha` 决定。假设线画在 2，只有严格大于 2 的数才原样留下，其余都写成 0。

给它三个数，1.5、2、2.5。下面第一行是期望的答卷，后三行是三种错法。要是只数有几个数留下，最后一行也能过关。

| 实现 | 1.5 | 2 | 2.5 |
|---|---|---|---|
| 严格大于 2 才原样通过 | 0 | 0 | 2.5 |
| 漏写属性，按默认值 1 | 1.5 | 2 | 2.5 |
| 把大于写成大于等于 | 0 | 2 | 2.5 |
| 先减 2 再做 ReLU | 0 | 0 | 0.5 |

从左往右查。第一列出现 1.5 就去读导出节点的属性。若第一列为零而第二列出现 2，再查比较符。最后一列只剩 0.5 则要核对运算本身。

## 复现实验

把 [onnx_lab.py](/labs/onnx_lab.py) 存进一个新目录，在目录里打开终端。用 Python 3.13 执行下面的安装命令。每次选一节，把其中的 Python 代码依次存入同目录的 `check.py`，执行 `python check.py`。只跑第二段时，在开头补上 `from onnx_lab import probe`。

读输出时当心两个零。`changed = 0` 说的是输入有一个数加了 1，输出却一处也没变。它没说整个输出数组都是 0。只有发生变化时，才会出现 `first` 那一行，列出第一处变化的坐标、旧值和新值。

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

这次又明确指定了 `{"alpha": 2.0}`。看 `first [2]` 后面的新值，越线时留下的是整个 2.2。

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

回到上一节那份 `[3, 4, 5]` 输入。仍旧把 30 号位置从约 0.155 加到 1.155。刚才没有 `first` 那一行，这回却多出 `first [1, 2, 0]`。同一个数，小于 2，大于 1。

在文末 `test_thresholdedrelu_default` 的模型文件里核对节点和输入顺序，这个节点没有写 `alpha`。再看后面的三次 `run`，哪两份输出一模一样？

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

换一组手写的六个数。越线的是 2.2 和 4。只看哪些位置非零，两个公式标出的格子相同，这就是相同的掩码。把数加起来试试。一个得到 `2.2 + 4 = 6.2`，另一个只剩 `0.2 + 2 = 2.2`。两个格子各少 2，合起来差了 4。下面的 NumPy 代码只比较这两个公式，前面的五元素样本才运行了 ONNX 节点。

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

门槛两块钱，兜里揣着两块五，够进门了吧。进去一摸口袋，剩五毛。原来我给程序装了个售票处。

## 思考

阈值还是 2。另一个实现把所有过线的数都写成 1，非零个数也能对上。只准给它一个数，填上输入和预期输出，让它没法蒙混过关。

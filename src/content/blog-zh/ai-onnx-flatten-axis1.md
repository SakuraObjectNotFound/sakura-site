---
title: "ONNX Flatten 的六组对照实验，跟踪第二张图的第一个像素"
description: "把同一批图排成两行，仍有可能串样本。沿着偏移量 60 比较不同轴、负轴和默认值，反查异常坐标。"
pubDate: 2026-08-09
firstPublished: 2026-12-12
updatedDate: "2026-12-26"
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

两张图各占一行，每行正好 60 个数。分类器拿到第一行，能肯定里面全是第一张图的数据吗？把第二张图第一个通道左上角的值加一。要是第一行有个数跟着变了，两张图就混在一起了。

输入的形状写成 `[2, 3, 4, 5]`。顺着读，有两张图（N），每张三个通道（C），每个通道高四行（H）、宽五列（W）。一个通道有 20 个数，第一张图一共占了 60 个。从 0 编号，它占去 0 到 59，刚才动过的那个数就排在 60 号。

ONNX 的 Flatten 把这串数重新排成行和列。`axis` 决定在哪儿把维度列表分成两边。比如 `axis=2`，左边相乘得 `2 × 3 = 6` 行，右边相乘得 `4 × 5 = 20` 列。哪一边空着，那边就算 1。标记前面正好排满三行，所以它在 `[3, 0]`。表里的行号和列号也从 0 开始。

| axis | 输出形状 | 标记坐标 | 一行装了什么 |
|---|---|---|---|
| 0 或 -4 | 1 × 120 | [0, 60] | 整批 |
| 1 或省略 | 2 × 60 | [1, 0] | 一张图 |
| 2 | 6 × 20 | [3, 0] | 一个通道 |
| 3 | 24 × 5 | [12, 0] | 一条扫描线 |
| 4 | 120 × 1 | [60, 0] | 一个数 |

把批次和通道交换一下，从 `[N,C,H,W]` 转成 `[C,N,H,W]`。先排第一张图的第一个通道，接下来就轮到第二张图的第一个通道了。标记前面只有 20 个数。即便最后仍排成两行各 60 个值，它也会落在 `[0,20]`，跑到第一张图那一行去了。

一个标记只检查了一个位置。下面先追踪 60 号，再回头查 0 号。最后一组换了输入形状，那时 60 号已经另有去处。

## 复现实验

用 Python 3.13。下载 [onnx_lab.py](/labs/onnx_lab.py)，在它所在的目录打开终端，先执行下面的安装命令。选一节，把其中的 Python 代码按顺序存进同目录的 `check.py`，再执行 `python check.py`。若只试第二段，文件开头也要有 `from onnx_lab import probe`。

每次 `probe` 都从原始样本开始，只给一个值加一。先看 `changed`，它数的是有几处输出发生了变化。`first` 后面的一对数才是第一个变化的行号和列号。最后的 `assert` 通过时不会多印一行。

```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

<a id="case-ai-onnx-flatten-axis0"></a>

## ONNX Flatten 把两张图合成了一行，怎么查批次丢失？

两张图一起推理，分类头只收到一行特征。要查清第一张图的末尾和第二张图的开头去了哪里，我会先给每张图填一个容易认的数。

对形状 `[2, 3, 4, 5]`，每张图占 60 个位置。`axis=0` 左侧没有维度，空乘积为 1，于是 120 个值都进了同一行。看下面的原始样本，第二张图的第一个值落在 `[0, 60]`。

| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `a` | `float32` | `[2, 3, 4, 5]` | `0.5488135, 0.7151893, 0.6027634, 0.5448832` |

从这里到负轴那一节，五个样本的输入形状和开头这四个数都相同。先看节点写着 `{"axis": 0}` 的这一份。

```python
from onnx_lab import probe

probe("test_flatten_axis0", 60)
```

```text
a[flat 60]: 0.1589696 -> 1.15897
b: [1, 120] -> [1, 120]
changed = 1
first [0, 60]: 0.1589696 -> 1.15897
```

```python
probe("test_flatten_axis0", 0)
```

```text
a[flat 0]: 0.5488135 -> 1.548814
b: [1, 120] -> [1, 120]
changed = 1
first [0, 0]: 0.5488135 -> 1.548814
```

### 用两种填充值检查样本边界

这段 NumPy 对照把两张图分别填成 11 和 22。同一行相邻两列出现不同标记，说明后面的逐行分类器会把两张图当成同一条输入。改用 `axis=1` 后，两个标记分别出现在两行开头。

```python
import numpy as np

batch = np.repeat([11, 22], 60).reshape(2, 3, 4, 5)
flat = batch.reshape(1, -1)
assert flat[0, 59:61].tolist() == [11, 22]
assert batch.reshape(2, -1)[:, 0].tolist() == [11, 22]
```

<a id="case-ai-onnx-flatten-axis1"></a>

## 用 ONNX Flatten 保留批次，给分类头加一条隔离测试

导出图给出 `[2, 60]`，每张图应该独占一行。形状检查能数清行，却回答不了第一行究竟装了谁的数据。试着只改第二张图的左上角。

这回节点写着 `{"axis": 1}`，第一维留下来当行数，余下的 `3 × 4 × 5` 个值排成一行。把这次的 `first` 和上一节并排看。两次动的都是 60 号，行号从 0 变成了 1。

```python
from onnx_lab import probe

probe("test_flatten_axis1", 60)
```

```text
a[flat 60]: 0.1589696 -> 1.15897
b: [2, 60] -> [2, 60]
changed = 1
first [1, 0]: 0.1589696 -> 1.15897
```

```python
probe("test_flatten_axis1", 0)
```

```text
a[flat 0]: 0.5488135 -> 1.548814
b: [2, 60] -> [2, 60]
changed = 1
first [0, 0]: 0.5488135 -> 1.548814
```

### 构造一个形状检查会放过的错误

下面另做一次实验。前面的 `probe` 给一个输入值加 1，看输出哪个位置跟着变。现在新建全零数组，只在第二张图的第一个位置写入 7。把通道挪到批次前，再强行重排成两行。从零开始计数，标记 7 出现在下标 [0, 20]，也就是第一行第 21 列。若生产模型出现同样的串样本现象，应沿输入方向检查前一个转置节点和预处理布局。

```python
import numpy as np

x = np.zeros((2, 3, 4, 5))
x[1, 0, 0, 0] = 7
right = x.reshape(2, -1)
wrong = x.transpose(1, 0, 2, 3).reshape(2, -1)
assert right.shape == wrong.shape == (2, 60)
assert np.argwhere(right).tolist() == [[1, 0]]
assert np.argwhere(wrong).tolist() == [[0, 20]]
```

<a id="case-ai-onnx-flatten-axis2"></a>

## ONNX Flatten 合并批次和通道后，怎样还原异常值的位置

日志只记了输出矩阵的 `[3, 7]`。原图有两张、每张三个通道，哪张图的哪个像素值得回看？

保持 `[N,C,H,W]` 的顺序，节点写着 `{"axis": 2}`。一张图的三个通道各占一行，每行 20 列。先看 60 号落在 `[3, 0]`，再往右数七格，就到了日志里的位置。

```python
from onnx_lab import probe

probe("test_flatten_axis2", 60)
```

```text
a[flat 60]: 0.1589696 -> 1.15897
b: [6, 20] -> [6, 20]
changed = 1
first [3, 0]: 0.1589696 -> 1.15897
```

```python
probe("test_flatten_axis2", 0)
```

```text
a[flat 0]: 0.5488135 -> 1.548814
b: [6, 20] -> [6, 20]
changed = 1
first [0, 0]: 0.5488135 -> 1.548814
```

### 用两次除法还原四维下标

`divmod` 一次返回商和余数。行号 3 除以通道数 3，得 `(1, 0)`，指第二张图的第一个通道。列号 7 除以宽度 5，得 `(1, 2)`，指这个通道里的第二行第三列。合起来是 `[1, 0, 1, 2]`。

误拿高度 4 当除数，`divmod(7, 4)` 得 `(1, 3)`，仍是合法位置。试试最后一列 19，除以 4 会得到行号 4，图上却只有 0 到 3 这四行。

```python
def locate(row, col):
    n, c = divmod(row, 3)
    h, w = divmod(col, 5)
    return n, c, h, w

assert locate(3, 7) == (1, 0, 1, 2)
assert locate(5, 19) == (1, 2, 3, 4)
```

<a id="case-ai-onnx-flatten-axis3"></a>

## ONNX Flatten 的行数为何变成 24，逐行求和算到了什么

同一批特征，按行求和后本来预期每个通道出一个数，实际却拿到 24 个。先看求和前矩阵的列数。只有五列，刚好是图像宽度。

节点写着 `{"axis": 3}`。宽度 5 单独留在右边，左边是 `2 × 3 × 4 = 24` 条扫描线。60 号正好排在行号 12 的开头。

```python
from onnx_lab import probe

probe("test_flatten_axis3", 60)
```

```text
a[flat 60]: 0.1589696 -> 1.15897
b: [24, 5] -> [24, 5]
changed = 1
first [12, 0]: 0.1589696 -> 1.15897
```

```python
probe("test_flatten_axis3", 0)
```

```text
a[flat 0]: 0.5488135 -> 1.548814
b: [24, 5] -> [24, 5]
changed = 1
first [0, 0]: 0.5488135 -> 1.548814
```

### 用四条扫描线核对通道总和

这一次把数换成 0 到 119 的连续整数。行号 12 上是 60 到 64，相加得 310。把行号 13、14、15 也加进来，才得到第二张图第一个通道的总和 1390。直接沿原数组的高、宽两维求和，也该得到这个数，一共六个通道各有一份。

```python
import numpy as np

x = np.arange(120).reshape(2, 3, 4, 5)
lines = x.reshape(24, 5).sum(axis=1)
channels = x.sum(axis=(2, 3))
assert lines[12] == sum(range(60, 65)) == 310
assert lines[12:16].sum() == channels[1, 0] == 1390
```

<a id="case-ai-onnx-flatten-negative-axis4"></a>

## ONNX Flatten 的负轴怎样换算，为什么 -4 有时等于 0

预处理多加了一个时间维，原本等价的两份模型突然输出不同的行数。配置里一份写 `-4`，一份写 `0`，导出前的测试用的是四维数据。

下面的节点写着 `{"axis": -4}`。负轴要加上输入的维数。原来有四维，`4 + (−4) = 0`，全部数据在一行。若在最前面加上长度为 7 的时间维，切分点变成 `5 + (−4) = 1`，结果就有 7 行了。另一份写死 `axis=0` 的模型仍然只有一行。

```python
from onnx_lab import probe

probe("test_flatten_negative_axis4", 60)
```

```text
a[flat 60]: 0.1589696 -> 1.15897
b: [1, 120] -> [1, 120]
changed = 1
first [0, 60]: 0.1589696 -> 1.15897
```

```python
probe("test_flatten_negative_axis4", 0)
```

```text
a[flat 0]: 0.5488135 -> 1.548814
b: [1, 120] -> [1, 120]
changed = 1
first [0, 0]: 0.5488135 -> 1.548814
```

### 给换算函数加上端点检查

Flatten 允许切在最后一维之后。用 `axis % rank` 归一化会把右端点 4 变成左端点 0，恰好把列向量变成行向量。下面的函数还会拒绝四维输入的 `-5`，可在导出时及早发现错误。

```python
from math import prod

def matrix(shape, axis):
    rank = len(shape)
    if not -rank <= axis <= rank:
        raise ValueError(axis)
    cut = rank + axis if axis < 0 else axis
    return prod(shape[:cut]), prod(shape[cut:])

assert matrix((2, 3, 4, 5), -4) == (1, 120)
assert matrix((7, 2, 3, 4, 5), -4) == (7, 120)
assert matrix((7, 2, 3, 4, 5), 0) == (1, 840)
assert matrix((2, 3, 4, 5), 4) == (120, 1)
```

<a id="case-ai-onnx-flatten-default-axis"></a>

## ONNX Flatten 省略 axis 时，为什么输出是 5 × 24？

一份测试把 120 个数排成了五行，另一份指定 `axis=1` 的测试只排了两行。如果先猜默认值，容易漏掉一个更简单的区别。

默认轴样本的形状是 `[5, 4, 3, 2]`，每行有 24 个值，所以 `divmod(60, 24)` 得到 `(2, 12)`。另一份样本用 `[2, 3, 4, 5]`，首维已经变了。要验证默认轴，就把这两个变量分开。

| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `a` | `float32` | `[5, 4, 3, 2]` | `0.5488135, 0.7151893, 0.6027634, 0.5448832` |

在文末的 `test_flatten_default_axis` 里查节点和输入顺序，会发现这一次属性列表是空的。下面用同一份五行数据，分别试省略 `axis`、写 1、写 0。

```python
from onnx_lab import probe

probe("test_flatten_default_axis", 60)
```

```text
a[flat 60]: 0.1589696 -> 1.15897
b: [5, 24] -> [5, 24]
changed = 1
first [2, 12]: 0.1589696 -> 1.15897
```

```python
probe("test_flatten_default_axis", 0)
```

```text
a[flat 0]: 0.5488135 -> 1.548814
b: [5, 24] -> [5, 24]
changed = 1
first [0, 0]: 0.5488135 -> 1.548814
```

### 给同一份输入跑三个节点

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

## 实验数据与算子定义

- [ONNX Flatten · opset 23](https://onnx.ai/onnx/operators/onnx__Flatten.html#flatten-23)
- [2025-05-12 · ONNX 1.18.0 · test_flatten_axis0](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_flatten_axis0)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [2025-05-12 · ONNX 1.18.0 · test_flatten_axis1](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_flatten_axis1)
- [2025-05-12 · ONNX 1.18.0 · test_flatten_axis2](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_flatten_axis2)
- [2025-05-12 · ONNX 1.18.0 · test_flatten_axis3](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_flatten_axis3)
- [2025-05-12 · ONNX 1.18.0 · test_flatten_negative_axis4](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_flatten_negative_axis4)
- [2025-05-12 · ONNX 1.18.0 · test_flatten_default_axis](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_flatten_default_axis)

## 读后有感

两张图，出来两行，乍一看谁也没串门。给全零数组做记号时，偏移量 60 上那个 7 倒好，跑到下标 `[0, 20]` 坐下了。以后再有人说形状对了，麻烦顺手帮我找一下这个 7。

## 思考

沿用全零数组和那个 7。给第一张图的第二、第三个通道各挑第一个位置，分别填 8 和 9。每张图铺成一行。只交换第二、第三个通道时，光看行号能发现吗？把三个记号的列号也写下来，再跟文里两张图混排的结果对一对。

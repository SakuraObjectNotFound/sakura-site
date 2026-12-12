---
title: "ONNX ThresholdedRelu：默认阈值下，0.1549474 加一会怎样？"
description: "阈值默认为 1。输入从 0.1549474 增至 1.154947，输出从 0 跳到 1.154947。"
pubDate: 2026-12-12
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

这个算子逐个比较元素与阈值。只有 `x > 1` 时才原样输出 `x`，其余情况都输出 0。把 `0.9`、`1` 和 `1.1` 并排写在纸上，对应结果依次是 `0`、`0` 和 `1.1`。中间那个数最能检验代码里比较符有没有写对。

把输入 `x` 展平后，将索引 30 处的值从 `0.1549474` 改为 `1.154947`。输出 `y` 有 1 个位置的数值发生变化。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `x` | `float32` | `[3, 4, 5]` | `1.764052, 0.4001572, 0.978738, 2.240893` |

该节点没有写入显式属性。可在下面链接的模型文件中核对节点及输入排列。

## 运行实验
在 Python 3.13 环境中安装下面的版本，把[实验脚本](/labs/onnx_lab.py)保存为 `onnx_lab.py`，然后在同一目录运行 Python 代码。测试模型和参照张量随 ONNX 软件包安装。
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
浮点位置按相对容差 1e-5、绝对容差 1e-6 比较，整数与布尔值逐项精确比较。若形状不同，脚本只列出前后形状。

## 资料与延伸阅读
- [ONNX ThresholdedRelu · opset 22](https://onnx.ai/onnx/operators/onnx__ThresholdedRelu.html#thresholdedrelu-22)
- [2025-05-12 · ONNX 1.18.0 · test_thresholdedrelu_default](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_thresholdedrelu_default)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ONNX ThresholdedRelu：输入加了 1，输出为什么还是 0？](/zh/blog/ai-onnx-thresholdedrelu/)
- [2026-12 教程归档](/zh/blog/month/2026-12/)

## 读后有感

如果只断言输出里有一个值变了，错误的实现也可能通过。我会把刚好等于 1 的输入单独列出来，再检查超过门槛时是否保留了完整的输入值。

## 思考

假如把比较符从 `>` 改成 `>=`，开头的三组输入里，哪一组的结果会变？文中的单点实验能发现这处改动吗？

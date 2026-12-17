---
title: "ONNX Flatten 合并批次和通道后，怎样还原异常值的位置"
description: "从六行二十列的特征表找回图像、通道和像素坐标。用 divmod 反算位置，并用不在行首的元素检查宽和高有没有写反。"
pubDate: 2026-12-06
firstPublished: 2026-12-12
updatedDate: "2026-12-17"
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

日志只记了输出矩阵的 `[3, 7]`。原图有两张、每张三个通道，哪张图的哪个像素值得回看？

假设输入采用 NCHW 布局。`axis=2` 把样本号和通道号合成行号，把高宽合成列号。每张图占三行，每个通道有四行五列像素。原始试验中的偏移量 60 刚好落在 `[3, 0]`，下面再查离行首七格的位置。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `a` | `float32` | `[2, 3, 4, 5]` | `0.5488135, 0.7151893, 0.6027634, 0.5448832` |

模型显式指定的属性为 `{"axis": 2}`。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_flatten_axis2", 60)
```

## 输出结果

```text
a[flat 60]: 0.1589696 -> 1.15897
b: [6, 20] -> [6, 20]
changed = 1
first [3, 0]: 0.1589696 -> 1.15897
```

## 换一个输入位置

```python
probe("test_flatten_axis2", 0)
```

```text
a[flat 0]: 0.5488135 -> 1.548814
b: [6, 20] -> [6, 20]
changed = 1
first [0, 0]: 0.5488135 -> 1.548814
```

## 用两次除法还原四维下标

行号除以通道数，列号除以图像宽度。若误用高度 4 作除数，`divmod(7, 4)` 会给出 `(1, 3)`，仍在合法范围内，程序不会越界。最后一个像素则能让错误暴露出来。

```python
def locate(row, col):
    n, c = divmod(row, 3)
    h, w = divmod(col, 5)
    return n, c, h, w

assert locate(3, 7) == (1, 0, 1, 2)
assert locate(5, 19) == (1, 2, 3, 4)
```

## 资料与延伸阅读
- [ONNX Flatten · opset 23](https://onnx.ai/onnx/operators/onnx__Flatten.html#flatten-23)
- [2025-05-12 · ONNX 1.18.0 · test_flatten_axis2](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_flatten_axis2)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [2026-12 教程归档](/zh/blog/month/2026-12/)
- [ONNX Flatten 的行数为何变成 24，逐行求和算到了什么](/zh/blog/ai-onnx-flatten-axis3/)

## 读后有感

只在第零列取样，除以任何正整数结果都一样。选一个非方形输入，才能检验位置公式里到底用了哪一维。

## 思考

如果输入变为 NHWC，合并前两维后，一行对应图像的哪一部分？

---
title: "optimum-executorch 1.1.0 · quantization.quantize_model_ 增加显式参数 qparams_algorithm"
description: "对照 optimum-executorch 的 0.1.0 和 1.1.0 两份 Python 发行文件，quantization.quantize_model_ 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-02-11
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-02-10", "source": "https://pypi.org/project/optimum-executorch/1.1.0/#files", "publisher": "optimum-executorch · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
---

## 发行包里改了什么

在 `optimum.exporters.executorch.quantization.quantize_model_` 的定义位置，可以看到这些差异。

- 新增形参 · `qparams_algorithm`

## 如何复核

对照对象是 `optimum_executorch-0.1.0-py3-none-any.whl` 与 `optimum_executorch-1.1.0-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

从两个版本的文件页取得上述 wheel，把[只读检查脚本](/labs/inspect_ai_wheel.py)放到同一目录，在 Python 3.10 或更高版本运行下面两行。脚本直接读取压缩包。

```shell
python inspect_ai_wheel.py "optimum_executorch-0.1.0-py3-none-any.whl" "optimum.exporters.executorch.quantization.quantize_model_"
python inspect_ai_wheel.py "optimum_executorch-1.1.0-py3-none-any.whl" "optimum.exporters.executorch.quantization.quantize_model_"
```

[PyPI · 0.1.0 · 2025-11-05](https://pypi.org/project/optimum-executorch/0.1.0/#files) · [PyPI · 1.1.0 · 2026-02-10](https://pypi.org/project/optimum-executorch/1.1.0/#files)

## 留给应用的一项回归练习

保留一个单轮请求和一个带前文的请求；对照输入字段、响应结构和消费端最终读到的值。

[本月 AI 情报](/zh/ai/month/2026-02/)

## 读后有感

我会在记录里单列 `qparams_algorithm` 是否出现在调用处。源码签名只能说明这一层的声明情况；装饰器、包装层与运行时默认值需要应用自己的样例来确认。

## 思考

如果单轮样例通过，带前文的请求还会经过哪一条不同的数据路径？

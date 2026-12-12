---
title: "torchao 0.16.0 · mx_mm.forward 增加显式参数 mxfp8_dim0_cast_kernel_choice"
description: "对照 torchao 的 0.15.0 和 0.16.0 两份 Python 发行文件，mx_mm.forward 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-02-11
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-02-10", "source": "https://pypi.org/project/torchao/0.16.0/#files", "publisher": "torchao · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 0.15.0 到 0.16.0 的变化

从 0.15.0 升到 0.16.0 时，先看 `torchao.prototype.mx_formats.mx_linear.mx_mm.forward` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 新增形参 · `mxfp8_dim0_cast_kernel_choice`, `mxfp8_dim1_cast_kernel_choice`
- 旧版单有的形参 · `mxfp8_cast_kernel_choice`
- 新增无默认值项 · `mxfp8_dim0_cast_kernel_choice`, `mxfp8_dim1_cast_kernel_choice`
- 旧版单有的无默认值项 · `mxfp8_cast_kernel_choice`

## 对照发行文件

对照对象是 `torchao-0.15.0-py3-none-any.whl` 与 `torchao-0.16.0-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

从两个版本的文件页取得上述 wheel，把[只读检查脚本](/labs/inspect_ai_wheel.py)放到同一目录，在 Python 3.10 或更高版本运行下面两行。脚本直接读取压缩包。

```shell
python inspect_ai_wheel.py "torchao-0.15.0-py3-none-any.whl" "torchao.prototype.mx_formats.mx_linear.mx_mm.forward"
python inspect_ai_wheel.py "torchao-0.16.0-py3-none-any.whl" "torchao.prototype.mx_formats.mx_linear.mx_mm.forward"
```

[PyPI · 0.15.0 · 2025-12-18](https://pypi.org/project/torchao/0.15.0/#files) · [PyPI · 0.16.0 · 2026-02-10](https://pypi.org/project/torchao/0.16.0/#files)

[本月 AI 情报](/zh/ai/month/2026-02/)

## 读后有感

我会在记录里单列 `mxfp8_dim0_cast_kernel_choice` 是否出现在调用处。源码签名只能说明这一层的声明情况；装饰器、包装层与运行时默认值需要应用自己的样例来确认。

## 思考

你的调用方从哪里取得 `mxfp8_dim0_cast_kernel_choice`？如果拿不到这个值，调用 `forward` 的流程应该在哪一步停下来？

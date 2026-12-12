---
title: "flax 0.12.10 · GetVariable.transpose 增加显式参数 accum"
description: "对照 flax 的 0.12.9 和 0.12.10 两份 Python 发行文件，GetVariable.transpose 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-09-25
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-09-24", "source": "https://pypi.org/project/flax/0.12.10/#files", "publisher": "flax · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
---

## 发行包里改了什么

在 `flax.nnx.variablelib.GetVariable.transpose` 的定义位置，可以看到这些差异。

- 新增形参 · `accum`
- 旧版单有的形参 · `_`, `hijax_var`, `treedef`, `avals`, `var_type`
- 新增无默认值项 · `accum`
- 旧版单有的无默认值项 · `_`, `hijax_var`, `treedef`, `avals`, `var_type`

## 如何复核

对照对象是 `flax-0.12.9-py3-none-any.whl` 与 `flax-0.12.10-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

从两个版本的文件页取得上述 wheel，把[只读检查脚本](/labs/inspect_ai_wheel.py)放到同一目录，在 Python 3.10 或更高版本运行下面两行。脚本直接读取压缩包。

```shell
python inspect_ai_wheel.py "flax-0.12.9-py3-none-any.whl" "flax.nnx.variablelib.GetVariable.transpose"
python inspect_ai_wheel.py "flax-0.12.10-py3-none-any.whl" "flax.nnx.variablelib.GetVariable.transpose"
```

[PyPI · 0.12.9 · 2026-08-18](https://pypi.org/project/flax/0.12.9/#files) · [PyPI · 0.12.10 · 2026-09-24](https://pypi.org/project/flax/0.12.10/#files)

[本月 AI 情报](/zh/ai/month/2026-09/)

## 读后有感

我会在记录里单列 `accum` 是否出现在调用处。源码签名只能说明这一层的声明情况；装饰器、包装层与运行时默认值需要应用自己的样例来确认。

## 思考

要把 GetVariable.transpose 的这次变化放进发布验收，你会选哪份现有环境记录或最小输入作对照？

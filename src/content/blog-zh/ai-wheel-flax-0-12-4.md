---
title: "flax 0.12.4 · spmd.get_pspec 增加显式参数 sharding"
description: "对照 flax 的 0.12.3 和 0.12.4 两份 Python 发行文件，spmd.get_pspec 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-02-13
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-02-12", "source": "https://pypi.org/project/flax/0.12.4/#files", "publisher": "flax · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 0.12.3 到 0.12.4 的变化

从 0.12.3 升到 0.12.4 时，先看 `flax.core.spmd.get_pspec` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 新增形参 · `sharding`
- 旧版单有的形参 · `sharding_names`
- 新增无默认值项 · `sharding`
- 旧版单有的无默认值项 · `sharding_names`

## 对照发行文件

对照对象是 `flax-0.12.3-py3-none-any.whl` 与 `flax-0.12.4-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

从两个版本的文件页取得上述 wheel，把[只读检查脚本](/labs/inspect_ai_wheel.py)放到同一目录，在 Python 3.10 或更高版本运行下面两行。脚本直接读取压缩包。

```shell
python inspect_ai_wheel.py "flax-0.12.3-py3-none-any.whl" "flax.core.spmd.get_pspec"
python inspect_ai_wheel.py "flax-0.12.4-py3-none-any.whl" "flax.core.spmd.get_pspec"
```

[PyPI · 0.12.3 · 2026-01-27](https://pypi.org/project/flax/0.12.3/#files) · [PyPI · 0.12.4 · 2026-02-12](https://pypi.org/project/flax/0.12.4/#files)

[本月 AI 情报](/zh/ai/month/2026-02/)

## 读后有感

我会在记录里单列 `sharding` 是否出现在调用处。源码签名只能说明这一层的声明情况；装饰器、包装层与运行时默认值需要应用自己的样例来确认。

## 思考

你的调用方从哪里取得 `sharding`？如果拿不到这个值，调用 `get_pspec` 的流程应该在哪一步停下来？

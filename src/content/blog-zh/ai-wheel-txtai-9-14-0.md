---
title: "txtai 9.14.0 · GGMLTensors.loadtensors 增加显式参数 gguf"
description: "对照 txtai 的 9.13.0 和 9.14.0 两份 Python 发行文件，GGMLTensors.loadtensors 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-10-07
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-10-06", "source": "https://pypi.org/project/txtai/9.14.0/#files", "publisher": "txtai · PyPI"}
tags: ["AI News", "AI Tooling", "Search and indexing"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 9.13.0 到 9.14.0 的变化

从 9.13.0 升到 9.14.0 时，先看 `txtai.ann.dense.ggml.GGMLTensors.loadtensors` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 新增形参 · `gguf`
- 新增无默认值项 · `gguf`

## 对照发行文件

对照对象是 `txtai-9.13.0-py3-none-any.whl` 与 `txtai-9.14.0-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

从两个版本的文件页取得上述 wheel，把[只读检查脚本](/labs/inspect_ai_wheel.py)放到同一目录，在 Python 3.10 或更高版本运行下面两行。脚本直接读取压缩包。

```shell
python inspect_ai_wheel.py "txtai-9.13.0-py3-none-any.whl" "txtai.ann.dense.ggml.GGMLTensors.loadtensors"
python inspect_ai_wheel.py "txtai-9.14.0-py3-none-any.whl" "txtai.ann.dense.ggml.GGMLTensors.loadtensors"
```

[PyPI · 9.13.0 · 2026-08-27](https://pypi.org/project/txtai/9.13.0/#files) · [PyPI · 9.14.0 · 2026-10-06](https://pypi.org/project/txtai/9.14.0/#files)

## 在项目里做一次回归测试

从测试里找一条在 9.13.0 上跑通过的 `loadtensors` 调用。把原参数按 9.14.0 的签名绑定一次，查清 `gguf` 应该由谁传入。给测试数据补上这个值，再核对实际传参。

[本月 AI 情报](/zh/ai/month/2026-10/)

## 读后有感

我会在记录里单列 `gguf` 是否出现在调用处。源码签名只能说明这一层的声明情况；装饰器、包装层与运行时默认值需要应用自己的样例来确认。

## 思考

你的调用方从哪里取得 `gguf`？如果拿不到这个值，调用 `loadtensors` 的流程应该在哪一步停下来？

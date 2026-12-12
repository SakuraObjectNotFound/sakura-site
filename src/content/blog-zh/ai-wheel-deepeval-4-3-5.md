---
title: "deepeval 4.3.5 · DuplexExchange.run 增加显式参数 prepared_barge"
description: "对照 deepeval 的 4.3.4 和 4.3.5 两份 Python 发行文件，DuplexExchange.run 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-11-25
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-11-24", "source": "https://pypi.org/project/deepeval/4.3.5/#files", "publisher": "deepeval · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 4.3.4 到 4.3.5 的变化

从 4.3.4 升到 4.3.5 时，先看 `deepeval.voice.duplex.DuplexExchange.run` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 新增形参 · `prepared_barge`, `caller_spoke`
- 旧版单有的形参 · `barges_this_conversation`
- 旧版单有的无默认值项 · `barges_this_conversation`

## 对照发行文件

对照对象是 `deepeval-4.3.4-py3-none-any.whl` 与 `deepeval-4.3.5-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

从两个版本的文件页取得上述 wheel，把[只读检查脚本](/labs/inspect_ai_wheel.py)放到同一目录，在 Python 3.10 或更高版本运行下面两行。脚本直接读取压缩包。

```shell
python inspect_ai_wheel.py "deepeval-4.3.4-py3-none-any.whl" "deepeval.voice.duplex.DuplexExchange.run"
python inspect_ai_wheel.py "deepeval-4.3.5-py3-none-any.whl" "deepeval.voice.duplex.DuplexExchange.run"
```

[PyPI · 4.3.4 · 2026-11-11](https://pypi.org/project/deepeval/4.3.4/#files) · [PyPI · 4.3.5 · 2026-11-24](https://pypi.org/project/deepeval/4.3.5/#files)

## 在项目里做一次回归测试

在调用代码里搜索 `barges_this_conversation`，挑一个具体的值，沿着封装层追到 `run`。在 4.3.4 和 4.3.5 上各跑一次同样的输入，记录两版代码分别在哪一步用到它。

[本月 AI 情报](/zh/ai/month/2026-11/)

## 读后有感

我会在记录里单列 `prepared_barge` 是否出现在调用处。源码签名只能说明这一层的声明情况；装饰器、包装层与运行时默认值需要应用自己的样例来确认。

## 思考

在 4.3.5 里重放一次 `run` 调用，参数 `barges_this_conversation` 最终去了哪里？把外层封装也一起查一遍。

---
title: "langsmith 0.15.1 · Client.evaluate 增加显式参数 upload_runs"
description: "对照 langsmith 的 0.15.0 和 0.15.1 两份 Python 发行文件，Client.evaluate 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-11-21
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-11-20", "source": "https://pypi.org/project/langsmith/0.15.1/#files", "publisher": "langsmith · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 0.15.0 到 0.15.1 的变化

从 0.15.0 升到 0.15.1 时，先看 `langsmith.client.Client.evaluate` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 新增形参 · `upload_runs`
- 旧版单有的形参 · `upload_results`

## 对照发行文件

对照对象是 `langsmith-0.15.0-py3-none-any.whl` 与 `langsmith-0.15.1-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

从两个版本的文件页取得上述 wheel，把[只读检查脚本](/labs/inspect_ai_wheel.py)放到同一目录，在 Python 3.10 或更高版本运行下面两行。脚本直接读取压缩包。

```shell
python inspect_ai_wheel.py "langsmith-0.15.0-py3-none-any.whl" "langsmith.client.Client.evaluate"
python inspect_ai_wheel.py "langsmith-0.15.1-py3-none-any.whl" "langsmith.client.Client.evaluate"
```

[PyPI · 0.15.0 · 2026-11-17](https://pypi.org/project/langsmith/0.15.0/#files) · [PyPI · 0.15.1 · 2026-11-20](https://pypi.org/project/langsmith/0.15.1/#files)

## 在项目里做一次回归测试

在调用代码里搜索 `upload_results`，挑一个具体的值，沿着封装层追到 `evaluate`。在 0.15.0 和 0.15.1 上各跑一次同样的输入，记录两版代码分别在哪一步用到它。

[本月 AI 情报](/zh/ai/month/2026-11/)

## 读后有感

我会在记录里单列 `upload_runs` 是否出现在调用处。源码签名只能说明这一层的声明情况；装饰器、包装层与运行时默认值需要应用自己的样例来确认。

## 思考

在 0.15.1 里重放一次 `evaluate` 调用，参数 `upload_results` 最终去了哪里？把外层封装也一起查一遍。

---
title: "pymilvus 2.6.13 · decorators.deprecated 增加显式参数 api_name"
description: "对照 pymilvus 的 2.6.12 和 2.6.13 两份 Python 发行文件，decorators.deprecated 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-05-08
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-05-07", "source": "https://pypi.org/project/pymilvus/2.6.13/#files", "publisher": "pymilvus · PyPI"}
tags: ["AI News", "AI Tooling", "Search and indexing"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 2.6.12 到 2.6.13 的变化

从 2.6.12 升到 2.6.13 时，先看 `pymilvus.decorators.deprecated` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 新增形参 · `api_name`, `replacement`, `reason`
- 旧版单有的形参 · `func`
- 旧版单有的无默认值项 · `func`

## 对照发行文件

对照对象是 `pymilvus-2.6.12-py3-none-any.whl` 与 `pymilvus-2.6.13-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

从两个版本的文件页取得上述 wheel，把[只读检查脚本](/labs/inspect_ai_wheel.py)放到同一目录，在 Python 3.10 或更高版本运行下面两行。脚本直接读取压缩包。

```shell
python inspect_ai_wheel.py "pymilvus-2.6.12-py3-none-any.whl" "pymilvus.decorators.deprecated"
python inspect_ai_wheel.py "pymilvus-2.6.13-py3-none-any.whl" "pymilvus.decorators.deprecated"
```

[PyPI · 2.6.12 · 2026-04-09](https://pypi.org/project/pymilvus/2.6.12/#files) · [PyPI · 2.6.13 · 2026-05-07](https://pypi.org/project/pymilvus/2.6.13/#files)

[本月 AI 情报](/zh/ai/month/2026-05/)

## 读后有感

我会在记录里单列 `api_name` 是否出现在调用处。源码签名只能说明这一层的声明情况；装饰器、包装层与运行时默认值需要应用自己的样例来确认。

## 思考

在 2.6.13 里重放一次 `deprecated` 调用，参数 `func` 最终去了哪里？把外层封装也一起查一遍。

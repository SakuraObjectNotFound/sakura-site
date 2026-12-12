---
title: "openrouter 0.8.0 · Embeddings.list_models 增加显式参数 x_open_router_title"
description: "对照 openrouter 的 0.7.11 和 0.8.0 两份 Python 发行文件，Embeddings.list_models 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-03-28
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-03-27", "source": "https://pypi.org/project/openrouter/0.8.0/#files", "publisher": "openrouter · PyPI"}
tags: ["AI News", "AI Tooling", "Model APIs"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 0.7.11 到 0.8.0 的变化

从 0.7.11 升到 0.8.0 时，先看 `openrouter.embeddings.Embeddings.list_models` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 新增形参 · `x_open_router_title`, `x_open_router_categories`
- 旧版单有的形参 · `x_title`

## 对照发行文件

对照对象是 `openrouter-0.7.11-py3-none-any.whl` 与 `openrouter-0.8.0-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

从两个版本的文件页取得上述 wheel，把[只读检查脚本](/labs/inspect_ai_wheel.py)放到同一目录，在 Python 3.10 或更高版本运行下面两行。脚本直接读取压缩包。

```shell
python inspect_ai_wheel.py "openrouter-0.7.11-py3-none-any.whl" "openrouter.embeddings.Embeddings.list_models"
python inspect_ai_wheel.py "openrouter-0.8.0-py3-none-any.whl" "openrouter.embeddings.Embeddings.list_models"
```

[PyPI · 0.7.11 · 2026-02-23](https://pypi.org/project/openrouter/0.7.11/#files) · [PyPI · 0.8.0 · 2026-03-27](https://pypi.org/project/openrouter/0.8.0/#files)

## 在项目里做一次回归测试

在调用代码里搜索 `x_title`，挑一个具体的值，沿着封装层追到 `list_models`。在 0.7.11 和 0.8.0 上各跑一次同样的输入，记录两版代码分别在哪一步用到它。

[本月 AI 情报](/zh/ai/month/2026-03/)

## 读后有感

我会在记录里单列 `x_open_router_title` 是否出现在调用处。源码签名只能说明这一层的声明情况；装饰器、包装层与运行时默认值需要应用自己的样例来确认。

## 思考

在 0.8.0 里重放一次 `list_models` 调用，参数 `x_title` 最终去了哪里？把外层封装也一起查一遍。

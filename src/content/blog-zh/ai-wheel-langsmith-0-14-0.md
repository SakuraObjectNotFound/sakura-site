---
title: "langsmith 0.14.0 · run_helpers.ensure_traceable 增加显式参数 agent_id"
description: "对照 langsmith 的 0.13.0 和 0.14.0 两份 Python 发行文件，run_helpers.ensure_traceable 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-09-22
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-09-21", "source": "https://pypi.org/project/langsmith/0.14.0/#files", "publisher": "langsmith · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 0.13.0 到 0.14.0 的变化

从 0.13.0 升到 0.14.0 时，先看 `langsmith.run_helpers.ensure_traceable` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 新增形参 · `agent_id`, `agent_environment`

## 对照发行文件

对照对象是 `langsmith-0.13.0-py3-none-any.whl` 与 `langsmith-0.14.0-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "langsmith-0.13.0-py3-none-any.whl" "langsmith.run_helpers.ensure_traceable"
python inspect_ai_wheel.py "langsmith-0.14.0-py3-none-any.whl" "langsmith.run_helpers.ensure_traceable"
```

[PyPI · 0.13.0 · 2026-09-18](https://pypi.org/project/langsmith/0.13.0/#files) · [PyPI · 0.14.0 · 2026-09-21](https://pypi.org/project/langsmith/0.14.0/#files)

## 在项目里做一次回归测试

保留一条在 0.13.0 下通过的 `ensure_traceable` 调用，原样放到 0.14.0 里跑一遍。再按新签名给 `agent_id` 传一个有效值，比较新版两次运行的返回值和副作用。

[本月 AI 情报](/zh/ai/month/2026-09/)

## 读后有感

`langsmith.run_helpers.ensure_traceable` 在 0.14.0 新增了 `agent_id`，并给它留了默认值。我的第一条测试会沿用 0.13.0 的调用，第二条才显式传入这个值。这样能把升级本身的影响和启用新选项的影响分开。

## 思考

项目中哪一层组装了传给 `langsmith.run_helpers.ensure_traceable` 的参数？从 0.13.0 升到 0.14.0 后，怎样用一次测试查明 `agent_id` 是否仍由这一层决定？

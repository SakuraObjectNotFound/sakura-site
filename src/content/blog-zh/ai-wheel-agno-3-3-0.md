---
title: "agno 3.3.0 · CompanyManager.list_tasks 增加显式参数 goal_id"
description: "对照 agno 的 3.2.1 和 3.3.0 两份 Python 发行文件，CompanyManager.list_tasks 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-12-03
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-12-02", "source": "https://pypi.org/project/agno/3.3.0/#files", "publisher": "agno · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 3.2.1 到 3.3.0 的变化

从 3.2.1 升到 3.3.0 时，先看 `agno.company.manager.CompanyManager.list_tasks` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 新增形参 · `goal_id`, `has_goal`
- 旧版单有的形参 · `product_id`

## 对照发行文件

对照对象是 `agno-3.2.1-py3-none-any.whl` 与 `agno-3.3.0-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

从两个版本的文件页取得上述 wheel，把[只读检查脚本](/labs/inspect_ai_wheel.py)放到同一目录，在 Python 3.10 或更高版本运行下面两行。脚本直接读取压缩包。

```shell
python inspect_ai_wheel.py "agno-3.2.1-py3-none-any.whl" "agno.company.manager.CompanyManager.list_tasks"
python inspect_ai_wheel.py "agno-3.3.0-py3-none-any.whl" "agno.company.manager.CompanyManager.list_tasks"
```

[PyPI · 3.2.1 · 2026-11-17](https://pypi.org/project/agno/3.2.1/#files) · [PyPI · 3.3.0 · 2026-12-02](https://pypi.org/project/agno/3.3.0/#files)

## 在项目里做一次回归测试

在调用代码里搜索 `product_id`，挑一个具体的值，沿着封装层追到 `list_tasks`。在 3.2.1 和 3.3.0 上各跑一次同样的输入，记录两版代码分别在哪一步用到它。

[本月 AI 情报](/zh/ai/month/2026-12/)

## 读后有感

我会在记录里单列 `goal_id` 是否出现在调用处。源码签名只能说明这一层的声明情况；装饰器、包装层与运行时默认值需要应用自己的样例来确认。

## 思考

在 3.3.0 里重放一次 `list_tasks` 调用，参数 `product_id` 最终去了哪里？把外层封装也一起查一遍。

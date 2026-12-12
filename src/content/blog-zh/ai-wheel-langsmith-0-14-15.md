---
title: "langsmith 0.14.15 · SandboxesResource.list_usage_costs 增加显式参数 include_daily"
description: "对照 langsmith 的 0.14.14 和 0.14.15 两份 Python 发行文件，SandboxesResource.list_usage_costs 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-10-30
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-10-29", "source": "https://pypi.org/project/langsmith/0.14.15/#files", "publisher": "langsmith · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 0.14.14 到 0.14.15 的变化

从 0.14.14 升到 0.14.15 时，先看 `langsmith.resources.sandboxes.sandboxes.SandboxesResource.list_usage_costs` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 新增形参 · `include_daily`

## 对照发行文件

对照对象是 `langsmith-0.14.14-py3-none-any.whl` 与 `langsmith-0.14.15-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

从两个版本的文件页取得上述 wheel，把[只读检查脚本](/labs/inspect_ai_wheel.py)放到同一目录，在 Python 3.10 或更高版本运行下面两行。脚本直接读取压缩包。

```shell
python inspect_ai_wheel.py "langsmith-0.14.14-py3-none-any.whl" "langsmith.resources.sandboxes.sandboxes.SandboxesResource.list_usage_costs"
python inspect_ai_wheel.py "langsmith-0.14.15-py3-none-any.whl" "langsmith.resources.sandboxes.sandboxes.SandboxesResource.list_usage_costs"
```

[PyPI · 0.14.14 · 2026-10-27](https://pypi.org/project/langsmith/0.14.14/#files) · [PyPI · 0.14.15 · 2026-10-29](https://pypi.org/project/langsmith/0.14.15/#files)

## 在项目里做一次回归测试

保留一条在 0.14.14 下通过的 `list_usage_costs` 调用，原样放到 0.14.15 里跑一遍。再按新签名给 `include_daily` 传一个有效值，比较新版两次运行的返回值和副作用。

[本月 AI 情报](/zh/ai/month/2026-10/)

## 读后有感

我会在记录里单列 `include_daily` 是否出现在调用处。源码签名只能说明这一层的声明情况；装饰器、包装层与运行时默认值需要应用自己的样例来确认。

## 思考

用 0.14.15 调用 `list_usage_costs` 时，省略 `include_daily` 会取什么值？你准备拿哪一项结果和 0.14.14 对照？

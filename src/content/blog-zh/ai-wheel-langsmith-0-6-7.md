---
title: "langsmith 0.6.7 · Client.create_feedback 增加显式参数 session_id"
description: "对照 langsmith 的 0.6.6 和 0.6.7 两份 Python 发行文件，Client.create_feedback 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-02-01
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-01-31", "source": "https://pypi.org/project/langsmith/0.6.7/#files", "publisher": "langsmith · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 0.6.6 到 0.6.7 的变化

从 0.6.6 升到 0.6.7 时，先看 `langsmith.client.Client.create_feedback` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 新增形参 · `session_id`, `start_time`

## 对照发行文件

对照对象是 `langsmith-0.6.6-py3-none-any.whl` 与 `langsmith-0.6.7-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

从两个版本的文件页取得上述 wheel，把[只读检查脚本](/labs/inspect_ai_wheel.py)放到同一目录，在 Python 3.10 或更高版本运行下面两行。脚本直接读取压缩包。

```shell
python inspect_ai_wheel.py "langsmith-0.6.6-py3-none-any.whl" "langsmith.client.Client.create_feedback"
python inspect_ai_wheel.py "langsmith-0.6.7-py3-none-any.whl" "langsmith.client.Client.create_feedback"
```

[PyPI · 0.6.6 · 2026-01-27](https://pypi.org/project/langsmith/0.6.6/#files) · [PyPI · 0.6.7 · 2026-01-31](https://pypi.org/project/langsmith/0.6.7/#files)

## 在项目里做一次回归测试

保留一条在 0.6.6 下通过的 `create_feedback` 调用，原样放到 0.6.7 里跑一遍。再按新签名给 `session_id` 传一个有效值，比较新版两次运行的返回值和副作用。

[本月 AI 情报](/zh/ai/month/2026-01/)

## 读后有感

我会在记录里单列 `session_id` 是否出现在调用处。源码签名只能说明这一层的声明情况；装饰器、包装层与运行时默认值需要应用自己的样例来确认。

## 思考

用 0.6.7 调用 `create_feedback` 时，省略 `session_id` 会取什么值？你准备拿哪一项结果和 0.6.6 对照？

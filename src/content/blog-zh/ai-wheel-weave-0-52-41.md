---
title: "weave 0.52.41 · session.log_turn 增加显式参数 started_at"
description: "对照 weave 的 0.52.38 和 0.52.41 两份 Python 发行文件，session.log_turn 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-05-20
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-05-19", "source": "https://pypi.org/project/weave/0.52.41/#files", "publisher": "weave · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
---

## 发行包里改了什么

在 `weave.session.session.log_turn` 的定义位置，可以看到这些差异。

- 新增形参 · `started_at`, `ended_at`, `include_content`, `continue_parent_trace`

## 如何复核

对照对象是 `weave-0.52.38-py3-none-any.whl` 与 `weave-0.52.41-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

从两个版本的文件页取得上述 wheel，把[只读检查脚本](/labs/inspect_ai_wheel.py)放到同一目录，在 Python 3.10 或更高版本运行下面两行。脚本直接读取压缩包。

```shell
python inspect_ai_wheel.py "weave-0.52.38-py3-none-any.whl" "weave.session.session.log_turn"
python inspect_ai_wheel.py "weave-0.52.41-py3-none-any.whl" "weave.session.session.log_turn"
```

[PyPI · 0.52.38 · 2026-04-29](https://pypi.org/project/weave/0.52.38/#files) · [PyPI · 0.52.41 · 2026-05-19](https://pypi.org/project/weave/0.52.41/#files)

## 留给应用的一项回归练习

给同一会话写入两条不同的演示记录，再打开一个新会话，逐条检查各自能读回的内容。

[本月 AI 情报](/zh/ai/month/2026-05/)

## 读后有感

我会在记录里单列 `started_at` 是否出现在调用处。源码签名只能说明这一层的声明情况；装饰器、包装层与运行时默认值需要应用自己的样例来确认。

## 思考

关闭后重新打开时，哪一项应保留，哪一项只属于当前请求？

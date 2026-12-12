---
title: "weave 0.52.29 · ClickHouseTraceServer.call_end 移除显式参数 flush_immediately"
description: "对照 weave 的 0.52.28 和 0.52.29 两份 Python 发行文件，ClickHouseTraceServer.call_end 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-02-27
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-02-26", "source": "https://pypi.org/project/weave/0.52.29/#files", "publisher": "weave · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 0.52.28 到 0.52.29 的变化

从 0.52.28 升到 0.52.29 时，先看 `weave.trace_server.clickhouse_trace_server_batched.ClickHouseTraceServer.call_end` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 旧版单有的形参 · `flush_immediately`

## 对照发行文件

对照对象是 `weave-0.52.28-py3-none-any.whl` 与 `weave-0.52.29-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

从两个版本的文件页取得上述 wheel，把[只读检查脚本](/labs/inspect_ai_wheel.py)放到同一目录，在 Python 3.10 或更高版本运行下面两行。脚本直接读取压缩包。

```shell
python inspect_ai_wheel.py "weave-0.52.28-py3-none-any.whl" "weave.trace_server.clickhouse_trace_server_batched.ClickHouseTraceServer.call_end"
python inspect_ai_wheel.py "weave-0.52.29-py3-none-any.whl" "weave.trace_server.clickhouse_trace_server_batched.ClickHouseTraceServer.call_end"
```

[PyPI · 0.52.28 · 2026-02-14](https://pypi.org/project/weave/0.52.28/#files) · [PyPI · 0.52.29 · 2026-02-26](https://pypi.org/project/weave/0.52.29/#files)

## 在项目里做一次回归测试

在调用代码里搜索 `flush_immediately`，挑一个具体的值，沿着封装层追到 `call_end`。在 0.52.28 和 0.52.29 上各跑一次同样的输入，记录两版代码分别在哪一步用到它。

[本月 AI 情报](/zh/ai/month/2026-02/)

## 读后有感

我会在记录里单列 `flush_immediately` 是否出现在调用处。源码签名只能说明这一层的声明情况；装饰器、包装层与运行时默认值需要应用自己的样例来确认。

## 思考

在 0.52.29 里重放一次 `call_end` 调用，参数 `flush_immediately` 最终去了哪里？把外层封装也一起查一遍。

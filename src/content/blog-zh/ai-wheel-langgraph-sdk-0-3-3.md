---
title: "langgraph-sdk 0.3.3 · CronClient.create_for_thread 增加显式参数 end_time"
description: "对照 langgraph-sdk 的 0.3.2 和 0.3.3 两份 Python 发行文件，CronClient.create_for_thread 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-01-14
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-01-13", "source": "https://pypi.org/project/langgraph-sdk/0.3.3/#files", "publisher": "langgraph-sdk · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 0.3.2 到 0.3.3 的变化

从 0.3.2 升到 0.3.3 时，先看 `langgraph_sdk.client.CronClient.create_for_thread` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 新增形参 · `end_time`

## 对照发行文件

对照对象是 `langgraph_sdk-0.3.2-py3-none-any.whl` 与 `langgraph_sdk-0.3.3-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

从两个版本的文件页取得上述 wheel，把[只读检查脚本](/labs/inspect_ai_wheel.py)放到同一目录，在 Python 3.10 或更高版本运行下面两行。脚本直接读取压缩包。

```shell
python inspect_ai_wheel.py "langgraph_sdk-0.3.2-py3-none-any.whl" "langgraph_sdk.client.CronClient.create_for_thread"
python inspect_ai_wheel.py "langgraph_sdk-0.3.3-py3-none-any.whl" "langgraph_sdk.client.CronClient.create_for_thread"
```

[PyPI · 0.3.2 · 2026-01-09](https://pypi.org/project/langgraph-sdk/0.3.2/#files) · [PyPI · 0.3.3 · 2026-01-13](https://pypi.org/project/langgraph-sdk/0.3.3/#files)

## 在项目里做一次回归测试

保留一条在 0.3.2 下通过的 `create_for_thread` 调用，原样放到 0.3.3 里跑一遍。再按新签名给 `end_time` 传一个有效值，比较新版两次运行的返回值和副作用。

[本月 AI 情报](/zh/ai/month/2026-01/)

## 读后有感

我会在记录里单列 `end_time` 是否出现在调用处。源码签名只能说明这一层的声明情况；装饰器、包装层与运行时默认值需要应用自己的样例来确认。

## 思考

用 0.3.3 调用 `create_for_thread` 时，省略 `end_time` 会取什么值？你准备拿哪一项结果和 0.3.2 对照？

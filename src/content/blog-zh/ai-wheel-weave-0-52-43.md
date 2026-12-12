---
title: "weave 0.52.43 · llm_completion.lite_llm_completion 移除显式参数 return_type"
description: "对照 weave 的 0.52.42 和 0.52.43 两份 Python 发行文件，llm_completion.lite_llm_completion 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-06-16
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-06-15", "source": "https://pypi.org/project/weave/0.52.43/#files", "publisher": "weave · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 0.52.42 到 0.52.43 的变化

从 0.52.42 升到 0.52.43 时，先看 `weave.trace_server.llm_completion.lite_llm_completion` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 旧版单有的形参 · `return_type`

## 对照发行文件

对照对象是 `weave-0.52.42-py3-none-any.whl` 与 `weave-0.52.43-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

从两个版本的文件页取得上述 wheel，把[只读检查脚本](/labs/inspect_ai_wheel.py)放到同一目录，在 Python 3.10 或更高版本运行下面两行。脚本直接读取压缩包。

```shell
python inspect_ai_wheel.py "weave-0.52.42-py3-none-any.whl" "weave.trace_server.llm_completion.lite_llm_completion"
python inspect_ai_wheel.py "weave-0.52.43-py3-none-any.whl" "weave.trace_server.llm_completion.lite_llm_completion"
```

[PyPI · 0.52.42 · 2026-06-02](https://pypi.org/project/weave/0.52.42/#files) · [PyPI · 0.52.43 · 2026-06-15](https://pypi.org/project/weave/0.52.43/#files)

## 在项目里做一次回归测试

在调用代码里搜索 `return_type`，挑一个具体的值，沿着封装层追到 `lite_llm_completion`。在 0.52.42 和 0.52.43 上各跑一次同样的输入，记录两版代码分别在哪一步用到它。

[本月 AI 情报](/zh/ai/month/2026-06/)

## 读后有感

我会在记录里单列 `return_type` 是否出现在调用处。源码签名只能说明这一层的声明情况；装饰器、包装层与运行时默认值需要应用自己的样例来确认。

## 思考

在 0.52.43 里重放一次 `lite_llm_completion` 调用，参数 `return_type` 最终去了哪里？把外层封装也一起查一遍。

---
title: "sglang 0.5.10 · bench_one_batch.latency_test_run_once 增加显式参数 profile_start_step"
description: "对照 sglang 的 0.5.9 和 0.5.10 两份 Python 发行文件，bench_one_batch.latency_test_run_once 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-04-06
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-04-05", "source": "https://pypi.org/project/sglang/0.5.10/#files", "publisher": "sglang · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 0.5.9 到 0.5.10 的变化

从 0.5.9 升到 0.5.10 时，先看 `sglang.bench_one_batch.latency_test_run_once` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 新增形参 · `profile_start_step`, `profile_steps`
- 旧版单有的形参 · `device`
- 旧版单有的无默认值项 · `device`

## 对照发行文件

对照对象是 `sglang-0.5.9-py3-none-any.whl` 与 `sglang-0.5.10-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

从两个版本的文件页取得上述 wheel，把[只读检查脚本](/labs/inspect_ai_wheel.py)放到同一目录，在 Python 3.10 或更高版本运行下面两行。脚本直接读取压缩包。

```shell
python inspect_ai_wheel.py "sglang-0.5.9-py3-none-any.whl" "sglang.bench_one_batch.latency_test_run_once"
python inspect_ai_wheel.py "sglang-0.5.10-py3-none-any.whl" "sglang.bench_one_batch.latency_test_run_once"
```

[PyPI · 0.5.9 · 2026-02-23](https://pypi.org/project/sglang/0.5.9/#files) · [PyPI · 0.5.10 · 2026-04-05](https://pypi.org/project/sglang/0.5.10/#files)

## 在项目里做一次回归测试

在调用代码里搜索 `device`，挑一个具体的值，沿着封装层追到 `latency_test_run_once`。在 0.5.9 和 0.5.10 上各跑一次同样的输入，记录两版代码分别在哪一步用到它。

[本月 AI 情报](/zh/ai/month/2026-04/)

## 读后有感

我会在记录里单列 `profile_start_step` 是否出现在调用处。源码签名只能说明这一层的声明情况；装饰器、包装层与运行时默认值需要应用自己的样例来确认。

## 思考

在 0.5.10 里重放一次 `latency_test_run_once` 调用，参数 `device` 最终去了哪里？把外层封装也一起查一遍。

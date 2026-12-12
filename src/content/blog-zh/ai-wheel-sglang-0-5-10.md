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

```shell
python inspect_ai_wheel.py "sglang-0.5.9-py3-none-any.whl" "sglang.bench_one_batch.latency_test_run_once"
python inspect_ai_wheel.py "sglang-0.5.10-py3-none-any.whl" "sglang.bench_one_batch.latency_test_run_once"
```

[PyPI · 0.5.9 · 2026-02-23](https://pypi.org/project/sglang/0.5.9/#files) · [PyPI · 0.5.10 · 2026-04-05](https://pypi.org/project/sglang/0.5.10/#files)

## 在项目里做一次回归测试

在调用代码里搜索 `device`，挑一个具体的值，沿着封装层追到 `latency_test_run_once`。在 0.5.9 和 0.5.10 上各跑一次同样的输入，记录两版代码分别在哪一步用到它。

[本月 AI 情报](/zh/ai/month/2026-04/)

## 读后有感

升级到 `sglang 0.5.10` 时，我会先在配置字典里找 `device`。`sglang.bench_one_batch.latency_test_run_once` 已经不再显式声明它，代码里用 `**options` 转交参数的地方，搜索函数名时很容易漏掉。

## 思考

项目中哪一层组装了传给 `sglang.bench_one_batch.latency_test_run_once` 的参数？从 0.5.9 升到 0.5.10 后，怎样用一次测试查明 `device` 是否仍由这一层决定？

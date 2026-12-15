---
title: "unstructured-client 0.44.1 · retries.retry_with_backoff 增加显式参数 min_attempts"
description: "从 unstructured-client 0.44.0 升到 0.44.1，min_attempts 出现在 retries.retry_with_backoff 的显式形参里。复制新版示例之前，先问问旧包认不认这个名字。"
pubDate: 2026-05-28
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-05-27", "source": "https://pypi.org/project/unstructured-client/0.44.1/#files", "publisher": "unstructured-client · PyPI"}
tags: ["AI News", "AI Tooling", "Documents, speech and images"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 0.44.0 到 0.44.1 的变化

从 0.44.0 升到 0.44.1 时，先看 `unstructured_client.utils.retries.retry_with_backoff` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 新增形参 · `min_attempts`, `absolute_max_elapsed_time_ms`

## 对照发行文件

对照对象是 `unstructured_client-0.44.0-py3-none-any.whl` 与 `unstructured_client-0.44.1-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "unstructured_client-0.44.0-py3-none-any.whl" "unstructured_client.utils.retries.retry_with_backoff"
python inspect_ai_wheel.py "unstructured_client-0.44.1-py3-none-any.whl" "unstructured_client.utils.retries.retry_with_backoff"
```

[PyPI · 0.44.0 · 2026-05-07](https://pypi.org/project/unstructured-client/0.44.0/#files) · [PyPI · 0.44.1 · 2026-05-27](https://pypi.org/project/unstructured-client/0.44.1/#files)

## 在项目里做一次回归测试

保留一条在 0.44.0 下通过的 `retry_with_backoff` 调用，原样放到 0.44.1 里跑一遍。再按新签名给 `min_attempts` 传一个有效值，比较新版两次运行的返回值和副作用。

[本月 AI 情报](/zh/ai/month/2026-05/)

## 读后有感

`unstructured_client.utils.retries.retry_with_backoff` 在 0.44.1 新增了 `min_attempts`，并给它留了默认值。我的第一条测试会沿用 0.44.0 的调用，第二条才显式传入这个值。这样能把升级本身的影响和启用新选项的影响分开。

## 思考

项目中哪一层组装了传给 `unstructured_client.utils.retries.retry_with_backoff` 的参数？从 0.44.0 升到 0.44.1 后，怎样用一次测试查明 `min_attempts` 是否仍由这一层决定？

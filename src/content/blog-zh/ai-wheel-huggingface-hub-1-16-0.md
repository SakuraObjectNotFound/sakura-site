---
title: "huggingface-hub 1.16.0 · HfApi.fetch_job_logs 增加显式参数 tail"
description: "对照 huggingface-hub 的 1.15.0 和 1.16.0 两份 Python 发行文件，HfApi.fetch_job_logs 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-05-22
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-05-21", "source": "https://pypi.org/project/huggingface-hub/1.16.0/#files", "publisher": "huggingface-hub · PyPI"}
tags: ["AI News", "AI Tooling", "Model APIs"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 1.15.0 到 1.16.0 的变化

从 1.15.0 升到 1.16.0 时，先看 `huggingface_hub.hf_api.HfApi.fetch_job_logs` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 新增形参 · `tail`

## 对照发行文件

对照对象是 `huggingface_hub-1.15.0-py3-none-any.whl` 与 `huggingface_hub-1.16.0-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "huggingface_hub-1.15.0-py3-none-any.whl" "huggingface_hub.hf_api.HfApi.fetch_job_logs"
python inspect_ai_wheel.py "huggingface_hub-1.16.0-py3-none-any.whl" "huggingface_hub.hf_api.HfApi.fetch_job_logs"
```

[PyPI · 1.15.0 · 2026-05-15](https://pypi.org/project/huggingface-hub/1.15.0/#files) · [PyPI · 1.16.0 · 2026-05-21](https://pypi.org/project/huggingface-hub/1.16.0/#files)

## 在项目里做一次回归测试

保留一条在 1.15.0 下通过的 `fetch_job_logs` 调用，原样放到 1.16.0 里跑一遍。再按新签名给 `tail` 传一个有效值，比较新版两次运行的返回值和副作用。

[本月 AI 情报](/zh/ai/month/2026-05/)

## 读后有感

`huggingface_hub.hf_api.HfApi.fetch_job_logs` 在 1.16.0 新增了 `tail`，并给它留了默认值。我的第一条测试会沿用 1.15.0 的调用，第二条才显式传入这个值。这样能把升级本身的影响和启用新选项的影响分开。

## 思考

用 1.16.0 调用 `fetch_job_logs` 时，省略 `tail` 会取什么值？你准备拿哪一项结果和 1.15.0 对照？

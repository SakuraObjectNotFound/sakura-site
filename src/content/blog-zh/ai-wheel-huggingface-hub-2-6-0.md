---
title: "huggingface-hub 2.6.0 · HfApi.run_job 增加显式参数 scheduling_timeout"
description: "对照 huggingface-hub 的 2.5.0 和 2.6.0 两份 Python 发行文件，HfApi.run_job 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-12-05
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-12-04", "source": "https://pypi.org/project/huggingface-hub/2.6.0/#files", "publisher": "huggingface-hub · PyPI"}
tags: ["AI News", "AI Tooling", "Model APIs"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 2.5.0 到 2.6.0 的变化

从 2.5.0 升到 2.6.0 时，先看 `huggingface_hub.hf_api.HfApi.run_job` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 新增形参 · `scheduling_timeout`

## 对照发行文件

对照对象是 `huggingface_hub-2.5.0-py3-none-any.whl` 与 `huggingface_hub-2.6.0-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "huggingface_hub-2.5.0-py3-none-any.whl" "huggingface_hub.hf_api.HfApi.run_job"
python inspect_ai_wheel.py "huggingface_hub-2.6.0-py3-none-any.whl" "huggingface_hub.hf_api.HfApi.run_job"
```

[PyPI · 2.5.0 · 2026-11-26](https://pypi.org/project/huggingface-hub/2.5.0/#files) · [PyPI · 2.6.0 · 2026-12-04](https://pypi.org/project/huggingface-hub/2.6.0/#files)

## 在项目里做一次回归测试

保留一条在 2.5.0 下通过的 `run_job` 调用，原样放到 2.6.0 里跑一遍。再按新签名给 `scheduling_timeout` 传一个有效值，比较新版两次运行的返回值和副作用。

[本月 AI 情报](/zh/ai/month/2026-12/)

## 读后有感

`huggingface_hub.hf_api.HfApi.run_job` 在 2.6.0 新增了 `scheduling_timeout`，并给它留了默认值。我的第一条测试会沿用 2.5.0 的调用，第二条才显式传入这个值。这样能把升级本身的影响和启用新选项的影响分开。

## 思考

用 2.6.0 调用 `run_job` 时，省略 `scheduling_timeout` 会取什么值？你准备拿哪一项结果和 2.5.0 对照？

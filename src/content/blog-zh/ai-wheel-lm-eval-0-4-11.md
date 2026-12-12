---
title: "lm-eval 0.4.11 · VLLM_VLM.loglikelihood_rolling 增加显式参数 disable_tqdm"
description: "对照 lm-eval 的 0.4.10 和 0.4.11 两份 Python 发行文件，VLLM_VLM.loglikelihood_rolling 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-02-14
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-02-13", "source": "https://pypi.org/project/lm-eval/0.4.11/#files", "publisher": "lm-eval · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 0.4.10 到 0.4.11 的变化

从 0.4.10 升到 0.4.11 时，先看 `lm_eval.models.vllm_vlms.VLLM_VLM.loglikelihood_rolling` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 新增形参 · `disable_tqdm`

## 对照发行文件

对照对象是 `lm_eval-0.4.10-py3-none-any.whl` 与 `lm_eval-0.4.11-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

从两个版本的文件页取得上述 wheel，把[只读检查脚本](/labs/inspect_ai_wheel.py)放到同一目录，在 Python 3.10 或更高版本运行下面两行。脚本直接读取压缩包。

```shell
python inspect_ai_wheel.py "lm_eval-0.4.10-py3-none-any.whl" "lm_eval.models.vllm_vlms.VLLM_VLM.loglikelihood_rolling"
python inspect_ai_wheel.py "lm_eval-0.4.11-py3-none-any.whl" "lm_eval.models.vllm_vlms.VLLM_VLM.loglikelihood_rolling"
```

[PyPI · 0.4.10 · 2026-01-27](https://pypi.org/project/lm-eval/0.4.10/#files) · [PyPI · 0.4.11 · 2026-02-13](https://pypi.org/project/lm-eval/0.4.11/#files)

## 在项目里做一次回归测试

保留一条在 0.4.10 下通过的 `loglikelihood_rolling` 调用，原样放到 0.4.11 里跑一遍。再按新签名给 `disable_tqdm` 传一个有效值，比较新版两次运行的返回值和副作用。

[本月 AI 情报](/zh/ai/month/2026-02/)

## 读后有感

我会在记录里单列 `disable_tqdm` 是否出现在调用处。源码签名只能说明这一层的声明情况；装饰器、包装层与运行时默认值需要应用自己的样例来确认。

## 思考

用 0.4.11 调用 `loglikelihood_rolling` 时，省略 `disable_tqdm` 会取什么值？你准备拿哪一项结果和 0.4.10 对照？

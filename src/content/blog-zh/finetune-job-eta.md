---
title: "微调还要多久？从训练日志里找回漏算的 104 秒"
description: "用四段模拟日志分开计算训练、评估、存盘和等待，再把评估间隔从 20 步改成 40 步，重算剩余时间。"
pubDate: "2026-12-21"
updatedDate: "2026-12-26"
firstPublished: "2026-12-21"
ai: {"kind":"lab"}
tags: ["AI 实践","Fine-tuning","Python","Performance"]
featured: false
draft: false
---

一项微调任务要走 120 步，已经完成 40 步。训练本身每步 2 秒，还有 80 步。你跟下一位要用机器的同事说，160 秒后就能交班。

再看一眼日志。刚才训练 40 步花了 80 秒，墙上的钟却走了 132 秒。多出来的时间去哪了？

[Dharma AI 的研究](https://huggingface.co/blog/Dharma-AI/predicting-fine-tuning-time)把评估、检查点等因素带进了微调耗时估算。作者也注明了所用的 GPU 和适用范围。下面用一份虚构的小日志，练习在自己的机器上估时间。表里的数字可以手算，和原文的硬件测量无关。

## 先对上一只钟

每行覆盖刚结束的 10 步，单位是秒。四列互相排斥。写检查点时训练暂停，评估也独占同一段设备时间。等待列只记录其他三列都没有工作时的空档。

| 完成步数 | 训练 | 评估 | 存盘 | 等待 |
| --- | ---: | ---: | ---: | ---: |
| 10 | 20 | 0 | 0 | 2 |
| 20 | 20 | 16 | 0 | 2 |
| 30 | 20 | 0 | 0 | 2 |
| 40 | 20 | 16 | 12 | 2 |

前 40 步一共是 `80 + 32 + 12 + 8 = 132` 秒。最容易弄错的是评估这一列。两次评估各 16 秒。如果把两个零也平均进去，算出来的 8 秒代表每段日志摊到的评估时间。要改评估频率，得先取一次评估真正花掉的 16 秒。

## 从第 41 步算到第 120 步

后面四次评估在第 60、80、100、120 步。两次存盘在第 80 和 120 步。第 40 步刚刚存过，已经计入那 132 秒。

| 剩余项目 | 算式 | 秒 |
| --- | --- | ---: |
| 训练 | 80 × 2 | 160 |
| 评估 | 4 × 16 | 64 |
| 存盘 | 2 × 12 | 24 |
| 等待 | 8 × 2 | 16 |

合计 264 秒。刚才给同事的估计漏掉了 104 秒。按这份日志，从开工到结束总共要 396 秒。

## 改一次评估间隔

把程序保存为 `training_eta.py`，用 Python 3 运行 `python training_eta.py`。脚本把第 120 步也算进评估和存盘。你自己的训练器如果在结尾另做一次验证，就给它单列一项。

```python
# Step, training seconds, evaluation seconds, checkpoint seconds, wait seconds
log = [
    (10, 20,  0,  0, 2),
    (20, 20, 16,  0, 2),
    (30, 20,  0,  0, 2),
    (40, 20, 16, 12, 2),
]
done = log[-1][0]
target = 120
train = sum(r[1] for r in log) / done
wait = sum(r[4] for r in log) / done

def cost(col):
    samples = [r[col] for r in log if r[col] > 0]
    if not samples:
        raise ValueError("missing event sample")
    return sum(samples) / len(samples)

def events(interval):
    return target // interval - done // interval

def eta(eval_every):
    return ((target - done) * (train + wait)
            + events(eval_every) * cost(2)
            + events(40) * cost(3))

print("elapsed", sum(sum(r[1:]) for r in log))
for every in (20, 40):
    print("interval", every, "remaining", eta(every))
assert (eta(20), eta(40)) == (264, 232)
```

[下载本期三个练习的源码](/downloads/java-ai-workshops-20261221.zip) · `training_eta.py`

第一行给出已用的 132 秒。后两行的剩余时间分别是 264 秒和 232 秒。把评估间隔调到 40 步，剩下第 80、120 步两次评估，正好省下 32 秒。代价也很具体。假设损失在第 51 步开始异常，原来第 60 步就有一次查看验证集的机会，现在要等到第 80 步。注意，日志里只有一次存盘。用 12 秒代表后续每一次是估算假设，若第 80 步实际阻塞了 19 秒，就要把后一次的预算重新估一遍。

## 换成真实日志之前

先用一段跑完的任务做回放。遮住后半段，只拿前半段算预计结束时间，再揭开实际值。若训练器一边写盘一边继续算，两个计时器会同时走。此时把存盘列换成训练确实被阻塞的时长。第一次编译、首次下载和周期性评估也要分开记。

## 读后有感

把评估间隔从 20 步改成 40 步，少跑两次验证，剩下的时间就从 264 秒降到了 232 秒。我犹豫的是第 51 步的异常。原本第 60 步就有机会看见，现在得等到第 80 步。等机器的人也该知道这 32 秒是怎么省出来的。

## 思考

按原计划还要等 264 秒。第 80 步存盘有 9 秒和训练同时进行，最后一次仍要等满 12 秒。下一位用机器的人来催了，这回该报几秒？

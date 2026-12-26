---
title: "How long will fine-tuning take? Finding 104 missing seconds in a log"
description: "Use four synthetic log entries to time training, evaluation, checkpointing and waits. Then forecast the effect of moving from 20 to 40 steps between evaluations."
pubDate: "2026-12-21"
updatedDate: "2026-12-26"
firstPublished: "2026-12-21"
ai: {"kind":"lab"}
tags: ["Applied AI","Fine-tuning","Python","Performance"]
featured: false
draft: false
summaryZh: "用四段模拟日志分开计算训练、评估、存盘和等待，再把评估间隔从 20 步改成 40 步，重算剩余时间。"
---

A fine-tuning job has finished 40 of 120 steps. Training takes two seconds per step. With 80 steps left, you tell the next person in the queue that the machine will be free in 160 seconds.

Look at the clock. The first 40 steps used 80 seconds of training time and 132 seconds of wall time. Where did the rest go?

[A study by Dharma AI](https://huggingface.co/blog/Dharma-AI/predicting-fine-tuning-time) looks at the part evaluation and checkpointing play in job duration. The authors specify the hardware their estimates cover. The exercise below uses synthetic data you can check by hand. The numbers are independent of those hardware measurements.

## Reconcile the first 40 steps

Count one parameter update as a step. Each log row covers the preceding ten steps in seconds. Evaluation checks progress against separate examples. Saving writes a checkpoint from which training can resume. In this simulated run training pauses for both jobs, and none of the four time columns overlap. Waiting counts only gaps when the other three activities are idle.

| Step reached | Training | Evaluation | Checkpoint | Wait |
| --- | ---: | ---: | ---: | ---: |
| 10 | 20 | 0 | 0 | 2 |
| 20 | 20 | 16 | 0 | 2 |
| 30 | 20 | 0 | 0 | 2 |
| 40 | 20 | 16 | 12 | 2 |

The first 40 steps took `80 + 32 + 12 + 8 = 132` seconds. Watch the denominator in the evaluation column. Each of two evaluations took 16 seconds. Including both zeros gives eight seconds per log interval. To change the frequency we need the cost of a single evaluation, 16 seconds.

## Count from step 41 through step 120

Assume the schedule calls for evaluation every 20 steps and a checkpoint every 40. That leaves evaluations at steps 60, 80, 100 and 120 and saves at 80 and 120. The save at step 40 is already in the 132 seconds.

| Remaining work | Calculation | Seconds |
| --- | --- | ---: |
| Training | 80 × 2 | 160 |
| Evaluation | 4 × 16 | 64 |
| Checkpoints | 2 × 12 | 24 |
| Waiting | 8 × 2 | 16 |

That gives 264 seconds remaining. The estimate we gave our colleague missed 104 seconds. The forecast for the whole job is 396 seconds.

## Change the evaluation interval

Save this as `training_eta.py` and run `python training_eta.py` with Python 3. The script includes evaluation and checkpointing at step 120. Add a separate entry if your trainer runs a further validation pass at the end.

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

[Download the three examples](/downloads/java-ai-workshops-20261221.zip) · `training_eta.py`

The first line reports 132 seconds elapsed. The next two give 264 and 232 seconds remaining. Moving to a 40-step interval leaves evaluations at 80 and 120, saving 32 seconds. There is a cost. If the loss starts to drift at step 51, your next chance to check the validation set moves from step 60 to step 80. There is only one checkpoint in the log. The 12 seconds per future checkpoint are an assumption. If the checkpoint at step 80 blocks training for 19 seconds, revisit the allowance for the final one.

## Try a completed job first

Hide the second half of an old log. Forecast the finish time from the first half, then reveal the actual result. If training continues while a checkpoint is written, both timers run together. Charge the checkpoint column only for the time training actually stalls. Keep one-off compilation and initial downloads separate from recurring evaluations.

## Reflection

Doubling the validation interval from 20 steps to 40 saves two checks. The remaining wait drops from 264 seconds to 232. What gives me pause is the problem at step 51. The first chance to spot it in validation moves from step 60 to step 80. I’d tell the person waiting for the machine how we saved those 32 seconds.

## A question to consider

The original estimate is 264 seconds. Nine seconds of the save at step 80 overlap training and the final save still takes the full 12 seconds. How long a wait would you now quote?

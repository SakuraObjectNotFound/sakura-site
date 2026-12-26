---
title: "A faster generator can take longer to summarise a report"
description: "Use two fictional throughput profiles to calculate a short reply, a long summary and the input length where the ranking changes."
pubDate: "2026-12-20"
updatedDate: "2026-12-26"
firstPublished: "2026-12-20"
ai: {"kind":"lab"}
tags: ["Applied AI","llama.cpp","Inference","Python"]
featured: false
draft: false
summaryZh: "用两组虚构的预填充和生成速率计算短对话、长文摘要与临界长度，再设计一轮计时验证。"
---
Two machines run the same model. A generates 80 tokens per second and B manages 40. Fix the output at 120 tokens in both trials. A finishes first on a 100-token note. Give them 5,000 tokens of meeting minutes and B finishes first. The explanation starts with separate clocks for input and output.

The [llama.cpp AMD dashboard guide](https://huggingface.co/blog/ggml-org/llamacpp-amd-bench) reports prompt processing and generation separately, using labels such as PP512 and TG128. A [single-GPU tuning report](https://huggingface.co/blog/inkling-2-mini-inference-hillclimb) also measures single-user generation, aggregate throughput under concurrency and time to first token. Pick the clock that matches the wait a user experiences.

## Fix the output length

A token is a piece of text processed by the model. Assume A reads 400 tokens per second and B reads 1,000. Fix the reply at 120 tokens. For this exercise add the reading and writing times, leaving out queues, loading and caching.

Try a 1,000-token record. A spends 1,000 ÷ 400 = 2.5 seconds reading and 120 ÷ 80 = 1.5 seconds writing. B reads for one second and writes for three. Both finish in four seconds, with very different uses of that time.

Save the code as `speed_mix.py` and run `python speed_mix.py` with Python 3. Each pair in `profiles` gives input speed and then generation speed, both in tokens per second. The script uses these numbers directly, so there is no model to load.

```python
def seconds(inputs, outputs, prompt_rate, generate_rate):
    return inputs / prompt_rate + outputs / generate_rate

profiles = {"A": (400, 80), "B": (1000, 40)}
for n in (100, 1000, 5000):
    times = {k: round(seconds(n, 120, *v), 3)
             for k, v in profiles.items()}
    print(n, times)
```

Look for `1000 {'A': 4.0, 'B': 4.0}` on the second line. The first number is the input length. The two values in braces are times in seconds. Here are the same three lines as a table.

| Input tokens | Seconds on A | Seconds on B |
| --- | --- | --- |
| 100 | 1.75 | 3.1 |
| 1000 | 4 | 4 |
| 5000 | 14 | 8 |

For a 120-token reply, A saves 1.5 seconds on generation. Each input token costs it an extra 1/400 − 1/1,000 = 0.0015 seconds, so 1,000 input tokens wipe out the advantage. Each output token saves 1/40 − 1/80 = 0.0125 seconds. For input length `n` and output length `m`, A’s time minus B’s is `0.0015 × n − 0.0125 × m` seconds. Try `n = 2000` and `m = 240`. Both now take eight seconds.

## Repeat on your machine

Fix the model file, quantisation, software build and concurrency. Issue a separate warm-up request. Alternate short and long inputs. Record actual input and output lengths, the time you sent the request, the arrival of the first content chunk and the time of the last chunk.

An unusually fast first chunk deserves a check for prefix reuse. Log actual output counts for replies that finish early. PP512 and TG128 measure specific workloads. Memory pressure and context length can change the rates on a 5,000-token request.

[Download the practice files](/downloads/java-ai-practice-20261220.zip) · `speed_mix.py`

## Reflection

A and B both finish in four seconds. Wind the clock back to the end of the first second. B has read all 1,000 tokens and can start writing. A has read 400. It has three seconds to read the other 600 and catch up. The tie turns out to be my favourite race.

## A question to consider

Ask for a 120-token summary of a 1,500-token document. Change the requested length to 240 tokens. Both machines read the whole document afresh each time. At the rates in the example, does the same machine finish first twice?

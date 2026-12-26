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

All rates here are invented. A processes 400 input tokens per second and B processes 1,000. Each generates 120 tokens. Our simplified estimate adds the two stages and leaves queueing, model loading and caching for the live test.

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

A saves 1.5 seconds on generation and spends an extra 0.0015 seconds per input token. The savings disappear at 1,000 input tokens. Double the output to 240 and try 2,000 input tokens to find the new crossing. To check the result, let `n` be input length and `m` output length. The time on A minus the time on B is `0.0015 × n − 0.0125 × m` seconds. At `n = 2000` and `m = 240`, both take 8 seconds.

## Repeat on your machine

Fix the model file, quantisation, software build and concurrency. Issue a separate warm-up request. Alternate short and long inputs. Record actual input and output lengths, the time you sent the request, the arrival of the first content chunk and the time of the last chunk.

An unusually fast first chunk deserves a check for prefix reuse. Log actual output counts for replies that finish early. PP512 and TG128 measure specific workloads. Memory pressure and context length can change the rates on a 5,000-token request.

[Download the practice files](/downloads/java-ai-practice-20261220.zip) · `speed_mix.py`

## Reflection

At 1,000 tokens in and 120 out, both machines hit the finish line in four seconds. Just as I’m about to take a screenshot of the tie, I realise the finish line moves. Double the reply length and it takes 2,000 input tokens to get another tie.

## A question to consider

Run the same request twice on one machine with a fixed output length. Only the second run can reuse the computation for the policy text at the start. Between sending the request and finishing the reply, when should you take one more time reading to see where the saving came from?

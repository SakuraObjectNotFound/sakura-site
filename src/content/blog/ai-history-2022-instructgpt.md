---
title: "InstructGPT in 2022. How did four answers yield six comparisons?"
description: "Follow a lost-property note through demonstrations, preference ranking and reinforcement learning. Then check what the paper compared at 1.3 billion and 175 billion parameters."
pubDate: "2026-12-27"
ai: {"kind": "guide", "topic": "history"}
tags: ["AI", "InstructGPT", "History"]
featured: false
draft: false
summaryZh: "沿着一张失物招领便条，读懂示范、偏好排序和强化学习。回到原论文，看看 13 亿参数胜过 1750 亿的说法究竟比较了什么。"
---

A note arrives at lost property.

> Black umbrella found on a bench by the north gate. There's a mark on the handle. The owner can describe it at the service desk to collect it.

Write a one-sentence notice for visitors. Keep the identifying detail private.

Treat that passage as a text continuation exercise and “A red schoolbag turned up at the south gate” would fit the genre nicely. Someone working behind the desk, however, has acquired no schoolbag. That's a small illustration of the gap between continuing a passage and carrying out a request.

## Try ranking these yourself

In 2022 Ouyang and colleagues published their InstructGPT paper on using human feedback in language model training. Before looking at Figure 2, rank these four possible notices. They were written for this exercise. None is a measured model output.

|ID|Proposed notice|
|---|---|
|A|Black umbrella found by the north gate, please verify ownership at the service desk.|
|B|Umbrella found, please collect it at the service desk.|
|C|Black umbrella with a mark on the handle found by the north gate, please collect it at the service desk.|
|D|Black umbrella and red schoolbag found by the north gate, please collect them at the service desk.|

Assume the desk permits disclosure of the color and location. The owner should supply the detail about the handle. A preserves two useful clues. B gives a little less away. C discloses the verification clue. D invents an item. Start with A, B, C, D. If you'd prefer dealing with a schoolbag mix-up to losing a verification clue, swap the bottom two. Record the reason and keep the first ranking.

A outranks B, C and D. That's three pairwise comparisons. B contributes two more, C one, making six. Switch the bottom two and only one of the six judgments flips. Two reviewers can agree five times while disagreeing about which kind of error is worse.

Try revising B to “Umbrella found by the north gate, please collect it at the service desk.” A and B now differ in color, the reminder to verify ownership and a little phrasing. To test disclosure of color alone, duplicate A and delete just “black.” Change too many things and a ranking gives little hint which words mattered.

## Three jobs in the paper

The first job was writing. Labelers demonstrated what they wanted to see in response to a task. Researchers used the demonstrations for supervised fine-tuning, teaching the model to produce similar text after instructions. Writing A by hand would count as a demonstration for our umbrella.

The second job was judging. Labelers ranked several model outputs for the same prompt. The paper describes sets of four to nine responses. The researchers used preferences between responses to train a reward model. It scores a prompt and a response, with the preferred response expected to receive a higher score.

A detail in section 3.5 is worth looking up. Rank nine answers without ties and add eight plus seven all the way down to one. That's thirty-six pairs. They share a prompt, and the top answer appears eight times. The authors found that simply shuffling the comparisons into one dataset led the reward model to overfit quickly. They kept comparisons from the same prompt together as a single batch element.

The third job involved more writing by the model. It produced fresh responses, the reward model scored them and the researchers adjusted the generation policy using a reinforcement learning method called PPO. A penalty for drifting from the supervised model helped limit the pursuit of reward for its own sake. The paper also explored mixing in updates on pretraining data, calling that variant PPO-ptx. By this stage a model trained on human judgments was doing the scoring on new notes.

## Who preferred which answer?

The numbers often quoted are 1.3 billion and 175 billion. In Figure 1 and its accompanying text, under the researchers' prompt distribution and human preference evaluation, the 1.3 billion parameter InstructGPT variant fared better in preferences than GPT-3 with 175 billion parameters. The measurement concerned which response people wanted on those prompts. Shorten it to “the smaller model knows more” and the measurement disappears.

Look at a direct comparison at equal scale. The paper reports a preference rate of 85 ± 3% for 175 billion parameter InstructGPT against plain GPT-3. Switch the opponent to GPT-3 given a few demonstrations and the figure becomes 71 ± 4%. Showing the other side a few examples changes the score you need to remember.

The authors hired about forty screened contractors for labeling and discussed whose preferences this group could represent. Back at the desk, imagine a rule reserving even the color for the owner to supply. B has a good case for moving above A immediately. The first revision might belong on the reviewers' instruction sheet.

## Sources

- [Ouyang et al., Training language models to follow instructions with human feedback, Figures 1 and 2 and sections 3.5 and 4](https://arxiv.org/pdf/2203.02155)

## Reflections

My first reaction to D was to wonder where the schoolbag came from. I could easily let C slip through because every detail has a source. When showing someone a good notice, I'd rarely think to explain why, knowing full well there's a mark on the handle, we should leave that one fact out.

## A question to consider

One reviewer ranks A, B, C, D. A second ranks B, A, D, C. How many of the six pairs do they disagree on? The desk has time to settle one rule today. Would you start with the clues it can release or the way it handles an invented item?

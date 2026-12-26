---
title: "Two repair slips later, has the model learned? Examples and fine-tuning"
description: "Send the same annotations with a request or put them through training. Track what changes in the model and reserve a fair test for the bindery."
pubDate: "2026-12-27"
ai: {"kind": "glossary"}
tags: ["AI", "Fine-tuning", "Prompting"]
featured: false
draft: false
summaryZh: "同样两条批注，一份随问题送进去，一份交给训练程序。看懂参数何时变化，再给装订室留一叠真正的考题。"
---

A library book comes back with a note from the borrower. “I turned to page 86 and the next leaf fell out.” Please pick a destination for the bindery. Does this go to “replace” or “rebind”?

Either sounds possible. Ask the people at the receiving desk and it turns out that loose leaves returned with the book go to rebinding. The replacement pile needs someone to identify the missing pages and find a master copy. The division of labour and the slips below are invented. Please don't test a real book conservator on these labels.

## Tuck in two marked slips

Try handing a model this work order.

```text
Sort the new arrival using the bindery examples.
Write one label only. If information is missing write CHECK.

Page nine came loose and was tucked back in.   REBIND
Page three missing, also absent from pouch.     REPLACE

New arrival   I turned to page 86 and the next leaf fell out.
```

Did the borrower pick up the leaf? If that's where the note ends, a careful person might want to look in the pouch. The two examples teach the labels but never demonstrate when to use CHECK. Read “fell out” next to “tucked back in” and it's terribly easy to supply the second half of the sentence yourself.

Add a slip reading “Two pages detached, whereabouts unknown. CHECK.” Try the two versions in fresh conversations, with the same model and several new arrivals. Supplying a few marked examples with the request lets the model use them for the task in front of it. This is often called few-shot prompting. We're assuming ordinary inference with no separate training process. Replace those lines and the next input changes. The numbers the model uses internally for computation stay put.

## The copy that goes to training

Make another set of slips. Put each description on the left and the label approved by the binder on the right. Specify which text is input and what the model should produce next. Continuing to train an existing model on examples with target outputs is one form of supervised fine-tuning.

Shrink one training problem to fit a page. Suppose a classroom classifier reads “whereabouts unknown” and assigns probabilities of sixty, thirty and ten percent to REBIND, REPLACE and CHECK respectively. The approved label is CHECK. A common loss takes the negative natural logarithm of the probability assigned to the correct class. Here it's about 2.30. If one day CHECK gets half the probability, that same loss will be about 0.69. A lower loss on this slip means more probability went to the right answer.

The training program computes how adjustable parameters affect the loss. An optimizer then updates some or many parameters according to the training plan. The two scores above are hypothetical. There is no promise of an improvement that large on each step. A generative model may also learn the label as several pieces of text. Save the updated model, or save a smaller set of adapter parameters to load alongside the original. To evaluate the training later you'll need the right version.

Our two pieces of paper have travelled by different routes. In one case they're tucked into the request. In the other, the sorting habit may carry over to a fresh request even after the examples are removed. Some applications quietly attach conversation history or standard examples. Closing the chat and finding the right answer again the next day tells you very little about whether the model went through training overnight.

## Set ten books aside

Imagine forty books, each described on two slips from different perspectives. That's eighty slips. Seal the twenty slips for ten books in an envelope first. Use the remaining sixty to select examples, assemble training material and refine the method. Shuffle all eighty together before splitting and a distinctive tea stain on the corner of a test page might already have appeared in training.

Once you've settled on a method, run three trials. Give the original model the rules alone, the original model the rules and a few examples, and the fine-tuned model the same rules alone. Use identical test cases. Record each output, input length and review result. Pull out the slips with missing information and see how many went straight to rebinding. Consider how often you'll use the system and weigh the extra input for examples against the work of maintaining a trained version.

Suddenly the bindery wants to rename REPLACE as FIND MASTER. If only the sign changes, a lookup table at output time will do. If every item of unknown whereabouts must now go to FIND MASTER too, revisit the old markings. Mark today's work against yesterday's perfect paper and the most conscientious sorter might lose points.

## Sources

- [Brown and colleagues on few-shot examples](https://arxiv.org/abs/2005.14165)
- [The Hugging Face fine-tuning guide](https://huggingface.co/docs/transformers/en/training)
- [Hu and colleagues on low-rank adaptation](https://arxiv.org/abs/2106.09685)

## Reflections

I find myself wondering where the CHECK pile goes. There are two desks with a chair at each. If the third pile has to wait on the windowsill, a program that spots every uncertain case with perfect accuracy could grow quite a mountain of books there.

## A question to consider

Only one of the twenty sealed slips calls for CHECK. All three methods get it right. You can ask the binder to mark ten more slips next time. What situations would you look for? How would you preserve the meaning of the original twenty results while measuring differences on the new material?

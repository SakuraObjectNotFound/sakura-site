---
title: "What does model quantization save? A ruler with eight marks"
description: "Fit four decimals onto a three-bit scale and measure rounding and clipping errors. Then check what a smaller model file can tell us about speed."
pubDate: "2026-12-27"
ai: {"kind": "glossary"}
tags: ["AI", "Quantization", "Precision"]
featured: false
draft: false
summaryZh: "给四个小数分配三位整数，算一算舍入和截断的代价。再查查模型文件变小以后，为什么还得上机计时。"
---

Someone asks you to store four decimal numbers in a warehouse, with one peculiar rule. Each number gets three squares on a piece of paper. Each square must be black or white. When the customer comes back, they'd like the original four numbers, please.

Offer them a seat for a moment. Two choices for each of three squares give us just eight patterns. Infinitely many different decimals could come through the warehouse door. We need to agree how far off the returned goods can be before the customer refuses delivery.

Language models also have large collections of numbers to store and compute with. The weights determined during training, for instance, are read repeatedly during inference. Mapping numbers to a limited set of values lets us store them in fewer bits. That's one use of quantization. The advantage of teaching it with three squares is that we can lay every pattern on the table.

## How far do eight marks reach?

Call the eight patterns minus four, minus three, minus two, minus one, zero, one, two and three. Each step is worth 0.1. The only values we can return exactly are the eight marks from −0.4 to 0.3. Zero takes a place of its own, leaving unequal reaches on either side.

To store a number, divide by the step size and round to the nearest integer. Halfway between two integers, choose the even one. Cap anything above three at three and anything below minus four at minus four. To retrieve a value, multiply the stored integer by the step size. On our ruler integer zero represents real zero. Some quantization schemes need a separate record of which mark represents zero.

| Original | Divide by 0.1 | Rounded | Stored | Returned | Absolute error |
| --- | --- | --- | --- | --- | --- |
| 0.11 | 1.1 | 1 | 1 | 0.1 | 0.01 |
| 0.14 | 1.4 | 1 | 1 | 0.1 | 0.04 |
| −0.28 | −2.8 | −3 | −3 | −0.3 | 0.02 |
| 1.16 | 11.6 | 12 | 3 | 0.3 | 0.86 |

The first two customers have identical tickets. When they return, the tickets alone can no longer tell us which number was larger. That's a rounding loss. The last number falls so far outside our ruler that it has to sit at the end, a case of clipping or saturation. When someone says our worst error is half a step, first ask whether everything coming in fits on the ruler.

## Stretch it fourfold

Try a step size of 0.4. The range now runs from −1.6 to 1.2. The last customer finally gets 1.2, off by just 0.04. The first two numbers both round to zero and the third comes back as −0.4. The four absolute errors in order are 0.11, 0.14, 0.12 and 0.04. Their sum drops from 0.93 to 0.41.

Three people get worse results. Together the errors shrink by more than half. Suppose the job happens to compare the sum of the first two numbers with 0.15. Originally the sum is 0.25. With the short ruler it's 0.2. Both clear the mark. With the long ruler there's nothing left. I invented this little gate to show how total error and the job at hand can cast different votes.

We could give groups their own rulers. Use fine divisions for the small numbers clustered together and get a separate ruler for the big ones. That brings another storage question. Where do we keep the step size for each ruler? Give every decimal a private ruler and we might end up with a warehouse full of rulers.

## Measuring the saving

Back to the model. Count a million weights alone at sixteen bits apiece and they occupy two million bytes packed tightly. At four bits apiece the same calculation gives 500,000 bytes. We're counting eight bits to a byte. A real file also carries group scales, possible zero points, parts kept at original precision and format overhead. When the program runs, temporary storage can change with input length too. Promise a fourfold drop in graphics memory on the evidence of file size alone and you may meet our fourth customer.

For speed, put both versions on the same machine with software that runs each correctly. Give them identical problems, control input and output lengths, warm up the system and measure time to the first token separately from subsequent tokens per second. Include the cost of unpacking and conversion. Hardware support for efficient operations at the chosen bit width matters a great deal. Finally revisit the questions the model was prone to get wrong and lay the answers beside the timing sheet.

## Sources

- [Jacob and colleagues on quantizing neural networks](https://arxiv.org/abs/1712.05877)
- [ONNX specification for QuantizeLinear](https://onnx.ai/onnx/operators/onnx__QuantizeLinear.html)

## Reflections

Invite the last customer to review the warehouse and I doubt there would be much suspense about the winning ruler. I keep thinking of the first two people who took away identical goods, each with only their own ticket in hand.

## A question to consider

You can use two rulers. Each must hold two numbers. Use the four inputs in the table and choose only between steps of 0.1 and 0.4. How would you group them to minimize total absolute error? Could you also require the first two numbers to come back in their original strict order?

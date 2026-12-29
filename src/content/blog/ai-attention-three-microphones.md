---
title: "Does the highest attention weight make the loudest sound?"
description: "Use three microphones to work through queries, keys and values. Leave the faders exactly where they are and make the sound in the headphones disappear."
pubDate: "2026-12-27"
ai: {"kind": "glossary"}
tags: ["AI", "Attention", "Transformer"]
featured: false
draft: false
summaryZh: "把三个话筒当作教具，自己算一遍查询、键和值。推子停在原位，耳机里的声音却能消失。"
---

There is a microphone for the host, one by the piano and one in the back row for questions. Let's borrow the mixing desk for ten minutes of arithmetic. We'll leave the markings on real faders, microphone gain and human perception of loudness out of the lesson.

Set our imaginary faders to sixty, thirty and ten percent. Close your eyes. Who makes the biggest sound in the headphones?

We can't tell yet. The host might be looking down, waiting for a page to turn, perfectly silent.

## Those dark squares on the screen

Articles about language models often show a grid with words across the top and down the side. Some of these grids display attention weights. Pick a layer, a head and a position being processed. A row tells you the share assigned to each available position on this particular occasion. If darker colours mean higher weights, the first cell is dark and the last one pale. They could almost be our three faders.

Let's put invented numbers on the desk. Freeze time at one instant. Each microphone sends a single signed number, which we'll call its signal value. Multiply each value by its fader setting and add the three products.

| Signal from | Weight | Value at this instant | Product |
| --- | --- | --- | --- |
| Host | 0.6 | 0 | 0 |
| Piano | 0.3 | 2 | 0.6 |
| Back row | 0.1 | 8 | 0.8 |

The output to the headphones is 1.4. The back row has the smallest weight and sends the largest contribution. Replace its eight with minus six and try again. The piano still contributes 0.6. The back row supplies negative 0.6. Together they give us exactly zero. Print the two weight maps and hold them against a window. Every square lines up perfectly.

The minus sign describes the direction of the signal at an instant. There is no such thing as “negative loudness” in this calculation. And our little trick has cancelled precisely one sample. To silence a whole piece of music we'd have to keep matching it every instant of the way.

## Who moved the faders?

Now we can go back a step. Where did those shares of sixty, thirty and ten percent come from?

In one form of attention described in the Transformer paper, a position gathering information brings a list of numbers to compare with each position it can read. That list is the query. Each other position offers a list for comparison called a key. The numbers it actually hands over to be mixed in the agreed proportions are its value. You'll often see the initials Q, K and V. The model generally obtains them by applying separate transformations to its input representations. A position can ask a question and also supply a key and a value to others.

How do we score a match? Multiply corresponding entries of the query and a key, add the products and divide by the square root of the number of dimensions in the key. Do that for each allowed position. Scores can be positive or negative. Their sum might even be zero, a poor choice of divisor. A step called softmax takes the natural exponential of each score to get positive numbers, then divides each by their sum.

To save our calculator batteries, suppose the exponentials come to six, three and one. They add to ten, giving us exactly the shares we used. Now mask out the back row so it cannot be read. The remaining two numbers add to nine. The host gets two thirds and the piano one third. With the same two values as before, the output is two thirds. Simply setting the back row's value to zero would leave the piano with thirty percent and an output of 0.6. Unplugging a microphone and excluding it from the allocation give slightly different answers.

## Read the whole caption

A value in a model generally has several columns. We've computed one. Each other column gets the same weights applied to its own numbers. Different attention heads can work out different allocations. Further operations follow when they come together, and there are paths for earlier information to travel down the network too. A single row of weights leaves a lot out of an explanation of a wrong answer.

In a reading experiment, a particularly dark square between a pronoun and a name earlier in the sentence might be worth investigating. Change the name, keep the sentence structure and see if the answer to the original question changes. Try several more sentences with the same structure and swap the order of two names. Editing the text can alter keys, queries and values together. This tests sensitivity to the edit. Pinning the effect on that one dark square would still be a considerable leap.

## Sources

- [Vaswani and colleagues, section 3.2 of the Transformer paper](https://arxiv.org/html/1706.03762)
- [Jain and Wallace on testing explanations based on attention](https://aclanthology.org/N19-1357/)

## Reflections

Sometimes during a rest at a concert you hear one cough from the audience. If I had to draw a picture of that beat, I suspect I'd spend so long trying to locate the cough that I'd forget the great crowd of people quietly waiting.

## A question to consider

The faders still read sixty, thirty and ten percent. The piano sends two and the headphones read 0.6. Find two different pairs of readings for the host and back row that could produce this result. If you could connect one more meter, which channel would you choose? How could you recover the other reading from it?

<details>
<summary>Check your reasoning</summary>
<p>The piano already contributes 0.3 × 2 = 0.6. The host and the back row must cancel each other out. Try (0, 0) and (0.1, −0.6). Since 0.6 × host + 0.1 × back row = 0, a reading from either channel gives you the other one.</p>
</details>

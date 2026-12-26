---
title: "How embeddings look for a missing glove"
description: "Rank four lost-property cards with two coordinates and a pencil. A right glove scores remarkably well in a search for the left one."
pubDate: "2026-12-27"
ai: {"kind": "glossary"}
tags: ["AI", "Embeddings", "Similarity"]
featured: false
draft: false
summaryZh: "四张失物招领卡，两个坐标，一把尺。手算余弦相似度，看看右手的手套怎么也排到了前面。"
---

The left glove is missing. The right one is still in its owner's pocket. Turn back the cuff and there is a tiny 林 stitched in blue.

Put yourself behind the lost-property counter. The woman in front of you remembers a grey glove with a scrap of leather on the tip of the thumb. You type her description exactly as she gives it. A helpful finder has written “speckled knit, single, bit of brown on the big finger.” A search that insists on the consecutive words “grey glove” will sail right past this card.

Someone suggests making an embedding for each card. From this side of the counter there is a fairly pressing question. What, exactly, will I have in my hand?

## Two places on a piece of paper

Start in the bottom left corner of some graph paper. Go nine squares right and twelve up. Make a dot. Write the trip down as `[9, 12]`. Draw an arrow from the starting point to the dot. Let it stand for everything the woman just said. An ordered list of numbers can serve as a vector. A model that turns the description into a vector has given us a text embedding.

I made up the coordinates below for mental arithmetic. Say the horizontal direction has something to do with knitwear and the vertical one with hands and fingers. The numbers keep our arrows apart. A real model might give us hundreds of coordinates. Many of them work together. Even an expert might have trouble putting a neat label like “thumb” on coordinate seven.

| Property card | Vector | Length |
| --- | --- | --- |
| A. Speckled knit, single, bit of brown on the big finger | [12, 9] | 15 |
| B. Grey right glove | [9, 12] | 15 |
| C. Grey woollen scarf | [15, 0] | 15 |
| D. Knitted muffler, long, pure wool | [30, 0] | 30 |

Imagine drawing the arrows on transparent sheets and laying them over each other with their origins aligned. Which arrow makes the smallest angle with the woman's? B covers it exactly. C and D point along the same line. D sticks a long way out.

## The choice of ruler

One common way to compare directions is cosine similarity. Multiply the numbers in corresponding positions and add the two products. This first operation is called a dot product. For our visitor and A we have 9 times 12 plus 12 times 9. That gives us 216. Now divide by the product of the two lengths. Remember Pythagoras? Nine squared plus twelve squared gives 225. Take the square root to get fifteen. Both arrows are fifteen units long. So A scores 216 divided by 225, or 0.96.

B scores one. C gets 135 divided by 225, or 0.6. What about D? The numerator doubles, the denominator doubles with it, and we still get 0.6. If the programmer happened to use just the first operation, D would get 270, beating even B's 225. When a system reports its closest match, find out what it measured. The choice of ruler should suit the way the model was trained. And an all-zero vector has no direction. Don't try to divide by its length.

## Can we hand over B?

Look at the visitor's outstretched left hand. We gave knitwear and fingers a coordinate each and left nowhere to record which hand. B has a perfect score. Hand it over and the woman goes home with two right gloves. Reading 0.96 aloud as “a 96 percent chance this belongs to you” sounds wonderfully reassuring. Our arithmetic supports no such promise.

Give handedness a separate field and put the confirmed right gloves aside. A has an empty field. Require a positive entry for left and we lose A again. I'd make one trip to the storeroom for it. Before showing the visitor the glove, ask if she can describe another distinguishing mark. Now the little character in her pocket has a job to do.

On a computer we could calculate the vectors for the cards in advance. When the visitor arrives we only have her description to encode. Use compatible encoders for the query and the cards and record their versions. To stage a little upgrade, swap the coordinates on every card and leave the visitor's vector alone. A immediately scores one. Both lists are still the same length. The two sides now disagree about what each position means. Re-encode the cards or restore the matching old version and test items whose owners are known.

To decide whether the change was worthwhile, keep the original descriptions, cover the outcomes and let both methods pick the first three cards to investigate. Check whether the item eventually claimed made each shortlist. There is a second figure worth recording. How many boxes, on average, did someone have to haul out of the storeroom? It counts for quite a bit when there is a queue at opening time.

## Sources

- [Reimers and Gurevych on Sentence-BERT](https://aclanthology.org/D19-1410/)
- [Sentence Transformers on semantic search](https://www.sbert.net/examples/sentence_transformer/applications/semantic-search/README.html)

## Reflections

I like “bit of brown on the big finger.” Someone who couldn't tell leather from cloth left the next person a colour. If a beautifully complete form obliged the finder to guess which material it was, who would vouch for that guess later?

## A question to consider

You unwrap A and B. Both are left gloves. Whoever filled out B also wrote a whole batch of cards. How would you revisit the way the three candidates are selected? Which original records would let you measure how often the rule to exclude right gloves had cost you a match?

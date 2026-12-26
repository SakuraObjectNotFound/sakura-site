---
title: "Why a selection jumps while an AI answer is still streaming"
description: "Reproduce a selection that jumps when a streamed list reorders. Give inserts, price changes and withdrawals explicit behaviour in JavaScript."
pubDate: "2026-12-20"
updatedDate: "2026-12-26"
firstPublished: "2026-12-20"
tags: ["Engineering","JavaScript","ChatGPT","UI"]
featured: false
draft: false
summaryZh: "用 20 行 JavaScript 重现流式列表的选择漂移。给新增、改价和下架三个事件分别写出可验证的界面行为。"
---

You ask for a cheap train home on Friday. Two services appear. You choose R7 at the top. Half a second later a cheaper train, T3, arrives in the response. The list sorts itself again. The blue tick stays on the first row. At checkout, T3 is in your basket.

## Why interaction during streaming needs its own test

In a [technical article published on 18 December](https://openai.com/index/how-we-built-intelligent-ui), OpenAI describes Intelligent UI in ChatGPT. A server compiler turns model output into a program, a client runtime manages execution and interaction, and native renderers present the answer on each platform. People can interact with an answer while it is still arriving.

The train story is an independent frontend exercise. A test that clicks only after every row has arrived can easily miss the problem. Put the click between two deliveries of data.

## Print the first row and the selected train together

Run this JavaScript in the [code lab](/ai/lab/code/). The fares and train names are fictional. Assume each train ID is unique within this query.

```javascript
const trips = new Map();
let chosen = null;
function arrive(id, fare) {
  trips.set(id, { id, fare });
}
function rows() {
  return [...trips.values()].sort((a, b) => a.fare - b.fare);
}
arrive("R7", 80);
arrive("K2", 95);
chosen = rows()[0].id;
arrive("T3", 70);
console.log(rows()[0].id, chosen);
arrive("R7", 85);
console.log(trips.get(chosen).fare);
trips.delete("R7");
console.log(trips.get(chosen)?.id ?? "choose again");
```

The first line prints `T3 R7`. One is the current cheapest service. The other is the train recorded at click time. The next line prints 85 because R7 received a new price. Finally the selection needs attention because the offer disappeared.

To reproduce the mix-up, keep `chosen`. On the next line, save the row number too with `const position = 0;`. After `arrive("T3", 70);`, add `console.log(rows()[position].id, chosen);`. The same click gives T3 by position and R7 by train ID.

When drawing the tick, use `row.id === chosen`, where `row` is the train record being displayed. Read the current fare from that record too.

## Give the confirmation button a stricter contract

A real service can have several dates, departure stations and seat classes. Ask the server for a stable offer identifier. Save the price the passenger saw and the offer revision alongside it. Keep the selection on insertion, request confirmation on a price change and disable submission on withdrawal. Revalidate the offer on the server at checkout.

A screen handling several searches also needs a query ID. Once a passenger switches to Saturday, a late Friday fare belongs to the earlier query.

## Reflection

I could run this test a hundred times and miss the seat swap if I waited for the list to settle. Pick R7 first, then let cheaper T3 arrive. T3 can have first place. It can’t have my tick.

## A question to consider

Try a separate run. You select R7 at 80. Its price drops to 75 and returns to 80 under a new quote version. Before paying, how can you check that the cart still holds the train and the exact offer you approved?

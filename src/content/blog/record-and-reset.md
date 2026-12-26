---
title: "A loss at closing time and a missing record"
description: "Use a scoreboard to trace an if, its else and a loop boundary. Distinguish a streak still in progress from the record for the day."
pubDate: "2026-12-27"
tags: ["Python", "Java", "if", "max"]
featured: false
draft: false
summaryZh: "用一块记分牌学会 if、else、比较和循环边界，分清正在发生的连胜和今天出现过的最高纪录。"
---

One coin left before the arcade closed. I lost the game and the streak went back to zero. A friend asked for my best streak of the day. Zero, I said. He wanted the half hour he had just spent watching me win back.

## Two windows on the scoreboard

Write W, W, L, W, L across a page. Leave room for two rows. One asks how many wins are still consecutive at this instant. The other asks for the longest streak you have seen so far. Cover the last four games with your hand. Uncover one at a time. The rows part ways at game three.

| Game | W | W | L | W | L |
| --- | --- | --- | --- | --- | --- |
| Current | 1 | 2 | 0 | 1 | 0 |
| Best today | 1 | 2 | 2 | 2 | 2 |

An overwritten value is gone. With just the first window, zero after a loss looks exactly like zero before the first game. The second window must see the old score while it still exists.

## Read one decision before looping

Consider a smaller action. You have three tickets. A win adds two and a loss costs one. Run either version on the scratchpad for a single game.

<span id="example-python" class="example-anchor"></span>

```python
tickets = 3
win = 0
if win == 1:
    tickets = tickets + 2
else:
    tickets = tickets - 1
print(max(0, tickets))
```

<span id="example-java" class="example-anchor"></span>

```java
class Tickets {
    public static void main(String[] args) {
        int tickets = 3, win = 0;
        if (win == 1) {
            tickets = tickets + 2;
        } else {
            tickets = tickets - 1;
        }
        System.out.println(Math.max(0, tickets));
    }
}
```

One equals sign stores a new value. Two ask whether the sides agree. This game was a loss, so `else` runs and you see 2. Change `win` to 1 and you see 5. The final `max` simply chooses the larger number. Start with zero tickets and lose. The display reads 0 but `tickets` still holds −1. To reuse the larger value later you need to store it somewhere.

Inside a Python loop, indent the `if` and its matching `else` four spaces beyond `for`. Each branch goes four spaces deeper. In Java follow the pairs of braces. On a line of its own, `run++` increases that counter by one.

## Pick two revealing records

An unbeaten day feels good and makes both windows agree. Try a loss on the very last game, then a new record on the very last game. The first catches a program that only watches the current streak. The second catches one that only records scores after a loss. What should the scoreboard read before anyone plays?

## Reflections

I used to mind the running commentary from the fellow standing beside me. It turns out he had a second job keeping my high score. In code the job costs one integer. I can afford that.

## A question to consider

The owner wants the game number when the record was first set. If a second streak ties it, should its last game replace that number?

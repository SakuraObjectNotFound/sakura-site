---
title: "Why does recall say NaN%? Start with four cinema tickets"
description: "A first JavaScript lesson for AI practice. Trace arrays, sets, comparisons, ranks, paired checks and missing fields back to the first surprising value."
pubDate: "2026-12-27"
tags: ["JavaScript", "Set", "AI", "NaN"]
featured: false
draft: false
summaryZh: "AI 专项的 JavaScript 入门。拆解数组与 Set、排序比较、下标和名次、&&、缺字段与空值，学会从输出倒查第一处出错的值。"
---

There are four slips of paper at a cinema door. The numbers read 8, 8, 5 and 2. The second ticket is a reprint. Four pieces of paper, three seats. Give the computer this job and it reports `NaN%`. At least the percent sign looks official.

## Ask for the counts first

Open the [scratchpad](/ai/lab/code/#scratch), choose JavaScript, paste the block and run it. `const` binds a name that cannot be reassigned. `console.log` prints a value to the console. Text after `//` on a line is for humans.

```javascript
const tickets = [8, 8, 5, 2]
const seats = new Set(tickets)
console.log(tickets.length)
console.log(seats.length)
console.log(seats.size)
console.log(100 / seats.length)
```

Read down the screen. You get `4`, `undefined`, `3` and `NaN`. Arrays keep positions and duplicates. Here `length` counts four slots. A `Set` keeps distinct values and reports a `size`. Reading a missing property usually gives `undefined`. Use that in this division and you get `NaN`, a signal that the result is not a valid number. Appending a percent sign leaves the problem intact.

Change the second ticket to 6. Line one stays put and line three goes up by one. Before dividing, print the numerator and denominator separately. Should a reprint affect either count? Remove diagnostic prints before submitting. The lab checks the number of output lines too.

## First place lives at index zero

```javascript
const queue = [8, 5, 12]
const ordered = [...queue].sort((a, b) => a - b)
for (let i = 0; i < ordered.length; i++) {
    console.log(i, ordered[i])
}
```

`[...queue]` makes a copy so the original queue survives sorting. Left of the arrow are two tickets to compare. A negative result puts the first before the second. Positive does the opposite. Zero means a tie and a stable sort preserves the original order of equals. For 5 and 12, five minus twelve is negative, so five comes first. Default string ordering could put 12 ahead of 5 without a numeric comparator.

A `let` binding can change. `i++` advances one position. You see three pairs, 0 and 5, 1 and 8, 2 and 12. The announcer calls first place while the machine is pointing at slot zero. Dividing a positive number by that zero gives `Infinity` here. That sends you looking in a different direction from `NaN`.

## Two gates must open

```javascript
const entry = { paid: true, code: "" }
console.log(entry.paid === true && entry.code !== "")
console.log(entry.row)
console.log(null !== undefined)
```

The first line is `false`. Strict equality `===` requires matching types and values. The operator `!==` tests strict inequality. Here `&&` checks the right side only if the left succeeds. The customer paid but the code is empty. Change the code to `"0"`. That string contains one character.

The second line is `undefined`. The object has no row. The third line is `true`. Explicit `null` and a missing value can be treated separately. If the entire object is `null`, reading `.row` directly throws an error. Check for a record first. To distinguish a missing key from one explicitly holding `undefined`, check its own keys with `Object.hasOwn(entry, "row")`.

## Does exactly ten minutes earn a break?

Walk for at least ten minutes before resting. The first leg takes two minutes, the second four and the last another four. At the bench, do you owe the path another step?

```javascript
const times = [2, 4, 4]
const minutes = times.reduce((soFar, next) => soFar + next, 0)
console.log(minutes >= 10 ? "break" : "keep going")
for (const row of [{}, { note: null }, { note: "" }, { note: 0 }]) {
    console.log(row.note == null, row.note === null)
}
```

`reduce` starts at the final argument, zero. The first name before the arrow receives the running result. The second takes the next leg. The steps yield 2, 6 and 10. The `>=` operator includes equality. When the condition before the question mark holds, choose `"break"` before the colon. Otherwise take `"keep going"` after it. This expression with two alternatives is a ternary. Remove just the equals sign and the walker at exactly ten minutes has to carry on. With an empty array, the initial zero comes in handy again.

The next four lines read `true false`, `true true`, `false false` and `false false`. Comparing to `null` with double equals here matches both the `undefined` from an absent property and explicit `null`. Triple equals selects only the latter. Empty text and numeric zero have meanings of their own. A general truthiness test would reject them too. For a receipt check, put each kind of input on a slip of paper. Remove the cases already handled and see which ones the next line still needs to consider.

## Back in the lab

The lab calls `solve` with different batches. Keep the function header and the sample call at the end. Change one thing inside first. Other inputs follow the sample, so a literal ticket count will fail. For paired data, line up both columns on paper. For money or speed, write units beside every number. A second holds a thousand milliseconds. A price per million tokens does not apply to one token. The units often tell you which way to divide.

## Reflections

I smile at the thought of trying to fix `NaN%` by adjusting the decimal places. No number at the front, two beautifully reserved spaces at the back. I would rather make a little mess on the console and ask every participant in the calculation to report in.

## A question to consider

A refunded seat sells again under a fresh ticket ID. The manager counts completed sales and the cleaning team counts occupied seats. What key would each person use to remove duplicates?

---
title: "The till that stopped after one sale"
description: "Trace three transactions in Java and Python. Watch how assignment, indentation and the position of a return change the result."
pubDate: "2026-12-27"
tags: ["Java", "Python", "return", "for"]
featured: false
draft: false
summaryZh: "用三笔找零读懂 Java 和 Python 的循环、缩进、赋值与返回值。把程序停在每一步，看见变量是怎样变的。"
---

There were ten coins in the till before opening. Five came in, two went out in change and four came in. The owner counts seventeen. The program insists on fifteen. Both can add. Fifteen happens to be exactly what was in the drawer when the first customer left.

## Who owns each name?

In the lab, `solve` is a function waiting for the tester to call it. The tester brings several batches of transactions. Each call opens a fresh drawer. The parentheses name the data you receive. Inside the function, `values` is the local name for that batch. A number copied from the sample will be wrong for the next customer.

For this example, call the changes `coins` and the balance `cash`. The names are yours to choose. Be consistent when using them.

<span id="example-python" class="example-anchor"></span>

```python
def close_till(coins):
    cash = 10
    for amount in coins:
        cash = cash + amount
    return cash

print(close_till([5, -2, 4]))
```

The `def` line names the procedure. The last line calls it. The square brackets hold transactions in arrival order. Each time through the loop, `amount` stands for one transaction. First evaluate the right side of the assignment, ten plus five. Then store that result on the left. A maths teacher might object to “cash equals cash plus five.” The computer simply overwrites the ten.

## Move four spaces to the right

`return` lines up with `for`, so the balance leaves after all three entries. Indent it four more spaces and it sits beside the addition. Now the function plans to hand in its work after every transaction. It only gets to hand it in once. The other two customers never enter.

Try an empty list, `[]`. The original returns the opening ten. With the return inside the loop, the loop runs zero times and the function reaches its end, giving you `None`. That test is easier than counting spaces on a screen.

## Java uses braces for doors

<span id="example-java" class="example-anchor"></span>

```java
class Till {
    static int closeTill(int[] coins) {
        int cash = 10;
        for (int amount : coins) {
            cash = cash + amount;
        }
        return cash;
    }
    public static void main(String[] args) {
        System.out.println(closeTill(new int[]{5, -2, 4}));
    }
}
```

An `int` is an integer and `int[]` is an array of them. The name left of the colon stands for one entry. The right side supplies the whole array. Find the opening brace after the loop header and its matching closing brace. Follow your finger back and forth between them. After the closing brace, the loop is over. Four extra spaces alone change nothing here. Moving a statement inside those doors does.

Edit the existing function in a graded exercise. To try a complete example, open the [scratchpad](/ai/lab/code/#scratch/py), choose the language and replace the whole program. Printing shows something to a human. Returning gives a value to a caller. A test waiting for an integer may be confused by an extra line of output.

## Reflections

I have a soft spot for that fifteen. Had the till reported a balance error, I would have had to audit the entire day. By handing over the first balance, it also told me when it clocked out.

## A question to consider

Suppose the first transaction is zero. A faulty program could report ten. What short input would distinguish a till that stops after one transaction from one that never even opens?

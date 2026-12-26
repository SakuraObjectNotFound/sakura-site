---
title: "Taking attendance in Java and Python. Who did you ask to add a guest?"
description: "Take attendance with Python sets, enumerate and Java HashSet. See who owns a method and why an index and an ID mean different things."
pubDate: "2026-12-27"
tags: ["Python", "set", "enumerate", "Java", "HashSet"]
featured: false
draft: false
summaryZh: "从一次点名学会 Python set、enumerate 和 Java HashSet。看懂方法前面那个点，也看懂下标和编号为什么不能混用。"
---

At the door there are two books. One holds registered guests. The other lists people who have collected a handout. Someone says “add them.” Which book? Writing `add(42)` makes much the same request. Unless a standalone function with that name exists, Python replies with `NameError`.

## Who holds the pen?

<span id="example-python" class="example-anchor"></span>

```python
guests = set()
guests.add(42)
guests.add(42)
print(len(guests))
for seat, number in enumerate([51, 42, 83]):
    if number in guests:
        print(seat, number)
```

`set()` makes an empty set. The name `guests` to the left of the dot identifies the recipient. The method `add` to the right is an action it supports. The parentheses hold the entry. Add it twice and the first line of output is still 1. Empty `{}` creates a dictionary in Python. Trying `add` on that gives an `AttributeError`. This time you found the book but picked up the wrong kind.

The next line reads `1 42`. The pairs from `enumerate` are 0 and 51, 1 and 42, then 2 and 83. In the loop header `in` draws from a sequence. In the condition it tests membership. Tell a friend to sit in seat 1. Telling them 42 leaves them staring at their badge.

## Asking the same question in Java

<span id="example-java" class="example-anchor"></span>

```java
import java.util.HashSet;
import java.util.Set;

class Guests {
    public static void main(String[] args) {
        Set<Integer> guests = new HashSet<>();
        guests.add(42);
        guests.add(42);
        int[] seats = {51, 42, 83};
        System.out.println(guests.size());
        for (int seat = 0; seat < seats.length; seat++) {
            if (guests.contains(seats[seat])) {
                System.out.println(seat + " " + seats[seat]);
            }
        }
    }
}
```

`Set<Integer>` describes a set of integers. `HashSet` implements one. `contains` answers a membership question. Compare `seat` with `seats[seat]`. One is a position and the other holds the number in that position. For three seats, index 2 is the last legal one. A less-than-or-equal loop would step outside the array.

## Seven checks can miss a lot of work

Run either program on the scratchpad. Add 51 as a guest. Look for an extra `0 51` and a new guest count. Now imagine checking a book that starts empty and grows as people arrive. If you stamp a visitor on entry, can you use that stamp to tell whether they had visited before?

Rereading a growing list for every new guest could take 0 plus 1 all the way to 9,999 comparisons for ten thousand distinct arrivals. That is 49,995,000 comparisons. With well-distributed hashes, a set lookup takes about constant time on average. A pass typically takes O(n) and spends extra space storing distinct IDs. A few green checks cannot tell how many pages you turned.

## Reflections

That little dot deserves two minutes. Turn “add them” into “ask the guest book to register 42” and suddenly there is a subject in the sentence. Next time you see `items.append`, you can make a decent guess.

## A question to consider

Two guests have the same name and different numbers. Who disappears if you key the set by name? What would you need to record to report the time of a particular guest’s first visit?

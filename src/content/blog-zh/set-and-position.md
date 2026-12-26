---
title: "Java 和 Python 怎么点名？从一声没说清的 add 讲起"
description: "从一次点名学会 Python set、enumerate 和 Java HashSet。看懂方法前面那个点，也看懂下标和编号为什么不能混用。"
pubDate: "2026-12-27"
tags: ["Python", "set", "enumerate", "Java", "HashSet"]
featured: false
draft: false
---

门口有两本册子。一本是报名名单，一本是领过资料的人。有人喊了一声“加进去”。加哪本？写 `add(42)` 就像只喊了这一声。如果没有这个名字的独立函数，Python 会回一句 `NameError`。

## 谁拿着笔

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

`set()` 建一个空集合。点左边的 `guests` 说明请谁干活，右边的 `add` 是它会做的动作。括号里是要登记的东西。连写两次，第一行输出依然是 1。空的 `{}` 在 Python 里是字典，直接拿它试 `add` 会碰到另一个报错 `AttributeError`。这回找到了册子，却取错了种类。

第二行输出是 `1 42`。`enumerate` 依次送出一对数。第一对是 0 和 51，第二对是 1 和 42，第三对是 2 和 83。`in` 在循环头里负责从一串东西中取，在 `if` 里负责问某个东西在不在。想告诉朋友坐哪里，就得报 1，报 42 只会让他拿着胸牌继续找座。

## Java 也能问同一个问题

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

`Set<Integer>` 说明这本册子存整数，`HashSet` 是一种实现。`contains` 回答在不在。先看 `seat`，再看 `seats[seat]`，一个是格子位置，另一个是格子装的号码。格子有三个，能读的最后一个下标是 2。循环条件若写成小于等于，下一次就摸到盒子外面了。

## 同样能过七组，为什么还要换写法

两段都可在自由编程运行。试着让 51 也成为来宾。此时应多打印一行 `0 51`，来宾数也会变。再换个条件，把查验时用的名单改成当天才陆续登记的一本空册。刚踏进门就盖了“来过”的章，还能靠这枚章判断他以前来过吗？

若每次登记都从头查一张越来越长的普通列表，一万位新客最坏要比较 0 加 1，一直加到 9999，共 49,995,000 次。哈希集合在常见散列条件下，单次查找平均接近常数时间，走一遍通常是 O(n)，另花空间记住不同号码。小样例的绿勾只说明结果碰巧都对，没测出你翻了多少页。

## 读后有感

那个不起眼的点我愿意多讲两分钟。把“加进去”改成“请报名册把 42 记进去”，主语有了，下一次见到 `列表.append` 这样的写法，自己也敢猜一猜。

## 思考

两位来宾同名不同号，用姓名作为集合里的唯一标记会漏掉谁？如果要追问某个人第一次来是几点，单靠这个集合还缺了什么？

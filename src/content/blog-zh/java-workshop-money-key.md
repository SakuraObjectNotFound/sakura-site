---
title: "金额作为 Map 键时的尾零"
description: "两个金额只差一个尾零，Map 给它们开了几间房？账单聚合器会同时收到 2.0 和 2.00。金额显示精度和分组键需要分别考虑。"
pubDate: 2026-11-07
firstPublished: 2026-12-12
updatedDate: 2026-12-15
tags: ["Java", "JDK 17"]
featured: false
draft: false
---

资料归档日为 2026-11-07，本文首次发布于 2026-12-12。

账单聚合器会同时收到 2.0 和 2.00。金额显示精度和分组键需要分别考虑。

## 把三个输入交给 Java 17
把代码保存为 `Demo.java`，运行 `java Demo.java`。每一行输出对应数组里同一位置的输入。
```java
import java.math.*;

class Demo {
    public static void main(String[] args) {
        for (String s : new String[]{"2.0","2.00","2.01"}) {
            System.out.println(new BigDecimal(s).stripTrailingZeros().toPlainString());
        }
    }
}
```

## 核对输出

```text
2
2
2.01
```

## 两笔付款进了同一个抽屉

我给两个尾零不同的金额分别挂上订单 A 和 B。对账时我既要知道买家下了几单，还得知道有几种成交价。如果把第二个数字当成第一个，订单 B 就能把 A 从账本上挤下去。

把下段加到上例 `main` 方法的右花括号之前，再运行同一个文件。 [下载全部 102 份完整示例与预期输出（ZIP）](/downloads/sakura-java-labs-20261215.zip)

```java
var raw = new java.util.HashMap<BigDecimal, String>();
var last = new java.util.HashMap<BigDecimal, String>();
var groups = new java.util.HashMap<BigDecimal, java.util.List<String>>();
for (String id : java.util.List.of("A", "B")) {
    var price = new BigDecimal(id.equals("A") ? "2.0" : "2.00");
    var key = price.stripTrailingZeros();
    raw.put(price, id);
    last.put(key, id);
    groups.computeIfAbsent(key, k -> new java.util.ArrayList<>()).add(id);
}
System.out.println(raw.size() + " " + last + " " + groups);
```

**新增输出**

```text
2 {2=B} {2=[A, B]}
```

第一张表按 `BigDecimal.equals` 找键，数值相同但小数位不同，因而占两格。第二张表先去尾零，第二次 `put` 找到了旧格子，替换了里面的值。第三张表只让价格决定抽屉，把每次到达的订单都放进列表。三份输出都符合各自的约定，只有第三份能从价格回查两张单。

我还会把 A 再投递一次。列表会变成三项，这时该让订单号负责去重。若有多币种，分组键还得带上币种，否则两张面额相同的外币收据也会坐到一桌。

## 资料与延伸阅读

- [Java SE 17 · BigDecimal](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/math/BigDecimal.html)
- [Java SE 17 · 2021-09-14](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/module-summary.html)
- [用十进制数比较金额阈值](/zh/blog/java-workshop-decimal-sort/)
- [2026-11 教程归档](/zh/blog/month/2026-11/)

## 读后有感

分组键可以合并数值相等的金额，原始小数位仍可用于发票展示。

## 思考

若两条金额只差一个尾零，归一化后作为键写入同一张表，哪一条记录会留下来？

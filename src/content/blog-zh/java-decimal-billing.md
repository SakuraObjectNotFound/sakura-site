---
title: "三行小数，为什么换个舍入时机会差钱？"
description: "把构造、排序、键的相等性和舍入时点放进同一份对账练习。"
pubDate: "2026-12-22"
updatedDate: "2026-12-26"
firstPublished: "2026-12-22"
tags: ["Java", "JDK 17"]
draft: false
---

三行费用，每行 0.005 元，恰好半分钱。收银台只记到分，半分该往哪边靠？

这里用 `HALF_EVEN`，先找最近的整分。两边一样近，就挑偶数。半分夹在 0 分和 1 分之间，挑 0。三行各算一次，加起来一分钱也没收。要是先加，合计 0.015 元，一分半夹在 1 分和 2 分之间，这回挑 2。

把第三行改为 0.010 元，逐行算就收 1 分，合计后再算仍收 2 分。两种写法都用了同一个舍入规则。查 Java 之前，得先翻合同，看看约定在哪一步取整分。

[下载 Java 17 实验包](/downloads/sakura-java-labs-20261215.zip)。解压后进入 `java-workshop-decimal-exact`，运行 `java Demo.java`，把结果和 `expected.txt` 比对。各节标出对应文件，节选代码所需的上下文在同目录的完整程序里。

<span id="case-java-workshop-decimal-exact"></span>

## 整数验收要过两道门

仓库的盘点表允许用户写 `12.00`，下游计数器只有 32 位。数据组问我，既然已经转成整数，怎么还会有一行拒收？我把小数部分和容器范围分别记在两列。

```java
import java.math.*;

class Demo {
    public static void main(String[] args) {
        for (String s : new String[]{"12.00","0.0","-9.000"}) {
            System.out.println(new BigDecimal(s).toBigIntegerExact());
        }

        for (String s : new String[]{"12.00", "12.01", "2147483648", "1E+3"}) {
            try {
                var n = new BigDecimal(s).toBigIntegerExact();
                try { System.out.println(n.intValueExact()); }
                catch (ArithmeticException e) { System.out.println("outside int"); }
            } catch (ArithmeticException e) {
                System.out.println("fraction");
            }
        }
    }
}
```

```text
12
0
-9
12
fraction
outside int
1000
```

第二行在第一道门就停了，把它截成 12 会平白损失 0.01。第三行是完整的整数，只比有符号 32 位上界大一。第四行带指数却能精确表示 1000。数学上的整数性、存储范围和文本格式是三件可以独立变化的事。

如果业务只收十进制数字串，我会在构造数值前做格式检查，并给拒收清单保留行号和原因。用户看到“小数部分非零”和“计数超出范围”，就知道该找填表人还是维护字段的人。

完整示例 · `java-workshop-decimal-exact/Demo.java`

<span id="case-java-workshop-decimal-sort"></span>

## 一条折扣线能不能兼任去重规则

我把 10 元及以上的商品放进折扣区。两条价格一个保留一位小数，一个保留两位。先猜一猜，按自然顺序排好再去重，结果会和有序集合一样吗？

```java
var prices = java.util.List.of(new BigDecimal("10.0"),
    new BigDecimal("10.00"), new BigDecimal("9.999"));
System.out.println(prices.stream().sorted().distinct().count());
System.out.println(new java.util.TreeSet<>(prices).size());
for (var p : prices) {
    var shown = p.setScale(2, RoundingMode.HALF_UP);
    System.out.println(shown + " " + (p.compareTo(BigDecimal.TEN) >= 0));
}
```

**完整程序输出的第 4 至 8 行**

```text
3
2
10.00 true
10.00 true
10.00 false
```

输出里的 3 和 2 差在 `10.0` 和 `10.00`。流的 `distinct` 用 `equals` 判重，连小数位数也算在内，两条都留。`TreeSet` 按数值比较，两个十比出来是零，只留一个。

再看下面三张价签，全印着 10.00。第三件原价是 9.999，打印时才往上舍入，判定优惠用的还是原价。

我会把 9.999 写进验收单，要求产品明确优惠按原价还是结算价判断。选择后者时把判断对象换成 `shown`，第三行会翻转。两套口径都能跑，混着用才难对账。

完整示例 · `java-workshop-decimal-sort/Demo.java`

<span id="case-java-workshop-money-key"></span>

## 两笔付款进了同一个抽屉

我给两个尾零不同的金额分别挂上订单 A 和 B。对账时我既要知道买家下了几单，还得知道有几种成交价。如果把第二个数字当成第一个，订单 B 就能把 A 从账本上挤下去。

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

**完整程序输出的第 4 行**

```text
2 {2=B} {2=[A, B]}
```

第一张表按 `BigDecimal.equals` 找键，数值相同但小数位不同，因而占两格。第二张表先去尾零，第二次 `put` 找到了旧格子，替换了里面的值。第三张表只让价格决定抽屉，把每次到达的订单都放进列表。三份输出都符合各自的约定，只有第三份能从价格回查两张单。

我还会把 A 再投递一次。列表会变成三项，这时该让订单号负责去重。若有多币种，分组键还得带上币种，否则两张面额相同的外币收据也会坐到一桌。

完整示例 · `java-workshop-money-key/Demo.java`

<span id="case-java-workshop-round-even"></span>

## 删掉第三行，账上怎么差了一分

两行都是 1.005，第三行是 1.015。清单逐行显示两位小数，页脚却对未舍入的总和取两位。我会先让两条计算路径并排出现，再讨论这一分放在哪一行。

```java
var mode = RoundingMode.HALF_EVEN;
BigDecimal raw = BigDecimal.ZERO, shown = BigDecimal.ZERO;
for (String s : new String[]{"1.005", "1.005", "1.015"}) {
    var v = new BigDecimal(s);
    raw = raw.add(v);
    shown = shown.add(v.setScale(2, mode));
}
System.out.println(shown + " " + raw + " " + raw.setScale(2, mode));
```

**完整程序输出的第 4 行**

```text
3.02 3.025 3.02
```

这一次两边居然相等。两笔 1.005 各舍掉半分，1.015 又补回半分，原始总数 3.025 在中点也向下靠到偶数。一个碰巧对平的测试很容易把错误的假设保护起来。

删掉第三行再算，逐行合计是 2.00，合并后却是 2.01。我的测试会保留这两批数据，并在导出里标注舍入发生在哪一层，避免复核者凭显示金额逆推出原始合计。

完整示例 · `java-workshop-round-even/Demo.java`

## 参考资料

- [Java SE 17 · BigDecimal](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/math/BigDecimal.html)

## 读后有感

三行都是零，收银台却收了两分钱。轮到我去退第二行，才发现手里这张只印两位小数的收据，连当初那半分钱的影子都找不着了。

## 思考

三行各 0.005 元，按合计收了两分钱。明天只退第二行。请先给这两分钱找个分摊办法，在今天的收据上逐行写出来。换个顺序分三次退，最后能退回原数吗？

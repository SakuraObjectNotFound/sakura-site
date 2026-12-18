---
title: "核对银行家舍入的中点"
description: "报表四舍六入五成双时，碰到末位 5 要让相邻两格都进测试。"
pubDate: 2026-09-01
firstPublished: 2026-12-12
updatedDate: "2026-12-18"
tags: ["Java", "JDK 17"]
featured: false
draft: false
---

把 2.5 和 3.5 都舍入到整数，按就近取偶的规则，前者变成 2，后者变成 4。两次都恰好落在中点。

## Java 17 · `java Demo.java`

```java
import java.math.*;

class Demo {
    public static void main(String[] args) {
        for (String s : new String[]{"2.5","3.5","-2.5"}) {
            System.out.println(new BigDecimal(s).setScale(0,RoundingMode.HALF_EVEN).toPlainString());
        }
    }
}
```

**输出**

```text
2
4
-2
```

## 删掉第三行，账上怎么差了一分

两行都是 1.005，第三行是 1.015。清单逐行显示两位小数，页脚却对未舍入的总和取两位。我会先让两条计算路径并排出现，再讨论这一分放在哪一行。

[完整代码与输出](/downloads/sakura-java-labs-20261215.zip) · 以下片段放在 `main` 末尾。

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

**新增输出**

```text
3.02 3.025 3.02
```

这一次两边居然相等。两笔 1.005 各舍掉半分，1.015 又补回半分，原始总数 3.025 在中点也向下靠到偶数。一个碰巧对平的测试很容易把错误的假设保护起来。

删掉第三行再算，逐行合计是 2.00，合并后却是 2.01。我的测试会保留这两批数据，并在导出里标注舍入发生在哪一层，避免复核者凭显示金额逆推出原始合计。

## 资料与延伸阅读

- [Java SE 17 · BigDecimal](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/math/BigDecimal.html)
- [Java SE 17 · 2021-09-14](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/module-summary.html)
- [把结算金额精确转为分](/zh/blog/java-workshop-money-scale/)
- [2026-09 教程归档](/zh/blog/month/2026-09/)

## 读后有感

舍入的位置也有影响，逐行舍入之后相加与先求和再舍入可能不同。

## 思考

两笔 2.5 分别舍入再相加，和先求和再舍入，结果相差多少？

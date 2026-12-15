---
title: "核对银行家舍入的中点"
description: "恰好卡在正中间，银行家舍入把票投给谁？报表四舍六入五成双时，碰到末位 5 要让相邻两格都进测试。"
pubDate: 2026-09-01
firstPublished: 2026-12-12
updatedDate: 2026-12-15
tags: ["Java", "JDK 17"]
featured: false
draft: false
---

资料归档日为 2026-09-01，本文首次发布于 2026-12-12。

报表四舍六入五成双时，碰到末位 5 要让相邻两格都进测试。

## 把三个输入交给 Java 17
把代码保存为 `Demo.java`，运行 `java Demo.java`。每一行输出对应数组里同一位置的输入。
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

## 核对输出

```text
2
4
-2
```

## 删掉第三行，账上怎么差了一分

两行都是 1.005，第三行是 1.015。清单逐行显示两位小数，页脚却对未舍入的总和取两位。我会先让两条计算路径并排出现，再讨论这一分放在哪一行。

把下段加到上例 `main` 方法的右花括号之前，再运行同一个文件。 [下载全部 102 份完整示例与预期输出（ZIP）](/downloads/sakura-java-labs-20261215.zip)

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

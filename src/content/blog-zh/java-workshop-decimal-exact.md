---
title: "将带尾零的整数精确还原"
description: "旧报表把计数写成小数文本，迁移时要接受尾零并拒绝真正的小数。"
pubDate: 2026-02-16
firstPublished: 2026-12-12
updatedDate: "2026-12-18"
tags: ["Java", "JDK 17"]
featured: false
draft: false
---

一台设备送来读数 7.00，另一台送来 7.01。整数列能原样接住第一条。第二条若也写成 7，仪器的精度就白费了。

## Java 17 · `java Demo.java`

```java
import java.math.*;

class Demo {
    public static void main(String[] args) {
        for (String s : new String[]{"12.00","0.0","-9.000"}) {
            System.out.println(new BigDecimal(s).toBigIntegerExact());
        }
    }
}
```

**输出**

```text
12
0
-9
```

## 整数验收要过两道门

仓库的盘点表允许用户写 `12.00`，下游计数器只有 32 位。数据组问我，既然已经转成整数，怎么还会有一行拒收？我把小数部分和容器范围分别记在两列。

[完整代码与输出](/downloads/sakura-java-labs-20261215.zip) · 以下片段放在 `main` 末尾。

```java
for (String s : new String[]{"12.00", "12.01", "2147483648", "1E+3"}) {
    try {
        var n = new BigDecimal(s).toBigIntegerExact();
        try { System.out.println(n.intValueExact()); }
        catch (ArithmeticException e) { System.out.println("outside int"); }
    } catch (ArithmeticException e) {
        System.out.println("fraction");
    }
}
```

**新增输出**

```text
12
fraction
outside int
1000
```

第二行在第一道门就停了，把它截成 12 会平白损失 0.01。第三行是完整的整数，只比有符号 32 位上界大一。第四行带指数却能精确表示 1000。数学上的整数性、存储范围和文本格式是三件可以独立变化的事。

如果业务只收十进制数字串，我会在构造数值前做格式检查，并给拒收清单保留行号和原因。用户看到“小数部分非零”和“计数超出范围”，就知道该找填表人还是维护字段的人。

## 资料与延伸阅读

- [Java SE 17 · BigDecimal](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/math/BigDecimal.html)
- [把结算金额精确转为分](/zh/blog/java-workshop-money-scale/)
- [Java SE 17 · 2021-09-14](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/module-summary.html)
- [表单怎样处理不换行空格](/zh/blog/java-workshop-blank/)
- [2026-02 教程归档](/zh/blog/month/2026-02/)

## 读后有感

再送入 12.01 检查错误路径，不能让迁移脚本悄悄丢弃小数部分。

## 思考

把第一组输入的小数部分改成 .01，哪一步会拒绝转换？怎样把出错的行号保留下来？

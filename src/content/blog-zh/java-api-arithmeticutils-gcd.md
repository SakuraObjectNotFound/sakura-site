---
title: "计算两个整数的最大公约数（ArithmeticUtils.gcd）"
description: "看一眼输入，先别偷看答案。用 Apache Commons Math 3.6.1 试一次，ArithmeticUtils.gcd(0, 0) 得到 0，ArithmeticUtils.gcd(60247241209L, 153092023L) 得到 1。"
pubDate: 2026-01-06
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Math"]
featured: false
draft: false
---

`ArithmeticUtils.gcd(0, 0)` 得到 `0`，而 `ArithmeticUtils.gcd(60247241209L, 153092023L)` 得到 `1`。升级依赖后，先把这两次调用的结果和原来的输出逐项对照。

## 运行 ArithmeticUtils.gcd
```java
//DEPS org.apache.commons:commons-math3:3.6.1
import java.util.Arrays;
import org.apache.commons.math3.util.ArithmeticUtils;

class Demo {
    static void show(Object value) {
        System.out.println(Arrays.deepToString(new Object[]{value}));
    }

    public static void main(String[] args) {
        java.util.Locale.setDefault(java.util.Locale.ROOT);
        show(ArithmeticUtils.gcd(0, 0));
        show(ArithmeticUtils.gcd(60247241209L, 153092023L));
        show(ArithmeticUtils.gcd(3 * (1<<20), 9 * (1<<15)));
        show(ArithmeticUtils.gcd(4 * (1<<20), 9 * (1<<15)));
    }
}
```

## 逐行核对返回值

```text
[0]
[1]
[98304]
[32768]
```

最后一行是本站追加的对照。原调用 `ArithmeticUtils.gcd(3 * (1<<20), 9 * (1<<15))` 改为 `ArithmeticUtils.gcd(4 * (1<<20), 9 * (1<<15))` 后，返回 `32768`。

## 资料与延伸阅读
- [2016 · Apache Commons Math · ArithmeticUtilsTest.java](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/test/java/org/apache/commons/math3/util/ArithmeticUtilsTest.java)
- [测试样例来源与许可](/labs/fixture-notices.txt)
- [2026-01 教程归档](/zh/blog/month/2026-01/)

## 读后有感

`ArithmeticUtils.gcd(60247241209L, 153092023L)` 和 `ArithmeticUtils.gcd(1, 0)` 在屏幕上都写作 `1`。给 `show` 加一行 `value.getClass().getSimpleName()`，就能看到前者传进来的是 `Long`，后者是 `Integer`。只比对日志会漏掉这层区别。

## 思考

把 `ArithmeticUtils.gcd` 用在自己的数据里，哪一种输入必须与 `0` 对应的情况分开处理？

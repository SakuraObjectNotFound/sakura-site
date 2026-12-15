---
title: "在整数相加时识别溢出（ArithmeticUtils.addAndCheck）"
description: "升级那天，把这份小抄翻出来。用 Apache Commons Math 3.6.1 试一次，ArithmeticUtils.addAndCheck(2L, -1L) 得到 1，ArithmeticUtils.addAndCheck(-2L, -1L) 得到 -3。"
pubDate: 2026-03-27
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Math"]
featured: false
draft: false
---

`ArithmeticUtils.addAndCheck(2L, -1L)` 得到 `1`，而 `ArithmeticUtils.addAndCheck(-2L, -1L)` 得到 `-3`。升级依赖后，先把这两次调用的结果和原来的输出逐项对照。

## 运行 ArithmeticUtils.addAndCheck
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
        show(ArithmeticUtils.addAndCheck(2L, -1L));
        show(ArithmeticUtils.addAndCheck(-2L, -1L));
        show(ArithmeticUtils.addAndCheck(-1L, 2L));
    }
}
```

## 逐行核对返回值

```text
[1]
[-3]
[1]
```

## 资料与延伸阅读
- [2016 · Apache Commons Math · ArithmeticUtilsTest.java](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/test/java/org/apache/commons/math3/util/ArithmeticUtilsTest.java)
- [测试样例来源与许可](/labs/fixture-notices.txt)
- [计算两个整数的最大公约数（ArithmeticUtils.gcd）](/zh/blog/java-api-arithmeticutils-gcd/)
- [2026-03 教程归档](/zh/blog/month/2026-03/)

## 读后有感

只拿到结果 `1`，我分不出调用方传的是 `ArithmeticUtils.addAndCheck(2L, -1L)` 里的参数，还是 `ArithmeticUtils.addAndCheck(-1L, 2L)` 里的参数。如果要追查输入在哪一步丢了差异，我会在调用 `ArithmeticUtils.addAndCheck` 前就把这两个样例分开。

## 思考

把 `ArithmeticUtils.addAndCheck` 用在自己的数据里，哪一种输入必须与 `1` 对应的情况分开处理？

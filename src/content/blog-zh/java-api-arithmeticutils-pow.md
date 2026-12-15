---
title: "计算整数次幂（ArithmeticUtils.pow）"
description: "把这两行塞进测试，给未来的自己省一次挠头。用 Apache Commons Math 3.6.1 试一次，ArithmeticUtils.pow(21, 0) 得到 1，ArithmeticUtils.pow(21, 7) 得到 1801088541。"
pubDate: 2026-10-23
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Math"]
featured: false
draft: false
---

`ArithmeticUtils.pow(21, 0)` 得到 `1`，而 `ArithmeticUtils.pow(21, 7)` 得到 `1801088541`。升级依赖后，先把这两次调用的结果和原来的输出逐项对照。

## 运行 ArithmeticUtils.pow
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
        show(ArithmeticUtils.pow(21, 0));
        show(ArithmeticUtils.pow(21, 7));
        show(ArithmeticUtils.pow(21l, 7l));
    }
}
```

## 逐行核对返回值

```text
[1]
[1801088541]
[1801088541]
```

## 资料与延伸阅读
- [2016 · Apache Commons Math · ArithmeticUtilsTest.java](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/test/java/org/apache/commons/math3/util/ArithmeticUtilsTest.java)
- [测试样例来源与许可](/labs/fixture-notices.txt)
- [在整数相加时识别溢出（ArithmeticUtils.addAndCheck）](/zh/blog/java-api-arithmeticutils-addandcheck/)
- [2026-10 教程归档](/zh/blog/month/2026-10/)

## 读后有感

`ArithmeticUtils.pow(21, 7)` 和 `ArithmeticUtils.pow(21l, 7l)` 在屏幕上都写作 `1801088541`。给 `show` 加一行 `value.getClass().getSimpleName()`，就能看到前者传进来的是 `Integer`，后者是 `Long`。只比对日志会漏掉这层区别。

## 思考

把 `ArithmeticUtils.pow` 用在自己的数据里，哪一种输入必须与 `1` 对应的情况分开处理？

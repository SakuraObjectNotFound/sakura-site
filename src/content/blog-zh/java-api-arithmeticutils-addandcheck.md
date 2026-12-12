---
title: "在整数相加时识别溢出（ArithmeticUtils.addAndCheck）"
description: "用 Apache Commons Math 3.6.1 的 ArithmeticUtils.addAndCheck 在整数相加时识别溢出。比较 3 组实际调用，分清返回值怎样随输入改变。"
pubDate: 2026-03-27
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Math"]
featured: false
draft: false
---

资料归档日为 2026-03-27，本文首次发布于 2026-12-12。

先观察前两次调用。`ArithmeticUtils.addAndCheck(2L, -1L)` 得到 `1`，而 `ArithmeticUtils.addAndCheck(-2L, -1L)` 得到 `-3`。这对输入可以作为升级库时最小的一组检查。

## 运行 ArithmeticUtils.addAndCheck
安装 JDK 17 和 JBang，把下面代码保存为 `Demo.java`，在所在目录运行 `jbang Demo.java`。文件顶部的坐标指定依赖版本，首次运行需要下载依赖。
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
外层方括号来自打印辅助函数，可用来辨认空串和数组边界。

## 资料与延伸阅读
- [2016 · Apache Commons Math · ArithmeticUtilsTest.java](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/test/java/org/apache/commons/math3/util/ArithmeticUtilsTest.java)
- [测试样例来源与许可](/labs/fixture-notices.txt)
- [计算两个整数的最大公约数（ArithmeticUtils.gcd）](/zh/blog/java-api-arithmeticutils-gcd/)
- [2026-03 教程归档](/zh/blog/month/2026-03/)

## 读后有感
给同一运算再加一个靠近表示边界的值，区分正常返回、舍入和异常。将这些分支记录在解析器或计算器的入口。

## 思考
把 `ArithmeticUtils.addAndCheck` 用在自己的数据里，哪一种输入必须与 `1` 对应的情况分开处理？

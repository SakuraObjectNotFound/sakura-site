---
title: "将符号复制到另一数值（FastMath.copySign）"
description: "两个调用放到一起，比背签名管用。用 Apache Commons Math 3.6.1 试一次，FastMath.copySign(1d, 2.0) 得到 1.0，FastMath.copySign(1d, -2.0) 得到 -1.0。"
pubDate: 2026-08-14
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Math"]
featured: false
draft: false
---

`FastMath.copySign(1d, 2.0)` 得到 `1.0`，而 `FastMath.copySign(1d, -2.0)` 得到 `-1.0`。升级依赖后，先把这两次调用的结果和原来的输出逐项对照。

## 运行 FastMath.copySign
```java
//DEPS org.apache.commons:commons-math3:3.6.1
import java.util.Arrays;
import org.apache.commons.math3.util.FastMath;

class Demo {
    static void show(Object value) {
        System.out.println(Arrays.deepToString(new Object[]{value}));
    }

    public static void main(String[] args) {
        java.util.Locale.setDefault(java.util.Locale.ROOT);
        show(FastMath.copySign(1d, 2.0));
        show(FastMath.copySign(1d, -2.0));
        show(FastMath.copySign(1d, Double.NaN));
    }
}
```

## 逐行核对返回值

```text
[1.0]
[-1.0]
[1.0]
```

## 资料与延伸阅读
- [2016 · Apache Commons Math · FastMathTest.java](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/test/java/org/apache/commons/math3/util/FastMathTest.java)
- [测试样例来源与许可](/labs/fixture-notices.txt)
- [作二的幂次缩放（FastMath.scalb）](/zh/blog/java-api-fastmath-scalb/)
- [2026-08 教程归档](/zh/blog/month/2026-08/)

## 读后有感

只拿到结果 `1.0`，我分不出调用方传的是 `FastMath.copySign(1d, 2.0)` 里的参数，还是 `FastMath.copySign(1d, Double.NaN)` 里的参数。如果要追查输入在哪一步丢了差异，我会在调用 `FastMath.copySign` 前就把这两个样例分开。

## 思考

把 `FastMath.copySign` 用在自己的数据里，哪一种输入必须与 `1.0` 对应的情况分开处理？

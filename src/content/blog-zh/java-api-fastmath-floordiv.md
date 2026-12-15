---
title: "朝负无穷取整的整除（FastMath.floorDiv）"
description: "用 Apache Commons Math 3.6.1 试一次，FastMath.floorDiv(+4, +3) 得到 1，FastMath.floorDiv(-4, +3) 得到 -2。两条样例，够不够戳破对方法名的第一印象？"
pubDate: 2026-03-23
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Math"]
featured: false
draft: false
---

`FastMath.floorDiv(+4, +3)` 得到 `1`，而 `FastMath.floorDiv(-4, +3)` 得到 `-2`。升级依赖后，先把这两次调用的结果和原来的输出逐项对照。

## 运行 FastMath.floorDiv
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
        show(FastMath.floorDiv(+4, +3));
        show(FastMath.floorDiv(-4, +3));
        show(FastMath.floorDiv(-4l, -3l));
        show(FastMath.floorDiv(+5, +3));
    }
}
```

## 逐行核对返回值

```text
[1]
[-2]
[1]
[1]
```

最后一行是本站追加的对照。原调用 `FastMath.floorDiv(+4, +3)` 改为 `FastMath.floorDiv(+5, +3)` 后，返回 `1`。

## 资料与延伸阅读
- [2016 · Apache Commons Math · FastMathTest.java](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/test/java/org/apache/commons/math3/util/FastMathTest.java)
- [测试样例来源与许可](/labs/fixture-notices.txt)
- [2026-03 教程归档](/zh/blog/month/2026-03/)

## 读后有感

`FastMath.floorDiv(+4, +3)` 得到 `1`。我又试了 `FastMath.floorDiv(+4, +0)`，这次抛出了 `MathArithmeticException`。如果调用方只在拿到返回值后才做校验，这个输入会直接跳过校验。可以用 `assertThrows` 单独保留这条用例。

## 思考

把 `FastMath.floorDiv` 用在自己的数据里，哪一种输入必须与 `1` 对应的情况分开处理？

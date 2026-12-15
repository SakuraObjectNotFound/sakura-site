---
title: "作二的幂次缩放（FastMath.scalb）"
description: "给旧代码留张合影，升级后照着认人。用 Apache Commons Math 3.6.1 试一次，FastMath.scalb(-1.1e-7f,         151) 得到 -3.139945E38，FastMath.scalb(1.1754944e-38f,    -1) 得到 5.877472E-39。"
pubDate: 2026-08-10
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Math"]
featured: false
draft: false
---

`FastMath.scalb(-1.1e-7f,         151)` 得到 `-3.139945E38`，而 `FastMath.scalb(1.1754944e-38f,    -1)` 得到 `5.877472E-39`。升级依赖后，先把这两次调用的结果和原来的输出逐项对照。

## 运行 FastMath.scalb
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
        show(FastMath.scalb(-1.1e-7f,         151));
        show(FastMath.scalb(1.1754944e-38f,    -1));
        show(FastMath.scalb(2.2250738585072014E-308, 442));
        show(FastMath.scalb(1.1754944e-38f,    -2));
    }
}
```

## 逐行核对返回值

```text
[-3.139945E38]
[5.877472E-39]
[2.5269841324701218E-175]
[2.938736E-39]
```

最后一行是本站追加的对照。原调用 `FastMath.scalb(1.1754944e-38f,    -1)` 改为 `FastMath.scalb(1.1754944e-38f,    -2)` 后，返回 `2.938736E-39`。

## 资料与延伸阅读
- [2016 · Apache Commons Math · FastMathTest.java](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/test/java/org/apache/commons/math3/util/FastMathTest.java)
- [测试样例来源与许可](/labs/fixture-notices.txt)
- [计算与向下整除配套的余数（FastMath.floorMod）](/zh/blog/java-api-fastmath-floormod/)
- [2026-08 教程归档](/zh/blog/month/2026-08/)

## 读后有感

给 `show` 加上类型输出后，`FastMath.scalb(2.2250738585072014E-308, 442)` 传进来的是 `Double` 值 `2.5269841324701218E-175`，`FastMath.scalb(2.2250738585072014E-0, 442)` 传进来的是 `Double` 值 `2.526984132470122E133`。我会在转换成业务字段的类型之前核对一次这两个值。

## 思考

把 `FastMath.scalb` 用在自己的数据里，哪一种输入必须与 `-3.139945E38` 对应的情况分开处理？

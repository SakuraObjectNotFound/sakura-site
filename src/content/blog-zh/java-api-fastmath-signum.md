---
title: "取数值符号（FastMath.signum）"
description: "用 Apache Commons Math 3.6.1 试一次，FastMath.signum(0.0) 得到 0.0，FastMath.signum(2.0) 得到 1.0。代码评审现场，哪一行更值得留作回归测试？"
pubDate: 2026-11-14
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Math"]
featured: false
draft: false
---

`FastMath.signum(0.0)` 得到 `0.0`，而 `FastMath.signum(2.0)` 得到 `1.0`。升级依赖后，先把这两次调用的结果和原来的输出逐项对照。

## 运行 FastMath.signum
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
        show(FastMath.signum(0.0));
        show(FastMath.signum(2.0));
        show(FastMath.signum(-2.0));
    }
}
```

## 逐行核对返回值

```text
[0.0]
[1.0]
[-1.0]
```

## 资料与延伸阅读
- [2016 · Apache Commons Math · FastMathTest.java](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/test/java/org/apache/commons/math3/util/FastMathTest.java)
- [测试样例来源与许可](/labs/fixture-notices.txt)
- [计算对数（FastMath.log）](/zh/blog/java-api-fastmath-log/)
- [2026-11 教程归档](/zh/blog/month/2026-11/)

## 读后有感

给 `show` 加上类型输出后，`FastMath.signum(2.0)` 传进来的是 `Double` 值 `1.0`，`FastMath.signum(-2.0)` 传进来的是 `Double` 值 `-1.0`。我会在转换成业务字段的类型之前核对一次这两个值。

## 思考

把 `FastMath.signum` 用在自己的数据里，哪一种输入必须与 `0.0` 对应的情况分开处理？

---
title: "取得朝目标方向相邻的浮点数（FastMath.nextAfter）"
description: "两个调用放到一起，比背签名管用。用 Apache Commons Math 3.6.1 试一次，FastMath.nextAfter(Float.NaN, 0F) 得到 NaN，FastMath.nextAfter(8.0, 2.142222222222222) 得到 7.999999999999999。"
pubDate: 2026-12-02
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Math"]
featured: false
draft: false
---

`FastMath.nextAfter(Float.NaN, 0F)` 得到 `NaN`，而 `FastMath.nextAfter(8.0, 2.142222222222222)` 得到 `7.999999999999999`。升级依赖后，先把这两次调用的结果和原来的输出逐项对照。

## 运行 FastMath.nextAfter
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
        show(FastMath.nextAfter(Float.NaN, 0F));
        show(FastMath.nextAfter(8.0, 2.142222222222222));
        show(FastMath.nextAfter(8.0, 34.27555555555555));
    }
}
```

## 逐行核对返回值

```text
[NaN]
[7.999999999999999]
[8.000000000000002]
```

## 资料与延伸阅读
- [2016 · Apache Commons Math · FastMathTest.java](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/test/java/org/apache/commons/math3/util/FastMathTest.java)
- [测试样例来源与许可](/labs/fixture-notices.txt)
- [取数值符号（FastMath.signum）](/zh/blog/java-api-fastmath-signum/)
- [2026-12 教程归档](/zh/blog/month/2026-12/)

## 读后有感

给 `show` 加上类型输出后，`FastMath.nextAfter(8.0, 2.142222222222222)` 传进来的是 `Double` 值 `7.999999999999999`，`FastMath.nextAfter(8.0, 34.27555555555555)` 传进来的是 `Double` 值 `8.000000000000002`。我会在转换成业务字段的类型之前核对一次这两个值。

## 思考

把 `FastMath.nextAfter` 用在自己的数据里，哪一种输入必须与 `NaN` 对应的情况分开处理？

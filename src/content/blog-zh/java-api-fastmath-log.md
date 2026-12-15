---
title: "计算对数（FastMath.log）"
description: "先遮住等号右边，考考肌肉记忆。用 Apache Commons Math 3.6.1 试一次，FastMath.log(2, 4) 得到 2.0，FastMath.log(2, 8) 得到 3.0。"
pubDate: 2026-09-11
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Math"]
featured: false
draft: false
---

`FastMath.log(2, 4)` 得到 `2.0`，而 `FastMath.log(2, 8)` 得到 `3.0`。升级依赖后，先把这两次调用的结果和原来的输出逐项对照。

## 运行 FastMath.log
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
        show(FastMath.log(2, 4));
        show(FastMath.log(2, 8));
        show(FastMath.log(3, 4));
    }
}
```

## 逐行核对返回值

```text
[2.0]
[3.0]
[1.2618595071429148]
```

最后一行是本站追加的对照。原调用 `FastMath.log(2, 4)` 改为 `FastMath.log(3, 4)` 后，返回 `1.2618595071429148`。

## 资料与延伸阅读
- [2016 · Apache Commons Math · FastMathTest.java](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/test/java/org/apache/commons/math3/util/FastMathTest.java)
- [测试样例来源与许可](/labs/fixture-notices.txt)
- [将符号复制到另一数值（FastMath.copySign）](/zh/blog/java-api-fastmath-copysign/)
- [2026-09 教程归档](/zh/blog/month/2026-09/)

## 读后有感

给 `show` 加上类型输出后，`FastMath.log(2, 4)` 传进来的是 `Double` 值 `2.0`，`FastMath.log(0, 4)` 传进来的是 `Double` 值 `-0.0`。我会在转换成业务字段的类型之前核对一次这两个值。

## 思考

把 `FastMath.log` 用在自己的数据里，哪一种输入必须与 `2.0` 对应的情况分开处理？

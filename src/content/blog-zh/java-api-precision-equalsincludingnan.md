---
title: "让两个 NaN 参与相等比较（Precision.equalsIncludingNaN）"
description: "看一眼输入，先别偷看答案。用 Apache Commons Math 3.6.1 试一次，Precision.equalsIncludingNaN(0.0, -0.0, 1) 得到 true，Precision.equalsIncludingNaN(152.9374, 153.0000, .0625) 得到 false。"
pubDate: 2026-03-26
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Math"]
featured: false
draft: false
---

`Precision.equalsIncludingNaN(0.0, -0.0, 1)` 得到 `true`，而 `Precision.equalsIncludingNaN(152.9374, 153.0000, .0625)` 得到 `false`。升级依赖后，先把这两次调用的结果和原来的输出逐项对照。

## 运行 Precision.equalsIncludingNaN
```java
//DEPS org.apache.commons:commons-math3:3.6.1
import java.util.Arrays;
import org.apache.commons.math3.util.FastMath;
import org.apache.commons.math3.util.Precision;

class Demo {
    static void show(Object value) {
        System.out.println(Arrays.deepToString(new Object[]{value}));
    }

    public static void main(String[] args) {
        java.util.Locale.setDefault(java.util.Locale.ROOT);
        show(Precision.equalsIncludingNaN(0.0, -0.0, 1));
        show(Precision.equalsIncludingNaN(152.9374, 153.0000, .0625));
        show(Precision.equalsIncludingNaN(1.0, 1 + FastMath.ulp(1d), 1));
        show(Precision.equalsIncludingNaN(0.0, -0.0, 2));
    }
}
```

## 逐行核对返回值

```text
[true]
[false]
[true]
[true]
```

最后一行是本站追加的对照。原调用 `Precision.equalsIncludingNaN(0.0, -0.0, 1)` 改为 `Precision.equalsIncludingNaN(0.0, -0.0, 2)` 后，返回 `true`。

## 资料与延伸阅读
- [2016 · Apache Commons Math · PrecisionTest.java](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/test/java/org/apache/commons/math3/util/PrecisionTest.java)
- [测试样例来源与许可](/labs/fixture-notices.txt)
- [2026-03 教程归档](/zh/blog/month/2026-03/)

## 读后有感

把 `Precision.equalsIncludingNaN` 放进 `if`，`Precision.equalsIncludingNaN(1.0, 1 + FastMath.ulp(1d), 1)` 会进入分支，`Precision.equalsIncludingNaN(1.0, 0 + FastMath.ulp(1d), 1)` 则会跳过。做回归测试时，我会给两条路径各留一个可观察的结果，以免只测到了条件成立的那一边。

## 思考

把 `Precision.equalsIncludingNaN` 用在自己的数据里，哪一种输入必须与 `true` 对应的情况分开处理？

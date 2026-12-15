---
title: "按库的相等规则比较输入（Precision.equals）"
description: "猜完再跑，Java 会给几分？用 Apache Commons Math 3.6.1 试一次，Precision.equals(2.0, -2.0, 1) 得到 false，Precision.equals(0.0, -0.0, 0) 得到 true。"
pubDate: 2026-08-30
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Math"]
featured: false
draft: false
---

`Precision.equals(2.0, -2.0, 1)` 得到 `false`，而 `Precision.equals(0.0, -0.0, 0)` 得到 `true`。升级依赖后，先把这两次调用的结果和原来的输出逐项对照。

## 运行 Precision.equals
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
        show(Precision.equals(2.0, -2.0, 1));
        show(Precision.equals(0.0, -0.0, 0));
        show(Precision.equals(0.0, -FastMath.ulp(0d), 1));
        show(Precision.equals(2.0, -2.0, 2));
    }
}
```

## 逐行核对返回值

```text
[false]
[true]
[true]
[false]
```

最后一行是本站追加的对照。原调用 `Precision.equals(2.0, -2.0, 1)` 改为 `Precision.equals(2.0, -2.0, 2)` 后，返回 `false`。

## 资料与延伸阅读
- [2016 · Apache Commons Math · PrecisionTest.java](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/test/java/org/apache/commons/math3/util/PrecisionTest.java)
- [测试样例来源与许可](/labs/fixture-notices.txt)
- [对小数按指定位数舍入（Precision.round）](/zh/blog/java-api-precision-round/)
- [2026-08 教程归档](/zh/blog/month/2026-08/)

## 读后有感

把 `Precision.equals` 放进 `if`，`Precision.equals(0.0, -FastMath.ulp(0d), 1)` 会进入分支，`Precision.equals(0.0, -FastMath.ulp(0d), 0)` 则会跳过。做回归测试时，我会给两条路径各留一个可观察的结果，以免只测到了条件成立的那一边。

## 思考

把 `Precision.equals` 用在自己的数据里，哪一种输入必须与 `false` 对应的情况分开处理？
